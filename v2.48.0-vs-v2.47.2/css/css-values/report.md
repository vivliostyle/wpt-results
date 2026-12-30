# v2.48.0 vs v2.47.2 comparison report

- Compared entries: 232
- Entries with differences: 86 (improvement: 6, pending: 80, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 12
- Outcome summary: {"pass":145,"known-fail":73,"improvement":6,"changed-fail":3,"expected-change":3,"regression":1,"unchanged":1}

## Differences

- [0008] [WPT reftest] css/css-values/attr-dynamic-marker-content.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/attr-style-sharing-5-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-dynamic-marker-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00010137584917181895, diffPixels=85
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-style-sharing-5-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-dynamic-marker-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00010137584917181895, diffPixels=85
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-style-sharing-5-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0009] [WPT reftest] css/css-values/attr-in-max.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-values/reference/200-200-green.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-in-max.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10376116326997939, diffPixels=87000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/200-200-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0015] [WPT reftest] css/css-values/attr-namespace-case-sensitivity.xhtml
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/attr-namespace-case-sensitivity-ref.xhtml (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-namespace-case-sensitivity.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00034109991603694376, diffPixels=286
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-namespace-case-sensitivity-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-namespace-case-sensitivity.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0012642164720250363, diffPixels=1060
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-namespace-case-sensitivity-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/css-values/attr-namespace-non-existing.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-namespace-non-existing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-namespace-non-existing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0017] [WPT reftest] css/css-values/attr-namespace-valid.xhtml
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-namespace-valid.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-namespace-valid.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0020] [WPT reftest] css/css-values/attr-number-invalidation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-number-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-number-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/css-values/attr-percent-invalidation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-percent-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-percent-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0022] [WPT reftest] css/css-values/attr-pseudo-element-marker.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/attr-pseudo-element-marker-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-pseudo-element-marker.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000010733913441722006, diffPixels=9
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/attr-pseudo-element-marker-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-pseudo-element-marker.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000010733913441722006, diffPixels=9
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/attr-pseudo-element-marker-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0036] [WPT reftest] css/css-values/calc-height-block-1.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00043531982291428135, diffPixels=365
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0038] [WPT reftest] css/css-values/calc-in-calc.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-in-calc.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-calc.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0039] [WPT reftest] css/css-values/calc-in-counter-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-values/calc-in-counter-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-counter-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00004651362491412869, diffPixels=39
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-counter-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0040] [WPT reftest] css/css-values/calc-in-max.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-in-max.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-max.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0041] [WPT reftest] css/css-values/calc-in-media-queries-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-values/reference/all-green.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-media-queries-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0042] [WPT reftest] css/css-values/calc-in-media-queries-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-values/reference/all-green.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-in-media-queries-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0045] [WPT reftest] css/css-values/calc-max-height-block-1.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0024330203801236545, diffPixels=2040
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-max-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-max-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0048] [WPT reftest] css/css-values/calc-min-height-block-1.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0005247691015952981, diffPixels=440
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-min-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-min-height-block-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0061] [WPT reftest] css/css-values/calc-parenthesis-stack.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-parenthesis-stack.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-parenthesis-stack.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0062] [WPT reftest] css/css-values/calc-positive-fraction-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-positive-fraction-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0063] [WPT reftest] css/css-values/calc-rem-lang.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/calc-rem-lang-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-rem-lang.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0005522002137241432, diffPixels=463
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/calc-rem-lang-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-rem-lang.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005522002137241432, diffPixels=463
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/calc-rem-lang-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0119] [WPT reftest] css/css-values/ic-unit-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/ic-unit-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/ic-unit-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.027550377833753147, diffPixels=23100
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/ic-unit-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/ic-unit-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.027550377833753147, diffPixels=23100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/ic-unit-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0120] [WPT reftest] css/css-values/ic-unit-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/ic-unit-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/ic-unit-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00834859934356156, diffPixels=7000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/ic-unit-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/ic-unit-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00834859934356156, diffPixels=7000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/ic-unit-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0123] [WPT reftest] css/css-values/ic-unit-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/ic-unit-009-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/ic-unit-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.023185253034119533, diffPixels=19440
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/ic-unit-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/ic-unit-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023185253034119533, diffPixels=19440
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/ic-unit-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0124] [WPT reftest] css/css-values/ic-unit-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/ic-unit-009-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/ic-unit-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.023185253034119533, diffPixels=19440
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/ic-unit-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/ic-unit-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023185253034119533, diffPixels=19440
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/ic-unit-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0131] [WPT reftest] css/css-values/inline-cache-base-uri-cssom.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/inline-cache-base-uri-cssom-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/inline-cache-base-uri-cssom.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/inline-cache-base-uri-cssom-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/inline-cache-base-uri-cssom.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/inline-cache-base-uri-cssom-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0137] [WPT reftest] css/css-values/max-20-arguments.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/max-20-arguments.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/max-20-arguments.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0139] [WPT reftest] css/css-values/max-unitless-zero-invalid.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/max-unitless-zero-invalid.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/max-unitless-zero-invalid.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0141] [WPT reftest] css/css-values/min-max-percentage-length-interpolation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/min-max-percentage-length-interpolation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/min-max-percentage-length-interpolation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0142] [WPT reftest] css/css-values/negative-calc-to-non-negative-integer.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-values/negative-calc-to-non-negative-integer-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/negative-calc-to-non-negative-integer.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00009779787802457828, diffPixels=82
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/negative-calc-to-non-negative-integer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0143] [WPT reftest] css/css-values/percentage-rem-low.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/percentage-rem-low.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/percentage-rem-low.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00039357682619647357, diffPixels=330
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0149] [WPT reftest] css/css-values/svg-attr-case-sensitivity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/svg-attr-case-sensitivity-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/svg-attr-case-sensitivity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/svg-attr-case-sensitivity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/svg-attr-case-sensitivity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/svg-attr-case-sensitivity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0151] [WPT reftest] css/css-values/urls/cross-origin/url-font-cross-origin-anonymous-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-font-cross-origin-anonymous-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-font-cross-origin-anonymous-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0152] [WPT reftest] css/css-values/urls/cross-origin/url-font-cross-origin-use-credentials-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-font-cross-origin-use-credentials-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-font-cross-origin-use-credentials-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0153] [WPT reftest] css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials-redirect.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials-redirect.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials-redirect.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0154] [WPT reftest] css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0156] [WPT reftest] css/css-values/urls/cross-origin/url-image-cross-origin-anonymous.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0157] [WPT reftest] css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0159] [WPT reftest] css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0161] [WPT reftest] css/css-values/urls/cross-origin/url-image-set-cross-origin-anonymous.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-set-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-image-set-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0163] [WPT reftest] css/css-values/urls/cross-origin/url-import-cross-origin-anonymous.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-import-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-import-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0165] [WPT reftest] css/css-values/urls/cross-origin/url-import-cross-origin-use-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-import-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-import-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0167] [WPT reftest] css/css-values/urls/cross-origin/url-svg-filter-cross-origin-anonymous.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-svg-filter-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-svg-filter-cross-origin-anonymous.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0169] [WPT reftest] css/css-values/urls/cross-origin/url-svg-filter-cross-origin-use-credentials.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/cross-origin/url-svg-filter-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/cross-origin/url-svg-filter-cross-origin-use-credentials.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0170] [WPT reftest] css/css-values/urls/integrity/url-font-integrity-after-load-without-integrity-negative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/urls/support/font-integrity-fallback-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-font-integrity-after-load-without-integrity-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0003232100603007404, diffPixels=271
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/support/font-integrity-fallback-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-font-integrity-after-load-without-integrity-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0003232100603007404, diffPixels=271
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/support/font-integrity-fallback-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0173] [WPT reftest] css/css-values/urls/integrity/url-font-integrity-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-font-integrity-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-font-integrity-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010043365010304556, diffPixels=8421
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0174] [WPT reftest] css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity-negative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0175] [WPT reftest] css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-after-load-without-integrity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0179] [WPT reftest] css/css-values/urls/integrity/url-image-integrity-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0180] [WPT reftest] css/css-values/urls/integrity/url-image-integrity-style-image-cache.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-style-image-cache.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity-style-image-cache.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0181] [WPT reftest] css/css-values/urls/integrity/url-image-integrity.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-image-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0183] [WPT reftest] css/css-values/urls/integrity/url-import-integrity.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-import-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-import-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0186] [WPT reftest] css/css-values/urls/integrity/url-svg-filter-integrity.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/integrity/url-svg-filter-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/integrity/url-svg-filter-integrity.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0187] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0188] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-external-stylesheet.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0189] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0190] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer/url-image-set-referrer-policy.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-set-referrer-policy.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-image-set-referrer-policy.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0191] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer/url-svg-filter-referrer-policy.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-svg-filter-referrer-policy.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer/url-svg-filter-referrer-policy.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0192] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0193] [WPT reftest] css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/no-referrer-when-downgrade/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0194] [WPT reftest] css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0195] [WPT reftest] css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-external-stylesheet.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0196] [WPT reftest] css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0197] [WPT reftest] css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0198] [WPT reftest] css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/origin-when-cross-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0199] [WPT reftest] css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0200] [WPT reftest] css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/same-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0201] [WPT reftest] css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0202] [WPT reftest] css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0203] [WPT reftest] css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0204] [WPT reftest] css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/strict-origin-when-cross-origin/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0205] [WPT reftest] css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-cross-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-cross-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0206] [WPT reftest] css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-external-stylesheet.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-external-stylesheet.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0207] [WPT reftest] css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-same-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/urls/referrer-policy/unsafe-url/url-image-referrer-policy-same-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0208] [WPT reftest] css/css-values/vh-calc-support-pct.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-calc-support-pct.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.16978665750706054, diffPixels=142360
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-calc-support-pct.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.16978665750706054, diffPixels=142360
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0209] [WPT reftest] css/css-values/vh-calc-support.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-calc-support.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.09199560148080299, diffPixels=77135
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-calc-support.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09199560148080299, diffPixels=77135
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0210] [WPT reftest] css/css-values/vh-em-inherit.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-em-inherit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-em-inherit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0803743511945653, diffPixels=67391
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0211] [WPT reftest] css/css-values/vh-inherit.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-inherit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-inherit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007573372261659415, diffPixels=635
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0212] [WPT reftest] css/css-values/vh-interpolate-pct.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-interpolate-pct.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-interpolate-pct.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0213] [WPT reftest] css/css-values/vh-interpolate-px.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-interpolate-px.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-interpolate-px.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0214] [WPT reftest] css/css-values/vh-interpolate-vh.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-interpolate-vh.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-interpolate-vh.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0215] [WPT reftest] css/css-values/vh-support-margin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-support-margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009893090222120449, diffPixels=8295
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-support-margin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009893090222120449, diffPixels=8295
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0216] [WPT reftest] css/css-values/vh-support-transform-origin.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-support-transform-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00047706281963208914, diffPixels=400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-support-transform-origin.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00047706281963208914, diffPixels=400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0217] [WPT reftest] css/css-values/vh-support-transform-translate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-support-transform-translate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00047706281963208914, diffPixels=400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-support-transform-translate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00047706281963208914, diffPixels=400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0218] [WPT reftest] css/css-values/vh-support.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/all-green.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-support.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0017639397755896495, diffPixels=1479
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-support.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0017639397755896495, diffPixels=1479
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/all-green.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0219] [WPT reftest] css/css-values/vh-update-and-transition-in-subframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/reference/vh-update-and-transition-in-subframe-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/vh-update-and-transition-in-subframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0010018319212273872, diffPixels=840
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/reference/vh-update-and-transition-in-subframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/vh-update-and-transition-in-subframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004293565376688802, diffPixels=360
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/reference/vh-update-and-transition-in-subframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0222] [WPT reftest] css/css-values/viewport-units-scrollbars-auto-vhw-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-values/viewport-units-scrollbars-auto-ltr-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-auto-vhw-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007041447217769636, diffPixels=5904
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-auto-ltr-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-auto-vhw-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007041447217769636, diffPixels=5904
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-auto-ltr-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0223] [WPT reftest] css/css-values/viewport-units-scrollbars-custom-001.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-values/viewport-units-scrollbars-custom-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-custom-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-values/viewport-units-scrollbars-custom-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

