# canary vs v2.47.2 comparison report

- Compared entries: 61
- Entries with differences: 5 (pending: 5, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 1
- Outcome summary: {"known-fail":4,"pass":2,"unchanged":54,"changed":1}

## Differences

- [0001] [WPT reftest] css/css-transitions/allow-discrete-auto-inset.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/allow-discrete-auto-inset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/allow-discrete-auto-inset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0002] [WPT reftest] css/css-transitions/inherit-background-color-transition.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-transitions/inherit-background-color-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/inherit-background-color-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6395003244027173, diffPixels=536198
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/inherit-background-color-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/inherit-background-color-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6395003244027173, diffPixels=536198
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/inherit-background-color-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0003] [WPT reftest] css/css-transitions/pseudo-element-transform.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-transitions/pseudo-element-transform-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/pseudo-element-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/pseudo-element-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/pseudo-element-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/pseudo-element-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0005] [WPT reftest] css/css-transitions/root-color-transition.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-transitions/root-color-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/root-color-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0015218303946263644, diffPixels=1276
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/root-color-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/root-color-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0015218303946263644, diffPixels=1276
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/root-color-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0025] [WPT manual] css/css-transitions/transition-property-015-manual.html
  triage: pending
  outcome: changed (baseline=MANUAL, actual=MANUAL)
  page 1: diffRatio=0.0008491718189451187, diffPixels=712
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-transitions/transition-property-015-manual.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-transitions/transition-property-015-manual.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

