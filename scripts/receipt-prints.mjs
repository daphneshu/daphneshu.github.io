// Turns the photos on the receipt home page into black-dot prints, like a thermal printer would.
// Run with `npm run prints` after adding a project photo or changing `receiptPhotos`.
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { projects } from "../src/data/site.ts";
import { printPath, receiptPhotos, stillPath, thumbPath } from "../src/data/receipt.ts";

const DOTS = 480; // one dot per pixel at the receipt's full width

const THUMB = 128; // shown at half this size

const wanted = new Set([
  ...projects.flatMap((p) => [p.image, ...(p.more ?? [])]).filter(Boolean).map(stillPath),
  ...receiptPhotos,
]);

async function print(input, out) {
  const { data, info } = await input
    .flatten({ background: "#fff" })
    .greyscale()
    .normalise({ lower: 1, upper: 99 })
    .gamma(1.5)
    .sharpen({ sigma: 1 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const grey = Float32Array.from({ length: w * h }, (_, i) => data[i * c]);
  const rgba = Buffer.alloc(w * h * 4); // ink is opaque, paper is see-through
  // Atkinson dithering: keeps highlights clean, which suits thermal paper
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const white = grey[i] > 127;
    const err = (grey[i] - (white ? 255 : 0)) / 8;
    if (!white) rgba.set([34, 28, 28, 255], i * 4);
    for (const [dx, dy] of [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]]) {
      if (x + dx >= 0 && x + dx < w && y + dy < h) grey[i + dy * w + dx] += err;
    }
  }
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .png({ palette: true, colours: 2, dither: 0, compressionLevel: 9 })
    .toFile(`public${out}`);
  return [w, h];
}

await mkdir("public/receipt", { recursive: true });
const sizes = {};
for (const src of wanted) {
  // Plots and diagrams are mostly white and have small lettering, so they get finer dots
  const { channels } = await sharp(await sharp(`public${src}`).greyscale().toBuffer()).stats();
  const width = channels[0].mean > 170 ? DOTS * 2 : DOTS;
  sizes[src] = await print(sharp(`public${src}`).rotate().resize({ width }), printPath(src));
}
for (const p of projects) {
  if (p.image) await print(sharp(`public${p.image}`).rotate().resize(THUMB, THUMB, { fit: "cover", position: "attention" }), thumbPath(p.image));
}
await writeFile("src/data/receipt-prints.json", JSON.stringify(sizes, null, 2) + "\n");
console.log(`${wanted.size} prints written to public/receipt`);
