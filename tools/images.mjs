// The page images of the runs, which are kept only on the computer that ran
// the tests, and their conversion for the site.
//
// Most pages look the same in every version, so the images are named by their
// content and each is published once. Lossless WebP takes a quarter of the PNG
// size and keeps every pixel, which the viewer needs to compute differences.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { modulePaths, root } from "./extract.mjs";

// The differences are not needed, because the viewer computes them.
const imageDirs = [
  "actual",
  "baseline",
  "actual-reference",
  "baseline-reference",
];
const cacheDir = path.join(root, ".wpt-state/images");
/** The converted images, named as in the site. */
export const webpDir = path.join(cacheDir, "webp");

async function hashModule(runId, modulePath) {
  const lines = [];
  for (const dir of imageDirs) {
    const absDir = path.join(root, runId, modulePath, dir);
    if (!fs.existsSync(absDir)) continue;
    const names = fs
      .readdirSync(absDir)
      .filter((name) => /^\d.*\.png$/.test(name));
    for (let i = 0; i < names.length; i += 32) {
      lines.push(
        ...(await Promise.all(
          names.slice(i, i + 32).map(async (name) => {
            const data = await fs.promises.readFile(path.join(absDir, name));
            const hash = createHash("sha256").update(data).digest("hex");
            return `${modulePath}\t${dir}/${name}\t${data.length}\t${hash.slice(0, 20)}`;
          }),
        )),
      );
    }
  }
  return lines;
}

/**
 * The content hash of every page image of a run:
 * Map of module path → Map of image path → { size, hash }.
 *
 * Reading all images takes minutes, so the hashes are kept in .wpt-state/.
 * They are made again when a report of the run is newer.
 */
export async function hashImages(runId) {
  const file = path.join(cacheDir, `${runId}.tsv`);
  const newest = Math.max(
    ...modulePaths.map(
      (m) => fs.statSync(path.join(root, runId, m, "report.json")).mtimeMs,
    ),
  );
  if (!fs.existsSync(file) || fs.statSync(file).mtimeMs < newest) {
    const lines = [];
    for (const modulePath of modulePaths) {
      lines.push(...(await hashModule(runId, modulePath)));
    }
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(`${file}.part`, `${lines.join("\n")}\n`);
    fs.renameSync(`${file}.part`, file);
  }
  const modules = new Map(modulePaths.map((m) => [m, new Map()]));
  for (const line of fs.readFileSync(file, "utf8").trimEnd().split("\n")) {
    const [modulePath, name, size, hash] = line.split("\t");
    modules.get(modulePath).set(name, { size: Number(size), hash });
  }
  return modules;
}

/** The path of an image in the site, relative to images/. */
export const imageName = (hash) => `${hash.slice(0, 2)}/${hash.slice(2)}.webp`;

/**
 * Convert images to WebP, keeping them in .wpt-state/ for the next time.
 *
 * @param images Map of hash → path of the PNG file.
 */
export async function convertImages(images) {
  const run = promisify(execFile);
  const missing = [...images].filter(
    ([hash]) => !fs.existsSync(path.join(webpDir, imageName(hash))),
  );
  for (const dir of new Set(missing.map(([hash]) => hash.slice(0, 2)))) {
    fs.mkdirSync(path.join(webpDir, dir), { recursive: true });
  }
  let next = 0;
  const work = async () => {
    while (next < missing.length) {
      const [hash, source] = missing[next++];
      const file = path.join(webpDir, imageName(hash));
      const args = ["-quiet", "-lossless", "-exact", "-z", "6"];
      await run("cwebp", [...args, source, "-o", `${file}.part`]);
      fs.renameSync(`${file}.part`, file);
      if (next % 5000 === 0) {
        console.log(`Converted ${next} of ${missing.length} images`);
      }
    }
  };
  const workers = Math.max(1, os.availableParallelism() - 2);
  await Promise.all(Array.from({ length: workers }, work));
  return missing.length;
}
