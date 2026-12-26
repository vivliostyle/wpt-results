// Generates the whole site in _site/ and publishes it to the gh-pages branch:
// the pages, one image comparison viewer with the data of every report, and the
// images it shows.
//
// The images and report.json exist only on the computer that ran the tests, so
// the runs that are already published are taken over from gh-pages.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build, siteTitle } from "./build.mjs";
import { loadRuns, modulePaths, readHtmlRows, root } from "./extract.mjs";
import { command, git, UserError } from "./git.mjs";
import { convertImages, hashImages, imageName, webpDir } from "./images.mjs";

const outDir = path.join(root, "_site");
const stateDir = path.join(root, ".wpt-state");
const siteBranch = "gh-pages";
const publishedRef = `refs/remotes/origin/${siteBranch}`;
const toolDir = path.resolve(
  root,
  process.env.VIVLIOSTYLE_JS || "../vivliostyle.js",
);

/**
 * The viewer generator of vivliostyle.js. Always the one of origin/master, so
 * that the site does not depend on the branch that is checked out.
 */
function fetchViewerScript() {
  const name = "layout-regression-viewer";
  const toolGit = (...args) => command("git", ["-C", toolDir, ...args]);
  toolGit("fetch", "--quiet", "origin", "master");
  const copyDir = path.join(stateDir, "viewer");
  fs.mkdirSync(copyDir, { recursive: true });
  for (const file of [`${name}.mjs`, `${name}.html`]) {
    fs.writeFileSync(
      path.join(copyDir, file),
      `${toolGit("show", `origin/master:scripts/${file}`)}\n`,
    );
  }
  return path.join(copyDir, `${name}.mjs`);
}

/** Check early what is needed later, because a run takes hours. */
export function checkCanBuildSite() {
  fetchViewerScript();
  try {
    command("cwebp", ["-version"]);
  } catch {
    throw new UserError(
      "cwebp is needed to publish the images. Install it, e.g. with: brew install webp",
    );
  }
}

/** The errors in the notes of a row, "<side>[-reference (<file>)]: <message>". */
function parseErrors(notes, labels) {
  const errors = [];
  for (const note of notes.split(" | ")) {
    const side = Object.values(labels).find(
      (label) => note.startsWith(`${label}:`) || note.startsWith(`${label}-`),
    );
    if (!side) continue;
    const [, referenceFile, message] = note
      .slice(side.length)
      .match(/^(?:-reference \((.*?)\))?: ([^]*)$/);
    errors.push({
      side,
      referenceFile,
      error: { message, timeout: message.startsWith("Timeout") },
    });
  }
  return errors;
}

/** The report of a run up to v2.44.0, which has only report.html. */
function reportFromHtml(file, run) {
  const { generatedAt, rows } = readHtmlRows(file);
  const labels = {
    actual: run.actual.version ?? run.actual.label,
    baseline: run.baseline.version ?? run.baseline.label,
  };
  return {
    generatedAt,
    labels,
    options: { mode: "reftest-diff", wptBaseUrl: "https://wpt.live/" },
    entries: rows.map((row) => ({
      id: row.id,
      category: row.category,
      title: row.title,
      file: [row.title],
      sourceUrl: row.sourceUrl,
      actualStatus: row.to,
      baselineStatus: row.from,
      changeType: row.type,
      actualUrl: row.actualUrl,
      baselineUrl: row.baselineUrl,
      references: row.references,
      errors: parseErrors(row.notes, labels),
      // The pages that differ are not known without the images.
      difference: row.pageCountMismatch
        ? { pageCountMismatch: true, pages: [] }
        : null,
    })),
  };
}

const redirect = (href) => `<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${href}">
<meta http-equiv="refresh" content="0; url=${href}">
<p>This report has moved to <a href="${href}">the image comparison viewer</a>.</p>
</html>
`;

const dataFile = "viewer-data.js";
const parseData = (text) =>
  JSON.parse(text.slice("showReport(".length, text.lastIndexOf(")")));
const stringifyData = (data, viewer) =>
  `showReport(${viewer.stringifyViewerData(data)});\n`;

/** Fetch the published site and return its commit, or null when none. */
function fetchPublished() {
  if (!git("ls-remote", "--heads", "origin", `refs/heads/${siteBranch}`)) {
    return null;
  }
  git(
    "fetch",
    "--quiet",
    "origin",
    `+refs/heads/${siteBranch}:${publishedRef}`,
  );
  return git("rev-parse", publishedRef);
}

/** Extract a directory of a commit. */
function extract(commit, dir, outDir, tarOptions = []) {
  const file = path.join(stateDir, "extract.tar");
  fs.mkdirSync(outDir, { recursive: true });
  git("archive", "-o", file, commit, "--", dir);
  command("tar", ["-xf", file, "-C", outDir, ...tarOptions]);
  fs.rmSync(file);
}

/**
 * The published data of a run as Map of module path → text, or null when the
 * run is not published or has been made again since.
 */
function readPublishedRun(run, commit) {
  if (!commit || !git("ls-tree", commit, "--", run.id)) return null;
  const dir = path.join(stateDir, "published");
  fs.rmSync(dir, { recursive: true, force: true });
  extract(commit, run.id, dir);
  const texts = new Map();
  for (const { path: modulePath, generatedAt } of run.modules) {
    const file = path.join(dir, run.id, modulePath, dataFile);
    const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
    if (!text || parseData(text).generatedAt !== generatedAt) return null;
    texts.set(modulePath, text);
  }
  fs.rmSync(dir, { recursive: true });
  return texts;
}

const hasOriginals = (run) =>
  modulePaths.every((modulePath) =>
    fs.existsSync(path.join(root, run.id, modulePath, "report.json")),
  );

