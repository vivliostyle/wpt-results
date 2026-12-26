# Vivliostyle.js WPT (Web Platform Tests) Results

Published at <https://vivliostyle.github.io/wpt-results/>.

## Running the tests

This needs Node.js and a checkout of
[vivliostyle.js](https://github.com/vivliostyle/vivliostyle.js), with its
dependencies installed, next to this directory (or set `VIVLIOSTYLE_JS` to its
path). Publishing also needs `cwebp` (`brew install webp`). A full run takes
about 4.5 hours.

```bash
./wpt canary --publish    # canary (master) vs the latest release
./wpt release --publish   # the latest release vs the release before it
./wpt v2.47.2 v2.47.1     # any two releases
```

- `--publish` publishes the results when every module has finished. Without it,
  run `./wpt site` to look at the site in `_site/` first, and then
  `./wpt publish <run>`, for example `./wpt publish canary-vs-stable`.
- When a module fails or the run is interrupted, nothing is published. Run the
  same command with `--resume` to continue.
- `--only css/css-page` runs a single module and writes to `partial/`, without
  changing the published files.
- `--dry-run` shows which versions would be compared.

A canary run tests the deployment that was current when it started, even if
master is updated during the run.

## Publishing

`./wpt publish <run>` commits the data and reports of the run to `main`, and
puts the whole site on the `gh-pages` branch, which GitHub Pages serves. Without
a run it only updates the site, for example after a change to the pages.

- The site has the page images of all tests from v2.44.1 on, shown by the image
  comparison viewer of the vivliostyle.js layout regression tool. Each image is
  stored once, named by its content, as lossless WebP.
- The viewer is always the one of `origin/master` in the vivliostyle.js checkout.
  To put a change to it on the site, merge it and run `./wpt publish`.
- `gh-pages` always has a single commit and is force-pushed, so replaced images
  do not pile up in its history. Do not commit to it by hand.
- The images are not in `main`. Runs that are already published are taken over
  from `gh-pages`, so their local images can be deleted. That makes `gh-pages`
  the only copy: do not delete the branch.
- `--regenerate` makes the published runs again from the local reports, for
  example when the format of the viewer data has changed.

## Files

| Path | Contents |
| --- | --- |
| `data/<run>.json` | Status of every test, and what was compared (generated) |
| `index.html`, `<run>/index.html` | Pages made from `data/` by `./wpt build`, without the images (generated) |
| `<run>/css/*/report.html` | Reports of the vivliostyle.js layout regression tool |
| `_site/` | The site as published (generated, not in git) |
| `.wpt-state/` | Unfinished runs and converted images (not in git) |
| `tools/css-modules.txt` | CSS modules to test |
