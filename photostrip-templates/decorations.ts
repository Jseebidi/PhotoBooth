import type { Canvas2D, Decoration, PanelGeometry } from './types';

/** SVG path data centred on 0,0 with a radius of about 10 units. */
export const SHAPES = {
  sparkle: 'M0-10C1.2-3 3-1.2 10 0C3 1.2 1.2 3 0 10C-1.2 3-3 1.2-10 0C-3-1.2-1.2-3 0-10Z',
  star: 'M0-10L2.9-4L9.5-3.1L4.8 1.5L5.9 8.1L0 5L-5.9 8.1L-4.8 1.5L-9.5-3.1L-2.9-4Z',
  diamond: 'M0-10L6 0L0 10L-6 0Z',
  squiggle: 'M-18 0C-15-7-12-7-9 0S-3 7 0 0S6-7 9 0S15 7 18 0',
} as const;

const draw = (fn: (ctx: Canvas2D, g: PanelGeometry) => void): Decoration => ({
  type: 'draw',
  draw: fn,
});

/** Traces a rounded rectangle as the current path. */
export function roundedRect(
  ctx: Canvas2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function dot(ctx: Canvas2D, x: number, y: number, r: number, color: string): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function shape(
  ctx: Canvas2D,
  d: string,
  x: number,
  y: number,
  radius: number,
  paint: { fill?: string; stroke?: string; rotation?: number },
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(((paint.rotation ?? 0) * Math.PI) / 180);
  ctx.scale(radius / 10, radius / 10);
  const path = new Path2D(d);
  if (paint.fill) {
    ctx.fillStyle = paint.fill;
    ctx.fill(path);
  }
  if (paint.stroke) {
    ctx.strokeStyle = paint.stroke;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(path);
  }
  ctx.restore();
}

/** Line frame around the whole strip. */
export const insetFrame = (o: {
  inset: number;
  color: string;
  width: number;
  radius?: number;
}): Decoration =>
  draw((ctx, g) => {
    roundedRect(ctx, o.inset, o.inset, g.width - o.inset * 2, g.height - o.inset * 2, o.radius ?? 0);
    ctx.strokeStyle = o.color;
    ctx.lineWidth = o.width;
    ctx.stroke();
  });

/** Filled card inside the strip edge, leaving a border of the background colour. */
export const insetCard = (o: { inset: number; color: string; radius: number }): Decoration =>
  draw((ctx, g) => {
    roundedRect(ctx, o.inset, o.inset, g.width - o.inset * 2, g.height - o.inset * 2, o.radius);
    ctx.fillStyle = o.color;
    ctx.fill();
  });

/** Dots in the four corners of the strip. */
export const cornerDots = (o: { inset: number; radius: number; color: string }): Decoration =>
  draw((ctx, g) => {
    for (const x of [o.inset, g.width - o.inset]) {
      for (const y of [o.inset, g.height - o.inset]) dot(ctx, x, y, o.radius, o.color);
    }
  });

/** Film perforations down both edges, evenly spaced for any height. */
export const sprocketHoles = (o: { edge: number; color: string }): Decoration =>
  draw((ctx, g) => {
    const count = Math.round(g.height / 75);
    const pitch = g.height / count;
    const width = 34;
    const height = 46;
    ctx.fillStyle = o.color;
    for (let i = 0; i < count; i++) {
      const y = pitch * (i + 0.5) - height / 2;
      for (const x of [o.edge, g.width - o.edge - width]) {
        roundedRect(ctx, x, y, width, height, 9);
        ctx.fill();
      }
    }
  });

/** Short rule with a centre diamond, just under the photos. */
export const footerDivider = (o: { offset: number; length: number; color: string }): Decoration =>
  draw((ctx, g) => {
    const cx = g.width / 2;
    const y = g.footer.y + o.offset;
    ctx.strokeStyle = o.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - o.length / 2, y);
    ctx.lineTo(cx - 18, y);
    ctx.moveTo(cx + 18, y);
    ctx.lineTo(cx + o.length / 2, y);
    ctx.stroke();
    shape(ctx, SHAPES.diamond, cx, y, 9, { fill: o.color });
  });

/** Empty rounded bar filling the footer. */
export const labelBar = (o: {
  color: string;
  radius: number;
  topGap: number;
  bottomGap: number;
}): Decoration =>
  draw((ctx, g) => {
    const y = g.footer.y + o.topGap;
    roundedRect(ctx, g.photos.x, y, g.photos.width, g.height - o.bottomGap - y, o.radius);
    ctx.fillStyle = o.color;
    ctx.fill();
  });

