// Prepares the client's own photos (content/client-photos) for the demo homepage:
// crops, converts to WebP in several widths into public/img/. Run once: node scripts/build-images.mjs
// The logo is cut from the client's current site header (audit/screens/home-mobile-fold.png, 2x) and its
// light background is made transparent; a vector logo is requested from the client (design/concept.md §11).
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = (f) => path.join(root, "content", "client-photos", f);
const out = path.join(root, "site", "public", "img");
mkdirSync(out, { recursive: true });

// name, source, crop {left, top, width, height} in source pixels (null = whole), output widths
const jobs = [
  ["hero", "photo-12.jpg", { left: 330, top: 0, width: 800, height: 1000 }, [480, 720, 960]],
  ["team-two", "photo-16.jpg", { left: 520, top: 0, width: 800, height: 1000 }, [400, 640, 800]],
  ["team-group", "photo-11.jpg", null, [640, 960, 1280]],
  ["life-bench", "photo-09.jpg", null, [640, 960, 1280]],
  ["life-books", "photo-23.jpg", { left: 40, top: 0, width: 800, height: 1000 }, [400, 640, 800]],
  ["life-fair", "photo-04.jpg", { left: 180, top: 0, width: 1000, height: 1000 }, [400, 640, 900]],
  ["life-yard", "photo-03.jpg", { left: 250, top: 0, width: 1000, height: 1000 }, [400, 640, 900]],
];

for (const [name, file, crop, widths] of jobs) {
  for (const w of widths) {
    let img = sharp(src(file)).rotate();
    if (crop) img = img.extract(crop);
    await img
      .resize({ width: w, withoutEnlargement: true })
      .modulate({ saturation: 1.03 })
      .recomb([[1.03, 0, 0], [0, 1, 0], [0, 0, 0.96]])
      .webp({ quality: 74, effort: 5 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
  const meta = await sharp(path.join(out, `${name}-${widths[widths.length - 1]}.webp`)).metadata();
  console.log(name, widths.join("/"), `${meta.width}x${meta.height}`);
}

// Logo: crop + light background to alpha.
const shot = path.join(root, "audit", "screens", "home-mobile-fold.png");
const { data, info } = await sharp(shot)
  .extract({ left: 44, top: 34, width: 506, height: 114 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const min = Math.min(r, g, b);
  // near-white background → transparent, soft edge between 215 and 245
  if (min >= 245) data[i + 3] = 0;
  else if (min > 215) data[i + 3] = Math.round(((245 - min) / 30) * 255);
}
const logo = sharp(data, { raw: info });
await logo.clone().png({ compressionLevel: 9 }).toFile(path.join(out, "logo.png"));
await logo.clone().webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, "logo.webp"));
console.log("logo", `${info.width}x${info.height}`);
