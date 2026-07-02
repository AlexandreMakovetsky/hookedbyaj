// One-time helper: strip the baked-in "transparent checkerboard" background
// from PNGs that were exported without a real alpha channel.
//
// Strategy: flood-fill from the image edges. Any pixel that is (a) light and
// near-neutral gray/white AND (b) reachable from the border without crossing
// the artwork gets its alpha set to 0. The artwork itself is protected because
// it's ringed by dark ink outlines that the flood-fill can't cross.
//
// Usage:  node scripts/remove-bg.mjs <input.png> [output.png]
// If output is omitted, the input is overwritten (a .bak copy is saved first).

import sharp from "sharp";
import { promises as fs } from "node:fs";
import path from "node:path";

const [, , inputArg, outputArg] = process.argv;
if (!inputArg) {
  console.error("Usage: node scripts/remove-bg.mjs <input.png> [output.png]");
  process.exit(1);
}

const inputPath = path.resolve(inputArg);
const outputPath = outputArg ? path.resolve(outputArg) : inputPath;

// A pixel is considered "background-like" if it is bright and near-neutral.
// Threshold tuned for the light-gray + white checker pattern in these files.
function isBgLike(r, g, b) {
  const min = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  return min >= 195 && max - min <= 25;
}

async function main() {
  const img = sharp(inputPath).ensureAlpha();
  const { data, info } = await img
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  if (channels !== 4) {
    throw new Error(`Expected 4-channel output, got ${channels}`);
  }

  const pixelCount = width * height;
  const visited = new Uint8Array(pixelCount);

  // BFS queue as flat array of pixel indices
  const queue = [];

  // Seed from every edge pixel that looks like background
  const seedEdge = (x, y) => {
    const i = y * width + x;
    if (visited[i]) return;
    const off = i * 4;
    if (isBgLike(data[off], data[off + 1], data[off + 2])) {
      visited[i] = 1;
      queue.push(i);
    }
  };
  for (let x = 0; x < width; x++) {
    seedEdge(x, 0);
    seedEdge(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    seedEdge(0, y);
    seedEdge(width - 1, y);
  }

  // 4-connected flood fill
  while (queue.length) {
    const i = queue.pop();
    const x = i % width;
    const y = (i - x) / width;
    const neighbors = [
      x > 0 ? i - 1 : -1,
      x < width - 1 ? i + 1 : -1,
      y > 0 ? i - width : -1,
      y < height - 1 ? i + width : -1,
    ];
    for (const n of neighbors) {
      if (n < 0 || visited[n]) continue;
      const off = n * 4;
      if (isBgLike(data[off], data[off + 1], data[off + 2])) {
        visited[n] = 1;
        queue.push(n);
      }
    }
  }

  // Clear alpha on all reached pixels
  let cleared = 0;
  for (let i = 0; i < pixelCount; i++) {
    if (visited[i]) {
      data[i * 4 + 3] = 0;
      cleared++;
    }
  }

  // Backup input if we're overwriting
  if (outputPath === inputPath) {
    const bak = inputPath + ".bak";
    try {
      await fs.copyFile(inputPath, bak, fs.constants.COPYFILE_EXCL);
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
    }
  }

  await sharp(data, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(outputPath);

  const pct = ((cleared / pixelCount) * 100).toFixed(1);
  console.log(
    `${path.basename(inputPath)} → ${path.basename(outputPath)}: cleared ${cleared} px (${pct}%)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
