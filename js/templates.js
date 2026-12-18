/**
 * PRISM//BOOTH — 300 DPI Photostrip Template Engine
 * Single 2x6 Strip: 600x1800 px | Dual 4x6 Print: 1200x1800 px
 */

window.BoothTemplates = (function () {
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

  function getPresetsForTemplate(templateId) {
    if (templateId === "vintage-cinema") return CINEMA_PRESETS;
    if (templateId === "archive-ticket") return ARCHIVE_PRESETS;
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

  function drawPhotoSlot(ctx, source, x, y, w, h, radius, filmStock, useGrain, useLeak, slotNum) {
    ctx.save();
    drawRoundedRectPath(ctx, x, y, w, h, radius);
    ctx.clip();

    if (source) {
      window.BoothRenderer.drawFilteredPhoto(ctx, source, { x, y, w, h }, filmStock, useGrain, useLeak);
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
      const label = (bubbleTag || "HEY BOO").toUpperCase();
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

    // Editable Bottom Title
    drawStyledText(ctx, cfg.title || "Good Vibes", STRIP_W / 2, 1645, {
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

    // Header: Script Title + Stars
    drawStyledText(ctx, cfg.title || "Movie Love", STRIP_W / 2, 114, {
      font: cfg.fontFamily && cfg.fontFamily.includes("Vibes") ? cfg.fontFamily : "'Great Vibes', cursive",
      size: 56,
      color: ink,
      outline: false,
      bold: false,
      curved: false,
      maxWidth: 440,
    });

    // Row of 5 decorative stars
    ctx.fillStyle = outerBg;
    ctx.font = "700 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("★   ★   ★   ★   ★", STRIP_W / 2, 154);

    // 3-Column Metadata Table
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
    ctx.font = "600 17px 'Playfair Display', serif";
    ctx.fillText(cfg.date || "Sunday, May 26th", tableX + col1W / 2, tableY + 24, col1W - 14);
    ctx.font = "700 24px 'Fraunces', serif";
    ctx.fillText(cfg.time || "20.00", tableX + col1W / 2, tableY + 54, col1W - 14);

    // Col 2: ROW
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText("ROW", tableX + col1W + col2W / 2, tableY + 22);
    ctx.font = "900 32px 'Fraunces', serif";
    ctx.fillText(cfg.row || "02", tableX + col1W + col2W / 2, tableY + 54);

    // Col 3: SEAT / CODE
    const seatParts = (cfg.seat || "SGM 66").trim().split(/\s+/);
    const seatTop = seatParts.length > 1 ? seatParts[0] : "SEAT";
    const seatBot = seatParts.length > 1 ? seatParts.slice(1).join(" ") : seatParts[0];
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText(seatTop, tableX + col1W + col2W + (tableW - col1W - col2W) / 2, tableY + 22);
    ctx.font = "900 32px 'Fraunces', serif";
    ctx.fillText(seatBot, tableX + col1W + col2W + (tableW - col1W - col2W) / 2, tableY + 54);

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

    ctx.fillStyle = ink;
    ctx.font = "700 15px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(cfg.tagline || "ENJOY YOUR MOMENT ★ ENJOY YOUR MOMENT", STRIP_W / 2, divY, STRIP_W - 160);

    // Arched Bold Retro Brand Name
    drawStyledText(ctx, cfg.brand || "SURAWA", STRIP_W / 2, 1620, {
      font: cfg.fontFamily || "'Shrikhand', cursive",
      size: 68,
      color: ink,
      outline: cfg.fxOutline && false,
      bold: cfg.fxBold,
      curved: cfg.fxCurved,
      archRadius: 360,
      maxWidth: 440,
    });

    // Sub-label
    ctx.fillStyle = ink;
    ctx.font = "600 26px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(cfg.subbrand || "photobox", STRIP_W / 2, 1692, 400);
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

    // Header Layered Typography: Bold Serif Uppercase + Cursive Overlay
    drawStyledText(ctx, cfg.title || "TICKET", STRIP_W / 2, 108, {
      font: "'Fraunces', serif",
      size: 92,
      color: accentPink,
      outline: false,
      bold: true,
      curved: false,
      maxWidth: 500,
    });

    drawStyledText(ctx, cfg.scriptOverlay || "archive", STRIP_W / 2, 152, {
      font: "'Great Vibes', cursive",
      size: 62,
      color: cream,
      outline: false,
      bold: false,
      curved: false,
      maxWidth: 440,
    });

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

    // Admission Number
    ctx.fillStyle = cream;
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(cfg.admission || "ADMISSION NO. 0134 5732 8891", STRIP_W / 2, 1648, 500);

    // Bottom Studio Watermark
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 32px 'Space Grotesk', sans-serif";
    ctx.fillText(cfg.brand || "OURstudio", STRIP_W / 2, 1720, 440);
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

    const isDual = printMode === "dual" && templateId !== "y2k-sticker";
    const totalW = isDual ? STRIP_W * 2 : STRIP_W;
    const totalH = STRIP_H;

    canvas.width = Math.round(totalW * scale);
    canvas.height = Math.round(totalH * scale);

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(scale, scale);

    const drawOne = () => {
      if (templateId === "vintage-cinema") renderCinemaTicket(ctx, options);
      else if (templateId === "archive-ticket") renderArchiveTicket(ctx, options);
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
    STICKER_LIST,
    getPresetsForTemplate,
    renderTemplate,
  };
})();
