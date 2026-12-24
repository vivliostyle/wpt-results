// Generates index.html and <run id>/index.html from data/*.json.
import fs from "node:fs";
import path from "node:path";
import { compareVersions, loadRuns, root } from "./extract.mjs";

const repoUrl = "https://github.com/vivliostyle/vivliostyle.js";

// ---- Formatting

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const num = (n) => n.toLocaleString("en-US");
const pct = (part, total) =>
  total ? `${((100 * part) / total).toFixed(1)}%` : "–";
const signed = (n) => (n > 0 ? `+${num(n)}` : n < 0 ? `−${num(-n)}` : "±0");

const day = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
const minute = (iso) =>
  `<time datetime="${iso}">${day(iso)}, ${iso.slice(11, 16)} UTC</time>`;

const improved = (n) =>
  `<span class="delta up"${n ? "" : " data-zero"}><span aria-hidden="true">▲</span> ${num(n)}</span>`;
const regressed = (n) =>
  `<span class="delta down"${n ? "" : " data-zero"}><span aria-hidden="true">▼</span> ${num(n)}</span>`;

// ---- Counting

const emptyStatus = () => ({ PASS: 0, FAIL: 0, ERROR: 0, MANUAL: 0 });
// Manual tests have no reference to compare with, so they are not judged.
const judged = (s) => s.PASS + s.FAIL + s.ERROR;

function summarize(modules) {
  const summary = { from: emptyStatus(), to: emptyStatus(), types: {} };
  for (const { groups } of modules) {
    for (const { type, from, to, tests } of groups) {
      summary.from[from] += tests.length;
      summary.to[to] += tests.length;
      summary.types[type] = (summary.types[type] ?? 0) + tests.length;
    }
  }
  return summary;
}

const netGain = (summary) => summary.to.PASS - summary.from.PASS;
const typeCount = (summary, type) => summary.types[type] ?? 0;

// The same version can score differently in two runs, because WPT, the browser
// and the test tool change in between. So never subtract across runs: add up the
// differences measured within each run, where both versions were tested alike.
function measureProgress(releaseRuns) {
  const runs = [...releaseRuns].reverse();
  const steps = [{ ...runs[0].baseline, total: 0 }];
  const modules = new Map();
  const gaps = [];
  let total = 0;
  for (const run of runs) {
    const previous = steps.at(-1).version;
    if (run.baseline.version !== previous) {
      gaps.push([previous, run.baseline.version]);
    }
    const summary = summarize(run.modules);
    const net = netGain(summary);
    total += net;
    steps.push({ ...run.actual, summary, net, total });
    for (const module of run.modules) {
      const gain = netGain(summarize([module]));
      modules.set(module.path, (modules.get(module.path) ?? 0) + gain);
    }
  }
  return { steps, modules, gaps, total };
}

// ---- Page parts

