// Downloads the demo photos (Unsplash, free to use) into public/photos before the build.
// The page still works without them: illustrations sit underneath every photo.
// Set PHOTO_DIR=<folder> to copy local files named <key>.jpg instead of downloading.
import { mkdir, writeFile, readFile, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const PHOTOS = {
  bridge: "Fn27DlI8bZ8", // julian-timmerman
  train: "-E7dpukTajA", // llxvisuals
  hike: "zO0le9E7Ono", // benjamin-chambon
  lake: "T7K4aEPoGGk", // pietro-de-grandi
  cable: "ZG-1sjLtvd0", // queensland-australia
};
const dir = new URL("../public/photos/", import.meta.url).pathname;
await mkdir(dir, { recursive: true });

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("sharp not found, saving originals");
}

for (const [key, id] of Object.entries(PHOTOS)) {
  const out = `${dir}${key}.jpg`;
  if (existsSync(out)) continue;
  try {
    let buf;
    if (process.env.PHOTO_DIR) {
      buf = await readFile(`${process.env.PHOTO_DIR}/${key}.jpg`);
    } else {
      const res = await fetch(`https://unsplash.com/photos/${id}/download?force=true`, { redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
    }
    if (sharp) buf = await sharp(buf).resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 78 }).toBuffer();
    await writeFile(out, buf);
    console.log(`photo ${key}: ok (${Math.round(buf.length / 1024)} KB)`);
  } catch (e) {
    console.warn(`photo ${key}: skipped (${e.message})`);
  }
}
