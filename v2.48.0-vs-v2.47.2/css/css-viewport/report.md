# v2.48.0 vs v2.47.2 comparison report

- Compared entries: 113
- Entries with differences: 34 (improvement: 2, pending: 32, triaged: 0)
- Entries with errors: 1 (pending: 1, triaged: 0)
- Timeout entries: 1
- Page count changed: 1
- Screenshot mismatches: 6
- Outcome summary: {"pass":78,"known-fail":27,"improvement":2,"error":1,"changed-fail":1,"expected-change":3,"regression":1}

## Differences

- [0002] [WPT reftest] css/css-viewport/zoom/animation-range.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/animation-range-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/animation-range.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 page 3: diffRatio=0.023614609571788413, diffPixels=19800
  v2.48.0 page 4: diffRatio=0.011688039080986184, diffPixels=9800
  v2.48.0 page 5: diffRatio=0.03060238722234944, diffPixels=25659
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/animation-range-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/animation-range.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 page 3: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 page 5: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/animation-range-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0008] [WPT reftest] css/css-viewport/zoom/block-step-size.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/block-step-size-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/block-step-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004897049843523395, diffPixels=4106
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/block-step-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/block-step-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004897049843523395, diffPixels=4106
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/block-step-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0012] [WPT reftest] css/css-viewport/zoom/border-spacing-without-border.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/border-spacing-without-border-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/border-spacing-without-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000031009083276085796, diffPixels=26
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/border-spacing-without-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/border-spacing-without-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000031009083276085796, diffPixels=26
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/border-spacing-without-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0013] [WPT reftest] css/css-viewport/zoom/border-spacing.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/border-spacing-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/border-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0002862376917792535, diffPixels=240
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/border-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/border-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0002862376917792535, diffPixels=240
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/border-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0015] [WPT reftest] css/css-viewport/zoom/border-width.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/border-width-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/border-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000009541256392641783, diffPixels=8
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/border-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/border-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000009541256392641783, diffPixels=8
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/border-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0017] [WPT reftest] css/css-viewport/zoom/box-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/box-shadow-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/box-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000019082512785283566, diffPixels=16
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/box-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/box-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000019082512785283566, diffPixels=16
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/box-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/css-viewport/zoom/column-rule-width.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/column-rule-width-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/column-rule-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00003339439737424624, diffPixels=28
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/column-rule-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/column-rule-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00003339439737424624, diffPixels=28
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/column-rule-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0022] [WPT reftest] css/css-viewport/zoom/column-width.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/column-width-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/column-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0009326578123807343, diffPixels=782
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/column-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/column-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0009326578123807343, diffPixels=782
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/column-width-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0023] [WPT reftest] css/css-viewport/zoom/contain-intrinsic-height.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/contain-intrinsic-height.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/contain-intrinsic-height.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0024] [WPT reftest] css/css-viewport/zoom/contain-intrinsic-width.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/contain-intrinsic-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/contain-intrinsic-width.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0050] [WPT reftest] css/css-viewport/zoom/filters-drop-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/filters-drop-shadow-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/filters-drop-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000023853140981604458, diffPixels=2
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/filters-drop-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/filters-drop-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000023853140981604458, diffPixels=2
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/filters-drop-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0052] [WPT reftest] css/css-viewport/zoom/font-size.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/font-size-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/font-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00003697236852148691, diffPixels=31
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/font-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/font-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00003697236852148691, diffPixels=31
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/font-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0054] [WPT reftest] css/css-viewport/zoom/iframe-zoom-fixed-root-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/iframe-zoom-fixed-root-background-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-fixed-root-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009770246546065186, diffPixels=8192
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/iframe-zoom-fixed-root-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-fixed-root-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009770246546065186, diffPixels=8192
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/iframe-zoom-fixed-root-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0055] [WPT reftest] css/css-viewport/zoom/iframe-zoom-nested.html
  triage: not-needed
  outcome: improvement (baseline=ERROR, actual=PASS)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0057] [WPT reftest] css/css-viewport/zoom/iframe-zoom-webgl-fills-frame.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/iframe-zoom-webgl-fills-frame-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-webgl-fills-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009770246546065186, diffPixels=8192
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/iframe-zoom-webgl-fills-frame-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom-webgl-fills-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009770246546065186, diffPixels=8192
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/iframe-zoom-webgl-fills-frame-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0062] [WPT reftest] css/css-viewport/zoom/letter-spacing.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/letter-spacing-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/letter-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/letter-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/letter-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/letter-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0063] [WPT reftest] css/css-viewport/zoom/line-height.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/line-height-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/line-height.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00007394473704297382, diffPixels=62
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/line-height-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/line-height.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00007394473704297382, diffPixels=62
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/line-height-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0064] [WPT reftest] css/css-viewport/zoom/list-style-image.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/list-style-image-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/list-style-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/list-style-image-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/list-style-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/list-style-image-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0065] [WPT reftest] css/css-viewport/zoom/margin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/margin-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000023853140981604458, diffPixels=2
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/margin-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000023853140981604458, diffPixels=2
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/margin-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0068] [WPT reftest] css/css-viewport/zoom/matrix-zoom-anim.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/matrix-zoom-anim-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/matrix-zoom-anim.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/matrix-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/matrix-zoom-anim.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/matrix-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0077] [WPT reftest] css/css-viewport/zoom/scroll-margin.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 2: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/scroll-margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/scroll-margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0078] [WPT reftest] css/css-viewport/zoom/scroll-padding.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page count: v2.48.0=1, v2.47.2=11
  page 1: diffRatio=0.22605383176856728, diffPixels=189538
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/scroll-padding.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/scroll-padding.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0086] [WPT reftest] css/css-viewport/zoom/svg-font-relative-units.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-viewport/zoom/svg-font-relative-units-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/svg-font-relative-units.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00096366689565682, diffPixels=808
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/svg-font-relative-units-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0093] [WPT reftest] css/css-viewport/zoom/svg.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.009808411571635752, diffPixels=8224
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/svg.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/svg.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0095] [WPT reftest] css/css-viewport/zoom/text-decoration-thickness.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/text-decoration-thickness-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/text-decoration-thickness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/text-decoration-thickness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/text-decoration-thickness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/text-decoration-thickness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0097] [WPT reftest] css/css-viewport/zoom/text-indent.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/text-indent-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/text-indent.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/text-indent-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/text-indent.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/text-indent-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0098] [WPT reftest] css/css-viewport/zoom/text-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/text-shadow-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/text-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000031009083276085796, diffPixels=26
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/text-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/text-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000031009083276085796, diffPixels=26
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/text-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0100] [WPT reftest] css/css-viewport/zoom/text-underline-offset.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/text-underline-offset-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/text-underline-offset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/text-underline-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/text-underline-offset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000047706281963208916, diffPixels=4
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/text-underline-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0105] [WPT reftest] css/css-viewport/zoom/translate-matrix-zoom-anim-accumulate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/translate-zoom-anim-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/translate-matrix-zoom-anim-accumulate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/translate-matrix-zoom-anim-accumulate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0106] [WPT reftest] css/css-viewport/zoom/translate-zoom-anim-calc.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/translate-zoom-anim-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/translate-zoom-anim-calc.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/translate-zoom-anim-calc.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0107] [WPT reftest] css/css-viewport/zoom/translate-zoom-anim.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/translate-zoom-anim-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/translate-zoom-anim.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/translate-zoom-anim.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/translate-zoom-anim-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0110] [WPT reftest] css/css-viewport/zoom/view-timeline-inset.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-viewport/zoom/reference/view-timeline-inset-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/view-timeline-inset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 6: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 page 7: diffRatio=0.013715556064422563, diffPixels=11500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/view-timeline-inset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0111] [WPT reftest] css/css-viewport/zoom/word-spacing.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/reference/word-spacing-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/word-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000007155942294481337, diffPixels=6
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/reference/word-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/word-spacing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000007155942294481337, diffPixels=6
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/reference/word-spacing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0113] [WPT reftest] css/css-viewport/zoom/zoom-pseudo-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-viewport/zoom/zoom-pseudo-image-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/zoom-pseudo-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02981642622700557, diffPixels=25000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/zoom-pseudo-image-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/zoom-pseudo-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02981642622700557, diffPixels=25000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/zoom-pseudo-image-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

## Errors

- [0058] [WPT reftest] css/css-viewport/zoom/iframe-zoom.sub.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: true
  v2.48.0 error: TimeoutError: Timeout (10000ms): waiting for viewer ready
  v2.47.2 timeout: true
  v2.47.2 error: TimeoutError: Timeout (10000ms): waiting for viewer ready
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-viewport/zoom/iframe-zoom.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