/** Small constellation in the lower corners of the footer. */
export const footerStars = (o: { color: string; accent: string }): Decoration =>
  draw((ctx, g) => {
    const { y, height } = g.footer;
    for (const side of [1, -1]) {
      const at = (offset: number) => (side === 1 ? offset : g.width - offset);
      shape(ctx, SHAPES.sparkle, at(68), y + height * 0.36, 17, { fill: o.accent });
      shape(ctx, SHAPES.sparkle, at(98), y + height * 0.66, 9, { fill: o.color });
      dot(ctx, at(54), y + height * 0.62, 3, o.color);
      dot(ctx, at(106), y + height * 0.24, 2.5, o.color);
      dot(ctx, at(66), y + height * 0.8, 2.5, o.accent);
    }
  });

/** Stars, sparkles and squiggles in the gaps between photos and the footer corners. */
export const doodles = (o: { light: string; accent: string }): Decoration =>
  draw((ctx, g) => {
    const rows = [...new Set(g.slots.map((s) => s.y))].sort((a, b) => a - b);
    const rowHeight = g.slots[0]?.height ?? 0;
    const right = g.width;

    rows.forEach((y, i) => {
      const flip = i % 2 === 1;
      const at = (offset: number) => (flip ? right - offset : offset);
      shape(ctx, SHAPES.star, at(29), y + rowHeight * 0.24, 16, {
        fill: o.accent,
        rotation: flip ? 14 : -14,
      });
      shape(ctx, SHAPES.sparkle, at(right - 29), y + rowHeight * 0.7, 17, { fill: o.light });
      dot(ctx, at(right - 23), y + rowHeight * 0.82, 4, o.accent);

      const next = rows[i + 1];
      if (next === undefined) return;
      const gapY = (y + rowHeight + next) / 2;
      shape(ctx, SHAPES.squiggle, at(right * 0.72), gapY, 11, { stroke: o.light });
      shape(ctx, SHAPES.sparkle, at(right * 0.24), gapY, 12, { fill: o.light });
    });

    const { y, height } = g.footer;
    shape(ctx, SHAPES.star, 64, y + height * 0.7, 25, { stroke: o.light, rotation: -12 });
    shape(ctx, SHAPES.sparkle, 104, y + height * 0.86, 12, { fill: o.accent });
    shape(ctx, SHAPES.star, right - 62, y + height * 0.38, 23, { fill: o.accent, rotation: 12 });
    shape(ctx, SHAPES.sparkle, right - 98, y + height * 0.82, 16, { fill: o.light });
  });

/** Leafy sprig with berries in both lower corners. */
export const botanicalCorners = (o: {
  inset: number;
  leaf: string;
  leafAlt: string;
  berry: string;
}): Decoration =>
  draw((ctx, g) => {
    for (const side of [1, -1]) {
      ctx.save();
      ctx.translate(side === 1 ? o.inset : g.width - o.inset, g.height - o.inset);
      ctx.scale(side, 1);
      // One branch climbs the side edge, the other runs along the bottom.
      branch(ctx, -90, 128, o.leaf, o.leafAlt);
      branch(ctx, 0, 128, o.leafAlt, o.leaf);
      for (const [x, y, r] of [
        [14, -14, 9],
        [32, -10, 7],
        [12, -33, 7],
      ] as const) {
        dot(ctx, x, y, r, o.berry);
      }
      ctx.restore();
    }
  });

function branch(
  ctx: Canvas2D,
  angle: number,
  length: number,
  leaf: string,
  leafAlt: string,
): void {
  ctx.save();
  ctx.translate(12, -12);
  ctx.rotate((angle * Math.PI) / 180);
  ctx.strokeStyle = leaf;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length - 24, 0);
  ctx.stroke();
  const pairs = 4;
  for (let i = 1; i <= pairs; i++) {
    const x = (i / pairs) * (length - 30);
    const size = 30 - i * 3;
    for (const tilt of [-42, 42]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.rotate((tilt * Math.PI) / 180);
      ctx.fillStyle = tilt < 0 ? leaf : leafAlt;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(size / 2, -size * 0.36, size, 0);
      ctx.quadraticCurveTo(size / 2, size * 0.36, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
