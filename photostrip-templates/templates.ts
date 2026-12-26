import {
  botanicalCorners,
  cornerDots,
  doodles,
  footerDivider,
  footerStars,
  insetCard,
  insetFrame,
  labelBar,
  sprocketHoles,
} from './decorations';
import { buildLayout, getPanelGeometry } from './layouts';
import type { FrameStyle, PhotostripTemplate, TextSlot } from './types';

type TextStyle = Pick<TextSlot, 'fontFamily' | 'fontSize' | 'color' | 'maxWidth'> &
  Partial<Pick<TextSlot, 'fontWeight'>>;

interface StripSpec
  extends Pick<
    PhotostripTemplate,
    'id' | 'name' | 'background' | 'decorations' | 'suggestedFilter'
  > {
  frameStyle: FrameStyle;
  title: TextStyle;
  date: TextStyle;
  /** Vertical text centres as fractions of the footer height. */
  textAt?: { title: number; date: number };
}

/** Builds a 600 x 1800 `1x4` strip; slots and text positions follow from the margins. */
function defineStrip(spec: StripSpec): PhotostripTemplate {
  const { title, date, textAt = { title: 0.42, date: 0.74 }, ...rest } = spec;
  const layout = buildLayout('1x4', spec.frameStyle);
  const { footer, width } = getPanelGeometry(layout);
  const textSlot = (id: TextSlot['id'], style: TextStyle): TextSlot => ({
    id,
    x: width / 2,
    y: Math.round(footer.y + footer.height * textAt[id]),
    align: 'center',
    defaultText: '',
    ...style,
  });
  return { ...rest, ...layout, textSlots: [textSlot('title', title), textSlot('date', date)] };
}

/** Slots: x 36, 528 x 384, y 36 / 438 / 840 / 1242. Footer from y 1626. */
export const classicWhite = defineStrip({
  id: 'classic-white',
  name: 'Classic White',
  background: { type: 'solid', color: '#ffffff' },
  frameStyle: {
    outerMargin: { top: 36, right: 36, bottom: 174, left: 36 },
    photoGap: 18,
    cornerRadius: 0,
    borderColor: '#d9d9d6',
    borderWidth: 2,
    photoBackground: '#efefed',
  },
  decorations: [insetFrame({ inset: 16, color: '#e4e4e1', width: 2 })],
  title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 50, color: '#222222', maxWidth: 500 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: '#777777', maxWidth: 400 },
  suggestedFilter: 'original',
});

/** Slots: x 84, 432 x 378, y 48 / 450 / 852 / 1254. Footer from y 1632. */
export const filmMinimal = defineStrip({
  id: 'film-minimal',
  name: 'Film Minimal',
  background: { type: 'solid', color: '#141414' },
  frameStyle: {
    outerMargin: { top: 48, right: 84, bottom: 168, left: 84 },
    photoGap: 24,
    cornerRadius: 6,
    borderColor: '#2e2e2e',
    borderWidth: 2,
    photoBackground: '#2a2a2a',
  },
  decorations: [sprocketHoles({ edge: 24, color: '#f3f0e8' })],
  title: { fontFamily: "'JetBrains Mono', 'Courier New', monospace", fontSize: 38, color: '#f3f0e8', maxWidth: 420 },
  date: { fontFamily: "'JetBrains Mono', 'Courier New', monospace", fontSize: 24, color: '#e0a94a', maxWidth: 420 },
  suggestedFilter: 'bw',
});

/** Slots: x 48, 504 x 366, y 60 / 450 / 840 / 1230. Footer from y 1596. */
export const midnightNavy = defineStrip({
  id: 'midnight-navy',
  name: 'Midnight Navy',
  background: {
    type: 'gradient',
    angle: 90,
    stops: [
      { offset: 0, color: '#0c1631' },
      { offset: 1, color: '#18284f' },
    ],
  },
  frameStyle: {
    outerMargin: { top: 60, right: 48, bottom: 204, left: 48 },
    photoGap: 24,
    cornerRadius: 4,
    borderColor: '#8fa0c8',
    borderWidth: 2,
    photoBackground: '#22335f',
  },
  decorations: [
    insetFrame({ inset: 22, color: '#8fa0c8', width: 2 }),
    footerStars({ color: '#c9d4f0', accent: '#f0d48a' }),
  ],
  title: { fontFamily: "'Great Vibes', 'Brush Script MT', cursive", fontSize: 64, color: '#f5f1e4', maxWidth: 350 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: '#c9d4f0', maxWidth: 350 },
  suggestedFilter: 'cool',
});

