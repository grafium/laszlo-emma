/**
 * Astro's own sharp image service, plus one thing: cropping a photo to the shape of its frame
 * around a focus point given the way CSS object-position gives it ("50% 38%").
 *
 * In the page the frame shows the photo with object-fit: cover, so whatever falls outside the
 * frame is never seen. Cutting it away at build time with the same rule leaves exactly the
 * visible part: the picture looks the same, and the file is smaller.
 */
import type { LocalImageService } from 'astro';
import sharpService from 'astro/assets/services/sharp';
import sharp from 'sharp';

const FOCUS = /^\s*(\d+(?:\.\d+)?)%\s+(\d+(?:\.\d+)?)%\s*$/;

// One photo is cut the same way for every width and format, so keep each cut once.
const cuts = new Map<string, Promise<Uint8Array>>();

const service: LocalImageService = {
  ...sharpService,

  async transform(inputBuffer, transform, config, logger) {
    const focus = typeof transform.position === 'string' ? transform.position.match(FOCUS) : null;
    if (transform.fit !== 'cover' || !focus || !transform.width || !transform.height) {
      return sharpService.transform(inputBuffer, transform, config, logger);
    }

    const meta = await sharp(inputBuffer).metadata();
    const turned = (meta.orientation ?? 1) >= 5;
    const w = (turned ? meta.height : meta.width) ?? 0;
    const h = (turned ? meta.width : meta.height) ?? 0;
    const frame = transform.width / transform.height;

    // The same arithmetic as object-position: the free space is shared out by the percentage.
    let crop = { left: 0, top: 0, width: w, height: h };
    if (w / h > frame) {
      const width = Math.round(h * frame);
      crop = { left: Math.round(((w - width) * Number(focus[1])) / 100), top: 0, width, height: h };
    } else if (w / h < frame) {
      const height = Math.round(w / frame);
      crop = { left: 0, top: Math.round(((h - height) * Number(focus[2])) / 100), width: w, height };
    }

    const key = `${transform.src}|${crop.left},${crop.top},${crop.width},${crop.height}`;
    if (!cuts.has(key)) {
      // Lossless in between, so the only compression is the final one, as before.
      cuts.set(key, sharp(inputBuffer).rotate().extract(crop).png({ compressionLevel: 1 }).toBuffer());
    }
    const cut = await cuts.get(key)!;

    const { height: _h, fit: _f, position: _p, ...rest } = transform;
    return sharpService.transform(cut, { ...rest, width: Math.min(transform.width, crop.width) }, config, logger);
  },
};

export default service;
