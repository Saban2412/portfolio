const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const assets = [
  {
    source: "images/moja-Photoroom.png",
    output: "dist/images/optimized/portrait.webp",
    width: 1000,
    height: 1250,
  },
  {
    source: "images/3d-Photoroom.png",
    output: "dist/images/optimized/code-window.webp",
    width: 1100,
    height: 900,
  },
  {
    source: "images/Github_3D.png",
    output: "dist/images/optimized/github-activity.webp",
    width: 720,
    height: 720,
  },
];

async function optimizeImages() {
  await Promise.all(
    assets.map(async ({ source, output, width, height }) => {
      await fs.mkdir(path.dirname(output), { recursive: true });
      await sharp(source)
        .resize({ width, height, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(output);
      await fs.rm(path.join("dist", source), { force: true });
    }),
  );
}

optimizeImages().catch((error) => {
  console.error("Unable to optimize portfolio images", error);
  process.exitCode = 1;
});
