// Converts the source photos in /assets-src into responsive WebP files in /public/images.
// Run with: npm run images
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets-src';
const OUT = 'public/images';
const WIDTHS = [640, 1280, 1920];
fs.mkdirSync(OUT, { recursive: true });

for (const f of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, f));
const manifest = {};
for (const file of fs.readdirSync(SRC)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const name = path.parse(file).name.toLowerCase();
  const input = path.join(SRC, file);
  const { width, height } = await sharp(input).metadata();
  // Every width below the source, plus the source width itself (capped at the largest target).
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, WIDTHS.at(-1))])];
  for (const w of widths) {
    await sharp(input).resize({ width: w }).webp({ quality: 74 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  manifest[name] = { widths, ratio: +(width / height).toFixed(4) };
}
fs.writeFileSync('src/data/image-manifest.json', JSON.stringify(manifest, null, 2));

// Logo: split the stacked logo into the dot mark (black + white) and build favicons.
const logo = path.join(SRC, 'logo.png');
const crop = await sharp(logo).extract({ left: 120, top: 30, width: 330, height: 350 }).png().toBuffer();
const trimmed = await sharp(crop).trim({ background: '#ffffff' }).toBuffer();
// Turn white paper into transparency: alpha = inverted luminance.
const meta = await sharp(trimmed).metadata();
const alpha = await sharp(trimmed).greyscale().negate().raw().toBuffer();
const solid = (v) => sharp({ create: { width: meta.width, height: meta.height, channels: 3, background: { r: v, g: v, b: v } } }).joinChannel(alpha, { raw: { width: meta.width, height: meta.height, channels: 1 } }).png().toBuffer();
const mark = await solid(20);
const markWhite = await solid(255);
await sharp(mark).toFile(path.join('public', 'logo-mark.png'));
await sharp(markWhite).toFile(path.join('public', 'logo-mark-white.png'));
await sharp(mark).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toFile(path.join('public', 'favicon.png'));
await sharp(mark).resize(180, 180, { fit: 'contain', background: '#f7f4ee' }).flatten({ background: '#f7f4ee' }).toFile(path.join('public', 'apple-touch-icon.png'));
await sharp(path.join(SRC, 'proj2-1.jpg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.join('public', 'og-image.jpg'));
console.log('images done');
