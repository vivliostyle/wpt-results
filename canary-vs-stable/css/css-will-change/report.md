# canary vs v2.47.2 comparison report

- Compared entries: 47
- Entries with differences: 6 (pending: 6, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 1
- Screenshot mismatches: 3
- Outcome summary: {"pass":41,"known-fail":2,"changed-fail":2,"expected-change":2}

## Differences

- [0007] [WPT reftest] css/css-will-change/will-change-fixedpos-cb-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-will-change/will-change-fixedpos-cb-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary page 2: diffRatio=0.00023853140981604457, diffPixels=200
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 page 2: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0010] [WPT reftest] css/css-will-change/will-change-fixedpos-cb-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-will-change/will-change-fixedpos-cb-006-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary page 2: diffRatio=0.00023853140981604457, diffPixels=200
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 page 2: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixedpos-cb-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0013] [WPT reftest] css/css-will-change/will-change-fixpos-cb-height-1.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-will-change/green-square-100-by-100-offset-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixpos-cb-height-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00005963285245401114, diffPixels=50
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/green-square-100-by-100-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixpos-cb-height-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/green-square-100-by-100-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/css-will-change/will-change-fixpos-cb-position-1.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-will-change/green-square-100-by-100-offset-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-fixpos-cb-position-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00005963285245401114, diffPixels=50
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/green-square-100-by-100-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-fixpos-cb-position-1.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/green-square-100-by-100-offset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0043] [WPT reftest] css/css-will-change/will-change-transform-huge-offset-scrolled.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page count: canary=2, v2.47.2=1
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-transform-huge-offset-scrolled.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-transform-huge-offset-scrolled.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0045] [WPT reftest] css/css-will-change/will-change-transform-inline.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.06828200137394091, diffPixels=57252
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-will-change/will-change-transform-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-will-change/will-change-transform-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

