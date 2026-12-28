/**
 * PrismBooth — High-Resolution Canvas Print, Film & Light-Leak Processor
 */

window.BoothRenderer = (function () {
  function getLayoutGeometry(layoutId) {
    switch (layoutId) {
      case "grid2x2": {
        const padX = 48;
        const padTop = 48;
        const gap = 24;
        const cellW = 460;
        const cellH = 345;
        const footerH = 140;
        const width = padX * 2 + cellW * 2 + gap;
        const height = padTop + cellH * 2 + gap + footerH;
        const slots = [
          { x: padX, y: padTop, w: cellW, h: cellH },
          { x: padX + cellW + gap, y: padTop, w: cellW, h: cellH },
          { x: padX, y: padTop + cellH + gap, w: cellW, h: cellH },
          { x: padX + cellW + gap, y: padTop + cellH + gap, w: cellW, h: cellH },
        ];
        return { width, height, slots, footerY: padTop + cellH * 2 + gap, footerH };
      }

      case "cinema3": {
        const padX = 52;
        const padTop = 46;
        const gap = 24;
        const cellW = 620;
        const cellH = 380;
        const footerH = 140;
        const width = padX * 2 + cellW;
        const height = padTop + cellH * 3 + gap * 2 + footerH;
        const slots = [0, 1, 2].map((i) => ({
          x: padX,
          y: padTop + i * (cellH + gap),
          w: cellW,
          h: cellH,
        }));
        return { width, height, slots, footerY: padTop + cellH * 3 + gap * 2, footerH };
      }

      case "instant1": {
        const padX = 56;
        const padTop = 56;
        const cellW = 720;
        const cellH = 720;
        const footerH = 190;
        const width = padX * 2 + cellW;
        const height = padTop + cellH + footerH;
        const slots = [{ x: padX, y: padTop, w: cellW, h: cellH }];
        return { width, height, slots, footerY: padTop + cellH, footerH };
      }

      case "strip4":
      default: {
        const padX = 48;
        const padTop = 44;
        const gap = 22;
        const cellW = 480;
        const cellH = 360;
        const footerH = 156;
        const width = padX * 2 + cellW;
        const height = padTop + cellH * 4 + gap * 3 + footerH;
        const slots = [0, 1, 2, 3].map((i) => ({
          x: padX,
          y: padTop + i * (cellH + gap),
          w: cellW,
          h: cellH,
        }));
        return { width, height, slots, footerY: padTop + cellH * 4 + gap * 3, footerH };
      }
    }
  }

  function drawFilteredPhoto(ctx, source, rect, filmStock, useGrain, useLeak) {
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.round(rect.w));
    off.height = Math.max(1, Math.round(rect.h));
    const octx = off.getContext("2d");

    const srcW = source.videoWidth || source.width || rect.w;
    const srcH = source.videoHeight || source.height || rect.h;
    const srcRatio = srcW / srcH;
    const dstRatio = rect.w / rect.h;

    let drawW, drawH, offsetX, offsetY;
    if (srcRatio > dstRatio) {
      drawH = off.height;
      drawW = drawH * srcRatio;
      offsetX = (off.width - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = off.width;
      drawH = drawW / srcRatio;
      offsetX = 0;
      offsetY = (off.height - drawH) / 2;
    }

    octx.save();
    octx.filter = filmStock.cssFilter || "none";
    octx.drawImage(source, offsetX, offsetY, drawW, drawH);
    octx.restore();

    if (filmStock.duotone) {
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      const sh = filmStock.duotone.shadow;
      const hi = filmStock.duotone.highlight;
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
        d[i] = sh[0] + (hi[0] - sh[0]) * lum;
        d[i + 1] = sh[1] + (hi[1] - sh[1]) * lum;
        d[i + 2] = sh[2] + (hi[2] - sh[2]) * lum;
      }
      octx.putImageData(imgData, 0, 0);
    }

    if (filmStock.tint) {
      octx.fillStyle = filmStock.tint;
      octx.fillRect(0, 0, off.width, off.height);
    }

    if (useLeak) {
      octx.save();
      octx.globalCompositeOperation = "screen";
      const leak1 = octx.createRadialGradient(off.width * 0.92, off.height * 0.18, 4, off.width * 0.92, off.height * 0.18, off.width * 0.55);
      leak1.addColorStop(0, "rgba(255, 118, 45, 0.55)");
      leak1.addColorStop(1, "rgba(255, 118, 45, 0)");
      octx.fillStyle = leak1;
      octx.fillRect(0, 0, off.width, off.height);

      const leak2 = octx.createRadialGradient(off.width * 0.08, off.height * 0.86, 4, off.width * 0.08, off.height * 0.86, off.width * 0.45);
      leak2.addColorStop(0, "rgba(255, 64, 110, 0.35)");
      leak2.addColorStop(1, "rgba(255, 64, 110, 0)");
      octx.fillStyle = leak2;
      octx.fillRect(0, 0, off.width, off.height);
      octx.restore();
    }

    if (filmStock.scanlines) {
      octx.fillStyle = "rgba(0, 0, 0, 0.18)";
      for (let y = 0; y < off.height; y += 4) {
        octx.fillRect(0, y, off.width, 1.5);
      }
    }

    if (useGrain && filmStock.grain > 0) {
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      const amp = filmStock.grain * 90;
      for (let i = 0; i < d.length; i += 4) {
        const n = (Math.random() - 0.5) * amp;
        d[i] = Math.min(255, Math.max(0, d[i] + n));
        d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
        d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
      }
      octx.putImageData(imgData, 0, 0);
    }

    if (filmStock.vignette > 0) {
      const grad = octx.createRadialGradient(
        off.width / 2,
        off.height / 2,
        off.width * 0.28,
        off.width / 2,
        off.height / 2,
        off.width * 0.72
      );
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, `rgba(0,0,0,${filmStock.vignette})`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, off.width, off.height);
    }

    ctx.drawImage(off, rect.x, rect.y, rect.w, rect.h);
  }

  /**
   * Draws a photo through the film pipeline. With a cache (a Map), each
   * filtered photo is kept so repeat renders skip the per-pixel work.
   */
  function drawFilmPhoto(ctx, source, rect, filmStock, useGrain, useLeak, cache) {
    if (!cache) {
      drawFilteredPhoto(ctx, source, rect, filmStock, useGrain, useLeak);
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
      drawFilteredPhoto(filtered.getContext("2d"), source, { x: 0, y: 0, w, h }, filmStock, useGrain, useLeak);
      versions.set(key, filtered);
    }
    ctx.drawImage(filtered, rect.x, rect.y, rect.w, rect.h);
  }

  function resolveStripColors(stripStyle, customPalette) {
    if (stripStyle.usesCustomPalette && customPalette) {
      return {
        bg: customPalette.strip || "#ffffff",
        ink: customPalette.ink || "#141416",
        subInk: customPalette.ink || "#141416",
        border: customPalette.accent || "#ff4d1c",
      };
    }
    return {
      bg: stripStyle.bg,
      ink: stripStyle.ink,
      subInk: stripStyle.subInk,
      border: stripStyle.border,
    };
  }

  // Print text is drawn this much larger than the sizes written in the templates
  const TEXT_BOOST = 1.3;
  const LINE_HEIGHT = 1.08;

  /** Splits text at spaces so each line fits; a single long word stays whole. */
  function wrapText(ctx, text, maxWidth) {
    const lines = [];
    let line = "";
    for (const word of text.split(/\s+/)) {
      const joined = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(joined).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = joined;
      }
    }
    lines.push(line);
    if (lines.length !== 2) return lines;

    // Even out two lines rather than leaving one short word alone
    const words = text.split(/\s+/);
    const width = (pair) => Math.max(...pair.map((part) => ctx.measureText(part).width));
    return words
      .slice(1)
      .map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")])
      .reduce((best, pair) => (width(pair) < width(best) ? pair : best));
  }

  /**
   * Draws text centred in a box. It wraps, then shrinks, until it fits, so any
   * length and font scale stays inside the box.
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text
   * @param {{ x: number, top: number, bottom: number, maxWidth: number }} box x is the centre
   * @param {object} style
   */
  function drawFittedText(ctx, text, box, style) {
    const value = (text || "").trim();
    if (!value) return;
    const {
      font,
      size,
      color,
      fontScale = 1,
      weight = 400,
      outlineColor = null,
      archRadius = 0,
      tilt = 0,
      maxLines = 2,
      alpha = 1,
    } = style;
    const maxHeight = box.bottom - box.top;

    const layoutAt = (px) => {
      ctx.font = `${weight} ${px}px ${font}`;
      const outline = outlineColor ? Math.max(4, px * 0.14) : 0;
      const lines = wrapText(ctx, value, box.maxWidth - outline);
      const textWidth = Math.max(...lines.map((line) => ctx.measureText(line).width));
      // Fixed sample, so the text does not shift while someone types
      const metrics = ctx.measureText("Hgjlfy");
      const ascent = metrics.actualBoundingBoxAscent;
      const descent = metrics.actualBoundingBoxDescent;
      const halfAngle = archRadius ? textWidth / archRadius / 2 : 0;
      const width = archRadius ? 2 * (archRadius + ascent) * Math.sin(Math.min(halfAngle, Math.PI / 2)) : textWidth;
      const sag = archRadius ? archRadius * (1 - Math.cos(halfAngle)) : 0;
      const lineGap = px * LINE_HEIGHT;
      const tiltRise = Math.abs(Math.sin(tilt)) * width;
      const height = ascent + descent + (lines.length - 1) * lineGap + sag + outline + tiltRise;
      return {
        px, lines, outline, ascent, lineGap, height,
        fits: lines.length <= maxLines && width + outline <= box.maxWidth && height <= maxHeight && halfAngle < 1.3,
      };
    };

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    let layout = layoutAt(size * TEXT_BOOST * fontScale);
    while (!layout.fits && layout.px > 8) layout = layoutAt(layout.px * 0.98);

    const { lines, outline, ascent, lineGap, height } = layout;
    const paint = (str, x, y) => {
      if (outline) ctx.strokeText(str, x, y);
      ctx.fillText(str, x, y);
    };
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.strokeStyle = outlineColor || color;
    ctx.lineWidth = outline;
    ctx.lineJoin = "round";
    ctx.translate(box.x, (box.top + box.bottom) / 2);
    if (tilt) ctx.rotate(tilt);
    const tiltRise = Math.abs(Math.sin(tilt)) * Math.max(...lines.map((line) => ctx.measureText(line).width));
    const firstBaseline = -(height - tiltRise) / 2 + outline / 2 + ascent;

    lines.forEach((line, i) => {
      const baseline = firstBaseline + i * lineGap;
      if (!archRadius) {
        paint(line, 0, baseline);
        return;
      }
      const chars = Array.from(line);
      const widths = chars.map((ch) => ctx.measureText(ch).width);
      let angle = -widths.reduce((a, b) => a + b, 0) / archRadius / 2;
      // Outlines first, so one letter's outline never covers its neighbour
      const letters = chars.map((ch, c) => {
        const mid = angle + widths[c] / archRadius / 2;
        angle += widths[c] / archRadius;
        return { ch, mid };
      });
      for (const pass of outline ? ["strokeText", "fillText"] : ["fillText"]) {
        for (const { ch, mid } of letters) {
          ctx.save();
          ctx.translate(0, baseline + archRadius);
          ctx.rotate(mid);
          ctx[pass](ch, 0, -archRadius);
          ctx.restore();
        }
      }
    });
    ctx.restore();
  }

  function drawBackgroundPattern(ctx, width, height, stripStyle, colors) {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    if (stripStyle.pattern === "bauhaus") {
      ctx.fillStyle = stripStyle.accentA || "#2046ff";
      ctx.fillRect(0, 0, width, 18);
      ctx.fillStyle = stripStyle.accentB || "#ff4d1c";
      ctx.fillRect(0, height - 18, width * 0.45, 18);
      ctx.fillStyle = "#141416";
      ctx.fillRect(width * 0.45, height - 18, width * 0.55, 18);
    } else if (stripStyle.pattern === "riso") {
      ctx.fillStyle = "rgba(255, 92, 138, 0.14)";
      for (let y = 14; y < height; y += 22) {
        for (let x = 14; x < width; x += 22) {
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = stripStyle.accentB || "#ffd166";
      ctx.fillRect(14, 14, width - 28, 12);
    } else if (stripStyle.pattern === "checker") {
      const size = 26;
      ctx.fillStyle = "rgba(255, 142, 204, 0.24)";
      for (let y = 0; y < height; y += size) {
        for (let x = 0; x < width; x += size) {
          if (((x / size) + (y / size)) % 2 === 0) {
            ctx.fillRect(x, y, size, size);
          }
        }
      }
    } else if (stripStyle.pattern === "grid") {
      ctx.strokeStyle = "rgba(69, 255, 130, 0.14)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    } else if (stripStyle.pattern === "sprocket") {
      ctx.fillStyle = "#f2efe9";
      for (let y = 26; y < height - 26; y += 46) {
        ctx.fillRect(14, y, 16, 24);
        ctx.fillRect(width - 30, y, 16, 24);
      }
    } else if (stripStyle.pattern === "scallop") {
      ctx.fillStyle = colors.border;
      for (let x = 14; x < width; x += 28) {
        ctx.beginPath();
        ctx.arc(x, 0, 8, 0, Math.PI * 2);
        ctx.arc(x, height, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let y = 14; y < height; y += 28) {
        ctx.beginPath();
        ctx.arc(0, y, 8, 0, Math.PI * 2);
        ctx.arc(width, y, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stripStyle.pattern === "filigree") {
      ctx.save();
      ctx.strokeStyle = stripStyle.accentA || "#d4af37";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(24, 24, width - 48, height - 48);
      ctx.fillStyle = stripStyle.accentA || "#d4af37";
      const corners = [
        [24, 24],
        [width - 24, 24],
        [24, height - 24],
        [width - 24, height - 24],
      ];
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 8);
        ctx.lineTo(cx + 8, cy);
        ctx.lineTo(cx, cy + 8);
        ctx.lineTo(cx - 8, cy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (stripStyle.pattern === "dots") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      for (let y = 18; y < height; y += 34) {
        const offset = ((Math.floor(y / 34) % 2) * 17);
        for (let x = 18 + offset; x < width; x += 34) {
          ctx.beginPath();
          ctx.arc(x, y, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    } else if (stripStyle.pattern === "stripes") {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 214, 224, 0.14)";
      ctx.lineWidth = 6;
      for (let d = -height; d < width + height; d += 26) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + height, height);
        ctx.stroke();
      }
      ctx.restore();
    } else if (stripStyle.pattern === "stars") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      const step = 42;
      for (let y = 26; y < height - 16; y += step) {
        for (let x = 22; x < width - 16; x += step) {
          const jitterX = ((x * 7 + y * 13) % 17) - 8;
          const jitterY = ((x * 11 + y * 5) % 17) - 8;
          const sx = x + jitterX;
          const sy = y + jitterY;
          ctx.beginPath();
          ctx.moveTo(sx, sy - 6);
          ctx.quadraticCurveTo(sx, sy, sx + 6, sy);
          ctx.quadraticCurveTo(sx, sy, sx, sy + 6);
          ctx.quadraticCurveTo(sx, sy, sx - 6, sy);
          ctx.quadraticCurveTo(sx, sy, sx, sy - 6);
          ctx.fill();
        }
      }
      ctx.restore();
    } else if (stripStyle.pattern === "ribbon") {
      ctx.save();
      ctx.fillStyle = stripStyle.accentA || "#d4af37";
      ctx.fillRect(14, 14, width - 28, 12);
      ctx.fillRect(14, height - 26, width - 28, 12);
      ctx.strokeStyle = "rgba(246, 242, 233, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(24, 34, width - 48, height - 68);
      ctx.restore();
    } else if (stripStyle.pattern === "gingham") {
      ctx.save();
      const size = 28;
      ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
      for (let x = 0; x < width; x += size * 2) {
        ctx.fillRect(x, 0, size, height);
      }
      for (let y = 0; y < height; y += size * 2) {
        ctx.fillRect(0, y, width, size);
      }
      ctx.restore();
    } else if (stripStyle.pattern === "stitch") {
      ctx.save();
      ctx.strokeStyle = stripStyle.accentB || "#e6dcc3";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.strokeRect(24, 24, width - 48, height - 48);
      ctx.restore();
    }

    ctx.strokeStyle = colors.border;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(14, 14, width - 28, height - 28);
  }

  function renderPrint(canvas, options) {
    const {
      layoutId,
      stripStyle,
      filmStock,
      useGrain,
      useLeak,
      photos,
      fallbackSource,
      eventName,
      eventSub,
      sessionNo,
      customPalette,
      stickers = [],
      doodles = [],
      scale = 1,
      blankEmptySlots = false,
      onSlot,
      photoCache,
      fontScale = 1,
    } = options;

    const geom = getLayoutGeometry(layoutId);
    canvas.width = Math.round(geom.width * scale);
    canvas.height = Math.round(geom.height * scale);

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(scale, scale);

    const colors = resolveStripColors(stripStyle, customPalette);
    drawBackgroundPattern(ctx, geom.width, geom.height, stripStyle, colors);

    geom.slots.forEach((slot, idx) => {
      const photo = photos[idx] || fallbackSource;
      onSlot?.({ index: idx, x: slot.x, y: slot.y, w: slot.w, h: slot.h, radius: 0, matrix: ctx.getTransform() });
      if (photo || !blankEmptySlots) {
        ctx.fillStyle = "#16161a";
        ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
      }

      if (photo) {
        drawFilmPhoto(ctx, photo, slot, filmStock, useGrain, useLeak, photoCache);
      } else if (!blankEmptySlots) {
        ctx.fillStyle = "rgba(255,255,255,0.2)";
        ctx.font = "700 40px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`0${idx + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2);
      }

      ctx.strokeStyle = colors.border;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    });

    // Clear of the frame line and the patterns printed along the bottom edge
    const footerTop = geom.footerY + 8;
    const footerBottom = geom.height - 28;
    const footerBox = { x: geom.width / 2, maxWidth: geom.width - 90 };
    const reel = `#${String(sessionNo || 1).padStart(3, "0")}`;
    const subStyle = { font: "'JetBrains Mono', monospace", weight: 600, color: colors.subInk, fontScale };

    if (stripStyle.showTitle) {
      const split = footerTop + (footerBottom - footerTop) * 0.62;
      drawFittedText(ctx, eventName || "Party Time", { ...footerBox, top: footerTop, bottom: split }, {
        font: "'Space Grotesk', sans-serif",
        weight: 700,
        size: 38,
        color: colors.ink,
        fontScale,
      });
      drawFittedText(ctx, `${eventSub || "PrismBooth"}  ·  ${reel}`, { ...footerBox, top: split, bottom: footerBottom }, { ...subStyle, size: 17 });
    } else {
      drawFittedText(ctx, `PrismBooth  ·  ${reel}`, { ...footerBox, top: footerTop, bottom: footerBottom }, { ...subStyle, size: 16 });
    }

    for (const stroke of doodles) {
      if (!stroke.points || stroke.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = stroke.color || colors.ink;
      ctx.lineWidth = stroke.width || 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      stroke.points.forEach((pt, idx) => {
        const px = pt.x * geom.width;
        const py = pt.y * geom.height;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    for (const st of stickers) {
      ctx.save();
      ctx.font = `${st.size || 62}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.translate(st.x * geom.width, st.y * geom.height);
      if (st.rot) ctx.rotate(st.rot);
      ctx.fillText(st.emoji, 0, 0);
      ctx.restore();
    }

    ctx.restore();
    return geom;
  }

  // Largest GIF: a 2x6 strip becomes 400x1200, a dual 4x6 sheet 600x900
  const GIF_MAX_W = 600;
  const GIF_MAX_H = 1200;
  const GIF_STEP_MS = 650;
  const GIF_HOLD_MS = 1500;
  const GIF_EMPTY_MS = 450;

  function traceSlot(ctx, slot, scale, grow) {
    const m = slot.matrix;
    const x = slot.x - grow;
    const y = slot.y - grow;
    const w = slot.w + grow * 2;
    const h = slot.h + grow * 2;
    const r = slot.radius > 0 ? Math.max(0, slot.radius + grow) : 0;
    ctx.setTransform(m.a * scale, m.b * scale, m.c * scale, m.d * scale, m.e * scale, m.f * scale);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /**
   * Shows the finished print, clears it, then fills it photo by photo, looping
   * back to the finished print. It starts finished because photo apps use the
   * first frame as the thumbnail, and clearing it keeps a one-photo print moving.
   * Every frame has its own canvas.
   * @param {HTMLCanvasElement} finished Full-size print with every photo
   * @param {HTMLCanvasElement} empty Same print with no photos
   * @param {object[]} slots Slots reported by the print renderer's onSlot
   * @param {number[]} order Photo indexes to reveal, in order
   * @returns {{ canvas: HTMLCanvasElement, delayMs: number }[]}
   */
  function buildStripGifFrames(finished, empty, slots, order) {
    const scale = Math.min(1, GIF_MAX_W / finished.width, GIF_MAX_H / finished.height);

    const width = Math.round(finished.width * scale);
    const height = Math.round(finished.height * scale);

    const drawScaled = (source) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source, 0, 0, width, height);
      return canvas;
    };
    const finalCanvas = drawScaled(finished);
    const emptyCanvas = drawScaled(empty);

    const reveals = order.map((activeIndex, step) => {
      const canvas = drawScaled(emptyCanvas);
      const ctx = canvas.getContext("2d");
      const revealed = order.slice(0, step + 1);

      for (const slot of slots) {
        if (!revealed.includes(slot.index)) continue;
        ctx.save();
        traceSlot(ctx, slot, scale, 1);
        ctx.clip();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(finalCanvas, 0, 0);
        ctx.restore();
      }

      // Highlight ring, light on dark so it shows up on any photo
      for (const slot of slots) {
        if (slot.index !== activeIndex) continue;
        ctx.save();
        traceSlot(ctx, slot, scale, -8);
        ctx.strokeStyle = "rgba(0, 0, 0, 0.45)";
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.restore();
      }
      return { canvas, delayMs: GIF_STEP_MS };
    });

    return [
      { canvas: finalCanvas, delayMs: GIF_HOLD_MS },
      { canvas: emptyCanvas, delayMs: GIF_EMPTY_MS },
      ...reveals,
    ];
  }

  return {
    getLayoutGeometry,
    drawFilmPhoto,
    drawFittedText,
    renderPrint,
    buildStripGifFrames,
  };
})();
