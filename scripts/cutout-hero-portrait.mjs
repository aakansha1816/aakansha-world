/**
 * Cuts the hero portrait out of its background.
 *
 * Run with:  npm i --no-save sharp && node scripts/cutout-hero-portrait.mjs <src> [out]
 *
 * The source artwork ships with no alpha channel at all — what looks like
 * transparency is an opaque grey checkerboard painted into the pixels, which
 * would show as a grey slab on the page. This floods that in from the edges
 * (near-neutral and very light, so the ink outline around the figure stops it),
 * knocks it out, peels the anti-aliased rim the flood leaves behind, and trims
 * to what's left.
 */
import sharp from 'sharp';

const SRC = process.argv[2];
const OUT = process.argv[3] ?? 'public/images/hero-portrait.webp';
if (!SRC) {
  console.error('usage: node scripts/cutout-hero-portrait.mjs <src> [out]');
  process.exit(1);
}

const LIGHT = 214;   // mean channel at or above this counts as background
const NEUTRAL = 14;  // max channel spread for "grey enough" to be background
const PEEL = 2;      // rings of washed-out edge pixels to clear afterwards

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = Buffer.from(data);

const isBackground = (i) => {
  if (px[i * 4 + 3] < 16) return true;
  const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
  return Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL && (r + g + b) / 3 >= LIGHT;
};

// Flood the background inwards from every border pixel.
const out = new Uint8Array(W * H);
const stack = [];
for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
while (stack.length) {
  const i = stack.pop();
  if (out[i] || !isBackground(i)) continue;
  out[i] = 1;
  const x = i % W, y = (i - x) / W;
  if (x > 0) stack.push(i - 1);
  if (x < W - 1) stack.push(i + 1);
  if (y > 0) stack.push(i - W);
  if (y < H - 1) stack.push(i + W);
}

// Each peel pass clears one more ring of light, washed-out edge pixels — the
// halo where the artwork was anti-aliased against the background it shipped on.
for (let pass = 0; pass < PEEL; pass++) {
  const add = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (out[i]) continue;
      const touches =
        (x > 0 && out[i - 1]) || (x < W - 1 && out[i + 1]) ||
        (y > 0 && out[i - W]) || (y < H - 1 && out[i + W]);
      if (!touches) continue;
      const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
      if (Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL + 10 && (r + g + b) / 3 >= LIGHT - 24)
        add.push(i);
    }
  if (!add.length) break;
  for (const i of add) out[i] = 1;
}

let cleared = 0, minx = W, maxx = -1, miny = H, maxy = -1;
for (let i = 0; i < W * H; i++) {
  if (out[i]) {
    px[i * 4 + 3] = 0;
    cleared++;
    continue;
  }
  const x = i % W, y = (i - x) / W;
  if (x < minx) minx = x;
  if (x > maxx) maxx = x;
  if (y < miny) miny = y;
  if (y > maxy) maxy = y;
}

const w = maxx - minx + 1, h = maxy - miny + 1;
await sharp(px, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: minx, top: miny, width: w, height: h })
  .webp({ quality: 88 })
  .toFile(OUT);

console.log(`cleared ${cleared}px of background (${((cleared / (W * H)) * 100).toFixed(1)}%)`);
console.log(`trimmed ${W}x${H} -> ${w}x${h} (offset ${minx},${miny})`);
console.log(`aspect-ratio: ${w} / ${h}`);
console.log('wrote', OUT);
