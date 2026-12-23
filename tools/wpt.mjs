// Runs the WPT comparison, updates the data and pages, and publishes them.
// See README.md for usage.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { build } from "./build.mjs";
import {
  dataDir,
  extractRun,
  modulePaths,
  root,
  writeRunData,
} from "./extract.mjs";
import { git, UserError } from "./git.mjs";
import { buildSite, checkCanBuildSite, publishSite } from "./site.mjs";

const usage = `Usage:
  ./wpt canary              canary (master) vs the latest release
  ./wpt release             the latest release vs the release before it
  ./wpt <version> <version> any two releases, e.g. ./wpt v2.47.2 v2.47.1
  ./wpt build               regenerate the pages from data/
  ./wpt site                generate the whole site in _site/, to look at it
  ./wpt publish [<run>]     publish the site, after committing and pushing the
                            finished run when given, e.g. canary-vs-stable

Options:
  --publish        publish the run when it has finished without failures
  --resume         continue an interrupted run, or retry its failed modules
  --only <module>  run only this module, e.g. css/css-page (repeatable);
                   writes to partial/ and changes no published file
  --regenerate     (site, publish) make the published runs again from their
                   reports, where these are still on this computer
  --dry-run        show what would be compared, without running it
`;

const toolRepo = path.resolve(
  process.env.VIVLIOSTYLE_JS || path.join(root, "../vivliostyle.js"),
);
const stateDir = path.join(root, ".wpt-state");
const versionPattern = /^v\d+\.\d+\.\d+$/;

function parseArgs(argv) {
  const opts = { args: [], only: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--publish") opts.publish = true;
    else if (arg === "--resume") opts.resume = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--regenerate") opts.regenerate = true;
    else if (arg === "--only") {
      const name = String(argv[++i] || "").replace(/\/$/, "");
      if (!modulePaths.includes(name)) {
        throw new UserError(
          `Unknown module for --only: "${name}" (see tools/css-modules.txt)`,
        );
      }
      opts.only.push(name);
    } else if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg.startsWith("-")) throw new UserError(`Unknown option: ${arg}`);
    else opts.args.push(arg);
  }
  if (opts.only.length && (opts.publish || opts.resume)) {
    throw new UserError("--only cannot be used with --publish or --resume");
  }
  return opts;
}

// ---- Resolving what to compare

async function github(apiPath) {
  const response = await fetch(
    `https://api.github.com/repos/vivliostyle/vivliostyle.js/${apiPath}`,
    { headers: { Accept: "application/vnd.github+json" } },
  );
  if (!response.ok) {
    throw new Error(`GitHub API ${apiPath}: HTTP ${response.status}`);
  }
  return response.json();
}

async function listReleases() {
  const releases = await github("releases?per_page=100");
  return releases
    .filter((r) => !r.draft && !r.prerelease && versionPattern.test(r.tag_name))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

function releaseViewer(releases, version) {
  const release = releases.find((r) => r.tag_name === version);
  if (!release) throw new UserError(`No such release: ${version}`);
  return {
    label: version,
    version,
    releasedAt: release.published_at,
    url: `https://vivliostyle.github.io/viewer/${version}/`,
  };
}

// The URL of a single deployment never changes, so a push to master during the
// run does not change what is being tested.
async function canaryViewer() {
  const deployments = await github(
    "deployments?environment=Production&per_page=10",
  );
  for (const deployment of deployments) {
    const statuses = await github(`deployments/${deployment.id}/statuses`);
    const success = statuses.find((s) => s.state === "success");
    if (success?.environment_url) {
      return {
        label: "canary",
        commit: deployment.sha,
        deployedAt: deployment.created_at,
        url: `${success.environment_url.replace(/\/$/, "")}/`,
      };
    }
  }
  throw new Error("No successful canary deployment found");
}

async function resolveRun(args) {
  const releases = await listReleases();
  const latest = releases[0].tag_name;
  const [first, second] = args;

  if (first === "canary" && (!second || second === "stable")) {
    return {
      id: "canary-vs-stable",
      kind: "canary",
      actual: await canaryViewer(),
      baseline: releaseViewer(releases, latest),
    };
  }
  let versions = args;
  if (first === "release" && !second) {
    versions = [latest, releases[1].tag_name];
  }
  if (versions.length !== 2 || !versions.every((v) => versionPattern.test(v))) {
    throw new UserError(`Cannot compare: ${args.join(" ")}\n\n${usage}`);
  }
  return {
    id: versions.join("-vs-"),
    kind: "release",
    actual: releaseViewer(releases, versions[0]),
    baseline: releaseViewer(releases, versions[1]),
  };
}

async function checkViewer({ label, url }) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new UserError(
      `The ${label} viewer is not available (HTTP ${response.status}): ${url}`,
    );
  }
}