/** Slots: x 54, 492 x 360, y 66 / 450 / 834 / 1218. Footer from y 1578. */
export const creamCelebration = defineStrip({
  id: 'cream-celebration',
  name: 'Cream Celebration',
  background: {
    type: 'solid',
    color: '#f8efdc',
    texture: { kind: 'paper', color: '#a98a55', opacity: 0.16 },
  },
  frameStyle: {
    outerMargin: { top: 66, right: 54, bottom: 222, left: 54 },
    photoGap: 24,
    cornerRadius: 28,
    borderColor: '#fffaf0',
    borderWidth: 5,
    photoBackground: '#eadfc6',
  },
  decorations: [
    insetFrame({ inset: 20, color: '#c6a566', width: 3, radius: 34 }),
    insetFrame({ inset: 30, color: '#dcc698', width: 1.5, radius: 26 }),
    cornerDots({ inset: 45, radius: 4, color: '#c6a566' }),
    footerDivider({ offset: 34, length: 220, color: '#c6a566' }),
  ],
  title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 50, color: '#6b4f22', maxWidth: 440 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: '#94773f', maxWidth: 380 },
  textAt: { title: 0.45, date: 0.7 },
  suggestedFilter: 'vintage',
});

/** Slots: x 60, 480 x 348, y 60 / 450 / 840 / 1230. Footer from y 1578. */
export const playfulPurple = defineStrip({
  id: 'playful-purple',
  name: 'Playful Purple',
  background: {
    type: 'gradient',
    angle: 90,
    stops: [
      { offset: 0, color: '#b795f5' },
      { offset: 1, color: '#8f63e6' },
    ],
  },
  frameStyle: {
    outerMargin: { top: 60, right: 60, bottom: 222, left: 60 },
    photoGap: 42,
    cornerRadius: 18,
    borderColor: '#ffffff',
    borderWidth: 6,
    photoBackground: '#d9c8fa',
  },
  decorations: [doodles({ light: '#ffffff', accent: '#ffe27a' })],
  title: { fontFamily: "'Pacifico', 'Comic Sans MS', cursive", fontSize: 50, color: '#ffffff', maxWidth: 340 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 26, fontWeight: 500, color: '#ffffff', maxWidth: 320 },
  suggestedFilter: 'original',
});

/** Slots: x 42, 516 x 373, y 42 / 433 / 824 / 1215. Footer from y 1588. */
export const pastelPinkCard = defineStrip({
  id: 'pastel-pink-card',
  name: 'Pastel Pink Card',
  background: { type: 'solid', color: '#fbd3de' },
  frameStyle: {
    outerMargin: { top: 42, right: 42, bottom: 212, left: 42 },
    photoGap: 18,
    cornerRadius: 26,
    borderColor: '#fff5f8',
    borderWidth: 4,
    photoBackground: '#f3bccb',
  },
  decorations: [labelBar({ color: '#fff5f8', radius: 26, topGap: 22, bottomGap: 42 })],
  title: { fontFamily: "'Pacifico', 'Comic Sans MS', cursive", fontSize: 44, color: '#c2577a', maxWidth: 450 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: '#b0627c', maxWidth: 400 },
  textAt: { title: 0.38, date: 0.65 },
  suggestedFilter: 'soft',
});

/** Slots: x 54, 492 x 339, y 54 / 441 / 828 / 1215. Footer from y 1554. */
export const freshLime = defineStrip({
  id: 'fresh-lime',
  name: 'Fresh Lime',
  background: { type: 'solid', color: '#b5e61d' },
  frameStyle: {
    outerMargin: { top: 54, right: 54, bottom: 246, left: 54 },
    photoGap: 48,
    cornerRadius: 4,
    borderColor: '#ffffff',
    borderWidth: 14,
    photoBackground: '#e3f3ae',
  },
  decorations: [],
  title: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 54, fontWeight: 700, color: '#24380a', maxWidth: 490 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 26, fontWeight: 500, color: '#3d5a12', maxWidth: 400 },
  textAt: { title: 0.46, date: 0.72 },
  suggestedFilter: 'original',
});

/** Slots: x 54, 492 x 357, y 54 / 435 / 816 / 1197. Footer from y 1554. */
export const seasonalEvergreen = defineStrip({
  id: 'seasonal-evergreen',
  name: 'Seasonal Evergreen',
  background: { type: 'solid', color: '#1c4030' },
  frameStyle: {
    outerMargin: { top: 54, right: 54, bottom: 246, left: 54 },
    photoGap: 24,
    cornerRadius: 6,
    borderColor: '#1c4030',
    borderWidth: 3,
    photoBackground: '#d9dcc6',
  },
  decorations: [
    insetCard({ inset: 24, color: '#f7f1e1', radius: 10 }),
    insetFrame({ inset: 33, color: '#b9b58f', width: 1.5, radius: 5 }),
    botanicalCorners({ inset: 38, leaf: '#2f6145', leafAlt: '#6f9468', berry: '#b3352f' }),
  ],
  title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 48, color: '#1c4030', maxWidth: 400 },
  date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: '#5c6b4c', maxWidth: 240 },
  textAt: { title: 0.3, date: 0.52 },
  suggestedFilter: 'vintage',
});

export const PHOTOSTRIP_TEMPLATES: readonly PhotostripTemplate[] = [
  classicWhite,
  filmMinimal,
  midnightNavy,
  creamCelebration,
  playfulPurple,
  pastelPinkCard,
  freshLime,
  seasonalEvergreen,
];

export function getTemplate(id: string): PhotostripTemplate | undefined {
  return PHOTOSTRIP_TEMPLATES.find((template) => template.id === id);
}