/**
 * Make the data of a run from its reports, as readPublishedRun returns it.
 * Adds the PNG files of its images to `images`.
 */
async function makeRun(run, viewer, images) {
  const hashes = hasOriginals(run) ? await hashImages(run.id) : null;
  const texts = new Map();
  for (const { path: modulePath, generatedAt } of run.modules) {
    const reportDir = path.join(root, run.id, modulePath);
    const report = hashes
      ? JSON.parse(fs.readFileSync(path.join(reportDir, "report.json"), "utf8"))
      : reportFromHtml(path.join(reportDir, "report.html"), run);
    if (report.generatedAt !== generatedAt) {
      throw new UserError(
        `The report of ${run.id}/${modulePath} is not the one in data/. Finish the run first.`,
      );
    }
    const depth = modulePath.split("/").length;
    const data = viewer.buildViewerData(report, {
      reportDir: hashes ? reportDir : path.join(root, "no-images"),
      imageBase: `${"../".repeat(depth + 1)}images/`,
      links: [{ label: "All modules", href: "../".repeat(depth) }],
      resolveImage: (name) => {
        const image = hashes.get(modulePath).get(name);
        if (!image) throw new Error(`Not hashed: ${reportDir}/${name}`);
        images.set(image.hash, path.join(reportDir, name));
        return imageName(image.hash);
      },
    });
    texts.set(modulePath, stringifyData(data, viewer));
  }
  return texts;
}

/**
 * Generate _site/.
 *
 * @param options.regenerate Make the runs again from their reports where these
 *   are available, instead of taking over what is published.
 * @returns The commit of the published site it was made from, or null.
 */
export async function buildSite({ regenerate = false } = {}) {
  const viewerScript = fetchViewerScript();
  const viewer = await import(pathToFileURL(viewerScript));
  fs.mkdirSync(stateDir, { recursive: true });
  const published = fetchPublished();

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir);
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
  fs.cpSync(path.join(root, "assets"), path.join(outDir, "assets"), {
    recursive: true,
  });
  fs.copyFileSync(
    viewerScript.replace(/\.mjs$/, ".html"),
    path.join(outDir, "viewer.html"),
  );

  const originals = new Map(); // content hash → PNG file
  const names = new Set(); // all images, as named in the site
  const runsWithImages = new Set();
  for (const run of loadRuns()) {
    const takenOver =
      regenerate && hasOriginals(run) ? null : readPublishedRun(run, published);
    const texts = takenOver ?? (await makeRun(run, viewer, originals));
    for (const [modulePath, text] of texts) {
      const data = parseData(text);
      const up = "../".repeat(modulePath.split("/").length + 1);
      data.site = { label: siteTitle, href: up };
      for (const name of data.images.names) {
        names.add(name);
        runsWithImages.add(run.id);
      }
      const moduleOut = path.join(outDir, run.id, modulePath);
      fs.mkdirSync(moduleOut, { recursive: true });
      fs.writeFileSync(
        path.join(moduleOut, dataFile),
        stringifyData(data, viewer),
      );
      // The reports were at this address before.
      fs.writeFileSync(
        path.join(moduleOut, "report.html"),
        redirect(`${up}viewer.html?data=${run.id}/${modulePath}/${dataFile}`),
      );
    }
    console.log(`${run.id}: ${takenOver ? "already published" : "new"}`);
  }

  const convertedCount = await convertImages(originals);
  names.delete(null);
  const isMissing = (name) => !fs.existsSync(path.join(webpDir, name));
  if (published && [...names].some(isMissing)) {
    extract(published, "images", webpDir, ["--strip-components", "1"]);
  }
  for (const dir of new Set([...names].map((name) => path.dirname(name)))) {
    fs.mkdirSync(path.join(outDir, "images", dir), { recursive: true });
  }
  for (const name of names) {
    fs.copyFileSync(
      path.join(webpDir, name),
      path.join(outDir, "images", name),
      fs.constants.COPYFILE_FICLONE,
    );
  }
  console.log(
    `${names.size} images, ${convertedCount} of them newly converted`,
  );

  build({
    outDir,
    reportUrl: (run, modulePath, test) =>
      `../viewer.html?data=${run.id}/${modulePath}/${dataFile}${test ? `#test=${encodeURIComponent(test).replace(/%2F/g, "/")}` : ""}`,
    hasImages: (run) => runsWithImages.has(run.id),
  });
  return published;
}

/**
 * Publish _site/ as the only commit of the gh-pages branch, so that replaced
 * images do not stay in its history.
 *
 * @param published What buildSite returned. The push is refused when the
 *   branch has changed since.
 * @returns Whether there was anything new to publish.
 */
export function publishSite(published) {
  const env = {
    ...process.env,
    GIT_INDEX_FILE: path.join(stateDir, "site-index"),
    GIT_WORK_TREE: outDir,
    GIT_DIR: path.resolve(root, git("rev-parse", "--git-dir")),
  };
  const siteGit = (...args) => command("git", args, { cwd: outDir, env });
  fs.rmSync(env.GIT_INDEX_FILE, { force: true });
  siteGit("add", "--all", "--force", "--", ".", ":!*.DS_Store");
  const tree = siteGit("write-tree");
  if (published && tree === git("rev-parse", `${published}^{tree}`)) {
    return false;
  }
  const message = `Site generated from ${git("rev-parse", "--short", "HEAD")}`;
  const commit = git("commit-tree", tree, "-m", message);
  git(
    "push",
    `--force-with-lease=refs/heads/${siteBranch}:${published ?? ""}`,
    "origin",
    `${commit}:refs/heads/${siteBranch}`,
  );
  return true;
}
