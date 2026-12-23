# Vivliostyle.js WPT (Web Platform Tests) Results

Published at <https://vivliostyle.github.io/wpt-results/>.

## Running the tests

This needs Node.js and a checkout of
[vivliostyle.js](https://github.com/vivliostyle/vivliostyle.js), with its
dependencies installed, next to this directory (or set `VIVLIOSTYLE_JS` to its
path). A full run takes about 4.5 hours.

```bash
./wpt canary --publish    # canary (master) vs the latest release
./wpt release --publish   # the latest release vs the release before it
./wpt v2.47.2 v2.47.1     # any two releases
```

- `--publish` commits and pushes the results when every module has finished.
  Without it, look at the pages first and then run `./wpt publish <run>`, for
  example `./wpt publish canary-vs-stable`.
- When a module fails or the run is interrupted, nothing is published. Run the
  same command with `--resume` to continue.
- `--only css/css-page` runs a single module and writes to `partial/`, without
  changing the published files.
- `--dry-run` shows which versions would be compared.

A canary run tests the deployment that was current when it started, even if
master is updated during the run.

## Files

| Path | Contents |
| --- | --- |
| `data/<run>.json` | Status of every test, and what was compared (generated) |
| `index.html`, `<run>/index.html` | Pages made from `data/` by `./wpt build` (generated) |
| `<run>/css/*/report.html` | Reports of the vivliostyle.js layout regression tool |
| `tools/css-modules.txt` | CSS modules to test |