// ---- Running

function runNode(script, args, stdio = "inherit") {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [path.join(toolRepo, "scripts", script), ...args],
      { cwd: root, stdio },
    );
    let stdout = "";
    child.stdout?.on("data", (chunk) => (stdout += chunk));
    child.on("error", reject);
    child.on("close", (code, signal) => resolve({ code, signal, stdout }));
  });
}

async function downloadManifest(file) {
  const { code, stdout } = await runNode(
    "download-wpt-manifest.mjs",
    ["--out", file],
    ["ignore", "pipe", "inherit"],
  );
  if (code !== 0) throw new Error("Could not download the WPT manifest");
  return { revision: stdout.match(/MANIFEST-([0-9a-f]{40})/)?.[1] ?? null };
}

function browserInfo() {
  const file = path.join(
    toolRepo,
    "node_modules/playwright-core/browsers.json",
  );
  const { browsers } = JSON.parse(fs.readFileSync(file, "utf8"));
  const chromium = browsers.find((b) => b.name === "chromium");
  return { name: "Chromium", version: chromium.browserVersion };
}

const describe = (viewer) =>
  viewer.commit
    ? `${viewer.label} ${viewer.commit.slice(0, 9)} (${viewer.url})`
    : `${viewer.label} (${viewer.url})`;

