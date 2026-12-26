/**
 * Photostrip template schema.
 * All coordinates are pixels at 300 PPI, origin top-left.
 */

/** columns x rows. `2x4` is a 4x6 sheet holding two identical 2x6 strips. */
export type LayoutType = '1x4' | '1x3' | '1x2' | '2x2' | '2x3' | '1x1' | '2x4';

export type FilterName = 'original' | 'bw' | 'vintage' | 'soft' | 'cool';

/** `crop` fills the slot and trims the overflow; `fit` shows the whole photo on a matte. */
export type PhotoMode = 'crop' | 'fit';

export interface Size {
  width: number;
  height: number;
}

export interface Rect extends Size {
  x: number;
  y: number;
}

export interface Margins {
  top: number;
  right: number;
  /** Height of the footer, i.e. everything below the last photo. */
  bottom: number;
  left: number;
}

export type BackgroundFill =
  | { type: 'solid'; color: string }
  | {
      type: 'gradient';
      /** Degrees; 0 = left to right, 90 = top to bottom. */
      angle: number;
      stops: ReadonlyArray<{ offset: number; color: string }>;
    };

export type Background = BackgroundFill & {
  /** Optional overlay. Deterministic, so repeated renders are identical. */
  texture?: { kind: 'paper' | 'dots'; color: string; opacity: number };
};

export interface FrameStyle {
  outerMargin: Margins;
  /** Distance between photo edges. Must be at least 2 x borderWidth. */
  photoGap: number;
  cornerRadius: number;
  borderColor: string;
  /** Drawn outside the photo slot, so it never covers the photo. */
  borderWidth: number;
  /** Matte behind `fit` photos, and the placeholder for missing photos. */
  photoBackground: string;
}

export interface PhotoSlot extends Rect {
  /** Which entry of the `images` array goes here. Twin strips reuse indexes. */
  photoIndex: number;
  /** Degrees clockwise around the slot centre. */
  rotation?: number;
  /** Defaults to `crop`. */
  mode?: PhotoMode;
}

/** Measurements handed to decorations, relative to the strip being decorated. */
export interface PanelGeometry extends Size {
  slots: ReadonlyArray<PhotoSlot>;
  /** Bounding box of all photo slots. */
  photos: Rect;
  /** Full-width area below the photos. */
  footer: Rect;
}

export type Anchor = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/** Decorations are painted above the background and below the photos. */
export type Decoration =
  | {
      type: 'path';
      /** SVG path data, drawn around its own 0,0 origin. */
      d: string;
      /** Offset inward from `anchor` (default `top-left`). */
      x: number;
      y: number;
      anchor?: Anchor;
      scale?: number;
      rotation?: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
    }
  | {
      type: 'draw';
      draw: (ctx: Canvas2D, geometry: PanelGeometry) => void;
    };

export type TextSlotId = 'title' | 'date';

export interface TextSlot {
  id: TextSlotId;
  /** Horizontal anchor; its meaning follows `align`. */
  x: number;
  /** Vertical middle of the line. */
  y: number;
  /** Longer text is shrunk to fit this width. */
  maxWidth: number;
  align: 'left' | 'center' | 'right';
  fontFamily: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  /** Blank in every built-in template. */
  defaultText: string;
}

export interface PhotostripTemplate {
  id: string;
  name: string;
  layoutType: LayoutType;
  /** Distinct photos to capture (4 for twin strips, which have 8 slots). */
  photoCount: number;
  canvasSize: Size;
  /** Identical side-by-side strips on this canvas: 2 for `2x4`, otherwise 1. */
  panels: 1 | 2;
  background: Background;
  frameStyle: FrameStyle;
  photoSlots: PhotoSlot[];
  decorations: Decoration[];
  textSlots: TextSlot[];
  suggestedFilter: FilterName;
}

export type Canvas2D = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export type PhotoSource =
  | HTMLImageElement
  | HTMLVideoElement
  | HTMLCanvasElement
  | ImageBitmap
  | OffscreenCanvas;

export interface RenderOptions {
  /** Output scale; 1 = 300 PPI, 0.35 suits on-screen previews. Default 1. */
  scale?: number;
  /** User text. Slots without text draw nothing. */
  text?: Partial<Record<TextSlotId, string>>;
  /** Per-slot style or position changes, e.g. `{ title: { color: '#c00' } }`. */
  textOverrides?: Partial<Record<TextSlotId, Partial<Omit<TextSlot, 'id'>>>>;
  /** `suggested` uses the template's own suggestion. Default `original`. */
  filter?: FilterName | 'suggested';
  /** Overrides every slot's own mode. */
  photoMode?: PhotoMode;
}
