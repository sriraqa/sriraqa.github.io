// Shrinks large images in src/assets in place. Runs before every build.
// Finished files are recorded by hash so they are never compressed twice.
import { createHash } from "crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import sharp from "sharp";

const ASSETS = "src/assets";
const RECORD = "scripts/compressed-images.json";
const MIN_BYTES = 200 * 1024;
const MAX_SIZE = 1600;

const hash = (data) => createHash("sha256").update(data).digest("hex");
const done = new Set(
  existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, "utf8")) : []
);
const alreadyDone = done.size;

const files = readdirSync(ASSETS, { recursive: true })
  .filter((file) => /\.(png|jpe?g)$/i.test(file))
  .map((file) => join(ASSETS, file));

for (const file of files) {
  const original = readFileSync(file);
  if (original.length < MIN_BYTES || done.has(hash(original))) continue;

  const { format } = await sharp(original).metadata();
  const resized = sharp(original).rotate().resize({
    width: MAX_SIZE,
    height: MAX_SIZE,
    fit: "inside",
    withoutEnlargement: true,
  });
  const compressed = await (format === "png"
    ? resized.png({ palette: true, quality: 85 })
    : resized.jpeg({ quality: 80, mozjpeg: true })
  ).toBuffer();

  const result = compressed.length < original.length ? compressed : original;
  if (result !== original) writeFileSync(file, result);
  done.add(hash(result));

  const kb = (data) => `${Math.round(data.length / 1024)} KB`;
  console.log(`${file}: ${kb(original)} -> ${kb(result)}`);
}

if (done.size !== alreadyDone) {
  writeFileSync(RECORD, JSON.stringify([...done].sort(), null, 2) + "\n");
}