function page({ title, description, base, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="stylesheet" href="${base}assets/site.css">
<script src="${base}assets/site.js" defer></script>
</head>
<body>
<main>
${body}
</main>
<footer>
<p>Tests from <a href="https://web-platform-tests.org/">web-platform-tests</a>, run with the layout regression tool of <a href="${repoUrl}">Vivliostyle.js</a>. <a href="https://github.com/vivliostyle/wpt-results">Source and data of this site</a>.</p>
</footer>
</body>
</html>
`;
}

function meter(status) {
  const total = judged(status);
  const width = total ? (100 * status.PASS) / total : 0;
  return `<span class="meter" aria-hidden="true"><span style="width:${width.toFixed(2)}%"></span></span>`;
}

function statusBar(status) {
  const total = judged(status);
  const parts = [
    ["pass", "Pass", status.PASS],
    ["fail", "Fail", status.FAIL],
    ["error", "Error or timeout", status.ERROR],
  ];
  const label = parts.map(([, name, n]) => `${name} ${num(n)}`).join(", ");
  return `<div class="status-bar" role="img" aria-label="${label}">${parts
    .filter(([, , n]) => n)
    .map(
      ([key, name, n]) =>
        `<span class="${key}" style="flex-grow:${n}" data-tip="${name}: ${num(n)} (${pct(n, total)})"></span>`,
    )
    .join("")}</div>
<ul class="legend">${parts
    .map(
      ([key, name, n]) =>
        `<li><span class="swatch ${key}"></span>${name} <b>${num(n)}</b></li>`,
    )
    .join("")}</ul>`;
}

function progressChart(steps) {
  const [width, height] = [960, 320];
  const box = { left: 56, right: 84, top: 20, bottom: 40 };
  const totals = steps.map((s) => s.total);
  const [min, max] = [Math.min(0, ...totals), Math.max(1, ...totals)];
  const magnitude = 10 ** Math.floor(Math.log10((max - min) / 4));
  const tickStep =
    [1, 2, 5, 10].find((m) => (max - min) / (m * magnitude) <= 6) * magnitude;
  const low = Math.floor(min / tickStep) * tickStep;
  const high = Math.ceil(max / tickStep) * tickStep;
  const plotRight = width - box.right;
  const plotBottom = height - box.bottom;
  const last = steps.length - 1;
  const slot = (plotRight - box.left) / last;
  const x = (i) => box.left + i * slot;
  const y = (value) =>
    plotBottom - ((value - low) / (high - low)) * (plotBottom - box.top);

  let grid = "";
  for (let tick = low; tick <= high; tick += tickStep) {
    const at = y(tick).toFixed(1);
    grid += `<line class="${tick === 0 ? "axis" : "grid"}" x1="${box.left}" x2="${plotRight}" y1="${at}" y2="${at}"/><text class="tick" x="${box.left - 8}" y="${(y(tick) + 4).toFixed(1)}" text-anchor="end">${tick ? signed(tick) : 0}</text>`;
  }
  const points = steps
    .map((s, i) => `${x(i).toFixed(1)},${y(s.total).toFixed(1)}`)
    .join(" ");
  // Label every n-th version so that labels do not collide, always the last.
  const every = Math.ceil(steps.length / 15);
  const labels = steps
    .map((s, i) =>
      (last - i) % every === 0
        ? `<text class="tick" x="${x(i).toFixed(1)}" y="${plotBottom + 24}" text-anchor="middle">${s.version.slice(1)}</text>`
        : "",
    )
    .join("");
  const hits = steps
    .map((s, i) => {
      const tip = s.summary
        ? `${s.version} (${day(s.releasedAt)})\nThis release: ${signed(s.net)}\nSince ${steps[0].version}: ${signed(s.total)}`
        : `${s.version} (${day(s.releasedAt)})\nStarting point`;
      return `<g class="hit" tabindex="0" role="img" data-tip="${esc(tip)}" aria-label="${esc(tip)}"><rect x="${(x(i) - slot / 2).toFixed(1)}" y="${box.top}" width="${slot.toFixed(1)}" height="${plotBottom - box.top}"/><line x1="${x(i).toFixed(1)}" x2="${x(i).toFixed(1)}" y1="${box.top}" y2="${plotBottom}"/></g>`;
    })
    .join("");
  const endY = y(steps[last].total);
  return `<div class="chart-scroll"><svg class="trend" viewBox="0 0 ${width} ${height}" role="group" aria-label="Net number of tests gained by release">
${grid}
${labels}
<polygon class="area" points="${x(0)},${y(0).toFixed(1)} ${points} ${x(last)},${y(0).toFixed(1)}"/>
<polyline class="line" points="${points}"/>
<circle class="dot" cx="${x(last)}" cy="${endY.toFixed(1)}" r="4.5"/>
<text class="end-label" x="${x(last) + 12}" y="${(endY + 5).toFixed(1)}">${signed(steps[last].total)}</text>
${hits}
</svg></div>`;
}

function gainsTable(modules) {
  const gains = [...modules]
    .filter(([, gain]) => gain > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  const max = gains[0]?.[1] ?? 1;
  return `<table class="gains">
<thead><tr><th>CSS module</th><th>Tests gained</th></tr></thead>
<tbody>${gains
    .map(
      ([module, gain]) =>
        `<tr><th scope="row">${esc(module.slice(4))}</th><td><span class="bar-cell"><span class="bar" style="width:${((100 * gain) / max).toFixed(1)}%"></span><span>${signed(gain)}</span></span></td></tr>`,
    )
    .join("\n")}</tbody>
</table>`;
}

function commitLink(viewer) {
  return `<a href="${repoUrl}/commit/${viewer.commit}"><code>${viewer.commit.slice(0, 9)}</code></a>`;
}

const releaseLink = (version) =>
  `<a href="${repoUrl}/releases/tag/${version}">${version}</a>`;

// ---- Pages

const readingNote = (base) =>
  `<p class="caution"><strong>Results are judged automatically, and some may be inaccurate.</strong> Recheck a test before relying on its result, above all when it is listed as improved or regressed. See <a href="${base}#reading-results">how to read the results</a>.</p>`;

const readingGuide = `<section id="reading-results">
<h2>How to read the results</h2>
<ul class="guide">
<li><strong>A pass or fail may be inaccurate.</strong> Each test is judged by comparing screenshots of a test page and its reference page. A test can pass by chance, when the feature does not work but both pages happen to look the same. A test can also fail or end in an error although the feature works, because of small differences in rendering timing or antialiasing, or because the server did not deliver an image. Some tests give different results from run to run.</li>
<li><strong>Improved and regressed tests need rechecking.</strong> For the same reasons, a changed result does not always come from a change in Vivliostyle.js. Before drawing a conclusion, compare the images and run the test again.</li>
<li><strong>Some features are out of scope.</strong> Vivliostyle.js is a tool for typesetting static pages. It does not support animations or dynamic behavior driven by JavaScript. Many tests of these features therefore fail or end in an error, and they are still counted in the pass rate.</li>
</ul>
</section>`;

function indexPage(releaseRuns, canary) {
  const { steps, modules, gaps, total } = measureProgress(releaseRuns);
  const first = steps[0].version;
  const latest = releaseRuns[0];
  const { to } = summarize(latest.modules);
  const description = `Vivliostyle.js ${latest.actual.version} passes ${num(to.PASS)} of ${num(judged(to))} CSS tests of web-platform-tests (${pct(to.PASS, judged(to))}).`;
  const gapNote = gaps
    .map(
      ([from, until]) =>
        ` No run compares ${from} with ${until}, so changes between them are not counted.`,
    )
    .join("");

  let canaryCard = "";
  if (canary) {
    const summary = summarize(canary.modules);
    const { actual, baseline } = canary;
    canaryCard = `<section class="card">
<h2>Next release (canary)</h2>
<p class="figure">${pct(summary.to.PASS, judged(summary.to))} <small>${improved(typeCount(summary, "improvement"))} improved ${regressed(typeCount(summary, "regression"))} regressed since ${baseline.version}</small></p>
<p>master at ${commitLink(actual)}, tested ${minute(canary.completedAt)}. In the same run ${baseline.version} passed ${pct(summary.from.PASS, judged(summary.from))}.</p>
<p><a class="more" href="${canary.id}/">Compare canary with ${baseline.version}</a></p>
</section>`;
  }

  const rows = releaseRuns
    .map((run) => {
      const s = summarize(run.modules);
      return `<tr>
<th scope="row"><a href="${run.id}/">${run.actual.version}</a></th>
<td>${day(run.actual.releasedAt)}</td>
<td class="n">${pct(s.to.PASS, judged(s.to))}</td>
<td class="wide">${meter(s.to)}</td>
<td class="n">${num(s.to.PASS)}</td>
<td class="n">${num(judged(s.to))}</td>
<td class="n">${improved(typeCount(s, "improvement"))}</td>
<td class="n">${regressed(typeCount(s, "regression"))}</td>
<td>${run.baseline.version}</td>
</tr>`;
    })
    .join("\n");

  const body = `<header class="intro">
<h1>Vivliostyle.js Web Platform Tests results</h1>
<p>Vivliostyle.js typesets books and other paged documents with CSS. To follow the web standards closely, we run the CSS tests of <a href="https://web-platform-tests.org/">web-platform-tests</a> (WPT), the test suite shared by browser developers, for each release and publish what improved and what regressed.</p>
</header>
<div class="cards">
<section class="card">
<h2>Latest release: ${latest.actual.version}</h2>
<p class="figure hero">${pct(to.PASS, judged(to))}</p>
<p>${num(to.PASS)} of ${num(judged(to))} CSS tests pass. Releases since ${first} have gained ${num(total)} tests.</p>
<p><a class="more" href="${latest.id}/">Compare ${latest.actual.version} with ${latest.baseline.version}</a></p>
</section>
${canaryCard}
</div>
${readingNote("")}
<section>
<h2>Tests gained since ${first}</h2>
<p>Newly passing tests minus newly failing ones, added up release by release.</p>
${progressChart(steps)}
<p class="note">Each step compares a release with the one before it in the same run, so new tests in WPT and changes to our test tool do not affect it.${gapNote}</p>
</section>
<section>
<h2>Where the gains are</h2>
<p>The ten CSS modules that gained the most tests since ${first}.</p>
<div class="table-scroll">${gainsTable(modules)}</div>
</section>
<section>
<h2>Releases</h2>
<div class="table-scroll"><table class="releases">
<thead><tr><th>Release</th><th>Date</th><th class="n">Pass rate</th><th class="wide"></th><th class="n">Passing</th><th class="n">Tests</th><th class="n">Improved</th><th class="n">Regressed</th><th>Compared with</th></tr></thead>
<tbody>
${rows}
</tbody>
</table></div>
<p class="note">Improved and regressed tests are counted within one run, which tests both versions with the same list of tests. The pass rate is the result at the time of the run: it also moves when WPT adds tests or our test tool changes, so a difference between two rows is not all due to Vivliostyle.js. Tests that need manual judgment are not counted.</p>
</section>
${readingGuide}`;
  return page({
    title: "Vivliostyle.js Web Platform Tests results",
    description,
    base: "",
    body,
  });
}

const viewerLink = (viewer, test) =>
  `${viewer.url}#src=https://wpt.live/${test}&pixelRatio=0&bookMode=false&zoom=1&spread=false`;

// For canary, name the release instead of calling it "canary" / "stable".
const shortName = (viewer) => viewer.version ?? viewer.label;

function testList(run, type, site) {
  const modules = run.modules
    .map((module) => ({
      path: module.path,
      tests: module.groups
        .filter((g) => g.type === type)
        .flatMap((g) => g.tests),
    }))
    .filter((m) => m.tests.length);
  const total = modules.reduce((sum, m) => sum + m.tests.length, 0);
  if (!total) return `<p class="note">None.</p>`;
  const [before, after] = [shortName(run.baseline), shortName(run.actual)];
  return modules
    .map(({ path: modulePath, tests }) => {
      const items = tests
        .map((name) => {
          const test = `${modulePath}/${name}`;
          const compare = site.hasImages(run)
            ? `<a href="${esc(site.reportUrl(run, modulePath, test))}">compare images</a> `
            : "";
          return `<li><a href="https://wpt.live/${esc(test)}">${esc(name)}</a> <span class="views">${compare}<a href="${esc(viewerLink(run.baseline, test))}">${before}</a> <a href="${esc(viewerLink(run.actual, test))}">${after}</a></span></li>`;
        })
        .join("\n");
      return `<details${total <= 30 ? " open" : ""}><summary>${esc(modulePath.slice(4))} <span class="count">${num(tests.length)}</span></summary>
<ul class="tests">
${items}
</ul></details>`;
    })
    .join("\n");
}

function runDetails(run) {
  const { actual, baseline } = run;
  const rows = [["Tested", minute(run.completedAt)]];
  if (actual.commit) {
    rows.push([
      "Canary",
      `${commitLink(actual)} on master, deployed ${minute(actual.deployedAt)}${actual.commitInferred ? " (identified from the deployment time)" : ""}`,
    ]);
    rows.push([
      "Stable",
      `${releaseLink(baseline.version)}, released ${day(baseline.releasedAt)}`,
    ]);
  } else {
    for (const viewer of [actual, baseline]) {
      rows.push([
        viewer.version,
        `Released ${day(viewer.releasedAt)} (<a href="${repoUrl}/releases/tag/${viewer.version}">release notes</a>)`,
      ]);
    }
  }
  if (run.wpt?.revision) {
    rows.push([
      "WPT",
      `<a href="https://github.com/web-platform-tests/wpt/commit/${run.wpt.revision}"><code>${run.wpt.revision.slice(0, 9)}</code></a>`,
    ]);
  }
  if (run.browser) {
    rows.push(["Browser", esc(`${run.browser.name} ${run.browser.version}`)]);
  }
  return `<dl class="details">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}

function runPage(run, site) {
  const summary = summarize(run.modules);
  const [before, after] = [shortName(run.baseline), shortName(run.actual)];
  const heading =
    run.kind === "canary"
      ? `Canary compared with ${before}`
      : `${after} compared with ${before}`;
  const total = judged(summary.to);
  const net = netGain(summary);
  const improvements = typeCount(summary, "improvement");
  const regressions = typeCount(summary, "regression");

  const rows = run.modules
    .map((module) => {
      const s = summarize([module]);
      const tests = judged(s.to);
      const [up, down] = [
        typeCount(s, "improvement"),
        typeCount(s, "regression"),
      ];
      const rate = tests ? s.to.PASS / tests : -1;
      return `<tr>
<th scope="row" data-sort="${esc(module.path)}"><a href="${esc(site.reportUrl(run, module.path))}">${esc(module.path.slice(4))}</a></th>
<td class="n" data-sort="${rate}">${pct(s.to.PASS, tests)}</td>
<td class="wide">${tests ? meter(s.to) : ""}</td>
<td class="n" data-sort="${s.to.PASS}">${num(s.to.PASS)}</td>
<td class="n" data-sort="${s.to.FAIL}">${num(s.to.FAIL)}</td>
<td class="n" data-sort="${s.to.ERROR}">${num(s.to.ERROR)}</td>
<td class="n" data-sort="${s.to.MANUAL}">${num(s.to.MANUAL)}</td>
<td class="n" data-sort="${up}">${improved(up)}</td>
<td class="n" data-sort="${down}">${regressed(down)}</td>
</tr>`;
    })
    .join("\n");
  const sortable = (label, numeric = true) =>
    `<th${numeric ? ' class="n"' : ""}><button type="button">${label}</button></th>`;

  const other = [
    ["expected-change", "Still pass, rendering changed"],
    ["changed-fail", "Still fail, rendering changed"],
    ["error", `Error or timeout in ${esc(after)}`],
    ["changed", "Manual tests, rendering changed"],
    ["unchanged", "Manual tests, rendering unchanged"],
  ];

  const description = `${after}: ${num(summary.to.PASS)} of ${num(total)} CSS reftests pass (${pct(summary.to.PASS, total)}). ${improvements} improved and ${regressions} regressed compared with ${before}.`;
  const body = `<nav><a href="../">All results</a></nav>
<header class="intro">
<h1>${heading}</h1>
${runDetails(run)}
</header>
<section>
<div class="run-head">
<p class="figure hero">${pct(summary.to.PASS, total)}</p>
<p>${num(summary.to.PASS)} of ${num(total)} CSS tests pass in ${esc(after)}, ${signed(net)} compared with ${esc(before)} (${pct(summary.from.PASS, judged(summary.from))}).</p>
</div>
${statusBar(summary.to)}
</section>
${readingNote("../")}
<section>
<h2>${improved(improvements)} ${improvements === 1 ? "test" : "tests"} improved</h2>
${improvements ? `<p>These did not pass in ${esc(before)} and pass in ${esc(after)}. Open a test in either version to see how it renders.</p>` : ""}
${testList(run, "improvement", site)}
</section>
<section>
<h2>${regressed(regressions)} ${regressions === 1 ? "test" : "tests"} regressed</h2>
${regressions ? `<p>These passed in ${esc(before)} and fail in ${esc(after)}.</p>` : ""}
${testList(run, "regression", site)}
</section>
<section>
<h2>Other tests</h2>
<dl class="other">${other.map(([type, label]) => `<div><dt>${label}</dt><dd>${num(typeCount(summary, type))}</dd></div>`).join("")}</dl>
</section>
<section>
<h2>Results by CSS module</h2>
<p>Each module links to its report, which lists every test.</p>
<div class="table-scroll"><table class="modules" data-sortable>
<thead><tr>${sortable("CSS module", false)}${sortable("Pass rate")}<th class="wide"></th>${sortable("Pass")}${sortable("Fail")}${sortable("Error")}${sortable("Manual")}${sortable("Improved")}${sortable("Regressed")}</tr></thead>
<tbody>
${rows}
</tbody>
</table></div>
<p class="note">The pass rate leaves out manual tests, which have no reference to compare with.</p>
</section>`;
  return page({
    title: `${heading} – Vivliostyle.js WPT results`,
    description,
    base: "../",
    body,
  });
}

/** The site as published from main: a report.html for every module. */
const defaultSite = {
  outDir: root,
  reportUrl: (run, modulePath) => `${modulePath}/report.html`,
  hasImages: () => false,
};

export function build(site = defaultSite) {
  const { outDir } = site;
  const runs = loadRuns();
  const releaseRuns = runs
    .filter((run) => run.kind === "release")
    .sort(
      (a, b) =>
        compareVersions(b.actual.version, a.actual.version) ||
        compareVersions(b.baseline.version, a.baseline.version),
    );
  const canary = runs.find((run) => run.kind === "canary");
  if (!releaseRuns.length) throw new Error("No release runs in data/");
  fs.writeFileSync(
    path.join(outDir, "index.html"),
    indexPage(releaseRuns, canary),
  );
  for (const run of runs) {
    fs.mkdirSync(path.join(outDir, run.id), { recursive: true });
    fs.writeFileSync(
      path.join(outDir, run.id, "index.html"),
      runPage(run, site),
    );
  }
}
