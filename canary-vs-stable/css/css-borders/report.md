# canary vs v2.47.2 comparison report

- Compared entries: 282
- Entries with differences: 54 (improvement: 8, pending: 46, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 11
- Outcome summary: {"pass":228,"known-fail":42,"improvement":8,"expected-change":4}

## Differences

- [0030] [WPT reftest] css/css-borders/border-image-color-scheme.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-image-color-scheme-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-color-scheme.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-color-scheme-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-color-scheme.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-color-scheme-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0044] [WPT reftest] css/css-borders/border-image-repeat-round-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-image-repeat-round-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-repeat-round-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.06358293260056484, diffPixels=53312
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-round-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-repeat-round-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.12991136172811235, diffPixels=108926
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-round-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0047] [WPT reftest] css/css-borders/border-image-repeat-round-stretch-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-image-repeat-round-stretch-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-repeat-round-stretch-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.033127242195252274, diffPixels=27776
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-round-stretch-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-repeat-round-stretch-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.08935148080299214, diffPixels=74918
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-round-stretch-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0062] [WPT reftest] css/css-borders/border-image-repeat-stretch-round-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-image-repeat-stretch-round-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-repeat-stretch-round-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.047019311502938706, diffPixels=39424
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-stretch-round-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-repeat-stretch-round-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09504999618349744, diffPixels=79696
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-image-repeat-stretch-round-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0066] [WPT reftest] css/css-borders/border-image-shorthand-003.htm
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-image-shorthand-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-shorthand-003.htm&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011688039080986184, diffPixels=9800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-image-shorthand-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0084] [WPT reftest] css/css-borders/border-image-width-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-image-width-009-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-image-width-009.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.010495382031905962, diffPixels=8800
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-image-width-009-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-image-width-009.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010495382031905962, diffPixels=8800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-image-width-009-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0086] [WPT reftest] css/css-borders/border-left-width-medium.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-3px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-left-width-medium.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-3px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0087] [WPT reftest] css/css-borders/border-left-width-thick.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-5px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-left-width-thick.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-5px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0088] [WPT reftest] css/css-borders/border-left-width-thin.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-1px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-left-width-thin.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-1px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0104] [WPT reftest] css/css-borders/border-radius-clipping-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-nothing-below.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-radius-clipping-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-nothing-below.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-radius-clipping-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-nothing-below.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0107] [WPT reftest] css/css-borders/border-radius-dynamic-from-no-radius.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-radius-dynamic-from-no-radius-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-radius-dynamic-from-no-radius.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.009120248454316464, diffPixels=7647
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-radius-dynamic-from-no-radius-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-radius-dynamic-from-no-radius.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009120248454316464, diffPixels=7647
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-radius-dynamic-from-no-radius-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0111] [WPT reftest] css/css-borders/border-right-width-medium.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-3px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-right-width-medium.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-3px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0112] [WPT reftest] css/css-borders/border-right-width-thick.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-5px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-right-width-thick.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-5px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0113] [WPT reftest] css/css-borders/border-right-width-thin.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/reference/border-right-width-1px-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-right-width-thin.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-right-width-1px-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0115] [WPT reftest] css/css-borders/border-shape/border-shape-backdrop-filter.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-backdrop-filter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-backdrop-filter.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.015534358064269903, diffPixels=13025
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-backdrop-filter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-backdrop-filter.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.015534358064269903, diffPixels=13025
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-backdrop-filter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0116] [WPT reftest] css/css-borders/border-shape/border-shape-background-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-background-clip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-clip.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.009274101213647813, diffPixels=7776
  canary page 2: diffRatio=0.00047706281963208914, diffPixels=400
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-clip-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-clip.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009274101213647813, diffPixels=7776
  v2.47.2 page 2: diffRatio=0.00047706281963208914, diffPixels=400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-clip-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0117] [WPT reftest] css/css-borders/border-shape/border-shape-background-extents.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-background-extents-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-extents.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.040671990687733764, diffPixels=34102
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-extents-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-extents.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.040671990687733764, diffPixels=34102
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-extents-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0120] [WPT reftest] css/css-borders/border-shape/border-shape-background-repeat.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-background-repeat-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-repeat.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.10246235974353103, diffPixels=85911
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-repeat-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-repeat.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10246235974353103, diffPixels=85911
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-background-repeat-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0122] [WPT reftest] css/css-borders/border-shape/border-shape-circle-extent-keywords.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-circle-extent-keywords-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-circle-extent-keywords.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 3: diffRatio=0.11274544882070071, diffPixels=94533
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-circle-extent-keywords-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-circle-extent-keywords.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 3: diffRatio=0.11274544882070071, diffPixels=94533
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-circle-extent-keywords-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0124] [WPT reftest] css/css-borders/border-shape/border-shape-collapsed-shape-clips-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-collapsed-shape-clips-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.04675692695214106, diffPixels=39204
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04675692695214106, diffPixels=39204
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0127] [WPT reftest] css/css-borders/border-shape/border-shape-dynamic-color.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-dynamic-color-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-dynamic-color.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.009851347225402641, diffPixels=8260
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-dynamic-color-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-dynamic-color.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009851347225402641, diffPixels=8260
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-dynamic-color-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0128] [WPT reftest] css/css-borders/border-shape/border-shape-ellipse-corner-keywords.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-ellipse-corner-keywords-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-ellipse-corner-keywords.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.11274544882070071, diffPixels=94533
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-ellipse-corner-keywords-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-ellipse-corner-keywords.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.11274544882070071, diffPixels=94533
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-ellipse-corner-keywords-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0130] [WPT reftest] css/css-borders/border-shape/border-shape-filter-drop-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-filter-drop-shadow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-filter-drop-shadow.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0026548545912525763, diffPixels=2226
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-filter-drop-shadow-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-filter-drop-shadow.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0026548545912525763, diffPixels=2226
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-filter-drop-shadow-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0138] [WPT reftest] css/css-borders/border-shape/border-shape-outline-auto-forms.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0009076120143500496, diffPixels=761
  canary: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto-forms.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto-forms.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0139] [WPT reftest] css/css-borders/border-shape/border-shape-outline-auto-with-border.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00042339325242347914, diffPixels=355
  canary: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto-with-border.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto-with-border.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0140] [WPT reftest] css/css-borders/border-shape/border-shape-outline-auto.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00027431112128845124, diffPixels=230
  canary: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-auto.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0148] [WPT reftest] css/css-borders/border-shape/border-shape-outline-groove.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-outline-groove-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-groove.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.003302467368903137, diffPixels=2769
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-groove-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-groove.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.003302467368903137, diffPixels=2769
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-groove-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0149] [WPT reftest] css/css-borders/border-shape/border-shape-outline-inset.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-outline-inset-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-inset.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036686130829707655, diffPixels=3076
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-inset-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-inset.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036686130829707655, diffPixels=3076
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-inset-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0152] [WPT reftest] css/css-borders/border-shape/border-shape-outline-outset.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-outline-outset-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-outset.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036686130829707655, diffPixels=3076
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-outset-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-outset.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036686130829707655, diffPixels=3076
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-outset-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0153] [WPT reftest] css/css-borders/border-shape/border-shape-outline-ridge.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-outline-ridge-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-ridge.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0032678803144798106, diffPixels=2740
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-ridge-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-ridge.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0032678803144798106, diffPixels=2740
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-outline-ridge-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0177] [WPT reftest] css/css-borders/border-shape/border-shape-stroke-from-border.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/border-shape/border-shape-stroke-from-border-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-stroke-from-border.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.03935291199145104, diffPixels=32996
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/border-shape/border-shape-stroke-from-border-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-stroke-from-border.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03935291199145104, diffPixels=32996
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-stroke-from-border-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0179] [WPT reftest] css/css-borders/border-shape/border-shape-two-shapes-shadow.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-borders/border-shape/border-shape-two-shapes-shadow-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-two-shapes-shadow.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0016196282726509427, diffPixels=1358
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/border-shape/border-shape-two-shapes-shadow-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0203] [WPT reftest] css/css-borders/color-mix-currentcolor-border-repaint-parent.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/color-mix-currentcolor-border-repaint-parent.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/color-mix-currentcolor-border-repaint-parent.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0204] [WPT reftest] css/css-borders/color-mix-currentcolor-border-repaint.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/color-mix-currentcolor-border-repaint.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/color-mix-currentcolor-border-repaint.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0214] [WPT reftest] css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.023182867720021372, diffPixels=19438
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023182867720021372, diffPixels=19438
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0215] [WPT reftest] css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.023204335546904816, diffPixels=19456
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023204335546904816, diffPixels=19456
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-box-shadow-spread-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0229] [WPT reftest] css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00679814517975727, diffPixels=5700
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00679814517975727, diffPixels=5700
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0230] [WPT reftest] css/css-borders/corner-shape/corner-shape-opposite-scale-mixed.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-opposite-scale-mixed-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-mixed.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.004573839783222655, diffPixels=3835
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-mixed-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-mixed.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004573839783222655, diffPixels=3835
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-mixed-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0231] [WPT reftest] css/css-borders/corner-shape/corner-shape-opposite-scale-notch.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-opposite-scale-notch-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-notch.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.001695958323792077, diffPixels=1422
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-notch-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-notch.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.001695958323792077, diffPixels=1422
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-notch-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0232] [WPT reftest] css/css-borders/corner-shape/corner-shape-opposite-scale-scoop.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-opposite-scale-scoop-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.006552457827646745, diffPixels=5494
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006552457827646745, diffPixels=5494
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0233] [WPT reftest] css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01065162010533547, diffPixels=8931
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01065162010533547, diffPixels=8931
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-opposite-scale-superellipse-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0237] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.033042563544767575, diffPixels=27705
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.033042563544767575, diffPixels=27705
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0238] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.020513701244179835, diffPixels=17200
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.020513701244179835, diffPixels=17200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0239] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01717426150675521, diffPixels=14400
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01717426150675521, diffPixels=14400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0240] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.04333757919242806, diffPixels=36337
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04333757919242806, diffPixels=36337
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-notch003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0241] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-negative-offset-square.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-negative-offset-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-square.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.03244027173498206, diffPixels=27200
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-square-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-square.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03244027173498206, diffPixels=27200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-negative-offset-square-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0242] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-offset-bevel.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-offset-bevel-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.027367901305243875, diffPixels=22947
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-bevel.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.027367901305243875, diffPixels=22947
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-bevel-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0243] [WPT reftest] css/css-borders/corner-shape/corner-shape-outline-offset-elliptical.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-outline-offset-elliptical-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.027477625753759255, diffPixels=23039
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-elliptical.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.027477625753759255, diffPixels=23039
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-outline-offset-elliptical-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0246] [WPT reftest] css/css-borders/corner-shape/corner-shape-scoop.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-scoop-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0000011926570490802229, diffPixels=1
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000011926570490802229, diffPixels=1
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0258] [WPT reftest] css/css-borders/corner-shape/corner-shape-superellipse-scoop.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/corner-shape/corner-shape-superellipse-scoop-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-superellipse-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0000011926570490802229, diffPixels=1
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-superellipse-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-superellipse-scoop.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0000011926570490802229, diffPixels=1
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/corner-shape/corner-shape-superellipse-scoop-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0275] [WPT reftest] css/css-borders/currentcolor-border-repaint-parent.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/currentcolor-border-repaint-parent.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/currentcolor-border-repaint-parent.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0280] [WPT reftest] css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-radius-side-shorthands-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.005889340508358141, diffPixels=4938
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-radius-side-shorthands-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005889340508358141, diffPixels=4938
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-radius-side-shorthands-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0281] [WPT reftest] css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-borders/reference/border-radius-side-shorthands-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.005889340508358141, diffPixels=4938
  canary reference render: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/reference/border-radius-side-shorthands-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/tentative/border-radius-side-shorthands/border-radius-side-shorthands-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005889340508358141, diffPixels=4938
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/reference/border-radius-side-shorthands-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0282] [WPT reftest] css/css-borders/ttwf-reftest-borderRadius.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.006287687962750935, diffPixels=5272
  canary: https://vivliostyle-rc1uany76-vivliostyle.vercel.app/#src=https://wpt.live/css/css-borders/ttwf-reftest-borderRadius.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-borders/ttwf-reftest-borderRadius.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

