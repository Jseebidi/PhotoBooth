/**
 * PRISM//BOOTH — Pure-JS Animated GIF89a Encoder
 * Uses per-frame 15-bit Median-Cut adaptive 256-color palettes + Floyd-Steinberg dithering
 * and standard variable-width LZW compression for photographic-quality GIFs.
 */

window.BoothGif = (function () {
  const MAX_FLAT_COLORS = 24;

  /**
   * Find colors that cover a visible share of the frame, such as the strip
   * background, borders and text. They get exact palette entries.
   * @returns {Map<number, number>} 0xRRGGBB color to palette index
   */
  function findFlatColors(data, pixelCount) {
    const counts = new Map();
    for (let i = 0; i < pixelCount; i++) {
      const p = i * 4;
      const rgb = (data[p] << 16) | (data[p + 1] << 8) | data[p + 2];
      counts.set(rgb, (counts.get(rgb) || 0) + 1);
    }
    const top = [...counts]
      .filter(([, count]) => count > pixelCount * 0.002)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_FLAT_COLORS);
    return new Map(top.map(([rgb], index) => [rgb, index]));
  }

  /**
   * Build an adaptive 256-color palette for a single RGBA frame: flat colors first,
   * then Median Cut over a 5-bit-per-channel (32x32x32) histogram of the rest.
   */
  function buildAdaptivePalette(data, pixelCount, flatColors) {
    const HIST_SIZE = 32768;
    const counts = new Uint32Array(HIST_SIZE);
    const sumR = new Uint32Array(HIST_SIZE);
    const sumG = new Uint32Array(HIST_SIZE);
    const sumB = new Uint32Array(HIST_SIZE);

    for (let i = 0; i < pixelCount; i++) {
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (flatColors.has((r << 16) | (g << 8) | b)) continue;
      const bin = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      counts[bin]++;
      sumR[bin] += r;
      sumG[bin] += g;
      sumB[bin] += b;
    }

    const entries = [];
    for (let bin = 0; bin < HIST_SIZE; bin++) {
      const c = counts[bin];
      if (c > 0) {
        entries.push({
          r: Math.round(sumR[bin] / c),
          g: Math.round(sumG[bin] / c),
          b: Math.round(sumB[bin] / c),
          count: c,
        });
      }
    }

    const palette = new Uint8Array(256 * 3);
    for (const [rgb, index] of flatColors) {
      palette[index * 3] = rgb >> 16;
      palette[index * 3 + 1] = (rgb >> 8) & 0xff;
      palette[index * 3 + 2] = rgb & 0xff;
    }
    if (entries.length === 0) return palette;

    function createBox(items) {
      let minR = 255, maxR = 0;
      let minG = 255, maxG = 0;
      let minB = 255, maxB = 0;
      let total = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.r < minR) minR = it.r;
        if (it.r > maxR) maxR = it.r;
        if (it.g < minG) minG = it.g;
        if (it.g > maxG) maxG = it.g;
        if (it.b < minB) minB = it.b;
        if (it.b > maxB) maxB = it.b;
        total += it.count;
      }
      const rangeR = maxR - minR;
      const rangeG = maxG - minG;
      const rangeB = maxB - minB;
      return {
        items,
        total,
        maxRange: Math.max(rangeR, rangeG, rangeB),
        axis: rangeR >= rangeG && rangeR >= rangeB ? "r" : rangeG >= rangeB ? "g" : "b",
      };
    }

    const boxes = [createBox(entries)];
    while (boxes.length < 256 - flatColors.size) {
      let bestIdx = -1;
      let bestScore = -1;
      for (let i = 0; i < boxes.length; i++) {
        const box = boxes[i];
        if (box.items.length > 1 && box.maxRange > 0) {
          const score = box.maxRange * Math.sqrt(box.total);
          if (score > bestScore) {
            bestScore = score;
            bestIdx = i;
          }
        }
      }
      if (bestIdx === -1) break;

      const box = boxes.splice(bestIdx, 1)[0];
      const axis = box.axis;
      box.items.sort((a, b) => a[axis] - b[axis]);

      const halfTotal = box.total / 2;
      let acc = 0;
      // If one heavy color at the end holds the majority, split it off
      let splitAt = box.items.length - 1;
      for (let i = 0; i < box.items.length - 1; i++) {
        acc += box.items[i].count;
        if (acc >= halfTotal) {
          splitAt = i + 1;
          break;
        }
      }

      boxes.push(createBox(box.items.slice(0, splitAt)));
      boxes.push(createBox(box.items.slice(splitAt)));
    }

    for (let i = 0; i < boxes.length; i++) {
      const items = boxes[i].items;
      const slot = (flatColors.size + i) * 3;
      let tr = 0, tg = 0, tb = 0, tc = 0;
      for (let j = 0; j < items.length; j++) {
        const it = items[j];
        tr += it.r * it.count;
        tg += it.g * it.count;
        tb += it.b * it.count;
        tc += it.count;
      }
      palette[slot] = Math.round(tr / tc);
      palette[slot + 1] = Math.round(tg / tc);
      palette[slot + 2] = Math.round(tb / tc);
    }

    return palette;
  }

  /**
   * Map RGBA pixels to palette indices using Floyd-Steinberg error-diffusion dithering
   * and a memoized 15-bit nearest-color cache. Flat colors are copied without dithering.
   */
  function quantizeWithDither(data, width, height, palette, flatColors) {
    const count = width * height;
    const out = new Uint8Array(count);
    const cache = new Int16Array(32768);
    cache.fill(-1);

    function nearestColor(r, g, b) {
      const cr = r < 0 ? 0 : r > 255 ? 255 : r | 0;
      const cg = g < 0 ? 0 : g > 255 ? 255 : g | 0;
      const cb = b < 0 ? 0 : b > 255 ? 255 : b | 0;
      const bin = ((cr >> 3) << 10) | ((cg >> 3) << 5) | (cb >> 3);
      const cached = cache[bin];
      if (cached !== -1) return cached;

      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < 256; i++) {
        const p = i * 3;
        const dr = cr - palette[p];
        const dg = cg - palette[p + 1];
        const db = cb - palette[p + 2];
        // Perceptual luma-weighted squared distance
        const dist = dr * dr * 0.299 + dg * dg * 0.587 + db * db * 0.114;
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
          if (dist === 0) break;
        }
      }
      cache[bin] = bestIdx;
      return bestIdx;
    }

    // Two-row floating error buffers (RGB) for Floyd-Steinberg diffusion
    let errCurr = new Float32Array((width + 2) * 3);
    let errNext = new Float32Array((width + 2) * 3);

    for (let y = 0; y < height; y++) {
      errNext.fill(0);
      const rowOffset = y * width;

      for (let x = 0; x < width; x++) {
        const idx = rowOffset + x;
        const p = idx * 4;
        const eIdx = (x + 1) * 3;

        const flatIdx = flatColors.get((data[p] << 16) | (data[p + 1] << 8) | data[p + 2]);
        if (flatIdx !== undefined) {
          out[idx] = flatIdx;
          continue;
        }

        const oldR = Math.max(0, Math.min(255, data[p] + errCurr[eIdx]));
        const oldG = Math.max(0, Math.min(255, data[p + 1] + errCurr[eIdx + 1]));
        const oldB = Math.max(0, Math.min(255, data[p + 2] + errCurr[eIdx + 2]));

        const palIdx = nearestColor(oldR, oldG, oldB);
        out[idx] = palIdx;

        const pp = palIdx * 3;
        const qErrR = (oldR - palette[pp]) * 0.85;
        const qErrG = (oldG - palette[pp + 1]) * 0.85;
        const qErrB = (oldB - palette[pp + 2]) * 0.85;

        // Right (7/16)
        const rIdx = (x + 2) * 3;
        errCurr[rIdx] += qErrR * 0.4375;
        errCurr[rIdx + 1] += qErrG * 0.4375;
        errCurr[rIdx + 2] += qErrB * 0.4375;

        // Bottom-left (3/16)
        const blIdx = x * 3;
        errNext[blIdx] += qErrR * 0.1875;
        errNext[blIdx + 1] += qErrG * 0.1875;
        errNext[blIdx + 2] += qErrB * 0.1875;

        // Bottom (5/16)
        errNext[eIdx] += qErrR * 0.3125;
        errNext[eIdx + 1] += qErrG * 0.3125;
        errNext[eIdx + 2] += qErrB * 0.3125;

        // Bottom-right (1/16)
        errNext[rIdx] += qErrR * 0.0625;
        errNext[rIdx + 1] += qErrG * 0.0625;
        errNext[rIdx + 2] += qErrB * 0.0625;
      }

      const tmp = errCurr;
      errCurr = errNext;
      errNext = tmp;
    }

    return out;
  }

  function lzwEncode(indices, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const endCode = clearCode + 1;
    const outBytes = [];

    let bitBuf = 0;
    let bitCount = 0;

    function writeBits(code, size) {
      bitBuf |= code << bitCount;
      bitCount += size;
      while (bitCount >= 8) {
        outBytes.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCount -= 8;
      }
    }

    let dict = new Map();
    let codeSize = minCodeSize + 1;
    let nextCode = endCode + 1;

    function resetDict() {
      dict.clear();
      codeSize = minCodeSize + 1;
      nextCode = endCode + 1;
    }

    writeBits(clearCode, codeSize);

    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const existing = dict.get(key);
      if (existing !== undefined) {
        prefix = existing;
      } else {
        writeBits(prefix, codeSize);
        if (nextCode < 4096) {
          dict.set(key, nextCode);
          nextCode++;
          if (nextCode > (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          writeBits(clearCode, codeSize);
          resetDict();
        }
        prefix = k;
      }
    }

    writeBits(prefix, codeSize);
    writeBits(endCode, codeSize);
    if (bitCount > 0) {
      outBytes.push(bitBuf & 0xff);
    }
    return outBytes;
  }

  /** Smallest rectangle containing every pixel that differs between two RGBA frames. */
  function findChangedRect(prev, next, width, height) {
    const a = new Uint32Array(prev.buffer);
    const b = new Uint32Array(next.buffer);
    let left = width;
    let right = -1;
    let top = height;
    let bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0, i = y * width; x < width; x++, i++) {
        if (a[i] === b[i]) continue;
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        bottom = y;
      }
    }
    if (right < 0) return { x: 0, y: 0, w: 1, h: 1 };
    return { x: left, y: top, w: right - left + 1, h: bottom - top + 1 };
  }

  /**
   * Encode canvases of equal size into an endlessly looping GIF. After the first
   * frame only the changed area is stored, which keeps files small and fast.
   * @param {{ canvas: HTMLCanvasElement, delayMs: number }[]} frames
   * @returns {Blob}
   */
  function encodeFrames(frames) {
    if (!frames.length) {
      throw new Error("No frames to encode");
    }
    const { width, height } = frames[0].canvas;
    let previous = null;

    const bytes = [];
    const pushStr = (s) => {
      for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    };
    const pushU16 = (v) => {
      bytes.push(v & 0xff, (v >> 8) & 0xff);
    };

    // GIF89a Header
    pushStr("GIF89a");
    // Logical Screen Descriptor (no global color table; each frame carries an adaptive local palette)
    pushU16(width);
    pushU16(height);
    bytes.push(0x70, 0x00, 0x00);

    // Netscape 2.0 Looping Extension (infinite loop)
    bytes.push(0x21, 0xff, 0x0b);
    pushStr("NETSCAPE2.0");
    bytes.push(0x03, 0x01);
    pushU16(0);
    bytes.push(0x00);

    // Frames
    for (const { canvas, delayMs } of frames) {
      const ctx = canvas.getContext("2d");
      const full = ctx.getImageData(0, 0, width, height).data;
      const rect = previous ? findChangedRect(previous, full, width, height) : { x: 0, y: 0, w: width, h: height };
      previous = full;
      const data = ctx.getImageData(rect.x, rect.y, rect.w, rect.h).data;
      const flatColors = findFlatColors(data, rect.w * rect.h);
      const localPalette = buildAdaptivePalette(data, rect.w * rect.h, flatColors);
      const indexed = quantizeWithDither(data, rect.w, rect.h, localPalette, flatColors);

      // Graphic Control Extension (keep the previous frame underneath)
      bytes.push(0x21, 0xf9, 0x04, 0x04);
      pushU16(Math.max(2, Math.round(delayMs / 10)));
      bytes.push(0x00, 0x00);

      // Image Descriptor with Local Color Table (flag=1, size=7 => 256 entries)
      bytes.push(0x2c);
      pushU16(rect.x);
      pushU16(rect.y);
      pushU16(rect.w);
      pushU16(rect.h);
      bytes.push(0x87);

      // Local Color Table (768 bytes)
      for (let i = 0; i < localPalette.length; i++) {
        bytes.push(localPalette[i]);
      }

      // Image Data
      const minCodeSize = 8;
      bytes.push(minCodeSize);
      const compressed = lzwEncode(indexed, minCodeSize);
      for (let i = 0; i < compressed.length; i += 255) {
        const chunkLen = Math.min(255, compressed.length - i);
        bytes.push(chunkLen);
        for (let j = 0; j < chunkLen; j++) {
          bytes.push(compressed[i + j]);
        }
      }
      bytes.push(0x00); // Block Terminator
    }

    // GIF Trailer
    bytes.push(0x3b);
    return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
  }

  return { encodeFrames };
})();
