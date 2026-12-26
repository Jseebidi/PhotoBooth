/**
 * PRISM//BOOTH — 300 DPI Photostrip Template Engine
 * Single 2x6 Strip: 600x1800 px | Dual 4x6 Print: 1200x1800 px
 */

window.BoothTemplates = (function () {
  // Compiled from photostrip-templates/ (see the header of js/photostrip-library.js)
  const Library = window.PhotostripLibrary;

  const STRIP_W = 600;
  const STRIP_H = 1800;

  const Y2K_PRESETS = [
    { id: "pink-gingham", name: "Pink Gingham", bg: "#ff9ebb", swatchA: "#ff85ad", swatchB: "#ffeaf2" },
    { id: "retro-wave", name: "Retro Wave", bg: "#0e747a", swatchA: "#0e747a", swatchB: "#e8a838" },
    { id: "geo-blocks", name: "Geo Blocks", bg: "#1c3266", swatchA: "#1c3266", swatchB: "#f26b38" },
    { id: "warped-checker", name: "Warped Checker", bg: "#e63946", swatchA: "#e63946", swatchB: "#fff2e6" },
  ];

  const CINEMA_PRESETS = [
    { id: "navy-cinema", name: "Navy Classic", bg: "#254673", border: "#fcf6ea", text: "#7a2323" },
    { id: "burgundy-cinema", name: "Burgundy Velvet", bg: "#5c1224", border: "#fdf4e7", text: "#5c1224" },
    { id: "emerald-cinema", name: "Emerald", bg: "#1e4d3b", border: "#fcf7ec", text: "#1e4d3b" },
    { id: "obsidian-cinema", name: "Noir Gold", bg: "#18191d", border: "#faf6ed", text: "#18191d" },
  ];

  const ARCHIVE_PRESETS = [
    { id: "forest-archive", name: "Forest Green", bg: "#396148", border: "#f5f2dc", text: "#f4b6c8" },
    { id: "espresso-archive", name: "Espresso Brown", bg: "#4a3222", border: "#b8d8eb", text: "#b8d8eb" },
    { id: "navy-archive", name: "Deep Navy", bg: "#1c2d4a", border: "#f5f2dc", text: "#ffd6e0" },
    { id: "plum-archive", name: "Plum Wine", bg: "#4b1f38", border: "#f5f2dc", text: "#f8c8dc" },
  ];

  const RECEIPT_PRESETS = [
    { id: "thermal-white", name: "Thermal Paper", bg: "#f9f8f3", border: "#ffffff", text: "#1c1c1e" },
    { id: "receipt-cream", name: "Warm Cream", bg: "#f4ebd8", border: "#fffdf7", text: "#2e241b" },
    { id: "receipt-mint", name: "Mint Slip", bg: "#e4f2eb", border: "#ffffff", text: "#193326" },
    { id: "receipt-noir", name: "Dark Receipt", bg: "#18191d", border: "#25272d", text: "#f2efe6" },
  ];

  const FILM_PRESETS = [
    { id: "black-film", name: "Black Film", bg: "#111214", border: "#f2efe6", text: "#f6b93b" },
    { id: "warm-sepia", name: "Warm Sepia", bg: "#2b1d14", border: "#ebd9be", text: "#f0c987" },
    { id: "cyanotype", name: "Cyanotype", bg: "#112f54", border: "#d6e8f8", text: "#ffffff" },
    { id: "scene-slate", name: "Scene Slate", bg: "#1e2024", border: "#e2e4e9", text: "#ffffff" },
  ];

  const KOREAN_PRESETS = [
    { id: "bubble-pink", name: "Bubble Pink", bg: "#ffd6e4", border: "#ffffff", text: "#d13f6e" },
    { id: "soft-lilac", name: "Soft Lilac", bg: "#e5daf7", border: "#ffffff", text: "#5c438a" },
    { id: "sky-pastel", name: "Sky Pastel", bg: "#d4ebff", border: "#ffffff", text: "#2c5f94" },
    { id: "butter-cream", name: "Butter Cream", bg: "#fff3c4", border: "#ffffff", text: "#8a6814" },
    { id: "sage-mist", name: "Sage Mist", bg: "#dceadd", border: "#ffffff", text: "#365c3b" },
  ];

  const CHROME_PRESETS = [
    { id: "ice-chrome", name: "Ice Chrome", bg: "#e1e9f2", border: "#ffffff", text: "#2c3d59" },
    { id: "pink-chrome", name: "Pink Chrome", bg: "#f7dce8", border: "#ffffff", text: "#7a2c50" },
    { id: "cyber-plum", name: "Neon Plum", bg: "#261233", border: "#ff4db8", text: "#ffe6f5" },
    { id: "acid-silver", name: "Acid Silver", bg: "#17181c", border: "#c7d1db", text: "#d9e8ff" },
  ];

  const BOARDING_PRESETS = [
    { id: "denim-pass", name: "Denim Pass", bg: "#2e4d7a", border: "#fbf9f4", text: "#1c2d4a" },
    { id: "cream-airmail", name: "Airmail Card", bg: "#faf5ea", border: "#ffffff", text: "#b82d2d" },
    { id: "concert-stub", name: "Concert Stub", bg: "#f7b279", border: "#fff6eb", text: "#2b1d12" },
    { id: "mint-tag", name: "Mint Tag", bg: "#cbe8d6", border: "#fbfdf9", text: "#1f4733" },
  ];

  const LIGHTS_PRESETS = [
    { id: "starry-navy", name: "Starry Navy", bg: "#121f3d", border: "#fffdf8", text: "#ffe7a3" },
    { id: "burgundy-glow", name: "Burgundy Glow", bg: "#4a1222", border: "#fffaf2", text: "#ffd8a8" },
    { id: "forest-pine", name: "Forest Pine", bg: "#1a3b2c", border: "#fbf8f1", text: "#ffe6a3" },
    { id: "warm-cream-lights", name: "Warm Cream", bg: "#f5efe2", border: "#ffffff", text: "#3d2e1e" },
  ];

  const STICKER_LIST = [
    { id: "sparkles", label: "✨ Sparkles" },
    { id: "smiley", label: "☺ Smiley" },
    { id: "vinyl", label: "💿 Vinyl" },
    { id: "lightning", label: "⚡ Bolt" },
    { id: "daisy", label: "🌼 Daisy" },
    { id: "mushroom", label: "🍄 Shroom" },
    { id: "bubble", label: "💬 Tag" },
    { id: "heart", label: "❤ Heart" },
  ];

  function getLibraryTemplate(templateId) {
    return Library ? Library.getTemplate(templateId) : undefined;
  }

  /** Editor starting values for a library template, or null for the other templates. */
  function getLibraryDefaults(templateId) {
    const tpl = getLibraryTemplate(templateId);
    if (!tpl) return null;
    const title = tpl.textSlots.find((slot) => slot.id === "title");
    const fonts = title.fontFamily.split(",").map((name) => name.trim());
    return {
      presetId: tpl.id,
      bgColor: tpl.background.type === "solid" ? tpl.background.color : tpl.background.stops[0].color,
      borderColor: tpl.frameStyle.borderColor,
      textColor: title.color,
      // Same "'Name', generic" form as the font picker options
      fontFamily: `${fonts[0]}, ${fonts[fonts.length - 1]}`,
      fxBold: (title.fontWeight || 400) >= 600,
      fxOutline: false,
      fxCurved: false,
    };
  }

  function getPresetsForTemplate(templateId) {
    const lib = getLibraryDefaults(templateId);
    if (lib) return [{ id: templateId, name: "Original", bg: lib.bgColor, border: lib.borderColor, text: lib.textColor }];
    if (templateId === "vintage-cinema") return CINEMA_PRESETS;
    if (templateId === "archive-ticket") return ARCHIVE_PRESETS;
    if (templateId === "receipt-note") return RECEIPT_PRESETS;
    if (templateId === "black-film") return FILM_PRESETS;
    if (templateId === "korean-4cut") return KOREAN_PRESETS;
    if (templateId === "y2k-chrome") return CHROME_PRESETS;
    if (templateId === "boarding-pass") return BOARDING_PRESETS;
    if (templateId === "holiday-lights") return LIGHTS_PRESETS;
    return Y2K_PRESETS;
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  // Per-render slot options (blankEmptySlots, onSlot, photoCache), set by renderTemplate
  let slotOptions = {};

  /** Tells the caller where a photo slot landed, including any rotation. */
  function reportSlot(ctx, index, x, y, w, h, radius) {
    slotOptions.onSlot?.({ index, x, y, w, h, radius, matrix: ctx.getTransform() });
  }

  /**
   * Draws a photo through the film pipeline. With options.photoCache (a Map),
   * each filtered photo is kept so repeat renders skip the per-pixel work.
   */
  function drawFilmPhoto(ctx, source, rect, filmStock, useGrain, useLeak) {
    const cache = slotOptions.photoCache;
    if (!cache) {
      window.BoothRenderer.drawFilteredPhoto(ctx, source, rect, filmStock, useGrain, useLeak);
      return;
    }

    const w = Math.max(1, Math.round(rect.w));
    const h = Math.max(1, Math.round(rect.h));
    const key = [filmStock.id, w, h, useGrain, useLeak].join("|");
    if (!cache.has(source)) cache.set(source, new Map());
    const versions = cache.get(source);
    let filtered = versions.get(key);
    if (!filtered) {
      filtered = document.createElement("canvas");
      filtered.width = w;
      filtered.height = h;
      window.BoothRenderer.drawFilteredPhoto(
        filtered.getContext("2d"),
        source,
        { x: 0, y: 0, w, h },
        filmStock,
        useGrain,
        useLeak
      );
      versions.set(key, filtered);
    }
    ctx.drawImage(filtered, rect.x, rect.y, rect.w, rect.h);
  }

  function drawPhotoSlot(ctx, source, x, y, w, h, radius, filmStock, useGrain, useLeak, slotNum) {
    reportSlot(ctx, slotNum - 1, x, y, w, h, radius);
    if (!source && slotOptions.blankEmptySlots) return;

    ctx.save();
    drawRoundedRectPath(ctx, x, y, w, h, radius);
    ctx.clip();

    if (source) {
      drawFilmPhoto(ctx, source, { x, y, w, h }, filmStock, useGrain, useLeak);
    } else {
      ctx.fillStyle = "#1d1f26";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.font = "700 42px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`0${slotNum}`, x + w / 2, y + h / 2);
    }
    ctx.restore();
  }

  function drawStyledText(ctx, text, cx, cy, options) {
    const {
      font = "'Shrikhand', cursive",
      size = 56,
      color = "#ffffff",
      outlineColor = "#2c1810",
      bold = true,
      outline = true,
      curved = false,
      tilt = 0,
      archRadius = 380,
      maxWidth = 520,
    } = options;

    if (!text) return;
    const weight = bold ? "700" : "400";
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (curved) {
      const chars = Array.from(text);
      const widths = chars.map((ch) => ctx.measureText(ch).width);
      const totalW = widths.reduce((a, b) => a + b, 0);
      const scaleFit = totalW > maxWidth ? maxWidth / totalW : 1;
      const effSize = Math.round(size * scaleFit);
      ctx.font = `${weight} ${effSize}px ${font}`;
      const scaledWidths = chars.map((ch) => ctx.measureText(ch).width);
      const scaledTotal = scaledWidths.reduce((a, b) => a + b, 0);

      const totalAngle = scaledTotal / archRadius;
      let angle = -totalAngle / 2;

      ctx.translate(cx, cy + archRadius);
      for (let i = 0; i < chars.length; i++) {
        const cw = scaledWidths[i];
        const charAngle = cw / archRadius;
        const midAngle = angle + charAngle / 2;
        ctx.save();
        ctx.rotate(midAngle);
        ctx.translate(0, -archRadius);
        if (outline) {
          ctx.lineWidth = Math.max(4, effSize * 0.14);
          ctx.lineJoin = "round";
          ctx.strokeStyle = outlineColor;
          ctx.strokeText(chars[i], 0, 0);
        }
        ctx.fillStyle = color;
        ctx.fillText(chars[i], 0, 0);
        ctx.restore();
        angle += charAngle;
      }
    } else {
      ctx.translate(cx, cy);
      if (tilt) ctx.rotate(tilt);
      if (outline) {
        ctx.lineWidth = Math.max(4, size * 0.14);
        ctx.lineJoin = "round";
        ctx.strokeStyle = outlineColor;
        ctx.strokeText(text, 0, 0, maxWidth);
      }
      ctx.fillStyle = color;
      ctx.fillText(text, 0, 0, maxWidth);
    }

    ctx.restore();
  }

  // =========================================================================
  // Template 1: Retro / Y2K Sticker Strip (4-Photo Vertical)
  // =========================================================================

  function drawY2KBackground(ctx, presetId, baseBg) {
    ctx.save();
    if (presetId === "retro-wave") {
      ctx.fillStyle = "#0e747a";
      ctx.fillRect(0, 0, STRIP_W, STRIP_H);
      const stripes = ["#e8a838", "#d95d39", "#f4e1c1", "#0e747a"];
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = stripes[i % stripes.length];
        ctx.beginPath();
        const baseY = 120 + i * 290;
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= STRIP_W; x += 20) {
          ctx.lineTo(x, baseY + Math.sin(x * 0.015 + i) * 55);
        }
        ctx.lineTo(STRIP_W, baseY + 180);
        for (let x = STRIP_W; x >= 0; x -= 20) {
          ctx.lineTo(x, baseY + 140 + Math.sin(x * 0.015 + i) * 55);
        }
        ctx.closePath();
        ctx.fill();
      }
    } else if (presetId === "geo-blocks") {
      ctx.fillStyle = "#1c3266";
      ctx.fillRect(0, 0, STRIP_W, STRIP_H);
      const palette = ["#f26b38", "#f8e5b8", "#3d6cb9", "#1c3266"];
      for (let y = -120; y < STRIP_H + 180; y += 220) {
        ctx.fillStyle = palette[Math.abs(Math.floor(y / 220)) % palette.length];
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(STRIP_W, y + 110);
        ctx.lineTo(STRIP_W, y + 230);
        ctx.lineTo(0, y + 120);
        ctx.closePath();
        ctx.fill();
      }
    } else if (presetId === "warped-checker") {
      ctx.fillStyle = "#fff2e6";
      ctx.fillRect(0, 0, STRIP_W, STRIP_H);
      ctx.fillStyle = "#e63946";
      const cols = 7;
      const rows = 22;
      const cw = STRIP_W / cols;
      const ch = STRIP_H / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((r + c) % 2 === 0) {
            const waveX = Math.sin(r * 0.45) * 14;
            const waveY = Math.cos(c * 0.55) * 10;
            ctx.fillRect(c * cw + waveX, r * ch + waveY, cw + 2, ch + 2);
          }
        }
      }
    } else {
      // Pink Gingham Checkerboard
      ctx.fillStyle = "#ffeaf2";
      ctx.fillRect(0, 0, STRIP_W, STRIP_H);
      const size = 46;
      ctx.fillStyle = baseBg || "#ff9ebb";
      for (let x = 0; x < STRIP_W; x += size * 2) {
        ctx.globalAlpha = 0.45;
        ctx.fillRect(x, 0, size, STRIP_H);
      }
      for (let y = 0; y < STRIP_H; y += size * 2) {
        ctx.globalAlpha = 0.45;
        ctx.fillRect(0, y, STRIP_W, size);
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawY2KSticker(ctx, id, x, y, bubbleTag) {
    ctx.save();
    ctx.translate(x, y);
    if (id === "sparkles") {
      ctx.fillStyle = "#ffe66d";
      ctx.strokeStyle = "#22162b";
      ctx.lineWidth = 3;
      const draw4Star = (ox, oy, r) => {
        ctx.beginPath();
        ctx.moveTo(ox, oy - r);
        ctx.quadraticCurveTo(ox, oy, ox + r, oy);
        ctx.quadraticCurveTo(ox, oy, ox, oy + r);
        ctx.quadraticCurveTo(ox, oy, ox - r, oy);
        ctx.quadraticCurveTo(ox, oy, ox, oy - r);
        ctx.fill();
        ctx.stroke();
      };
      draw4Star(0, 0, 26);
      draw4Star(28, -22, 13);
    } else if (id === "smiley") {
      ctx.fillStyle = "#ffd166";
      ctx.strokeStyle = "#18191d";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#18191d";
      ctx.beginPath();
      ctx.arc(-9, -7, 3.8, 0, Math.PI * 2);
      ctx.arc(9, -7, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 2, 15, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (id === "vinyl") {
      ctx.fillStyle = "#18191d";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ff4d6d";
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === "lightning") {
      ctx.fillStyle = "#ffe600";
      ctx.strokeStyle = "#18191d";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(6, -30);
      ctx.lineTo(-16, 4);
      ctx.lineTo(0, 4);
      ctx.lineTo(-8, 30);
      ctx.lineTo(18, -4);
      ctx.lineTo(2, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (id === "daisy") {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#18191d";
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 4);
        ctx.beginPath();
        ctx.ellipse(0, -18, 8, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#ffb703";
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (id === "mushroom") {
      ctx.fillStyle = "#fff3e0";
      ctx.strokeStyle = "#18191d";
      ctx.lineWidth = 3;
      ctx.fillRect(-9, 2, 18, 22);
      ctx.strokeRect(-9, 2, 18, 22);
      ctx.fillStyle = "#e63946";
      ctx.beginPath();
      ctx.arc(0, 4, 24, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-8, -8, 4.5, 0, Math.PI * 2);
      ctx.arc(9, -6, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === "bubble") {
      const label = (bubbleTag || "").trim().toUpperCase();
      if (!label) {
        ctx.restore();
        return;
      }
      ctx.rotate(-0.12);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#18191d";
      ctx.lineWidth = 3.5;
      drawRoundedRectPath(ctx, -64, -22, 128, 42, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#2046ff";
      ctx.font = "700 20px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 0, 0, 114);
    } else if (id === "heart") {
      ctx.fillStyle = "#ff4d6d";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.bezierCurveTo(-30, 0, -28, -24, 0, -8);
      ctx.bezierCurveTo(28, -24, 30, 0, 0, 20);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderY2KStrip(ctx, cfg) {
    drawY2KBackground(ctx, cfg.presetId, cfg.bgColor);

    const slotW = 464;
    const slotH = 316;
    const startX = (STRIP_W - slotW) / 2;
    const startY = 82;
    const gap = 34;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      // Outer white/custom border
      ctx.fillStyle = cfg.borderColor || "#ffffff";
      drawRoundedRectPath(ctx, startX - 14, sy - 14, slotW + 28, slotH + 28, 18);
      ctx.fill();

      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, startX, sy, slotW, slotH, 10, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
    }

    // Edge Stickers
    const stickerSpots = [
      { id: "sparkles", x: 58, y: 74 },
      { id: "bubble", x: 500, y: 84 },
      { id: "smiley", x: 64, y: 430 },
      { id: "vinyl", x: 540, y: 760 },
      { id: "lightning", x: 536, y: 460 },
      { id: "daisy", x: 62, y: 1120 },
      { id: "mushroom", x: 534, y: 1125 },
      { id: "heart", x: 525, y: 1455 },
    ];

    for (const sp of stickerSpots) {
      if (cfg.stickers[sp.id]) {
        drawY2KSticker(ctx, sp.id, sp.x, sp.y, cfg.bubbleTag);
      }
    }

    // Editable Bottom Title (blank when empty)
    const y2kTitle = (cfg.title || "").trim();
    if (y2kTitle) {
      drawStyledText(ctx, y2kTitle, STRIP_W / 2, 1645, {
        font: cfg.fontFamily,
        size: 66,
        color: cfg.textColor || "#ffffff",
        outlineColor: "#24142c",
        bold: cfg.fxBold,
        outline: cfg.fxOutline,
        curved: cfg.fxCurved,
        tilt: cfg.fxCurved ? 0 : -0.04,
        archRadius: 340,
        maxWidth: 520,
      });
    }
  }

  // =========================================================================
  // Template 2: Vintage Cinema Ticket Strip (4-Photo)
  // =========================================================================

  function buildTicketPath(ctx, x, y, w, h, cornerR, toothR) {
    ctx.beginPath();
    ctx.moveTo(x + cornerR, y);
    ctx.lineTo(x + w - cornerR, y);
    ctx.arc(x + w, y, cornerR, Math.PI, Math.PI * 0.5, true);

    // Right scalloped edge
    for (let py = y + cornerR + toothR; py < y + h - cornerR - toothR; py += toothR * 2.5) {
      ctx.lineTo(x + w, py - toothR);
      ctx.arc(x + w, py, toothR, -Math.PI / 2, Math.PI / 2, true);
    }
    ctx.lineTo(x + w, y + h - cornerR);
    ctx.arc(x + w, y + h, cornerR, -Math.PI / 2, Math.PI, true);

    ctx.lineTo(x + cornerR, y + h);
    ctx.arc(x, y + h, cornerR, 0, -Math.PI / 2, true);

    // Left scalloped edge
    for (let py = y + h - cornerR - toothR; py > y + cornerR + toothR; py -= toothR * 2.5) {
      ctx.lineTo(x, py + toothR);
      ctx.arc(x, py, toothR, Math.PI / 2, -Math.PI / 2, true);
    }
    ctx.lineTo(x, y + cornerR);
    ctx.arc(x, y, cornerR, Math.PI / 2, 0, true);
    ctx.closePath();
  }

  function renderCinemaTicket(ctx, cfg) {
    const outerBg = cfg.bgColor || "#254673";
    const cardBg = cfg.borderColor || "#fcf6ea";
    const ink = cfg.textColor || "#7a2323";

    ctx.fillStyle = outerBg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Ticket Silhouette
    ctx.save();
    buildTicketPath(ctx, 34, 34, STRIP_W - 68, STRIP_H - 68, 28, 9);
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.restore();

    // Inner double-line border
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(56, 56, STRIP_W - 112, STRIP_H - 112);
    ctx.lineWidth = 1;
    ctx.strokeRect(63, 63, STRIP_W - 126, STRIP_H - 126);

    // Header: Script Title + Stars (blank when empty)
    const cinemaTitle = (cfg.title || "").trim();
    if (cinemaTitle) {
      drawStyledText(ctx, cinemaTitle, STRIP_W / 2, 114, {
        font: cfg.fontFamily && cfg.fontFamily.includes("Vibes") ? cfg.fontFamily : "'Great Vibes', cursive",
        size: 56,
        color: ink,
        outline: false,
        bold: false,
        curved: false,
        maxWidth: 440,
      });
    }

    // Row of 5 decorative stars
    ctx.fillStyle = outerBg;
    ctx.font = "700 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("★   ★   ★   ★   ★", STRIP_W / 2, 154);

    // 3-Column Metadata Table (clean blank cells if inputs are empty)
    const tableY = 172;
    const tableH = 74;
    const tableX = 76;
    const tableW = STRIP_W - 152;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(tableX, tableY, tableW, tableH);

    const col1W = tableW * 0.46;
    const col2W = tableW * 0.27;
    ctx.beginPath();
    ctx.moveTo(tableX + col1W, tableY);
    ctx.lineTo(tableX + col1W, tableY + tableH);
    ctx.moveTo(tableX + col1W + col2W, tableY);
    ctx.lineTo(tableX + col1W + col2W, tableY + tableH);
    ctx.stroke();

    // Col 1: Date & Time
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    const dateTxt = (cfg.date || "").trim();
    const timeTxt = (cfg.time || "").trim();
    if (dateTxt) {
      ctx.font = "600 17px 'Playfair Display', serif";
      ctx.fillText(dateTxt, tableX + col1W / 2, tableY + 24, col1W - 14);
    }
    if (timeTxt) {
      ctx.font = "700 24px 'Fraunces', serif";
      ctx.fillText(timeTxt, tableX + col1W / 2, tableY + 54, col1W - 14);
    }

    // Col 2: ROW
    const rowTxt = (cfg.row || "").trim();
    if (rowTxt) {
      ctx.font = "700 14px 'JetBrains Mono', monospace";
      ctx.fillText("ROW", tableX + col1W + col2W / 2, tableY + 22);
      ctx.font = "900 32px 'Fraunces', serif";
      ctx.fillText(rowTxt, tableX + col1W + col2W / 2, tableY + 54);
    }

    // Col 3: SEAT / CODE
    const seatRaw = (cfg.seat || "").trim();
    if (seatRaw) {
      const seatParts = seatRaw.split(/\s+/);
      const seatTop = seatParts.length > 1 ? seatParts[0] : "SEAT";
      const seatBot = seatParts.length > 1 ? seatParts.slice(1).join(" ") : seatParts[0];
      ctx.font = "700 14px 'JetBrains Mono', monospace";
      ctx.fillText(seatTop, tableX + col1W + col2W + (tableW - col1W - col2W) / 2, tableY + 22);
      ctx.font = "900 32px 'Fraunces', serif";
      ctx.fillText(seatBot, tableX + col1W + col2W + (tableW - col1W - col2W) / 2, tableY + 54);
    }

    // 4 Photo Slots
    const slotW = 436;
    const slotH = 296;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 264;
    const gap = 18;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 4, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(slotX, sy, slotW, slotH);
    }

    // Footer Divider Tagline
    const divY = 1528;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(76, divY - 16);
    ctx.lineTo(STRIP_W - 76, divY - 16);
    ctx.moveTo(76, divY + 16);
    ctx.lineTo(STRIP_W - 76, divY + 16);
    ctx.stroke();

    const taglineTxt = (cfg.tagline || "").trim();
    if (taglineTxt) {
      ctx.fillStyle = ink;
      ctx.font = "700 15px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(taglineTxt, STRIP_W / 2, divY, STRIP_W - 160);
    }

    // Arched Bold Retro Brand Name
    const brandTxt = (cfg.brand || "").trim();
    if (brandTxt) {
      drawStyledText(ctx, brandTxt, STRIP_W / 2, 1620, {
        font: cfg.fontFamily || "'Shrikhand', cursive",
        size: 68,
        color: ink,
        outline: cfg.fxOutline,
        outlineColor: cardBg,
        bold: cfg.fxBold,
        curved: cfg.fxCurved,
        archRadius: 360,
        maxWidth: 440,
      });
    }

    // Sub-label
    const subbrandTxt = (cfg.subbrand || "").trim();
    if (subbrandTxt) {
      ctx.fillStyle = ink;
      ctx.font = "600 26px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(subbrandTxt, STRIP_W / 2, 1692, 400);
    }
  }

  // =========================================================================
  // Template 3: Archive Stamp / Ticket Strip (3-Photo)
  // =========================================================================

  function drawScallopedFrame(ctx, x, y, w, h, fillColor) {
    ctx.save();
    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, w, h);

    // Scalloped top & bottom edges
    const r = 13;
    const step = 30;
    for (let sx = x + step / 2; sx <= x + w - step / 2; sx += step) {
      ctx.beginPath();
      ctx.arc(sx, y, r, Math.PI, 0);
      ctx.arc(sx, y + h, r, 0, Math.PI);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderArchiveTicket(ctx, cfg) {
    const bg = cfg.bgColor || "#396148";
    const accentPink = cfg.textColor || "#f4b6c8";
    const cream = cfg.borderColor || "#f5f2dc";
    const sky = "#b8d8eb";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Header Layered Typography (blank when empty)
    const archTitle = (cfg.title || "").trim();
    if (archTitle) {
      drawStyledText(ctx, archTitle, STRIP_W / 2, 108, {
        font: "'Fraunces', serif",
        size: 92,
        color: accentPink,
        outline: false,
        bold: true,
        curved: false,
        maxWidth: 500,
      });
    }

    const archScript = (cfg.scriptOverlay || "").trim();
    if (archScript) {
      drawStyledText(ctx, archScript, STRIP_W / 2, 152, {
        font: "'Great Vibes', cursive",
        size: 62,
        color: cream,
        outline: false,
        bold: false,
        curved: false,
        maxWidth: 440,
      });
    }

    // 3 Stacked Photo Frames with Alternating Pastel Borders & Scallops
    const borderColors = [cream, accentPink, sky];
    const frameW = 510;
    const frameH = 380;
    const frameX = (STRIP_W - frameW) / 2;
    const startY = 232;
    const gap = 52;

    for (let i = 0; i < 3; i++) {
      const fy = startY + i * (frameH + gap);
      const bColor = borderColors[i % borderColors.length];
      if (i === 1) {
        ctx.fillStyle = bColor;
        ctx.fillRect(frameX, fy, frameW, frameH);
      } else {
        drawScallopedFrame(ctx, frameX, fy, frameW, frameH, bColor);
      }

      const pad = 26;
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(
        ctx,
        photo,
        frameX + pad,
        fy + pad,
        frameW - pad * 2,
        frameH - pad * 2,
        2,
        cfg.filmStock,
        cfg.useGrain,
        cfg.useLeak,
        i + 1
      );
    }

    // Footer: Decorative Multi-Tone Barcode
    const barY = 1538;
    const barH = 74;
    const barX = 115;
    const barPattern = [6, 3, 2, 5, 8, 3, 2, 6, 4, 2, 7, 3, 5, 2, 6, 3, 8, 2, 4, 6, 3, 2, 5, 7, 3, 4];
    let curX = barX;
    for (let i = 0; i < barPattern.length; i++) {
      const bw = barPattern[i] * 3.1;
      if (i % 2 === 0) {
        ctx.fillStyle = i % 4 === 0 ? accentPink : cream;
        ctx.fillRect(curX, barY, bw, barH);
      }
      curX += bw + 4;
      if (curX > STRIP_W - 115) break;
    }

    // Admission Number (blank when empty)
    const admissionTxt = (cfg.admission || "").trim();
    if (admissionTxt) {
      ctx.fillStyle = cream;
      ctx.font = "600 18px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(admissionTxt, STRIP_W / 2, 1648, 500);
    }

    // Bottom Studio Watermark (blank when empty)
    const archBrand = (cfg.brand || "").trim();
    if (archBrand) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 32px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(archBrand, STRIP_W / 2, 1720, 440);
    }
  }

  // =========================================================================
  // Template 4: Thermal Receipt Note (4-Photo, photostrip.io inspired)
  // =========================================================================

  function drawBarcode(ctx, x, y, width, height, colorA, colorB) {
    const barPattern = [5, 2, 3, 4, 7, 2, 2, 5, 3, 2, 6, 3, 4, 2, 5, 3, 7, 2, 3, 5, 2, 2, 4, 6, 2, 3, 5, 2];
    let curX = x;
    for (let i = 0; i < barPattern.length; i++) {
      const bw = barPattern[i] * 3.1;
      if (i % 2 === 0) {
        ctx.fillStyle = i % 4 === 0 ? colorA : colorB;
        ctx.fillRect(curX, y, bw, height);
      }
      curX += bw + 3.5;
      if (curX > x + width) break;
    }
  }

  function renderReceiptNote(ctx, cfg) {
    const bg = cfg.bgColor || "#f9f8f3";
    const ink = cfg.textColor || "#1c1c1e";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Subtle receipt top/bottom perforated zig-zag accents
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(48, 128);
    ctx.lineTo(STRIP_W - 48, 128);
    ctx.moveTo(48, 1528);
    ctx.lineTo(STRIP_W - 48, 1528);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Optional Header
    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 66, {
        font: cfg.fontFamily || "'JetBrains Mono', monospace",
        size: 38,
        color: ink,
        outline: false,
        bold: cfg.fxBold,
        curved: false,
        maxWidth: 490,
      });
    }

    const meta = [cfg.date, cfg.time].map((s) => (s || "").trim()).filter(Boolean).join("  ·  ");
    if (meta) {
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.72;
      ctx.font = "500 18px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(meta, STRIP_W / 2, 106, 490);
      ctx.globalAlpha = 1;
    }

    // 4 Stacked Clean Frames
    const slotW = 504;
    const slotH = 318;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 154;
    const gap = 24;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 0, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(slotX, sy, slotW, slotH);
      ctx.globalAlpha = 1;
    }

    // Bottom Barcode
    drawBarcode(ctx, 118, 1558, STRIP_W - 236, 76, ink, ink);

    const serial = (cfg.admission || "").trim();
    if (serial) {
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.75;
      ctx.font = "500 16px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(serial, STRIP_W / 2, 1664, 480);
      ctx.globalAlpha = 1;
    }

    const brand = (cfg.brand || "").trim();
    if (brand) {
      ctx.fillStyle = ink;
      ctx.font = "700 26px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(brand, STRIP_W / 2, 1718, 460);
    }
  }

  // =========================================================================
  // Template 5: 35mm Sprocket Filmstrip (4-Photo, photostrip.io inspired)
  // =========================================================================

  function renderBlackFilm(ctx, cfg) {
    const bg = cfg.bgColor || "#111214";
    const holeColor = cfg.borderColor || "#f2efe6";
    const ink = cfg.textColor || "#f6b93b";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Authentic 35mm sprocket holes along left & right edges
    ctx.fillStyle = holeColor;
    const holeW = 28;
    const holeH = 42;
    const holeGap = 76;
    for (let y = 34; y < STRIP_H - 40; y += holeGap) {
      drawRoundedRectPath(ctx, 20, y, holeW, holeH, 6);
      ctx.fill();
      drawRoundedRectPath(ctx, STRIP_W - 20 - holeW, y, holeW, holeH, 6);
      ctx.fill();
    }

    // Optional Top Title
    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 66, {
        font: cfg.fontFamily || "'JetBrains Mono', monospace",
        size: 36,
        color: ink,
        outline: false,
        bold: cfg.fxBold,
        curved: cfg.fxCurved,
        archRadius: 420,
        maxWidth: 420,
      });
    }

    const slotW = 432;
    const slotH = 336;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 122;
    const gap = 36;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 4, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);

      // Tiny amber film frame code
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.72;
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(`35MM  ${String(i + 1).padStart(2, "0")}A`, slotX, sy + slotH + 18);
      ctx.globalAlpha = 1;
    }

    // Optional Footer Brand
    const brand = (cfg.brand || "").trim();
    if (brand) {
      drawStyledText(ctx, brand, STRIP_W / 2, 1690, {
        font: cfg.fontFamily || "'Great Vibes', cursive",
        size: 52,
        color: ink,
        outline: false,
        bold: false,
        curved: cfg.fxCurved,
        archRadius: 400,
        maxWidth: 430,
      });
    }
  }

  // =========================================================================
  // Template 6: Korean 4-Cut Pastel (4-Photo, Life4Cuts / photostrip.io)
  // =========================================================================

  function drawTinyHeart(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.6);
    ctx.bezierCurveTo(-size, 0, -size * 0.9, -size * 0.8, 0, -size * 0.25);
    ctx.bezierCurveTo(size * 0.9, -size * 0.8, size, 0, 0, size * 0.6);
    ctx.fill();
    ctx.restore();
  }

  function renderKorean4Cut(ctx, cfg) {
    const bg = cfg.bgColor || "#ffd6e4";
    const frameBg = cfg.borderColor || "#ffffff";
    const ink = cfg.textColor || "#d13f6e";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Subtle scattered micro-hearts in margins
    const hearts = [
      [44, 60, 11], [552, 92, 10], [32, 390, 9], [566, 440, 12],
      [40, 760, 11], [556, 820, 9], [36, 1120, 10], [562, 1180, 11],
      [48, 1480, 10], [552, 1520, 12], [110, 1690, 9], [490, 1680, 9],
    ];
    for (const [hx, hy, hs] of hearts) {
      drawTinyHeart(ctx, hx, hy, hs, ink);
    }

    // Optional subtle top title
    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 54, {
        font: cfg.fontFamily || "'Pacifico', cursive",
        size: 38,
        color: ink,
        outline: cfg.fxOutline,
        outlineColor: frameBg,
        bold: cfg.fxBold,
        curved: false,
        maxWidth: 460,
      });
    }

    const slotW = 486;
    const slotH = 342;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 92;
    const gap = 28;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      ctx.fillStyle = frameBg;
      drawRoundedRectPath(ctx, slotX - 8, sy - 8, slotW + 16, slotH + 16, 14);
      ctx.fill();

      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 10, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
    }

    // Optional Footer Caption
    const brand = (cfg.brand || "").trim();
    if (brand) {
      drawStyledText(ctx, brand, STRIP_W / 2, 1665, {
        font: cfg.fontFamily || "'Pacifico', cursive",
        size: 52,
        color: ink,
        outline: cfg.fxOutline,
        outlineColor: frameBg,
        bold: cfg.fxBold,
        curved: cfg.fxCurved,
        archRadius: 380,
        maxWidth: 480,
      });
    }
  }

  // =========================================================================
  // Template 7: Y2K Chrome Starburst (4-Photo, photostrip.io inspired)
  // =========================================================================

  function drawChromeStar(ctx, x, y, r, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r * 0.85, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r * 0.85, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderY2KChrome(ctx, cfg) {
    const bg = cfg.bgColor || "#e1e9f2";
    const keyline = cfg.borderColor || "#ffffff";
    const ink = cfg.textColor || "#2c3d59";

    const grad = ctx.createLinearGradient(0, 0, STRIP_W, STRIP_H);
    grad.addColorStop(0, bg);
    grad.addColorStop(0.5, keyline);
    grad.addColorStop(1, bg);
    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);
    ctx.globalAlpha = 1;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Metallic sheen bands
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.lineTo(STRIP_W, 0);
    ctx.lineTo(STRIP_W, 240);
    ctx.lineTo(0, 360);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 1180);
    ctx.lineTo(STRIP_W, 1020);
    ctx.lineTo(STRIP_W, 1220);
    ctx.lineTo(0, 1380);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Subtle keyline outer frame
    ctx.strokeStyle = keyline;
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, STRIP_W - 48, STRIP_H - 48);

    const slotW = 480;
    const slotH = 328;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 104;
    const gap = 30;

    for (let i = 0; i < 4; i++) {
      const sy = startY + i * (slotH + gap);
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 16, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
      ctx.strokeStyle = keyline;
      ctx.lineWidth = 4;
      drawRoundedRectPath(ctx, slotX, sy, slotW, slotH, 16);
      ctx.stroke();
    }

    // Crisp Chrome Starbursts
    drawChromeStar(ctx, 74, 72, 28, keyline);
    drawChromeStar(ctx, 112, 92, 14, ink);
    drawChromeStar(ctx, 534, 464, 24, keyline);
    drawChromeStar(ctx, 64, 836, 22, keyline);
    drawChromeStar(ctx, 526, 1200, 30, keyline);
    drawChromeStar(ctx, 88, 1528, 18, ink);

    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 1630, {
        font: cfg.fontFamily || "'Syne', sans-serif",
        size: 62,
        color: ink,
        outline: cfg.fxOutline,
        outlineColor: keyline,
        bold: cfg.fxBold,
        curved: cfg.fxCurved,
        archRadius: 360,
        maxWidth: 480,
      });
    }

    const brand = (cfg.brand || "").trim();
    if (brand) {
      ctx.fillStyle = ink;
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(brand, STRIP_W / 2, 1712, 420);
    }
  }

  // =========================================================================
  // Template 8: Boarding Pass / Ticket Stub (3-Photo, photostrip.io inspired)
  // =========================================================================

  function renderBoardingPass(ctx, cfg) {
    const outerBg = cfg.bgColor || "#2e4d7a";
    const cardBg = cfg.borderColor || "#fbf9f4";
    const ink = cfg.textColor || "#1c2d4a";

    ctx.fillStyle = outerBg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Subtle stitched denim pocket border
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(18, 18, STRIP_W - 36, STRIP_H - 36);
    ctx.restore();

    // Inner Pass Card with side punch notches
    ctx.save();
    drawRoundedRectPath(ctx, 42, 44, STRIP_W - 84, STRIP_H - 88, 20);
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.restore();

    // Side ticket punch notches
    ctx.fillStyle = outerBg;
    ctx.beginPath();
    ctx.arc(42, 1478, 20, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(STRIP_W - 42, 1478, 20, Math.PI / 2, -Math.PI / 2);
    ctx.fill();

    // Tear perforation line
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(68, 1478);
    ctx.lineTo(STRIP_W - 68, 1478);
    ctx.stroke();
    ctx.restore();

    // Optional Header Title + Route
    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 102, {
        font: cfg.fontFamily || "'Space Grotesk', sans-serif",
        size: 38,
        color: ink,
        outline: false,
        bold: true,
        curved: false,
        maxWidth: 440,
      });
    }

    const fromTxt = (cfg.row || "").trim();
    const toTxt = (cfg.seat || "").trim();
    if (fromTxt || toTxt) {
      ctx.fillStyle = ink;
      ctx.font = "900 42px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      const route = fromTxt && toTxt ? `${fromTxt.toUpperCase()}  ✈  ${toTxt.toUpperCase()}` : (fromTxt || toTxt).toUpperCase();
      ctx.fillText(route, STRIP_W / 2, 158, 440);
    }

    const meta = [cfg.date, cfg.time].map((s) => (s || "").trim()).filter(Boolean).join("  ·  ");
    if (meta) {
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.72;
      ctx.font = "600 17px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(meta, STRIP_W / 2, 200, 440);
      ctx.globalAlpha = 1;
    }

    // 3 Stacked Photo Frames
    const slotW = 456;
    const slotH = 382;
    const slotX = (STRIP_W - slotW) / 2;
    const startY = 232;
    const gap = 36;

    for (let i = 0; i < 3; i++) {
      const sy = startY + i * (slotH + gap);
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(ctx, photo, slotX, sy, slotW, slotH, 10, cfg.filmStock, cfg.useGrain, cfg.useLeak, i + 1);
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.2;
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, slotX, sy, slotW, slotH, 10);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Footer Barcode & Optional Serial/Brand
    drawBarcode(ctx, 102, 1516, STRIP_W - 204, 72, ink, outerBg);

    const serial = (cfg.admission || "").trim();
    if (serial) {
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.75;
      ctx.font = "600 16px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(serial, STRIP_W / 2, 1624, 440);
      ctx.globalAlpha = 1;
    }

    const brand = (cfg.brand || "").trim();
    if (brand) {
      ctx.fillStyle = outerBg;
      ctx.font = "700 28px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(brand, STRIP_W / 2, 1684, 420);
    }
  }

  // =========================================================================
  // Template 9: Fairy Lights Polaroids (4-Photo, photostrip.io inspired)
  // =========================================================================

  function renderHolidayLights(ctx, cfg) {
    const bg = cfg.bgColor || "#121f3d";
    const cardBg = cfg.borderColor || "#fffdf8";
    const bulbColor = cfg.textColor || "#ffe7a3";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, STRIP_W, STRIP_H);

    // Subtle twinkling dots
    ctx.save();
    ctx.fillStyle = bulbColor;
    const stars = [
      [48, 86, 3], [540, 120, 2.5], [90, 290, 2], [520, 380, 3],
      [42, 650, 2.5], [556, 720, 2], [60, 1060, 3], [538, 1140, 2.5],
      [78, 1460, 2], [510, 1520, 3], [140, 1710, 2.5], [460, 1720, 2],
    ];
    for (const [sx, sy, sr] of stars) {
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Sagging Fairy Light String at Top
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.quadraticCurveTo(STRIP_W / 2, 150, STRIP_W, 74);
    ctx.stroke();

    for (let i = 1; i <= 7; i++) {
      const t = i / 8;
      const bx = t * STRIP_W;
      const by = (1 - t) * (1 - t) * 74 + 2 * (1 - t) * t * 150 + t * t * 74;
      const glow = ctx.createRadialGradient(bx, by + 6, 2, bx, by + 6, 24);
      glow.addColorStop(0, bulbColor);
      glow.addColorStop(1, "rgba(255, 231, 163, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(bx, by + 6, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fff9e6";
      ctx.beginPath();
      ctx.arc(bx, by + 6, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Optional Header
    const title = (cfg.title || "").trim();
    if (title) {
      drawStyledText(ctx, title, STRIP_W / 2, 62, {
        font: cfg.fontFamily || "'Great Vibes', cursive",
        size: 56,
        color: bulbColor,
        outline: false,
        bold: false,
        curved: false,
        maxWidth: 460,
      });
    }

    // 4 Tilted Polaroid Frames with tiny clothespins
    const cardW = 452;
    const cardH = 326;
    const tilts = [-0.025, 0.022, -0.018, 0.024];
    const startY = 172;
    const gap = 36;

    for (let i = 0; i < 4; i++) {
      const cy = startY + i * (cardH + gap) + cardH / 2;
      ctx.save();
      ctx.translate(STRIP_W / 2, cy);
      ctx.rotate(tilts[i]);

      // Drop shadow
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      ctx.fillRect(-cardW / 2 + 8, -cardH / 2 + 10, cardW, cardH);

      // Polaroid card
      ctx.fillStyle = cardBg;
      ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);

      // Photo slot
      const pad = 16;
      const botPad = 42;
      const photo = cfg.photos[i] || cfg.fallbackSource;
      drawPhotoSlot(
        ctx,
        photo,
        -cardW / 2 + pad,
        -cardH / 2 + pad,
        cardW - pad * 2,
        cardH - pad - botPad,
        2,
        cfg.filmStock,
        cfg.useGrain,
        cfg.useLeak,
        i + 1
      );

      // Tiny wooden clothespin / tape at top center
      ctx.fillStyle = "#d9b382";
      ctx.fillRect(-10, -cardH / 2 - 14, 20, 28);
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(-10, -cardH / 2 + 2, 20, 3);
      ctx.restore();
    }

    // Optional Footer
    const brand = (cfg.brand || "").trim();
    if (brand) {
      drawStyledText(ctx, brand, STRIP_W / 2, 1690, {
        font: cfg.fontFamily || "'Great Vibes', cursive",
        size: 56,
        color: bulbColor,
        outline: false,
        bold: false,
        curved: cfg.fxCurved,
        archRadius: 380,
        maxWidth: 460,
      });
    }
  }

  // =========================================================================
  // Library Templates (photostrip-templates/)
  // =========================================================================

  function renderLibraryStrip(ctx, cfg) {
    const base = getLibraryTemplate(cfg.templateId);
    const defaults = getLibraryDefaults(cfg.templateId);
    const customBg = cfg.bgColor !== defaults.bgColor;
    const template = {
      ...base,
      // Keep the original gradient until the user picks another colour
      background: customBg
        ? { type: "solid", color: cfg.bgColor, texture: base.background.texture }
        : base.background,
      frameStyle: {
        ...base.frameStyle,
        borderColor: cfg.borderColor,
        photoBackground: customBg ? cfg.bgColor : base.frameStyle.photoBackground,
      },
    };

    // Run photos through the app's film pipeline at exact slot size
    const photos = [];
    for (const slot of template.photoSlots) {
      reportSlot(ctx, slot.photoIndex, slot.x, slot.y, slot.width, slot.height, template.frameStyle.cornerRadius);
      const source = cfg.photos[slot.photoIndex] || cfg.fallbackSource;
      if (!source) continue;
      const c = document.createElement("canvas");
      c.width = slot.width;
      c.height = slot.height;
      if (slot.mode === "fit") {
        // Keep the whole photo; the library centres it on the slot's matte
        const srcW = source.videoWidth || source.width;
        const srcH = source.videoHeight || source.height;
        const ratio = Math.min(slot.width / srcW, slot.height / srcH);
        c.width = Math.max(1, Math.round(srcW * ratio));
        c.height = Math.max(1, Math.round(srcH * ratio));
      }
      drawFilmPhoto(
        c.getContext("2d"),
        source,
        { x: 0, y: 0, w: c.width, h: c.height },
        cfg.filmStock,
        cfg.useGrain,
        cfg.useLeak
      );
      photos[slot.photoIndex] = c;
    }
    Library.renderPhotostrip(ctx, template, photos);

    // Captions use the app's text styling so Bold / Outline / Curved work
    for (const slot of template.textSlots) {
      const isTitle = slot.id === "title";
      const customColor = cfg.textColor !== defaults.textColor;
      drawStyledText(ctx, (cfg[slot.id] || "").trim(), slot.x, slot.y, {
        font: isTitle ? cfg.fontFamily : slot.fontFamily,
        size: slot.fontSize,
        color: isTitle || customColor ? cfg.textColor : slot.color,
        outlineColor: cfg.borderColor,
        bold: isTitle && cfg.fxBold,
        outline: isTitle && cfg.fxOutline,
        curved: isTitle && cfg.fxCurved,
        archRadius: 900,
        maxWidth: slot.maxWidth,
      });
    }
  }

  // =========================================================================
  // Master Renderer (Single 2x6 or Dual 4x6 Print Layout)
  // =========================================================================

  function renderTemplate(canvas, options) {
    const {
      templateId = "y2k-sticker",
      printMode = "single",
      scale = 1,
    } = options;

    slotOptions = {
      blankEmptySlots: options.blankEmptySlots,
      onSlot: options.onSlot,
      photoCache: options.photoCache,
    };
    const isDual = printMode === "dual";
    const totalW = isDual ? STRIP_W * 2 : STRIP_W;
    const totalH = STRIP_H;

    canvas.width = Math.round(totalW * scale);
    canvas.height = Math.round(totalH * scale);

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(scale, scale);

    const drawOne = () => {
      if (getLibraryTemplate(templateId)) renderLibraryStrip(ctx, options);
      else if (templateId === "vintage-cinema") renderCinemaTicket(ctx, options);
      else if (templateId === "archive-ticket") renderArchiveTicket(ctx, options);
      else if (templateId === "receipt-note") renderReceiptNote(ctx, options);
      else if (templateId === "black-film") renderBlackFilm(ctx, options);
      else if (templateId === "korean-4cut") renderKorean4Cut(ctx, options);
      else if (templateId === "y2k-chrome") renderY2KChrome(ctx, options);
      else if (templateId === "boarding-pass") renderBoardingPass(ctx, options);
      else if (templateId === "holiday-lights") renderHolidayLights(ctx, options);
      else renderY2KStrip(ctx, options);
    };

    drawOne();

    if (isDual) {
      ctx.save();
      ctx.translate(STRIP_W, 0);
      drawOne();
      ctx.restore();

      // Subtle center cut guide for 4x6 print
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(STRIP_W, 0);
      ctx.lineTo(STRIP_W, STRIP_H);
      ctx.stroke();
      ctx.restore();
    }

    // Doodles & Stickers overlay
    for (const stroke of options.doodles || []) {
      if (!stroke.points || stroke.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = stroke.color || "#ffffff";
      ctx.lineWidth = stroke.width || 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      stroke.points.forEach((pt, idx) => {
        const px = pt.x * totalW;
        const py = pt.y * totalH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    for (const st of options.stickersOverlay || []) {
      ctx.save();
      ctx.font = `${st.size || 62}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.translate(st.x * totalW, st.y * totalH);
      if (st.rot) ctx.rotate(st.rot);
      ctx.fillText(st.emoji, 0, 0);
      ctx.restore();
    }

    ctx.restore();
  }

  return {
    STRIP_W,
    STRIP_H,
    Y2K_PRESETS,
    CINEMA_PRESETS,
    ARCHIVE_PRESETS,
    RECEIPT_PRESETS,
    FILM_PRESETS,
    KOREAN_PRESETS,
    CHROME_PRESETS,
    BOARDING_PRESETS,
    LIGHTS_PRESETS,
    STICKER_LIST,
    getPresetsForTemplate,
    getLibraryTemplate,
    getLibraryDefaults,
    renderTemplate,
  };
})();
