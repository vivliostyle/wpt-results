// Reads the reports of one run and reduces them to data/<run id>.json.
//
// The data file keeps the status of every test, grouped by outcome:
//   modules[].groups[] = { type, from, to, tests }
// where `from` / `to` are the baseline / actual status, and test names are
// relative to the module path.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
export const dataDir = path.join(root, "data");

export const modulePaths = fs
  .readFileSync(path.join(root, "tools/css-modules.txt"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);

function readJsonReport(file) {
  const report = JSON.parse(fs.readFileSync(file, "utf8"));
  return {
    generatedAt: report.generatedAt,
    entries: report.entries.map((e) => ({
      title: e.title,
      type: e.changeType,
      from: e.baselineStatus,
      to: e.actualStatus,
    })),
  };
}

const unescapeHtml = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&amp;/g, "&");

// Runs up to v2.44.0 have no report.json, but report.html has the same rows.
export function readHtmlRows(file) {
  const html = fs.readFileSync(file, "utf8");
  const generatedAt = html.match(/report generated at (\S+)/)?.[1];
  const rows = [];
  for (const row of html.split('<tr data-filter-change-type="').slice(1)) {
    const get = (pattern) => {
      const value = row.match(pattern)?.[1];
      return value === undefined ? undefined : unescapeHtml(value);
    };
    const side = (name) => ({
      url: get(
        new RegExp(`class="badge-link" href="([^"]*)" target="lr-${name}"`),
      ),
      status: get(
        new RegExp(
          `target="lr-${name}"><span class="badge [^"]*">(PASS|FAIL|ERROR|MANUAL)<`,
        ),
      ),
    });
    const baseline = side("baseline");
    const actual = side("actual");
    const title = get(/class="test-link"[^>]*>([^<]*)</);
    if (!title || !baseline.status || !actual.status) {
      throw new Error(`Unexpected row in ${file}: ${row.slice(0, 300)}`);
    }
    // The last column has the errors as "<label>[-reference (<file>)]: ...".
    const notes = unescapeHtml(
      row.slice(row.lastIndexOf("<td>") + 4, row.lastIndexOf("</td>")),
    );
    rows.push({
      type: row.slice(0, row.indexOf('"')),
      id: get(/class="entry-id">(\d+)</),
      category: get(/class="entry-category">([^<]*)</),
      title,
      sourceUrl: get(/class="test-link" href="([^"]*)"/),
      references: [
        ...row.matchAll(
          /class="entry-ref">([!=]=) <a class="ref-link"[^>]*>([^<]*)</g,
        ),
      ].map(([, relation, referenceFile]) => ({
        relation,
        referenceFile: unescapeHtml(referenceFile),
      })),
      baselineUrl: baseline.url,
      actualUrl: actual.url,
      from: baseline.status,
      to: actual.status,
      pageCountMismatch: row.includes('data-filter-page-count-mismatch="1"'),
      notes,
    });
  }
  return { generatedAt, rows };
}

export function readHtmlReport(file) {
  const { generatedAt, rows } = readHtmlRows(file);
  return {
    generatedAt,
    entries: rows.map(({ title, type, from, to }) => ({
      title,
      type,
      from,
      to,
    })),
  };
}

export function readReport(moduleDir) {
  const jsonFile = path.join(moduleDir, "report.json");
  return fs.existsSync(jsonFile)
    ? readJsonReport(jsonFile)
    : readHtmlReport(path.join(moduleDir, "report.html"));
}

export function extractRun(id, meta) {
  const modules = modulePaths.map((modulePath) => {
    const { generatedAt, entries } = readReport(
      path.join(root, id, modulePath),
    );
    const groups = new Map();
    for (const { title, type, from, to } of entries) {
      if (!title.startsWith(`${modulePath}/`)) {
        throw new Error(`${title} is not in ${modulePath}`);
      }
      const key = `${type} ${from} ${to}`;
      if (!groups.has(key)) groups.set(key, { type, from, to, tests: [] });
      groups.get(key).tests.push(title.slice(modulePath.length + 1));
    }
    return { path: modulePath, generatedAt, groups: [...groups.values()] };
  });
  const completedAt = modules
    .map((m) => m.generatedAt)
    .sort()
    .at(-1);
  return { schema: 1, id, ...meta, completedAt, modules };
}

export function writeRunData(data) {
  fs.mkdirSync(dataDir, { recursive: true });
  const file = path.join(dataDir, `${data.id}.json`);
  fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);
  return file;
}

export function loadRuns() {
  if (!fs.existsSync(dataDir)) return [];
  return fs
    .readdirSync(dataDir)
    .filter((name) => name.endsWith(".json"))
    .map((name) =>
      JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8")),
    );
}

export function compareVersions(a, b) {
  const parse = (v) => v.replace(/^v/, "").split(".").map(Number);
  const [x, y] = [parse(a), parse(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}
