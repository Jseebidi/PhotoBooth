import { roundedRect } from './decorations';
import { getPanelGeometry } from './layouts';
import type {
  Background,
  Canvas2D,
  Decoration,
  FilterName,
  PanelGeometry,
  PhotoMode,
  PhotoSlot,
  PhotoSource,
  PhotostripTemplate,
  RenderOptions,
  Size,
  TextSlot,
} from './types';

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * Draws a template at the context's current origin. The canvas must already be
 * `canvasSize * scale` pixels; `renderToCanvas` handles that for you.
 * Missing or not-yet-loaded images leave a plain placeholder.
 */
export function renderPhotostrip(
  ctx: Canvas2D,
  template: PhotostripTemplate,
  images: ReadonlyArray<PhotoSource | null | undefined>,
  options: RenderOptions = {},
): void {
  const { scale = 1, text = {}, textOverrides = {}, photoMode } = options;
  const filter =
    options.filter === 'suggested' ? template.suggestedFilter : (options.filter ?? 'original');

  ctx.save();
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  for (let p = 0; p < template.panels; p++) {
    const geometry = getPanelGeometry(template, p);
    ctx.save();
    ctx.translate(p * geometry.width, 0);
    ctx.beginPath();
    ctx.rect(0, 0, geometry.width, geometry.height);
    ctx.clip();
    drawBackground(ctx, template.background, geometry);
    for (const decoration of template.decorations) {
      ctx.save();
      drawDecoration(ctx, decoration, geometry);
      ctx.restore();
    }
    ctx.restore();
  }

  for (const slot of template.photoSlots) {
    const mode = photoMode ?? slot.mode ?? 'crop';
    drawPhoto(ctx, template, slot, images[slot.photoIndex], mode, filter, scale);
  }

  for (const slot of template.textSlots) {
    const value = (text[slot.id] ?? slot.defaultText).trim();
    if (value) drawText(ctx, { ...slot, ...textOverrides[slot.id] }, value);
  }
  ctx.restore();
}

