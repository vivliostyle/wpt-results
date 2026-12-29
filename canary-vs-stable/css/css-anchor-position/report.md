# canary vs v2.47.2 comparison report

- Compared entries: 248
- Entries with differences: 149 (improvement: 36, pending: 113, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 12
- Screenshot mismatches: 99
- Outcome summary: {"changed-fail":49,"pass":99,"expected-change":10,"known-fail":46,"improvement":36,"regression":8}

## Differences

- [0001] [WPT reftest] css/css-anchor-position/anchor-abspos-to-fixedpos-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-abspos-to-fixedpos-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005951358674910312, diffPixels=4990
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0002] [WPT reftest] css/css-anchor-position/anchor-abspos-to-fixedpos-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-abspos-to-fixedpos-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005951358674910312, diffPixels=4990
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0003] [WPT reftest] css/css-anchor-position/anchor-abspos-to-fixedpos-003.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-abspos-to-fixedpos-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005951358674910312, diffPixels=4990
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-abspos-to-fixedpos-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0012] [WPT reftest] css/css-anchor-position/anchor-center-safe-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-center-safe-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0018712789100068696, diffPixels=1569
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0013882528051293794, diffPixels=1164
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0013] [WPT reftest] css/css-anchor-position/anchor-center-safe.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.014699498129913747, diffPixels=12325
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-safe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0015] [WPT reftest] css/css-anchor-position/anchor-center-scroll-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/css-anchor-position/anchor-center-scroll-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0017] [WPT reftest] css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-center-scroll-horizontal-wm-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0018] [WPT reftest] css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-center-scroll-vertical-wm-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  canary page 2: diffRatio=0.0029816426227005574, diffPixels=2500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-vertical-wm-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 page 2: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-scroll-vertical-wm-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0019] [WPT reftest] css/css-anchor-position/anchor-center-visibility-change.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-center-visibility-change-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-visibility-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0021467826883444013, diffPixels=1800
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-center-visibility-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-visibility-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-center-visibility-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/css-anchor-position/anchor-fieldset-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-fieldset-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-fieldset-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00023853140981604457, diffPixels=200
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-fieldset-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-fieldset-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00023853140981604457, diffPixels=200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-fieldset-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0022] [WPT reftest] css/css-anchor-position/anchor-fixed-pos-descendant.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0002146782688344401, diffPixels=180
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-fixed-pos-descendant.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-fixed-pos-descendant.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0023] [WPT reftest] css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-fixedpos-nested-scroll-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.03577971147240669, diffPixels=30000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-fixedpos-nested-scroll-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.03577971147240669, diffPixels=30000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-fixedpos-nested-scroll-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0029] [WPT reftest] css/css-anchor-position/anchor-name-dynamic-reflow-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-name-dynamic-reflow-root-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-name-dynamic-reflow-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-name-dynamic-reflow-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-name-dynamic-reflow-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-name-dynamic-reflow-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0032] [WPT reftest] css/css-anchor-position/anchor-position-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0033] [WPT reftest] css/css-anchor-position/anchor-position-area-block-center-scroll.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-area-block-center-scroll.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-area-block-center-scroll.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0036] [WPT reftest] css/css-anchor-position/anchor-position-dynamic-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-dynamic-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.017889855736203344, diffPixels=15000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-dynamic-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0047] [WPT reftest] css/css-anchor-position/anchor-position-multicol-007.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-multicol-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00942199068773376, diffPixels=7900
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0059] [WPT reftest] css/css-anchor-position/anchor-position-non-anchored-fallback.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-non-anchored-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-non-anchored-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0060] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03554118006259064, diffPixels=29800
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0061] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0062] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-003.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0063] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-004.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0064] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-005.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0065] [WPT reftest] css/css-anchor-position/anchor-position-top-layer-006.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-position-top-layer-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-position-top-layer-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0066] [WPT reftest] css/css-anchor-position/anchor-scope-scroll.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/anchor-scope-scroll-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scope-scroll.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scope-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0067] [WPT reftest] css/css-anchor-position/anchor-scroll-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0068] [WPT reftest] css/css-anchor-position/anchor-scroll-008.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0069] [WPT reftest] css/css-anchor-position/anchor-scroll-009.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0070] [WPT reftest] css/css-anchor-position/anchor-scroll-chained-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-chained-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0071] [WPT reftest] css/css-anchor-position/anchor-scroll-chained-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-chained-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0072] [WPT reftest] css/css-anchor-position/anchor-scroll-chained-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-chained-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0073] [WPT reftest] css/css-anchor-position/anchor-scroll-chained-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-chained-004-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0074] [WPT reftest] css/css-anchor-position/anchor-scroll-chained-fallback.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-chained-fallback-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-fallback-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-chained-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-chained-fallback-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0076] [WPT reftest] css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.008944927868101672, diffPixels=7500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0077] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00047706281963208914, diffPixels=400
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0078] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos-003.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0079] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos-004.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-004-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.09541256392641784, diffPixels=80000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0080] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.014967845965956798, diffPixels=12550
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0081] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.008944927868101672, diffPixels=7500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-nested-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0082] [WPT reftest] css/css-anchor-position/anchor-scroll-fixedpos.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-fixedpos-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-fixedpos.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-fixedpos-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0083] [WPT reftest] css/css-anchor-position/anchor-scroll-implicit-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0084] [WPT reftest] css/css-anchor-position/anchor-scroll-implicit-002.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-implicit-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0085] [WPT reftest] css/css-anchor-position/anchor-scroll-nested.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-nested-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-nested-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016036466681932676, diffPixels=13446
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-nested-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0086] [WPT reftest] css/css-anchor-position/anchor-scroll-overflow-hidden.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-overflow-hidden-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-overflow-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0007692637966567438, diffPixels=645
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-overflow-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-overflow-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016172429585527823, diffPixels=13560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-overflow-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0087] [WPT reftest] css/css-anchor-position/anchor-scroll-position-try-012.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/anchor-scroll-position-try-012-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03577971147240669, diffPixels=30000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0088] [WPT reftest] css/css-anchor-position/anchor-scroll-position-try-015.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-position-try-015-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-015-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-position-try-015-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0089] [WPT reftest] css/css-anchor-position/anchor-scroll-scrollable-anchor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-scrollable-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-scrollable-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary page 2: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-scrollable-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-scrollable-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 page 2: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-scrollable-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0090] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-to-sticky-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-to-sticky-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0091] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-to-sticky-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-to-sticky-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0092] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-to-sticky-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-to-sticky-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0093] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-to-sticky-004-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-to-sticky-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0094] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0095] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0096] [WPT reftest] css/css-anchor-position/anchor-scroll-to-sticky-multiple.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/reference/anchor-scroll-to-sticky-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-to-sticky-multiple.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-to-sticky-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0097] [WPT reftest] css/css-anchor-position/anchor-scroll-update-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0098] [WPT reftest] css/css-anchor-position/anchor-scroll-update-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0099] [WPT reftest] css/css-anchor-position/anchor-scroll-update-003.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0100] [WPT reftest] css/css-anchor-position/anchor-scroll-update-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0101] [WPT reftest] css/css-anchor-position/anchor-scroll-update-005.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-update-005-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0102] [WPT reftest] css/css-anchor-position/anchor-scroll-update-006.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-update-006-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0103] [WPT reftest] css/css-anchor-position/anchor-scroll-update-007.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1], reference=[1, 2]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0104] [WPT reftest] css/css-anchor-position/anchor-scroll-update-008.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-update-008-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0005366956720861003, diffPixels=450
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-008-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0105] [WPT reftest] css/css-anchor-position/anchor-scroll-update-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-update-009-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0010733913441722007, diffPixels=900
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005366956720861003, diffPixels=450
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0106] [WPT reftest] css/css-anchor-position/anchor-scroll-update-010.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/anchor-scroll-update-010-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0009541256392641783, diffPixels=800
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-update-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00047706281963208914, diffPixels=400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/anchor-scroll-update-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0107] [WPT reftest] css/css-anchor-position/anchor-scroll-vlr.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.016029310739638196, diffPixels=13440
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-vlr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-vlr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0108] [WPT reftest] css/css-anchor-position/anchor-scroll-vrl.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01588619189374857, diffPixels=13320
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-vrl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/anchor-scroll-vrl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0115] [WPT reftest] css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0116] [WPT reftest] css/css-anchor-position/container-queries/anchored-fallback-color-change.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-color-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-color-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0117] [WPT reftest] css/css-anchor-position/container-queries/anchored-fallback-style-containment.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/container-queries/anchored-fallback-style-containment-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00003220174032516602, diffPixels=27
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-style-containment-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00003220174032516602, diffPixels=27
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/container-queries/anchored-fallback-style-containment-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0118] [WPT reftest] css/css-anchor-position/grid-lanes-position-area-basic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/grid-lanes-position-area-basic-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/grid-lanes-position-area-basic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0013083447828410046, diffPixels=1097
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/grid-lanes-position-area-basic-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/grid-lanes-position-area-basic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0013083447828410046, diffPixels=1097
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/grid-lanes-position-area-basic-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0120] [WPT reftest] css/css-anchor-position/inherit-height-from-fallback.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/inherit-height-from-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/inherit-height-from-fallback.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0121] [WPT reftest] css/css-anchor-position/no-anchor-anchor-center.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0949199965651477, diffPixels=79587
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/no-anchor-anchor-center.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/no-anchor-anchor-center.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0122] [WPT reftest] css/css-anchor-position/position-anchor-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02590212579192428, diffPixels=21718
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02338323410426685, diffPixels=19606
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0123] [WPT reftest] css/css-anchor-position/position-anchor-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02590212579192428, diffPixels=21718
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02338323410426685, diffPixels=19606
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0124] [WPT reftest] css/css-anchor-position/position-anchor-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0008181627356690328, diffPixels=686
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04914462636439967, diffPixels=41206
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0126] [WPT reftest] css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0127] [WPT reftest] css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0128] [WPT reftest] css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0129] [WPT reftest] css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0130] [WPT reftest] css/css-anchor-position/position-anchor-match-parent-dynamic.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-match-parent-dynamic-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-dynamic-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-dynamic-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0131] [WPT reftest] css/css-anchor-position/position-anchor-match-parent-rendering.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-match-parent-rendering-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-rendering.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.007155942294481337, diffPixels=6000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-rendering-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-rendering.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007155942294481337, diffPixels=6000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-rendering-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0132] [WPT reftest] css/css-anchor-position/position-anchor-match-parent-shadow.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-match-parent-shadow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.002385314098160446, diffPixels=2000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-match-parent-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0136] [WPT reftest] css/css-anchor-position/position-anchor-normal-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00834859934356156, diffPixels=7000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00834859934356156, diffPixels=7000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0137] [WPT reftest] css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0139] [WPT reftest] css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0140] [WPT reftest] css/css-anchor-position/position-anchor-target-with-children.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-anchor-target-with-children-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-target-with-children.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.001166418594000458, diffPixels=978
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-anchor-target-with-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-target-with-children.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05741451034272193, diffPixels=48140
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-anchor-target-with-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0141] [WPT reftest] css/css-anchor-position/position-area-abs-inline-container.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-area-inline-container-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-abs-inline-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0951728398595527, diffPixels=79799
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-inline-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0143] [WPT reftest] css/css-anchor-position/position-area-anchor-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.023838829097015495, diffPixels=19988
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0144] [WPT reftest] css/css-anchor-position/position-area-anchor-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-anchor-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.004293565376688803, diffPixels=3600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004293565376688803, diffPixels=3600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-anchor-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0146] [WPT reftest] css/css-anchor-position/position-area-change.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/position-area-change-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0151] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.002740725898786352, diffPixels=2298
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002740725898786352, diffPixels=2298
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0152] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.002740725898786352, diffPixels=2298
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002740725898786352, diffPixels=2298
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0153] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-003-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-003-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0154] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-003-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-003-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-003-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0155] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-004-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-004-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.003081825814823296, diffPixels=2584
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0028015514082894437, diffPixels=2349
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0156] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-004-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-004-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0027741202961605984, diffPixels=2326
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002772927639111518, diffPixels=2325
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-004-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0157] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-005-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-005-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0158] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-005-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-005-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-005-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0159] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-006-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-006-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0160] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-006-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-006-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00006678879474849248, diffPixels=56
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005108150141210595, diffPixels=4283
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-006-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0161] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-007-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-007-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005538699335928555, diffPixels=4644
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004973379894664529, diffPixels=417
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0162] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-007-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-007-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005538699335928555, diffPixels=4644
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004973379894664529, diffPixels=417
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-007-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0163] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-008-ltr.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-008-ltr-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005538699335928555, diffPixels=4644
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-ltr.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004973379894664529, diffPixels=417
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-ltr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0164] [WPT reftest] css/css-anchor-position/position-area-overflow-icb-008-rtl.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-overflow-icb-008-rtl-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005538699335928555, diffPixels=4644
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-rtl.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004973379894664529, diffPixels=417
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-overflow-icb-008-rtl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0165] [WPT reftest] css/css-anchor-position/position-area-percents-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0038928326081978477, diffPixels=3264
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-percents-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-percents-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0166] [WPT reftest] css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0167] [WPT reftest] css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03577971147240669, diffPixels=30000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03577971147240669, diffPixels=30000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0168] [WPT reftest] css/css-anchor-position/position-area-scroll-adjust.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/position-area-scroll-adjust-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-scroll-adjust.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-scroll-adjust-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0169] [WPT reftest] css/css-anchor-position/position-area-scrolling-004.tentative.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-scrolling-004.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-scrolling-004.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0170] [WPT reftest] css/css-anchor-position/position-area-visibility-change.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/reference/position-area-visibility-change-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-area-visibility-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.008944927868101672, diffPixels=7500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/reference/position-area-visibility-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-area-visibility-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/reference/position-area-visibility-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0174] [WPT reftest] css/css-anchor-position/position-try-fallbacks-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-fallbacks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-fallbacks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0177] [WPT reftest] css/css-anchor-position/position-try-order-include-base-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-order-include-base-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011653452026562858, diffPixels=9771
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-order-include-base-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012130514846194948, diffPixels=10171
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0178] [WPT reftest] css/css-anchor-position/position-try-order-logical.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-try-order-logical-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-order-logical.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.007513739409205404, diffPixels=6300
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-order-logical-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-order-logical.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007513739409205404, diffPixels=6300
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-order-logical-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0179] [WPT reftest] css/css-anchor-position/position-try-switch-from-fixed-anchor.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-switch-from-fixed-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-switch-from-fixed-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0180] [WPT reftest] css/css-anchor-position/position-try-switch-to-fixed-anchor.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-try-switch-to-fixed-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-switch-to-fixed-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-try-switch-to-fixed-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-switch-to-fixed-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-try-switch-to-fixed-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0185] [WPT reftest] css/css-anchor-position/position-visibility-anchor-valid.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-visibility-anchor-valid-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-valid.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011636754827875734, diffPixels=9757
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-valid-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-valid.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011636754827875734, diffPixels=9757
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-valid-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0189] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011760791160980078, diffPixels=9861
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0197] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0202] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02350369246622395, diffPixels=19707
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0203] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-popover.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-popover.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02905431837264331, diffPixels=24361
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0204] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023473876039996948, diffPixels=19682
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0205] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02869175062972292, diffPixels=24057
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0206] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02869175062972292, diffPixels=24057
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0207] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-transform.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0208] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible-with-position.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-with-position-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-with-position.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011727396763605832, diffPixels=9833
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-with-position-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0209] [WPT reftest] css/css-anchor-position/position-visibility-anchor-visible.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-anchor-visible-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023473876039996948, diffPixels=19682
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-anchor-visible-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0210] [WPT reftest] css/css-anchor-position/position-visibility-initial.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-initial-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-initial.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023473876039996948, diffPixels=19682
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-initial-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0212] [WPT reftest] css/css-anchor-position/position-visibility-no-overflow-scroll-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/position-visibility-no-overflow-scroll-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011721433478360431, diffPixels=9828
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017704993893595908, diffPixels=14845
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0213] [WPT reftest] css/css-anchor-position/position-visibility-no-overflow-scroll.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-no-overflow-scroll-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011865744981299137, diffPixels=9949
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-no-overflow-scroll-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0217] [WPT reftest] css/css-anchor-position/position-visibility-remove-anchor-visible.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/position-visibility-remove-anchor-visible-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-remove-anchor-visible.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02481800053431036, diffPixels=20809
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/position-visibility-remove-anchor-visible-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0219] [WPT reftest] css/css-anchor-position/pseudo-element-implicit-anchor-center.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/pseudo-element-implicit-anchor-center.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/pseudo-element-implicit-anchor-center.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0220] [WPT reftest] css/css-anchor-position/pseudo-element-implicit-anchor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/pseudo-element-implicit-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/pseudo-element-implicit-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0221] [WPT reftest] css/css-anchor-position/pseudo-element-with-slotted-anchor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/pseudo-element-with-slotted-anchor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/pseudo-element-with-slotted-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.013958858102434928, diffPixels=11704
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/pseudo-element-with-slotted-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/pseudo-element-with-slotted-anchor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013958858102434928, diffPixels=11704
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/pseudo-element-with-slotted-anchor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0222] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-000.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-000-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-000.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.003060357987939852, diffPixels=2566
  canary page 2: diffRatio=0.006158881001450271, diffPixels=5164
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-000-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-000.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004918517670406839, diffPixels=4124
  v2.47.2 page 2: diffRatio=0.006406953667658958, diffPixels=5372
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-000-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0223] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002120544233264636, diffPixels=1778
  v2.47.2 page 2: diffRatio=0.007935940004579803, diffPixels=6654
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0224] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002120544233264636, diffPixels=1778
  v2.47.2 page 2: diffRatio=0.007935940004579803, diffPixels=6654
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0225] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-003.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00033752194488970307, diffPixels=283
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006597778795511793, diffPixels=5532
  v2.47.2 page 2: diffRatio=0.0110177658194031, diffPixels=9238
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0226] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-004.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-004-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00033752194488970307, diffPixels=283
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006597778795511793, diffPixels=5532
  v2.47.2 page 2: diffRatio=0.0110177658194031, diffPixels=9238
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0227] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-005.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-005-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0011950423631783833, diffPixels=1002
  canary page 2: diffRatio=0.0070772269292420425, diffPixels=5934
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.003365678192504389, diffPixels=2822
  v2.47.2 page 2: diffRatio=0.012885466758262729, diffPixels=10804
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0228] [WPT reftest] css/css-anchor-position/scroll-to-anchored-fixed-006.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-anchor-position/scroll-to-anchored-fixed-006-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0011950423631783833, diffPixels=1002
  canary page 2: diffRatio=0.0070772269292420425, diffPixels=5934
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.003365678192504389, diffPixels=2822
  v2.47.2 page 2: diffRatio=0.012885466758262729, diffPixels=10804
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/scroll-to-anchored-fixed-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0239] [WPT reftest] css/css-anchor-position/transform-018.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0240] [WPT reftest] css/css-anchor-position/transform-020.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0241] [WPT reftest] css/css-anchor-position/transform-022.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-022.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0242] [WPT reftest] css/css-anchor-position/transform-024.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0243] [WPT reftest] css/css-anchor-position/transform-026.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-026.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0244] [WPT reftest] css/css-anchor-position/transform-027.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-027.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0245] [WPT reftest] css/css-anchor-position/transform-028.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/transform-028.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0246] [WPT reftest] css/css-anchor-position/under-invalidation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-anchor-position/under-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.006763558125333944, diffPixels=5671
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-anchor-position/under-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006763558125333944, diffPixels=5671
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

