// GENERATED from photostrip-templates/ - do not edit. The rebuild command is in README.md.
var PhotostripLibrary = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // photostrip-templates/index.ts
  var index_exports = {};
  __export(index_exports, {
    INSTANT_4X4_8: () => INSTANT_4X4_8,
    LAYOUT_TYPES: () => LAYOUT_TYPES,
    PHOTOSTRIP_TEMPLATES: () => PHOTOSTRIP_TEMPLATES,
    SHAPES: () => SHAPES,
    SHEET_4X6: () => SHEET_4X6,
    STRIP_2X6: () => STRIP_2X6,
    botanicalCorners: () => botanicalCorners,
    buildLayout: () => buildLayout,
    classicWhite: () => classicWhite,
    cornerDots: () => cornerDots,
    creamCelebration: () => creamCelebration,
    doodles: () => doodles,
    filmMinimal: () => filmMinimal,
    footerDivider: () => footerDivider,
    footerStars: () => footerStars,
    freshLime: () => freshLime,
    getPanelGeometry: () => getPanelGeometry,
    getTemplate: () => getTemplate,
    insetCard: () => insetCard,
    insetFrame: () => insetFrame,
    labelBar: () => labelBar,
    loadTemplateFonts: () => loadTemplateFonts,
    midnightNavy: () => midnightNavy,
    pastelPinkCard: () => pastelPinkCard,
    playfulPurple: () => playfulPurple,
    renderPhotostrip: () => renderPhotostrip,
    renderToCanvas: () => renderToCanvas,
    roundedRect: () => roundedRect,
    seasonalEvergreen: () => seasonalEvergreen,
    sprocketHoles: () => sprocketHoles,
    withLayout: () => withLayout
  });

  // photostrip-templates/layouts.ts
  var STRIP_2X6 = { width: 600, height: 1800 };
  var SHEET_4X6 = { width: 1200, height: 1800 };
  var INSTANT_4X4_8 = { width: 1200, height: 1440 };
  var PORTRAIT_RATIO = 1.15;
  var INSTANT_MIN_MARGIN = 72;
  var GRIDS = {
    "1x4": { columns: 1, rows: 4, panel: STRIP_2X6, panels: 1 },
    "1x3": { columns: 1, rows: 3, panel: STRIP_2X6, panels: 1 },
    "1x2": { columns: 1, rows: 2, panel: STRIP_2X6, panels: 1 },
    "2x2": { columns: 2, rows: 2, panel: STRIP_2X6, panels: 1 },
    "2x3": { columns: 2, rows: 3, panel: SHEET_4X6, panels: 1 },
    "1x1": { columns: 1, rows: 1, panel: INSTANT_4X4_8, panels: 1 },
    "2x4": { columns: 1, rows: 4, panel: STRIP_2X6, panels: 2 }
  };
  var LAYOUT_TYPES = Object.keys(GRIDS);
  function buildLayout(layoutType, frame) {
    const { columns, rows, panel, panels } = GRIDS[layoutType];
    const { photoGap: gap, borderWidth, outerMargin } = frame;
    let { top, left, right } = outerMargin;
    let slotWidth;
    let slotHeight;
    if (layoutType === "1x1") {
      top = left = right = Math.max(INSTANT_MIN_MARGIN, left, right);
      slotWidth = slotHeight = panel.width - left - right;
    } else {
      slotWidth = Math.floor((panel.width - left - right - gap * (columns - 1)) / columns);
      slotHeight = Math.floor(
        (panel.height - top - outerMargin.bottom - gap * (rows - 1)) / rows
      );
      if (layoutType === "1x3") {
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
    const photoSlots = [];
    for (let p = 0; p < panels; p++) {
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          photoSlots.push({
            x: p * panel.width + left + column * (slotWidth + gap),
            y: top + row * (slotHeight + gap),
            width: slotWidth,
            height: slotHeight,
            photoIndex: row * columns + column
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
      frameStyle: { ...frame, outerMargin: { top, right, bottom, left } }
    };
  }
  function getPanelGeometry(template, panelIndex = 0) {
    const width = template.canvasSize.width / template.panels;
    const height = template.canvasSize.height;
    const perPanel = template.photoSlots.length / template.panels;
    const slots = template.photoSlots.slice(panelIndex * perPanel, (panelIndex + 1) * perPanel).map((slot) => ({ ...slot, x: slot.x - panelIndex * width }));
    const x = Math.min(...slots.map((s) => s.x));
    const y = Math.min(...slots.map((s) => s.y));
    const right = Math.max(...slots.map((s) => s.x + s.width));
    const bottom = Math.max(...slots.map((s) => s.y + s.height));
    return {
      width,
      height,
      slots,
      photos: { x, y, width: right - x, height: bottom - y },
      footer: { x: 0, y: bottom, width, height: height - bottom }
    };
  }
  function withLayout(template, layoutType) {
    if (layoutType === template.layoutType) return template;
    const layout = buildLayout(layoutType, template.frameStyle);
    const from = getPanelGeometry(template);
    const to = getPanelGeometry(layout);
    const widthRatio = to.width / from.width;
    const footerRatio = to.footer.height / from.footer.height;
    const fontRatio = Math.min(1.6, Math.max(1, footerRatio));
    const sourceSlots = template.textSlots.slice(0, template.textSlots.length / template.panels);
    const textSlots = Array.from(
      { length: layout.panels },
      (_, p) => sourceSlots.map((slot) => ({
        ...slot,
        x: Math.round(p * to.width + slot.x * widthRatio),
        y: Math.round(to.footer.y + (slot.y - from.footer.y) * footerRatio),
        maxWidth: Math.round(slot.maxWidth * widthRatio),
        fontSize: Math.round(slot.fontSize * fontRatio)
      }))
    ).flat();
    return { ...template, ...layout, id: `${template.id}-${layoutType}`, textSlots };
  }

  // photostrip-templates/decorations.ts
  var SHAPES = {
    sparkle: "M0-10C1.2-3 3-1.2 10 0C3 1.2 1.2 3 0 10C-1.2 3-3 1.2-10 0C-3-1.2-1.2-3 0-10Z",
    star: "M0-10L2.9-4L9.5-3.1L4.8 1.5L5.9 8.1L0 5L-5.9 8.1L-4.8 1.5L-9.5-3.1L-2.9-4Z",
    diamond: "M0-10L6 0L0 10L-6 0Z",
    squiggle: "M-18 0C-15-7-12-7-9 0S-3 7 0 0S6-7 9 0S15 7 18 0"
  };
  var draw = (fn) => ({
    type: "draw",
    draw: fn
  });
  function roundedRect(ctx, x, y, width, height, radius) {
    const r = Math.max(0, Math.min(radius, width / 2, height / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }
  function dot(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function shape(ctx, d, x, y, radius, paint) {
    var _a;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(((_a = paint.rotation) != null ? _a : 0) * Math.PI / 180);
    ctx.scale(radius / 10, radius / 10);
    const path = new Path2D(d);
    if (paint.fill) {
      ctx.fillStyle = paint.fill;
      ctx.fill(path);
    }
    if (paint.stroke) {
      ctx.strokeStyle = paint.stroke;
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(path);
    }
    ctx.restore();
  }
  var insetFrame = (o) => draw((ctx, g) => {
    var _a;
    roundedRect(ctx, o.inset, o.inset, g.width - o.inset * 2, g.height - o.inset * 2, (_a = o.radius) != null ? _a : 0);
    ctx.strokeStyle = o.color;
    ctx.lineWidth = o.width;
    ctx.stroke();
  });
  var insetCard = (o) => draw((ctx, g) => {
    roundedRect(ctx, o.inset, o.inset, g.width - o.inset * 2, g.height - o.inset * 2, o.radius);
    ctx.fillStyle = o.color;
    ctx.fill();
  });
  var cornerDots = (o) => draw((ctx, g) => {
    for (const x of [o.inset, g.width - o.inset]) {
      for (const y of [o.inset, g.height - o.inset]) dot(ctx, x, y, o.radius, o.color);
    }
  });
  var sprocketHoles = (o) => draw((ctx, g) => {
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
  var footerDivider = (o) => draw((ctx, g) => {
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
  var labelBar = (o) => draw((ctx, g) => {
    const y = g.footer.y + o.topGap;
    roundedRect(ctx, g.photos.x, y, g.photos.width, g.height - o.bottomGap - y, o.radius);
    ctx.fillStyle = o.color;
    ctx.fill();
  });
  var footerStars = (o) => draw((ctx, g) => {
    const { y, height } = g.footer;
    for (const side of [1, -1]) {
      const at = (offset) => side === 1 ? offset : g.width - offset;
      shape(ctx, SHAPES.sparkle, at(68), y + height * 0.36, 17, { fill: o.accent });
      shape(ctx, SHAPES.sparkle, at(98), y + height * 0.66, 9, { fill: o.color });
      dot(ctx, at(54), y + height * 0.62, 3, o.color);
      dot(ctx, at(106), y + height * 0.24, 2.5, o.color);
      dot(ctx, at(66), y + height * 0.8, 2.5, o.accent);
    }
  });
  var doodles = (o) => draw((ctx, g) => {
    var _a, _b;
    const rows = [...new Set(g.slots.map((s) => s.y))].sort((a, b) => a - b);
    const rowHeight = (_b = (_a = g.slots[0]) == null ? void 0 : _a.height) != null ? _b : 0;
    const right = g.width;
    rows.forEach((y2, i) => {
      const flip = i % 2 === 1;
      const at = (offset) => flip ? right - offset : offset;
      shape(ctx, SHAPES.star, at(29), y2 + rowHeight * 0.24, 16, {
        fill: o.accent,
        rotation: flip ? 14 : -14
      });
      shape(ctx, SHAPES.sparkle, at(right - 29), y2 + rowHeight * 0.7, 17, { fill: o.light });
      dot(ctx, at(right - 23), y2 + rowHeight * 0.82, 4, o.accent);
      const next = rows[i + 1];
      if (next === void 0) return;
      const gapY = (y2 + rowHeight + next) / 2;
      shape(ctx, SHAPES.squiggle, at(right * 0.72), gapY, 11, { stroke: o.light });
      shape(ctx, SHAPES.sparkle, at(right * 0.24), gapY, 12, { fill: o.light });
    });
    const { y, height } = g.footer;
    shape(ctx, SHAPES.star, 64, y + height * 0.7, 25, { stroke: o.light, rotation: -12 });
    shape(ctx, SHAPES.sparkle, 104, y + height * 0.86, 12, { fill: o.accent });
    shape(ctx, SHAPES.star, right - 62, y + height * 0.38, 23, { fill: o.accent, rotation: 12 });
    shape(ctx, SHAPES.sparkle, right - 98, y + height * 0.82, 16, { fill: o.light });
  });
  var botanicalCorners = (o) => draw((ctx, g) => {
    for (const side of [1, -1]) {
      ctx.save();
      ctx.translate(side === 1 ? o.inset : g.width - o.inset, g.height - o.inset);
      ctx.scale(side, 1);
      branch(ctx, -90, 128, o.leaf, o.leafAlt);
      branch(ctx, 0, 128, o.leafAlt, o.leaf);
      for (const [x, y, r] of [
        [14, -14, 9],
        [32, -10, 7],
        [12, -33, 7]
      ]) {
        dot(ctx, x, y, r, o.berry);
      }
      ctx.restore();
    }
  });
  function branch(ctx, angle, length, leaf, leafAlt) {
    ctx.save();
    ctx.translate(12, -12);
    ctx.rotate(angle * Math.PI / 180);
    ctx.strokeStyle = leaf;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length - 24, 0);
    ctx.stroke();
    const pairs = 4;
    for (let i = 1; i <= pairs; i++) {
      const x = i / pairs * (length - 30);
      const size = 30 - i * 3;
      for (const tilt of [-42, 42]) {
        ctx.save();
        ctx.translate(x, 0);
        ctx.rotate(tilt * Math.PI / 180);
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

  // photostrip-templates/templates.ts
  function defineStrip(spec) {
    const { title, date, textAt = { title: 0.42, date: 0.74 }, ...rest } = spec;
    const layout = buildLayout("1x4", spec.frameStyle);
    const { footer, width } = getPanelGeometry(layout);
    const textSlot = (id, style) => ({
      id,
      x: width / 2,
      y: Math.round(footer.y + footer.height * textAt[id]),
      align: "center",
      defaultText: "",
      ...style
    });
    return { ...rest, ...layout, textSlots: [textSlot("title", title), textSlot("date", date)] };
  }
  var classicWhite = defineStrip({
    id: "classic-white",
    name: "Classic White",
    background: { type: "solid", color: "#ffffff" },
    frameStyle: {
      outerMargin: { top: 36, right: 36, bottom: 174, left: 36 },
      photoGap: 18,
      cornerRadius: 0,
      borderColor: "#d9d9d6",
      borderWidth: 2,
      photoBackground: "#efefed"
    },
    decorations: [insetFrame({ inset: 16, color: "#e4e4e1", width: 2 })],
    title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 50, color: "#222222", maxWidth: 500 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: "#777777", maxWidth: 400 },
    suggestedFilter: "original"
  });
  var filmMinimal = defineStrip({
    id: "film-minimal",
    name: "Film Minimal",
    background: { type: "solid", color: "#141414" },
    frameStyle: {
      outerMargin: { top: 48, right: 84, bottom: 168, left: 84 },
      photoGap: 24,
      cornerRadius: 6,
      borderColor: "#2e2e2e",
      borderWidth: 2,
      photoBackground: "#2a2a2a"
    },
    decorations: [sprocketHoles({ edge: 24, color: "#f3f0e8" })],
    title: { fontFamily: "'JetBrains Mono', 'Courier New', monospace", fontSize: 38, color: "#f3f0e8", maxWidth: 420 },
    date: { fontFamily: "'JetBrains Mono', 'Courier New', monospace", fontSize: 24, color: "#e0a94a", maxWidth: 420 },
    suggestedFilter: "bw"
  });
  var midnightNavy = defineStrip({
    id: "midnight-navy",
    name: "Midnight Navy",
    background: {
      type: "gradient",
      angle: 90,
      stops: [
        { offset: 0, color: "#0c1631" },
        { offset: 1, color: "#18284f" }
      ]
    },
    frameStyle: {
      outerMargin: { top: 60, right: 48, bottom: 204, left: 48 },
      photoGap: 24,
      cornerRadius: 4,
      borderColor: "#8fa0c8",
      borderWidth: 2,
      photoBackground: "#22335f"
    },
    decorations: [
      insetFrame({ inset: 22, color: "#8fa0c8", width: 2 }),
      footerStars({ color: "#c9d4f0", accent: "#f0d48a" })
    ],
    title: { fontFamily: "'Great Vibes', 'Brush Script MT', cursive", fontSize: 64, color: "#f5f1e4", maxWidth: 350 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: "#c9d4f0", maxWidth: 350 },
    suggestedFilter: "cool"
  });
  var creamCelebration = defineStrip({
    id: "cream-celebration",
    name: "Cream Celebration",
    background: {
      type: "solid",
      color: "#f8efdc",
      texture: { kind: "paper", color: "#a98a55", opacity: 0.16 }
    },
    frameStyle: {
      outerMargin: { top: 66, right: 54, bottom: 222, left: 54 },
      photoGap: 24,
      cornerRadius: 28,
      borderColor: "#fffaf0",
      borderWidth: 5,
      photoBackground: "#eadfc6"
    },
    decorations: [
      insetFrame({ inset: 20, color: "#c6a566", width: 3, radius: 34 }),
      insetFrame({ inset: 30, color: "#dcc698", width: 1.5, radius: 26 }),
      cornerDots({ inset: 45, radius: 4, color: "#c6a566" }),
      footerDivider({ offset: 34, length: 220, color: "#c6a566" })
    ],
    title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 50, color: "#6b4f22", maxWidth: 440 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: "#94773f", maxWidth: 380 },
    textAt: { title: 0.45, date: 0.7 },
    suggestedFilter: "vintage"
  });
  var playfulPurple = defineStrip({
    id: "playful-purple",
    name: "Playful Purple",
    background: {
      type: "gradient",
      angle: 90,
      stops: [
        { offset: 0, color: "#b795f5" },
        { offset: 1, color: "#8f63e6" }
      ]
    },
    frameStyle: {
      outerMargin: { top: 60, right: 60, bottom: 222, left: 60 },
      photoGap: 42,
      cornerRadius: 18,
      borderColor: "#ffffff",
      borderWidth: 6,
      photoBackground: "#d9c8fa"
    },
    decorations: [doodles({ light: "#ffffff", accent: "#ffe27a" })],
    title: { fontFamily: "'Pacifico', 'Comic Sans MS', cursive", fontSize: 50, color: "#ffffff", maxWidth: 340 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 26, fontWeight: 500, color: "#ffffff", maxWidth: 320 },
    suggestedFilter: "original"
  });
  var pastelPinkCard = defineStrip({
    id: "pastel-pink-card",
    name: "Pastel Pink Card",
    background: { type: "solid", color: "#fbd3de" },
    frameStyle: {
      outerMargin: { top: 42, right: 42, bottom: 212, left: 42 },
      photoGap: 18,
      cornerRadius: 26,
      borderColor: "#fff5f8",
      borderWidth: 4,
      photoBackground: "#f3bccb"
    },
    decorations: [labelBar({ color: "#fff5f8", radius: 26, topGap: 22, bottomGap: 42 })],
    title: { fontFamily: "'Pacifico', 'Comic Sans MS', cursive", fontSize: 44, color: "#c2577a", maxWidth: 450 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: "#b0627c", maxWidth: 400 },
    textAt: { title: 0.38, date: 0.65 },
    suggestedFilter: "soft"
  });
  var freshLime = defineStrip({
    id: "fresh-lime",
    name: "Fresh Lime",
    background: { type: "solid", color: "#b5e61d" },
    frameStyle: {
      outerMargin: { top: 54, right: 54, bottom: 246, left: 54 },
      photoGap: 48,
      cornerRadius: 4,
      borderColor: "#ffffff",
      borderWidth: 14,
      photoBackground: "#e3f3ae"
    },
    decorations: [],
    title: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 54, fontWeight: 700, color: "#24380a", maxWidth: 490 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 26, fontWeight: 500, color: "#3d5a12", maxWidth: 400 },
    textAt: { title: 0.46, date: 0.72 },
    suggestedFilter: "original"
  });
  var seasonalEvergreen = defineStrip({
    id: "seasonal-evergreen",
    name: "Seasonal Evergreen",
    background: { type: "solid", color: "#1c4030" },
    frameStyle: {
      outerMargin: { top: 54, right: 54, bottom: 246, left: 54 },
      photoGap: 24,
      cornerRadius: 6,
      borderColor: "#1c4030",
      borderWidth: 3,
      photoBackground: "#d9dcc6"
    },
    decorations: [
      insetCard({ inset: 24, color: "#f7f1e1", radius: 10 }),
      insetFrame({ inset: 33, color: "#b9b58f", width: 1.5, radius: 5 }),
      botanicalCorners({ inset: 38, leaf: "#2f6145", leafAlt: "#6f9468", berry: "#b3352f" })
    ],
    title: { fontFamily: "'Playfair Display', Georgia, serif", fontSize: 48, color: "#1c4030", maxWidth: 400 },
    date: { fontFamily: "'Space Grotesk', Arial, sans-serif", fontSize: 24, color: "#5c6b4c", maxWidth: 240 },
    textAt: { title: 0.3, date: 0.52 },
    suggestedFilter: "vintage"
  });
  var PHOTOSTRIP_TEMPLATES = [
    classicWhite,
    filmMinimal,
    midnightNavy,
    creamCelebration,
    playfulPurple,
    pastelPinkCard,
    freshLime,
    seasonalEvergreen
  ];
  function getTemplate(id) {
    return PHOTOSTRIP_TEMPLATES.find((template) => template.id === id);
  }

  // photostrip-templates/renderer.ts
  var toRadians = (degrees) => degrees * Math.PI / 180;
  function renderPhotostrip(ctx, template, images, options = {}) {
    var _a, _b, _c;
    const { scale = 1, text = {}, textOverrides = {}, photoMode } = options;
    const filter = options.filter === "suggested" ? template.suggestedFilter : (_a = options.filter) != null ? _a : "original";
    ctx.save();
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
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
      const mode = (_b = photoMode != null ? photoMode : slot.mode) != null ? _b : "crop";
      drawPhoto(ctx, template, slot, images[slot.photoIndex], mode, filter, scale);
    }
    for (const slot of template.textSlots) {
      const value = ((_c = text[slot.id]) != null ? _c : slot.defaultText).trim();
      if (value) drawText(ctx, { ...slot, ...textOverrides[slot.id] }, value);
    }
    ctx.restore();
  }
  function renderToCanvas(canvas, template, images, options = {}) {
    const { scale = 1 } = options;
    canvas.width = Math.round(template.canvasSize.width * scale);
    canvas.height = Math.round(template.canvasSize.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas is not available");
    renderPhotostrip(ctx, template, images, options);
  }
  async function loadTemplateFonts(template) {
    await Promise.all(template.textSlots.map((slot) => document.fonts.load(fontOf(slot))));
  }
  function drawBackground(ctx, background, { width, height }) {
    if (background.type === "solid") {
      ctx.fillStyle = background.color;
    } else {
      const angle = toRadians(background.angle);
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const half = (Math.abs(width * dx) + Math.abs(height * dy)) / 2;
      const gradient = ctx.createLinearGradient(
        width / 2 - dx * half,
        height / 2 - dy * half,
        width / 2 + dx * half,
        height / 2 + dy * half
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
    if (texture.kind === "dots") {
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
      const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const specks = Math.round(width * height / 700);
      for (let i = 0; i < specks; i++) {
        const size = 1 + random() * 2;
        ctx.fillRect(random() * width, random() * height, size * (1 + random()), size);
      }
    }
    ctx.restore();
  }
  function drawDecoration(ctx, decoration, geometry) {
    if (decoration.type === "draw") {
      decoration.draw(ctx, geometry);
      return;
    }
    const { anchor = "top-left", x, y, scale = 1, rotation = 0, strokeWidth = 2 } = decoration;
    ctx.translate(
      anchor.endsWith("right") ? geometry.width - x : x,
      anchor.startsWith("bottom") ? geometry.height - y : y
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
  function drawPhoto(ctx, template, slot, image, mode, filter, scale) {
    var _a;
    const { width, height } = slot;
    const { borderWidth, borderColor, cornerRadius, photoBackground } = template.frameStyle;
    ctx.save();
    ctx.translate(slot.x + width / 2, slot.y + height / 2);
    ctx.rotate(toRadians((_a = slot.rotation) != null ? _a : 0));
    ctx.translate(-width / 2, -height / 2);
    if (borderWidth > 0) {
      const outerRadius = cornerRadius > 0 ? cornerRadius + borderWidth : 0;
      roundedRect(
        ctx,
        -borderWidth,
        -borderWidth,
        width + borderWidth * 2,
        height + borderWidth * 2,
        outerRadius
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
      const ratios = [width / size.width, height / size.height];
      const ratio = mode === "crop" ? Math.max(...ratios) : Math.min(...ratios);
      const sw = Math.min(size.width, width / ratio);
      const sh = Math.min(size.height, height / ratio);
      const sx = (size.width - sw) / 2;
      const sy = (size.height - sh) / 2;
      const dw = sw * ratio;
      const dh = sh * ratio;
      const dx = (width - dw) / 2;
      const dy = (height - dh) / 2;
      if (filter === "original") {
        ctx.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
      } else {
        const filtered = filterPhoto(image, [sx, sy, sw, sh], dw * scale, dh * scale, filter);
        ctx.drawImage(filtered, dx, dy, dw, dh);
      }
    }
    ctx.restore();
  }
  function sourceSize(image) {
    if ("videoWidth" in image) return { width: image.videoWidth, height: image.videoHeight };
    if ("naturalWidth" in image) return { width: image.naturalWidth, height: image.naturalHeight };
    return { width: image.width, height: image.height };
  }
  var FILTERS = {
    bw: [0.32, 0.64, 0.13, -12, 0.32, 0.64, 0.13, -12, 0.32, 0.64, 0.13, -12],
    vintage: [0.78, 0.2, 0.05, 14, 0.12, 0.76, 0.05, 10, 0.1, 0.18, 0.56, 14],
    soft: [0.86, 0.06, 0.02, 24, 0.04, 0.86, 0.03, 21, 0.04, 0.08, 0.82, 23],
    cool: [0.9, 0.03, 0.02, -2, 0.02, 0.95, 0.04, 2, 0.02, 0.06, 1, 12]
  };
  function filterPhoto(image, [sx, sy, sw, sh], width, height, filter) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("2D canvas is not available");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = pixels;
    const m = FILTERS[filter];
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      data[i] = m[0] * r + m[1] * g + m[2] * b + m[3];
      data[i + 1] = m[4] * r + m[5] * g + m[6] * b + m[7];
      data[i + 2] = m[8] * r + m[9] * g + m[10] * b + m[11];
    }
    ctx.putImageData(pixels, 0, 0);
    return canvas;
  }
  function fontOf(slot, size = slot.fontSize) {
    var _a;
    return `${(_a = slot.fontWeight) != null ? _a : 400} ${size}px ${slot.fontFamily}`;
  }
  function drawText(ctx, slot, value) {
    ctx.save();
    ctx.font = fontOf(slot);
    const measured = ctx.measureText(value).width;
    if (measured > slot.maxWidth) {
      ctx.font = fontOf(slot, slot.fontSize * slot.maxWidth / measured);
    }
    ctx.fillStyle = slot.color;
    ctx.textAlign = slot.align;
    ctx.textBaseline = "middle";
    ctx.fillText(value, slot.x, slot.y);
    ctx.restore();
  }
  return __toCommonJS(index_exports);
})();
