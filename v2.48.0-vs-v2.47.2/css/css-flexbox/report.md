# v2.48.0 vs v2.47.2 comparison report

- Compared entries: 1054
- Entries with differences: 84 (improvement: 33, pending: 51, triaged: 0)
- Entries with errors: 1 (pending: 1, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 47
- Outcome summary: {"pass":948,"known-fail":29,"expected-change":18,"improvement":33,"changed-fail":4,"error":1,"unchanged":21}

## Differences

- [0014] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.014311884588962674, diffPixels=12000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.014311884588962674, diffPixels=12000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-content-change-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0015] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-fallback-justify-content-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00017889855736203343, diffPixels=150
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-fallback-justify-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-fallback-justify-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-justify-self-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.010044557667353637, diffPixels=8422
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-justify-self-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-justify-self-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0017] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-margin-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.007574564918708495, diffPixels=6351
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0018] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-margin-002.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.007557867720021373, diffPixels=6337
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0019] [WPT reftest] css/css-flexbox/abspos/flex-abspos-staticpos-margin-003.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.007628234485917105, diffPixels=6396
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/flex-abspos-staticpos-margin-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0032] [WPT reftest] css/css-flexbox/abspos/position-absolute-containing-block-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.07573372261659415, diffPixels=63500
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/position-absolute-containing-block-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/position-absolute-containing-block-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0033] [WPT reftest] css/css-flexbox/abspos/position-absolute-containing-block-002.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0759722540264102, diffPixels=63700
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/abspos/position-absolute-containing-block-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/abspos/position-absolute-containing-block-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0054] [WPT reftest] css/css-flexbox/align-items-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/reference/align-content-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/align-items-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00005844019540493092, diffPixels=49
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/reference/align-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/align-items-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00005844019540493092, diffPixels=49
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/align-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0087] [WPT reftest] css/css-flexbox/anonymous-flex-item-restyle.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/anonymous-flex-item-restyle.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/anonymous-flex-item-restyle.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0101] [WPT reftest] css/css-flexbox/aspect-ratio-intrinsic-size-014.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/aspect-ratio-intrinsic-size-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/aspect-ratio-intrinsic-size-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0107] [WPT reftest] css/css-flexbox/auto-margins-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/auto-margins-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/auto-margins-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00011568773376078162, diffPixels=97
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/auto-margins-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/auto-margins-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011568773376078162, diffPixels=97
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/auto-margins-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0124] [WPT reftest] css/css-flexbox/balance/balance-dynamic-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/balance/balance-dynamic-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/balance/balance-dynamic-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0161] [WPT reftest] css/css-flexbox/content-height-with-scrollbars.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/reference/content-height-with-scrollbars-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/content-height-with-scrollbars.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.07269244714143959, diffPixels=60950
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/reference/content-height-with-scrollbars-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/content-height-with-scrollbars.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.07269244714143959, diffPixels=60950
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/content-height-with-scrollbars-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0178] [WPT reftest] css/css-flexbox/dynamic-isize-change-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/dynamic-isize-change-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/dynamic-isize-change-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0005748606976566674, diffPixels=482
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/dynamic-isize-change-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/dynamic-isize-change-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005748606976566674, diffPixels=482
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/dynamic-isize-change-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0217] [WPT reftest] css/css-flexbox/flex-aspect-ratio-img-column-010.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-aspect-ratio-img-column-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0255] [WPT reftest] css/css-flexbox/flex-basis-fit-content-function-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-basis-fit-content-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-basis-fit-content-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0257] [WPT reftest] css/css-flexbox/flex-basis-stretch-function-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-basis-stretch-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-basis-stretch-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0263] [WPT reftest] css/css-flexbox/flex-container-max-content-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flex-container-max-content-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-container-max-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.012444183650103045, diffPixels=10434
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-container-max-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-container-max-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012444183650103045, diffPixels=10434
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-container-max-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0264] [WPT reftest] css/css-flexbox/flex-container-min-content-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flex-container-min-content-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-container-min-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008333094801923518, diffPixels=6987
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-container-min-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-container-min-content-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008333094801923518, diffPixels=6987
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-container-min-content-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0269] [WPT reftest] css/css-flexbox/flex-direction-row-reverse.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/reference/flex-direction-row-reverse-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-direction-row-reverse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.041454373711930385, diffPixels=34758
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/reference/flex-direction-row-reverse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-direction-row-reverse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.041454373711930385, diffPixels=34758
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/flex-direction-row-reverse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0271] [WPT reftest] css/css-flexbox/flex-direction-with-element-insert.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/reference/flex-direction-with-element-insert.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-direction-with-element-insert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04237510495382032, diffPixels=35530
  v2.48.0 page 2: diffRatio=0.05340718265781238, diffPixels=44780
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/reference/flex-direction-with-element-insert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-direction-with-element-insert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04237510495382032, diffPixels=35530
  v2.47.2 page 2: diffRatio=0.05340718265781238, diffPixels=44780
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/flex-direction-with-element-insert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0297] [WPT reftest] css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00011210976261354095, diffPixels=94
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0298] [WPT reftest] css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-002.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0007537592550187008, diffPixels=632
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flex-item-aspect-ratio-svg-use-symbol-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0386] [WPT reftest] css/css-flexbox/flexbox-align-self-baseline-horiz-001a.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-baseline-horiz-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-001a.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004316225860621327, diffPixels=3619
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0387] [WPT reftest] css/css-flexbox/flexbox-align-self-baseline-horiz-001b.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-baseline-horiz-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-001b.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004316225860621327, diffPixels=3619
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0388] [WPT reftest] css/css-flexbox/flexbox-align-self-baseline-horiz-002.xhtml
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.017162334936264408, diffPixels=14390
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-002.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-002.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0389] [WPT reftest] css/css-flexbox/flexbox-align-self-baseline-horiz-003.xhtml
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.017962607816197237, diffPixels=15061
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-003.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-003.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0394] [WPT reftest] css/css-flexbox/flexbox-align-self-baseline-horiz-008.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-baseline-horiz-008-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-008.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009551990306083506, diffPixels=8009
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-baseline-horiz-008-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0398] [WPT reftest] css/css-flexbox/flexbox-align-self-horiz-003.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-horiz-003-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-horiz-003.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00465732577665827, diffPixels=3905
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-horiz-003-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0404] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-002.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-vert-002-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-002.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000744217998626059, diffPixels=624
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-002-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0405] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-003.xhtml
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-align-self-vert-003-ref.xhtml (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-003.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000005963285245401114, diffPixels=5
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-003-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-003.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000005963285245401114, diffPixels=5
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-003-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0406] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-004.xhtml
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-align-self-vert-004-ref.xhtml (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000005963285245401114, diffPixels=5
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00006917410884665292, diffPixels=58
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0408] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-rtl-002.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-vert-rtl-002-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-002.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00037091634226394933, diffPixels=311
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-002-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0410] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-rtl-004.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-vert-rtl-004-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00006321082360125181, diffPixels=53
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0411] [WPT reftest] css/css-flexbox/flexbox-align-self-vert-rtl-005.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-align-self-vert-rtl-005-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-005.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000744217998626059, diffPixels=624
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-align-self-vert-rtl-005-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0436] [WPT reftest] css/css-flexbox/flexbox-basic-canvas-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-canvas-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-canvas-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05220259903824136, diffPixels=43770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-canvas-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0437] [WPT reftest] css/css-flexbox/flexbox-basic-canvas-vert-001v.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-canvas-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-canvas-vert-001v.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05220259903824136, diffPixels=43770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-canvas-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0441] [WPT reftest] css/css-flexbox/flexbox-basic-iframe-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-iframe-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-iframe-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05220259903824136, diffPixels=43770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-iframe-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0443] [WPT reftest] css/css-flexbox/flexbox-basic-img-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-img-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-img-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05861909396229296, diffPixels=49150
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-img-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0445] [WPT reftest] css/css-flexbox/flexbox-basic-textarea-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-textarea-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-textarea-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.038946215937714676, diffPixels=32655
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-textarea-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0447] [WPT reftest] css/css-flexbox/flexbox-basic-video-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-basic-video-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-video-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05220259903824136, diffPixels=43770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-basic-video-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0456] [WPT reftest] css/css-flexbox/flexbox-collapsed-item-baseline-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-collapsed-item-baseline-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-baseline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0003232100603007404, diffPixels=271
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-baseline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-baseline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0003232100603007404, diffPixels=271
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-baseline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0457] [WPT reftest] css/css-flexbox/flexbox-collapsed-item-horiz-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-collapsed-item-horiz-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.012425101137317762, diffPixels=10418
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004242281123578353, diffPixels=3557
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0458] [WPT reftest] css/css-flexbox/flexbox-collapsed-item-horiz-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-collapsed-item-horiz-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008915111441874665, diffPixels=7475
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00904868903137165, diffPixels=7587
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0459] [WPT reftest] css/css-flexbox/flexbox-collapsed-item-horiz-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-collapsed-item-horiz-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0007155942294481337, diffPixels=600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0007155942294481337, diffPixels=600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-collapsed-item-horiz-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0467] [WPT reftest] css/css-flexbox/flexbox-definite-sizes-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-definite-sizes-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-definite-sizes-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004258978322265476, diffPixels=3571
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-definite-sizes-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0468] [WPT reftest] css/css-flexbox/flexbox-definite-sizes-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-definite-sizes-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-definite-sizes-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004258978322265476, diffPixels=3571
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-definite-sizes-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0471] [WPT reftest] css/css-flexbox/flexbox-dyn-resize-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-dyn-resize-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-dyn-resize-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008601442637966568, diffPixels=7212
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-dyn-resize-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-dyn-resize-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008601442637966568, diffPixels=7212
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-dyn-resize-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0476] [WPT reftest] css/css-flexbox/flexbox-flex-basis-content-003a.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-basis-content-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-003a.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0016422887565834669, diffPixels=1377
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0477] [WPT reftest] css/css-flexbox/flexbox-flex-basis-content-003b.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-basis-content-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-003b.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0016422887565834669, diffPixels=1377
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0478] [WPT reftest] css/css-flexbox/flexbox-flex-basis-content-004a.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-basis-content-004-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-004a.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0012892622700557208, diffPixels=1081
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0479] [WPT reftest] css/css-flexbox/flexbox-flex-basis-content-004b.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-basis-content-004-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-004b.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0012892622700557208, diffPixels=1081
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-basis-content-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0493] [WPT reftest] css/css-flexbox/flexbox-flex-wrap-horiz-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-wrap-horiz-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-wrap-horiz-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0012856842989084803, diffPixels=1078
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-wrap-horiz-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0496] [WPT reftest] css/css-flexbox/flexbox-flex-wrap-vert-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-flex-wrap-vert-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-wrap-vert-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00003577971147240669, diffPixels=30
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-flex-wrap-vert-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0501] [WPT reftest] css/css-flexbox/flexbox-items-as-stacking-contexts-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-items-as-stacking-contexts-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-items-as-stacking-contexts-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000052476910159529805, diffPixels=44
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-items-as-stacking-contexts-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0505] [WPT reftest] css/css-flexbox/flexbox-justify-content-horiz-001b.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-justify-content-horiz-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-001b.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0408747423860774, diffPixels=34272
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0508] [WPT reftest] css/css-flexbox/flexbox-justify-content-horiz-004.xhtml
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-justify-content-horiz-004-ref.xhtml (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005858331425082055, diffPixels=4912
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005858331425082055, diffPixels=4912
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-horiz-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0515] [WPT reftest] css/css-flexbox/flexbox-justify-content-vert-004.xhtml
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox-justify-content-vert-004-ref.xhtml (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008236489580948018, diffPixels=6906
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-004.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008236489580948018, diffPixels=6906
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-004-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0516] [WPT reftest] css/css-flexbox/flexbox-justify-content-vert-005.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-justify-content-vert-005-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-005.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.052259846576597206, diffPixels=43818
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-vert-005-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0518] [WPT reftest] css/css-flexbox/flexbox-justify-content-wmvert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-justify-content-wmvert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-wmvert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.08149664147774979, diffPixels=68332
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-justify-content-wmvert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0544] [WPT reftest] css/css-flexbox/flexbox-order-only-flexitems.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/reference/flexbox-order-only-flexitems-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-order-only-flexitems.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.000023853140981604456, diffPixels=20
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/reference/flexbox-order-only-flexitems-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-order-only-flexitems.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000882566216319365, diffPixels=74
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/flexbox-order-only-flexitems-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0573] [WPT reftest] css/css-flexbox/flexbox-sizing-vert-001.xhtml
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/flexbox-sizing-vert-001-ref.xhtml (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-sizing-vert-001.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00353026486527746, diffPixels=2960
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-sizing-vert-001-ref.xhtml&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0594] [WPT reftest] css/css-flexbox/flexbox-writing-mode-011.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00957703610411419, diffPixels=8030
  page 2: diffRatio=0.03002752652469277, diffPixels=25177
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0595] [WPT reftest] css/css-flexbox/flexbox-writing-mode-012.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00957703610411419, diffPixels=8030
  page 2: diffRatio=0.030029911838790932, diffPixels=25179
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0596] [WPT reftest] css/css-flexbox/flexbox-writing-mode-013.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00957703610411419, diffPixels=8030
  page 2: diffRatio=0.03002752652469277, diffPixels=25177
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0599] [WPT reftest] css/css-flexbox/flexbox-writing-mode-016.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.015647660483932523, diffPixels=13120
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0600] [WPT reftest] css/css-flexbox/flexbox-writing-mode-slr-row-mix.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.007451721242653232, diffPixels=6248
  page 2: diffRatio=0.015231423173803526, diffPixels=12771
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-slr-row-mix.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-slr-row-mix.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0603] [WPT reftest] css/css-flexbox/flexbox-writing-mode-srl-row-mix.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.007511354095107244, diffPixels=6298
  page 2: diffRatio=0.015205184718723761, diffPixels=12749
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-srl-row-mix.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox-writing-mode-srl-row-mix.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0782] [WPT reftest] css/css-flexbox/flexbox_order-box.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox_order-box-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_order-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.07253740172505915, diffPixels=60820
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_order-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_order-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.07253740172505915, diffPixels=60820
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_order-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0785] [WPT reftest] css/css-flexbox/flexbox_quirks_body.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.006108789405388902, diffPixels=5122
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_quirks_body.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_quirks_body.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0801] [WPT reftest] css/css-flexbox/flexbox_stf-table-singleline-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox_stf-table-singleline-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00004651362491412869, diffPixels=39
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00004651362491412869, diffPixels=39
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0802] [WPT reftest] css/css-flexbox/flexbox_stf-table-singleline.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox_stf-table-singleline-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00004651362491412869, diffPixels=39
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00004651362491412869, diffPixels=39
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_stf-table-singleline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0805] [WPT reftest] css/css-flexbox/flexbox_visibility-collapse-line-wrapping.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox_visibility-collapse-line-wrapping-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-line-wrapping.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.048920406839172585, diffPixels=41018
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-line-wrapping-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-line-wrapping.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.048920406839172585, diffPixels=41018
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-line-wrapping-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0806] [WPT reftest] css/css-flexbox/flexbox_visibility-collapse.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/flexbox_visibility-collapse-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0009994466071292269, diffPixels=838
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0009994466071292269, diffPixels=838
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/flexbox_visibility-collapse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0855] [WPT reftest] css/css-flexbox/gap-collapse.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/gap-collapse-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/gap-collapse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02380424204259217, diffPixels=19959
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/gap-collapse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/gap-collapse.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02380424204259217, diffPixels=19959
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/gap-collapse-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0889] [WPT reftest] css/css-flexbox/intrinsic-size/row-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/intrinsic-size/row-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0890] [WPT reftest] css/css-flexbox/intrinsic-size/row-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/intrinsic-size/row-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0891] [WPT reftest] css/css-flexbox/intrinsic-size/row-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/intrinsic-size/row-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0912] [WPT reftest] css/css-flexbox/multiline-shrink-to-fit.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-flexbox/reference/multiline-shrink-to-fit-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/multiline-shrink-to-fit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0033895313334859935, diffPixels=2842
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/reference/multiline-shrink-to-fit-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0962] [WPT reftest] css/css-flexbox/position-absolute-scrollbar-freeze.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/position-absolute-scrollbar-freeze-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/position-absolute-scrollbar-freeze.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/position-absolute-scrollbar-freeze-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/position-absolute-scrollbar-freeze.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/position-absolute-scrollbar-freeze-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0967] [WPT reftest] css/css-flexbox/remove-wrapped-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/remove-wrapped-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011800148843599725, diffPixels=9894
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/remove-wrapped-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011800148843599725, diffPixels=9894
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1022] [WPT reftest] css/css-flexbox/table-flex-item-borders-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-flexbox/table-flex-item-borders-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/table-flex-item-borders-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0031009083276085795, diffPixels=2600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/table-flex-item-borders-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/table-flex-item-borders-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0031009083276085795, diffPixels=2600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/table-flex-item-borders-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1033] [WPT print-reftest] css/css-flexbox/inline-flexbox-vertical-rl-image-flexitem-crash-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: common/blank.html (!=)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/inline-flexbox-vertical-rl-image-flexitem-crash-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/common/blank.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

