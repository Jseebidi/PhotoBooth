import type {
  FrameStyle,
  LayoutType,
  PanelGeometry,
  PhotoSlot,
  PhotostripTemplate,
  Size,
} from './types';

export const STRIP_2X6: Readonly<Size> = { width: 600, height: 1800 };
export const SHEET_4X6: Readonly<Size> = { width: 1200, height: 1800 };
export const INSTANT_4X4_8: Readonly<Size> = { width: 1200, height: 1440 };

/** Minimum height / width of a `1x3` frame, so the three frames read as portraits. */
const PORTRAIT_RATIO = 1.15;
const INSTANT_MIN_MARGIN = 72;

interface GridSpec {
  columns: number;
  rows: number;
  panel: Readonly<Size>;
  panels: 1 | 2;
}

const GRIDS: Record<LayoutType, GridSpec> = {
  '1x4': { columns: 1, rows: 4, panel: STRIP_2X6, panels: 1 },
  '1x3': { columns: 1, rows: 3, panel: STRIP_2X6, panels: 1 },
  '1x2': { columns: 1, rows: 2, panel: STRIP_2X6, panels: 1 },
  '2x2': { columns: 2, rows: 2, panel: STRIP_2X6, panels: 1 },
  '2x3': { columns: 2, rows: 3, panel: SHEET_4X6, panels: 1 },
  '1x1': { columns: 1, rows: 1, panel: INSTANT_4X4_8, panels: 1 },
  '2x4': { columns: 1, rows: 4, panel: STRIP_2X6, panels: 2 },
};

export const LAYOUT_TYPES = Object.keys(GRIDS) as LayoutType[];

export type Layout = Pick<
  PhotostripTemplate,
  'layoutType' | 'photoCount' | 'canvasSize' | 'panels' | 'photoSlots' | 'frameStyle'
>;

/**
 * Computes whole-pixel photo slots from a frame style. Rounding leftovers go to
 * the footer; the returned `frameStyle.outerMargin` holds the margins actually used.
 */
export function buildLayout(layoutType: LayoutType, frame: FrameStyle): Layout {
  const { columns, rows, panel, panels } = GRIDS[layoutType];
  const { photoGap: gap, borderWidth, outerMargin } = frame;
  let { top, left, right } = outerMargin;
  let slotWidth: number;
  let slotHeight: number;

  if (layoutType === '1x1') {
    top = left = right = Math.max(INSTANT_MIN_MARGIN, left, right);
    slotWidth = slotHeight = panel.width - left - right;
  } else {
    slotWidth = Math.floor((panel.width - left - right - gap * (columns - 1)) / columns);
    slotHeight = Math.floor(
      (panel.height - top - outerMargin.bottom - gap * (rows - 1)) / rows,
    );
    if (layoutType === '1x3') {
      slotWidth = Math.min(slotWidth, 2 * Math.floor(slotHeight / PORTRAIT_RATIO / 2));
      left = right = (panel.width - slotWidth) / 2;
    }
  }

  if (slotWidth <= 0 || slotHeight <= 0) {
    throw new RangeError(`Margins leave no room for photos in layout ${layoutType}`);
  }
  if (rows * columns > 1 && gap < borderWidth * 2) {
    throw new RangeError(`photoGap ${gap} is smaller than two ${borderWidth}px borders`);
  }

  const photoSlots: PhotoSlot[] = [];
  for (let p = 0; p < panels; p++) {
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        photoSlots.push({
          x: p * panel.width + left + column * (slotWidth + gap),
          y: top + row * (slotHeight + gap),
          width: slotWidth,
          height: slotHeight,
          photoIndex: row * columns + column,
        });
      }
    }
  }

  const bottom = panel.height - top - rows * slotHeight - gap * (rows - 1);
  return {
    layoutType,
    photoCount: rows * columns,
    canvasSize: { width: panel.width * panels, height: panel.height },
    panels,
    photoSlots,
    frameStyle: { ...frame, outerMargin: { top, right, bottom, left } },
  };
}

/** Geometry of one panel, with slots relative to that panel's left edge. */
export function getPanelGeometry(
  template: Pick<PhotostripTemplate, 'canvasSize' | 'panels' | 'photoSlots'>,
  panelIndex = 0,
): PanelGeometry {
  const width = template.canvasSize.width / template.panels;
  const height = template.canvasSize.height;
  const perPanel = template.photoSlots.length / template.panels;
  const slots = template.photoSlots
    .slice(panelIndex * perPanel, (panelIndex + 1) * perPanel)
    .map((slot) => ({ ...slot, x: slot.x - panelIndex * width }));

  const x = Math.min(...slots.map((s) => s.x));
  const y = Math.min(...slots.map((s) => s.y));
  const right = Math.max(...slots.map((s) => s.x + s.width));
  const bottom = Math.max(...slots.map((s) => s.y + s.height));
  return {
    width,
    height,
    slots,
    photos: { x, y, width: right - x, height: bottom - y },
    footer: { x: 0, y: bottom, width, height: height - bottom },
  };
}

/**
 * Re-lays any template out in another configuration, keeping its style:
 * `withLayout(classicWhite, '2x4')` gives a printable twin-strip sheet.
 */
export function withLayout(
  template: PhotostripTemplate,
  layoutType: LayoutType,
): PhotostripTemplate {
  if (layoutType === template.layoutType) return template;

  const layout = buildLayout(layoutType, template.frameStyle);
  const from = getPanelGeometry(template);
  const to = getPanelGeometry(layout);
  const widthRatio = to.width / from.width;
  const footerRatio = to.footer.height / from.footer.height;
  const fontRatio = Math.min(1.6, Math.max(1, footerRatio));

  const sourceSlots = template.textSlots.slice(0, template.textSlots.length / template.panels);
  const textSlots = Array.from({ length: layout.panels }, (_, p) =>
    sourceSlots.map((slot) => ({
      ...slot,
      x: Math.round(p * to.width + slot.x * widthRatio),
      y: Math.round(to.footer.y + (slot.y - from.footer.y) * footerRatio),
      maxWidth: Math.round(slot.maxWidth * widthRatio),
      fontSize: Math.round(slot.fontSize * fontRatio),
    })),
  ).flat();

  return { ...template, ...layout, id: `${template.id}-${layoutType}`, textSlots };
}
