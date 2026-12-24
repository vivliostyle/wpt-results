# canary vs v2.47.2 comparison report

- Compared entries: 6
- Entries with differences: 4 (pending: 4, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 4
- Outcome summary: {"pass":2,"expected-change":3,"regression":1}

## Differences

- [0002] [WPT reftest] css/css-logical/logical-values-float-clear-1.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01812957980306847, diffPixels=15201
  canary: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-logical/logical-values-float-clear-1.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-logical/logical-values-float-clear-1.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0003] [WPT reftest] css/css-logical/logical-values-float-clear-2.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.019334163422639494, diffPixels=16211
  canary: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-logical/logical-values-float-clear-2.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-logical/logical-values-float-clear-2.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0004] [WPT reftest] css/css-logical/logical-values-float-clear-3.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0017412792916571254, diffPixels=1460
  canary: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-logical/logical-values-float-clear-3.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-logical/logical-values-float-clear-3.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0005] [WPT reftest] css/css-logical/logical-values-float-clear-4.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-logical/reference/logical-values-float-clear-4-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-logical/logical-values-float-clear-4.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0025558640561789176, diffPixels=2143
  canary page 2: diffRatio=0.005386039233646287, diffPixels=4516
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-logical/reference/logical-values-float-clear-4-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