function formatDuration(ms) {
  const minutes = Math.round(ms / 60000);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

async function run(opts) {
  let state = await resolveRun(opts.args);
  const stateFile = path.join(stateDir, `${state.id}.json`);
  const manifestFile = path.join(
    stateDir,
    `${opts.only.length ? "partial" : state.id}-MANIFEST.json`,
  );
  const saveState = () => {
    if (opts.only.length) return;
    fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
  };

  if (opts.resume) {
    if (!fs.existsSync(stateFile) || !fs.existsSync(manifestFile)) {
      throw new UserError(`There is no unfinished ${state.id} run to resume`);
    }
    state = JSON.parse(fs.readFileSync(stateFile, "utf8"));
  } else {
    state = { ...state, startedAt: null, wpt: null, browser: null, done: [] };
  }

  const targets = (opts.only.length ? opts.only : modulePaths).filter(
    (m) => !state.done.includes(m),
  );
  console.log(`${state.id}: ${targets.length} module(s)`);
  console.log(`  actual:   ${describe(state.actual)}`);
  console.log(`  baseline: ${describe(state.baseline)}`);
  await Promise.all([checkViewer(state.actual), checkViewer(state.baseline)]);
  if (opts.publish) checkCanPublish();
  if (opts.dryRun) return;

  fs.mkdirSync(stateDir, { recursive: true });
  if (!opts.resume) {
    state.startedAt = new Date().toISOString();
    state.wpt = await downloadManifest(manifestFile);
    state.browser = browserInfo();
    saveState();
  }

  const started = Date.now();
  const outRoot = path.join(root, opts.only.length ? "partial" : "", state.id);
  const resumeHint = `./wpt ${opts.args.join(" ")} --resume${opts.publish ? " --publish" : ""}`;
  let interrupted = false;
  const onSigint = () => {
    interrupted = true;
  };
  process.on("SIGINT", onSigint);

  const failed = [];
  for (const [index, modulePath] of targets.entries()) {
    console.log(`\n[${index + 1}/${targets.length}] ${modulePath}`);
    // Exit code 2 only means that differences were found.
    const { code, signal } = await runNode("layout-regression.mjs", [
      ...["--mode", "reftest-diff", "--timeout", "10"],
      ...["--wpt-manifest", manifestFile],
      ...["--wpt-path-prefix", `${modulePath}/`],
      ...["--actual-viewer", state.actual.url],
      ...["--actual-label", state.actual.label],
      ...["--baseline-viewer", state.baseline.url],
      ...["--baseline-label", state.baseline.label],
      ...["--out-dir", path.join(outRoot, modulePath)],
    ]);
    if (interrupted) break;
    if (code === 0 || code === 2) {
      state.done.push(modulePath);
      saveState();
    } else {
      failed.push(modulePath);
      console.error(`${modulePath} failed (${signal ?? `exit code ${code}`})`);
    }
  }
  process.off("SIGINT", onSigint);
  console.log(`\nElapsed: ${formatDuration(Date.now() - started)}`);

  if (opts.only.length) {
    fs.rmSync(manifestFile, { force: true });
    console.log(`Partial results: ${path.relative(root, outRoot)}/`);
    if (interrupted || failed.length) process.exitCode = 1;
    return;
  }
  if (interrupted || failed.length) {
    const reason = interrupted
      ? "The run was interrupted."
      : `Failed modules: ${failed.join(", ")}`;
    throw new UserError(
      `${reason}\nNothing was published. Continue with:\n  ${resumeHint}`,
    );
  }

  const { done, ...meta } = state;
  writeRunData(extractRun(state.id, meta));
  // Left by the script used before ./wpt; index.html has replaced it.
  fs.rmSync(path.join(root, state.id, "README.md"), { force: true });
  build();
  fs.rmSync(stateFile);
  fs.rmSync(manifestFile);
  console.log(`Updated index.html and ${state.id}/index.html`);
  if (opts.publish) await publish(state.id);
  else console.log(`Publish with:\n  ./wpt publish ${state.id}`);
}

// ---- Publishing

function checkCanPublish() {
  const branch = git("branch", "--show-current");
  if (branch !== "main") {
    throw new UserError(`Publishing is done from main, not from ${branch}`);
  }
  checkCanBuildSite();
}

/** Commit the data and reports of a finished run to main, and push. */
function pushRun(id) {
  const exists = git("ls-files", "--", `data/${id}.json`) !== "";
  const paths = [id, "data", "assets", "index.html"];
  // Every page is regenerated, so include the pages of the other runs too.
  for (const name of fs.readdirSync(dataDir)) {
    if (name.endsWith(".json")) {
      paths.push(`${name.replace(/\.json$/, "")}/index.html`);
    }
  }
  git("add", "--", ...paths);
  if (git("diff", "--cached", "--name-only", "--", ...paths)) {
    git("commit", "-m", `${exists ? "update" : "add"} ${id}`, "--", ...paths);
  } else {
    console.log("Nothing new to commit");
  }
  git("push");
}

async function publish(id, options) {
  if (id && !fs.existsSync(path.join(dataDir, `${id}.json`))) {
    throw new UserError(`There is no finished run named "${id}" in data/`);
  }
  checkCanPublish();
  // First, so that nothing is pushed when the site cannot be made.
  const published = await buildSite(options);
  if (id) pushRun(id);
  if (!publishSite(published)) {
    console.log("The site has not changed");
    return;
  }
  console.log(
    `Pushed. https://vivliostyle.github.io/wpt-results/${id ? `${id}/` : ""} will be updated in a few minutes.`,
  );
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const [command] = opts.args;
  if (opts.help || !command) {
    process.stdout.write(usage);
  } else if (command === "build") {
    build();
  } else if (command === "publish") {
    await publish(opts.args[1], opts);
  } else if (command === "site") {
    await buildSite(opts);
    console.log(
      "Look at it with:\n  python3 -m http.server --directory _site\nand open http://localhost:8000/",
    );
  } else {
    await run(opts);
  }
}

main().catch((error) => {
  console.error(error instanceof UserError ? error.message : error);
  process.exitCode = 1;
});