## Errors

- [0926] [WPT reftest] css/css-flexbox/overflow-auto-005.html
  triage: pending
  side: v2.48.0, v2.48.0-reference, v2.47.2, v2.47.2-reference
  v2.48.0 timeout: false
  v2.48.0 error: Error: page.evaluate: Error: Could not detect total pages (no spread container found).
    at eval (eval at evaluate (:377:30), <anonymous>:10:11)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
  v2.48.0-reference reference: css/css-flexbox/reference/overflow-auto-005-ref.html
  v2.48.0-reference timeout: false
  v2.48.0-reference error: Error: page.evaluate: Error: Could not detect total pages (no spread container found).
    at eval (eval at evaluate (:377:30), <anonymous>:10:11)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
  v2.47.2 timeout: false
  v2.47.2 error: Error: page.evaluate: Error: Could not detect total pages (no spread container found).
    at eval (eval at evaluate (:377:30), <anonymous>:10:11)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
  v2.47.2-reference reference: css/css-flexbox/reference/overflow-auto-005-ref.html
  v2.47.2-reference timeout: false
  v2.47.2-reference error: Error: page.evaluate: Error: Could not detect total pages (no spread container found).
    at eval (eval at evaluate (:377:30), <anonymous>:10:11)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-flexbox/overflow-auto-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-flexbox/overflow-auto-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

