# v2.47.1 vs v2.47.0 comparison report

- Compared entries: 42
- Entries with differences: 7 (improvement: 1, pending: 6, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 0
- Outcome summary: {"pass":35,"known-fail":6,"improvement":1}

## Differences

- [0003] [WPT print-reftest] css/printing/animations-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/printing/animations-print-ref.html (==)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0004] [WPT print-reftest] css/printing/animations-shadow-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/printing/animations-shadow-print-ref.html (==)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/animations-shadow-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/animations-shadow-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/animations-shadow-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/animations-shadow-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0009] [WPT print-reftest] css/printing/existing-transition-in-media-print.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/printing/transition-in-media-print-ref.html (==)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/existing-transition-in-media-print.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 page 1: diffRatio=0.00026834783604305016, diffPixels=225
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/transition-in-media-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/existing-transition-in-media-print.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 page 1: diffRatio=0.00026834783604305016, diffPixels=225
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/transition-in-media-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0015] [WPT print-reftest] css/printing/fixed-pos-object-pdf-crash-print.html
  triage: not-needed
  outcome: improvement (baseline=ERROR, actual=PASS)
  v2.47.1: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/fixed-pos-object-pdf-crash-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/fixed-pos-object-pdf-crash-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0028] [WPT print-reftest] css/printing/paused-animations-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/printing/paused-animations-print-ref.html (==)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/paused-animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/paused-animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/paused-animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 page 1: diffRatio=0.0006833924891229677, diffPixels=573
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/paused-animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0029] [WPT print-reftest] css/printing/pseudo-animations-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/printing/pseudo-animations-print-ref.html (==)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/pseudo-animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 page 1: diffRatio=0.0010101805205709488, diffPixels=847
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/pseudo-animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/pseudo-animations-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 page 1: diffRatio=0.0010101805205709488, diffPixels=847
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/pseudo-animations-print-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0034] [WPT print-reftest] css/printing/table-overflow-quirks-frameset-crash-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/blank.html (!=)
  v2.47.1 result: FAIL
  v2.47.1 test: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/printing/table-overflow-quirks-frameset-crash-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.1 unexpected equality: comparison matched but relation is !=
  v2.47.1 reference render: https://vivliostyle.github.io/viewer/v2.47.1/#src=https://wpt.live/css/reference/blank.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 result: FAIL
  v2.47.0 test: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/printing/table-overflow-quirks-frameset-crash-print.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.0 unexpected equality: comparison matched but relation is !=
  v2.47.0 reference render: https://vivliostyle.github.io/viewer/v2.47.0/#src=https://wpt.live/css/reference/blank.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