/** Sizes the canvas for the template and renders into it. */
export function renderToCanvas(
  canvas: HTMLCanvasElement,
  template: PhotostripTemplate,
  images: ReadonlyArray<PhotoSource | null | undefined>,
  options: RenderOptions = {},
): void {
  const { scale = 1 } = options;
  canvas.width = Math.round(template.canvasSize.width * scale);
  canvas.height = Math.round(template.canvasSize.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available');
  renderPhotostrip(ctx, template, images, options);
}

/** Canvas text does not wait for web fonts: await this before rendering captions. */
export async function loadTemplateFonts(template: PhotostripTemplate): Promise<void> {
  await Promise.all(template.textSlots.map((slot) => document.fonts.load(fontOf(slot))));
}

function drawBackground(ctx: Canvas2D, background: Background, { width, height }: Size): void {
  if (background.type === 'solid') {
    ctx.fillStyle = background.color;
  } else {
    const angle = toRadians(background.angle);
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    // Half-length that makes the end stops land exactly on the corners.
    const half = (Math.abs(width * dx) + Math.abs(height * dy)) / 2;
    const gradient = ctx.createLinearGradient(
      width / 2 - dx * half,
      height / 2 - dy * half,
      width / 2 + dx * half,
      height / 2 + dy * half,
    );
    for (const { offset, color } of background.stops) gradient.addColorStop(offset, color);
    ctx.fillStyle = gradient;
  }
  ctx.fillRect(0, 0, width, height);

  const { texture } = background;
  if (!texture) return;
  ctx.save();
  ctx.globalAlpha = texture.opacity;
  ctx.fillStyle = texture.color;
  if (texture.kind === 'dots') {
    ctx.beginPath();
    for (let y = 15; y < height; y += 30) {
      for (let x = 15; x < width; x += 30) {
        ctx.moveTo(x + 3, y);
        ctx.arc(x, y, 3, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  } else {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const specks = Math.round((width * height) / 700);
    for (let i = 0; i < specks; i++) {
      const size = 1 + random() * 2;
      ctx.fillRect(random() * width, random() * height, size * (1 + random()), size);
    }
  }
  ctx.restore();
}

function drawDecoration(ctx: Canvas2D, decoration: Decoration, geometry: PanelGeometry): void {
  if (decoration.type === 'draw') {
    decoration.draw(ctx, geometry);
    return;
  }
  const { anchor = 'top-left', x, y, scale = 1, rotation = 0, strokeWidth = 2 } = decoration;
  ctx.translate(
    anchor.endsWith('right') ? geometry.width - x : x,
    anchor.startsWith('bottom') ? geometry.height - y : y,
  );
  ctx.rotate(toRadians(rotation));
  ctx.scale(scale, scale);
  const path = new Path2D(decoration.d);
  if (decoration.fill) {
    ctx.fillStyle = decoration.fill;
    ctx.fill(path);
  }
  if (decoration.stroke) {
    ctx.strokeStyle = decoration.stroke;
    ctx.lineWidth = strokeWidth / scale;
    ctx.stroke(path);
  }
}

function drawPhoto(
  ctx: Canvas2D,
  template: PhotostripTemplate,
  slot: PhotoSlot,
  image: PhotoSource | null | undefined,
  mode: PhotoMode,
  filter: FilterName,
  scale: number,
): void {
  const { width, height } = slot;
  const { borderWidth, borderColor, cornerRadius, photoBackground } = template.frameStyle;

  ctx.save();
  ctx.translate(slot.x + width / 2, slot.y + height / 2);
  ctx.rotate(toRadians(slot.rotation ?? 0));
  ctx.translate(-width / 2, -height / 2);

  if (borderWidth > 0) {
    const outerRadius = cornerRadius > 0 ? cornerRadius + borderWidth : 0;
    roundedRect(
      ctx,
      -borderWidth,
      -borderWidth,
      width + borderWidth * 2,
      height + borderWidth * 2,
      outerRadius,
    );
    ctx.fillStyle = borderColor;
    ctx.fill();
  }

  roundedRect(ctx, 0, 0, width, height, cornerRadius);
  ctx.clip();
  ctx.fillStyle = photoBackground;
  ctx.fillRect(0, 0, width, height);

  const size = image ? sourceSize(image) : null;
  if (image && size && size.width > 0 && size.height > 0) {
    const ratios = [width / size.width, height / size.height] as const;
    const ratio = mode === 'crop' ? Math.max(...ratios) : Math.min(...ratios);
    // Visible part of the source, and where it lands in the slot.
    const sw = Math.min(size.width, width / ratio);
    const sh = Math.min(size.height, height / ratio);
    const sx = (size.width - sw) / 2;
    const sy = (size.height - sh) / 2;
    const dw = sw * ratio;
    const dh = sh * ratio;
    const dx = (width - dw) / 2;
    const dy = (height - dh) / 2;

    if (filter === 'original') {
      ctx.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
    } else {
      const filtered = filterPhoto(image, [sx, sy, sw, sh], dw * scale, dh * scale, filter);
      ctx.drawImage(filtered, dx, dy, dw, dh);
    }
  }
  ctx.restore();
}

function sourceSize(image: PhotoSource): Size {
  if ('videoWidth' in image) return { width: image.videoWidth, height: image.videoHeight };
  if ('naturalWidth' in image) return { width: image.naturalWidth, height: image.naturalHeight };
  return { width: image.width, height: image.height };
}

/** Rows are R, G, B outputs: [r, g, b, offset]. */
type ColorMatrix = readonly [
  number, number, number, number,
  number, number, number, number,
  number, number, number, number,
];

const FILTERS: Record<Exclude<FilterName, 'original'>, ColorMatrix> = {
  bw: [0.32, 0.64, 0.13, -12, 0.32, 0.64, 0.13, -12, 0.32, 0.64, 0.13, -12],
  vintage: [0.78, 0.2, 0.05, 14, 0.12, 0.76, 0.05, 10, 0.1, 0.18, 0.56, 14],
  soft: [0.86, 0.06, 0.02, 24, 0.04, 0.86, 0.03, 21, 0.04, 0.08, 0.82, 23],
  cool: [0.9, 0.03, 0.02, -2, 0.02, 0.95, 0.04, 2, 0.02, 0.06, 1.0, 12],
};

/**
 * Works on pixels because `ctx.filter` is not available in every browser.
 * Like canvas export, it throws a SecurityError for cross-origin images without CORS.
 */
function filterPhoto(
  image: PhotoSource,
  [sx, sy, sw, sh]: readonly [number, number, number, number],
  width: number,
  height: number,
  filter: Exclude<FilterName, 'original'>,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D canvas is not available');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const { data } = pixels;
  const m = FILTERS[filter];
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]!;
    const g = data[i + 1]!;
    const b = data[i + 2]!;
    data[i] = m[0] * r + m[1] * g + m[2] * b + m[3];
    data[i + 1] = m[4] * r + m[5] * g + m[6] * b + m[7];
    data[i + 2] = m[8] * r + m[9] * g + m[10] * b + m[11];
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

function fontOf(slot: TextSlot, size = slot.fontSize): string {
  return `${slot.fontWeight ?? 400} ${size}px ${slot.fontFamily}`;
}

function drawText(ctx: Canvas2D, slot: TextSlot, value: string): void {
  ctx.save();
  ctx.font = fontOf(slot);
  const measured = ctx.measureText(value).width;
  if (measured > slot.maxWidth) {
    ctx.font = fontOf(slot, (slot.fontSize * slot.maxWidth) / measured);
  }
  ctx.fillStyle = slot.color;
  ctx.textAlign = slot.align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, slot.x, slot.y);
  ctx.restore();
}
