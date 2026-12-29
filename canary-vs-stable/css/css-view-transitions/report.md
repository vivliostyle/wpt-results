# canary vs v2.47.2 comparison report

- Compared entries: 338
- Entries with differences: 253 (improvement: 3, pending: 250, triaged: 0)
- Entries with errors: 2 (pending: 2, triaged: 0)
- Timeout entries: 2
- Page count changed: 0
- Screenshot mismatches: 35
- Outcome summary: {"pass":82,"known-fail":217,"changed-fail":27,"expected-change":5,"error":2,"improvement":3,"regression":1,"unchanged":1}

## Differences

- [0004] [WPT reftest] css/css-view-transitions/active-view-transition-pseudo-class-match.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-one-green-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/active-view-transition-pseudo-class-match.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/active-view-transition-pseudo-class-match.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0006] [WPT reftest] css/css-view-transitions/animating-new-content-subset.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/animating-new-content-subset-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/animating-new-content-subset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/animating-new-content-subset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/animating-new-content-subset.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/animating-new-content-subset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0007] [WPT reftest] css/css-view-transitions/animating-new-content.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/animating-new-content-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/animating-new-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/animating-new-content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/animating-new-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/animating-new-content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0009] [WPT reftest] css/css-view-transitions/auto-name-from-id-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/auto-name-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-from-id-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6342359361880773, diffPixels=531784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-from-id-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6342359361880773, diffPixels=531784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0010] [WPT reftest] css/css-view-transitions/auto-name-from-id.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/auto-name-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-from-id.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-from-id.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0011] [WPT reftest] css/css-view-transitions/auto-name.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/auto-name-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/css-view-transitions/block-with-overflowing-text.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/block-with-overflowing-text-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/block-with-overflowing-text.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6111365544614915, diffPixels=512416
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/block-with-overflowing-text-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/block-with-overflowing-text.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6111365544614915, diffPixels=512416
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/block-with-overflowing-text-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0019] [WPT reftest] css/css-view-transitions/capture-with-offscreen-child-translated.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/capture-with-offscreen-child-translated-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-translated.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6431808640561789, diffPixels=539284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-translated-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-translated.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6431808640561789, diffPixels=539284
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-translated-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0020] [WPT reftest] css/css-view-transitions/capture-with-offscreen-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/capture-with-offscreen-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6312542935653767, diffPixels=529284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6312542935653767, diffPixels=529284
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-offscreen-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/css-view-transitions/capture-with-opacity-zero-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/capture-with-visibility-hidden-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-opacity-zero-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-opacity-zero-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0022] [WPT reftest] css/css-view-transitions/capture-with-visibility-hidden-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/capture-with-visibility-hidden-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-hidden-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0023] [WPT reftest] css/css-view-transitions/capture-with-visibility-mixed-descendants.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/capture-with-visibility-mixed-descendants-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-mixed-descendants.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6281533852377681, diffPixels=526684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-mixed-descendants-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-mixed-descendants.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6281533852377681, diffPixels=526684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/capture-with-visibility-mixed-descendants-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0024] [WPT reftest] css/css-view-transitions/class-specificity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/class-specificity-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/class-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6305386993359285, diffPixels=528684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/class-specificity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/class-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6305386993359285, diffPixels=528684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/class-specificity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0026] [WPT reftest] css/css-view-transitions/column-span-during-transition-doesnt-skip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/column-span-during-transition-doesnt-skip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/column-span-during-transition-doesnt-skip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.520933516525456, diffPixels=436784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/column-span-during-transition-doesnt-skip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/column-span-during-transition-doesnt-skip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.520933516525456, diffPixels=436784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/column-span-during-transition-doesnt-skip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0027] [WPT reftest] css/css-view-transitions/content-smaller-than-box-size.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-smaller-than-box-size-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-smaller-than-box-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-smaller-than-box-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-smaller-than-box-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-smaller-than-box-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0028] [WPT reftest] css/css-view-transitions/content-visibility-auto-shared-element.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-visibility-auto-shared-element-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-visibility-auto-shared-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2, 3, 4, 5], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-visibility-auto-shared-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-visibility-auto-shared-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3, 4, 5], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-visibility-auto-shared-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0029] [WPT reftest] css/css-view-transitions/content-with-child-with-transparent-background.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-child-with-transparent-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-child-with-transparent-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-child-with-transparent-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-child-with-transparent-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-child-with-transparent-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0030] [WPT reftest] css/css-view-transitions/content-with-clip-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-clip-root-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-clip-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-clip-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-clip-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-clip-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0031] [WPT reftest] css/css-view-transitions/content-with-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-clip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6421074727120067, diffPixels=538384
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6421074727120067, diffPixels=538384
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0032] [WPT reftest] css/css-view-transitions/content-with-inline-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-inline-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-inline-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02086672773070758, diffPixels=17496
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-inline-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-inline-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02086672773070758, diffPixels=17496
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-inline-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0033] [WPT reftest] css/css-view-transitions/content-with-transform-new-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-transform-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transform-new-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transform-new-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0034] [WPT reftest] css/css-view-transitions/content-with-transform-old-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-transform-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transform-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transform-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0035] [WPT reftest] css/css-view-transitions/content-with-transformed-child-old-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-transformed-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transformed-child-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transformed-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transformed-child-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transformed-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0036] [WPT reftest] css/css-view-transitions/content-with-transparent-background.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-transparent-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transparent-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-transparent-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transparent-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-transparent-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0037] [WPT reftest] css/css-view-transitions/css-tags-paint-order-with-entry.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/css-tags-paint-order-with-entry-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-with-entry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6360678574154645, diffPixels=533320
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-with-entry-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-with-entry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6360678574154645, diffPixels=533320
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-with-entry-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0038] [WPT reftest] css/css-view-transitions/css-tags-paint-order.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/css-tags-paint-order-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6360678574154645, diffPixels=533320
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6360678574154645, diffPixels=533320
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0039] [WPT reftest] css/css-view-transitions/css-tags-shared-element.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/css-tags-shared-element-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-shared-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6400799557285703, diffPixels=536684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/css-tags-shared-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-shared-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6400799557285703, diffPixels=536684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/css-tags-shared-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0041] [WPT reftest] css/css-view-transitions/dialog-in-top-layer-during-transition-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023900847263567667, diffPixels=20040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0042] [WPT reftest] css/css-view-transitions/dialog-in-top-layer-during-transition-old.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03345045225555301, diffPixels=28047
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/dialog-in-top-layer-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0043] [WPT reftest] css/css-view-transitions/element-is-grouping-during-animation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/element-is-grouping-during-animation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-is-grouping-during-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-is-grouping-during-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-is-grouping-during-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-is-grouping-during-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0044] [WPT reftest] css/css-view-transitions/element-stops-grouping-after-animation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/element-stops-grouping-after-animation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-stops-grouping-after-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01712178459659568, diffPixels=14356
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-stops-grouping-after-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-stops-grouping-after-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01712178459659568, diffPixels=14356
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-stops-grouping-after-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0045] [WPT reftest] css/css-view-transitions/element-with-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/element-with-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02814670635829326, diffPixels=23600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/element-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04044300053431036, diffPixels=33910
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/element-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0048] [WPT reftest] css/css-view-transitions/exit-transition-with-anonymous-layout-object.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/exit-transition-with-anonymous-layout-object-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/exit-transition-with-anonymous-layout-object.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/exit-transition-with-anonymous-layout-object-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/exit-transition-with-anonymous-layout-object.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/exit-transition-with-anonymous-layout-object-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0049] [WPT reftest] css/css-view-transitions/far-away-capture.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/far-away-capture-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/far-away-capture.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary selected pages: test=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], reference=[1]
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/far-away-capture-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/far-away-capture.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/far-away-capture-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0050] [WPT reftest] css/css-view-transitions/fractional-box-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.627973294023357, diffPixels=526533
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.627973294023357, diffPixels=526533
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0051] [WPT reftest] css/css-view-transitions/fractional-box-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.627973294023357, diffPixels=526533
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.627973294023357, diffPixels=526533
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0052] [WPT reftest] css/css-view-transitions/fractional-box-with-overflow-children-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-with-overflow-children-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6269297191054118, diffPixels=525658
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6269297191054118, diffPixels=525658
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0053] [WPT reftest] css/css-view-transitions/fractional-box-with-overflow-children-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-with-overflow-children-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6269297191054118, diffPixels=525658
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6269297191054118, diffPixels=525658
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-overflow-children-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0054] [WPT reftest] css/css-view-transitions/fractional-box-with-shadow-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-with-shadow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6224465212579192, diffPixels=521899
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6224465212579192, diffPixels=521899
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0055] [WPT reftest] css/css-view-transitions/fractional-box-with-shadow-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fractional-box-with-shadow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6224465212579192, diffPixels=521899
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6224465212579192, diffPixels=521899
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-box-with-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0056] [WPT reftest] css/css-view-transitions/fractional-translation-from-position.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011900332035722464, diffPixels=9978
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-position.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-position.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0057] [WPT reftest] css/css-view-transitions/fractional-translation-from-transform-old.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0023566903289825203, diffPixels=1976
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-transform-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-transform-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0058] [WPT reftest] css/css-view-transitions/fractional-translation-from-transform.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0023566903289825203, diffPixels=1976
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fractional-translation-from-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0059] [WPT reftest] css/css-view-transitions/fragmented-at-start-ignored.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fragmented-at-start-ignored-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fragmented-at-start-ignored.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6424056369742768, diffPixels=538634
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fragmented-at-start-ignored-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fragmented-at-start-ignored.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6424056369742768, diffPixels=538634
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fragmented-at-start-ignored-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0060] [WPT reftest] css/css-view-transitions/fragmented-during-transition-skips.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/fragmented-during-transition-skips-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fragmented-during-transition-skips.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.14067389893901228, diffPixels=117950
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/fragmented-during-transition-skips-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fragmented-during-transition-skips.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.14067389893901228, diffPixels=117950
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/fragmented-during-transition-skips-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0061] [WPT reftest] css/css-view-transitions/hit-test-unpainted-element.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/hit-test-unpainted-element-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/hit-test-unpainted-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/hit-test-unpainted-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/hit-test-unpainted-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/hit-test-unpainted-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0062] [WPT reftest] css/css-view-transitions/hit-test-unrelated-element.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/hit-test-unrelated-element-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/hit-test-unrelated-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/hit-test-unrelated-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/hit-test-unrelated-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/hit-test-unrelated-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0064] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.476600068697046, diffPixels=399612
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5474582092970002, diffPixels=459024
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-new-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0065] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.476600068697046, diffPixels=399612
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5474582092970002, diffPixels=459024
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-new-main-old-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0066] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6366498740554156, diffPixels=533808
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.7075080146553698, diffPixels=593220
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-new-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0067] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6366498740554156, diffPixels=533808
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.7075080146553698, diffPixels=593220
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-old-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0068] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-old-main.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-old-main-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6366498740554156, diffPixels=533808
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.7075080146553698, diffPixels=593220
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-old-main-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0069] [WPT reftest] css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.48014345278986337, diffPixels=402583
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5512329688573392, diffPixels=462189
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-and-main-frame-transition-with-name-on-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0070] [WPT reftest] css/css-view-transitions/iframe-cross-origin-svg-filter-dynamic.tentative.sub.https.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-dynamic.tentative.sub.https.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6397221586138463, diffPixels=536384
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-dynamic.tentative.sub.https.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6397221586138463, diffPixels=536384
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0071] [WPT reftest] css/css-view-transitions/iframe-cross-origin-svg-filter.tentative.sub.https.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter.tentative.sub.https.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6397221586138463, diffPixels=536384
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter.tentative.sub.https.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6397221586138463, diffPixels=536384
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-cross-origin-svg-filter-ref.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0075] [WPT reftest] css/css-view-transitions/inline-child-with-composited-filter.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-child-with-filter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-composited-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.012769779024501946, diffPixels=10707
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-composited-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012769779024501946, diffPixels=10707
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0076] [WPT reftest] css/css-view-transitions/inline-child-with-filter.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-child-with-filter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.012769779024501946, diffPixels=10707
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012769779024501946, diffPixels=10707
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-filter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0077] [WPT reftest] css/css-view-transitions/inline-child-with-overflow-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-child-with-overflow-shadow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-overflow-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.617656810548813, diffPixels=517883
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-child-with-overflow-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-overflow-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6178070853369971, diffPixels=518009
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-child-with-overflow-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0078] [WPT reftest] css/css-view-transitions/inline-element-size.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-element-size-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-element-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6386463819555759, diffPixels=535482
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-element-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-element-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6386463819555759, diffPixels=535482
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-element-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0079] [WPT reftest] css/css-view-transitions/inline-with-block-child-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-with-block-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6314248435233951, diffPixels=529427
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6309489733608121, diffPixels=529028
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0080] [WPT reftest] css/css-view-transitions/inline-with-block-child-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-with-block-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6312793393634074, diffPixels=529305
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6314248435233951, diffPixels=529427
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-block-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0081] [WPT reftest] css/css-view-transitions/inline-with-offset-from-containing-block.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-with-offset-from-containing-block-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6420502251736508, diffPixels=538336
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6420502251736508, diffPixels=538336
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0082] [WPT reftest] css/css-view-transitions/japanese-tag.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/japanese-tag-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/japanese-tag.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6389338123044043, diffPixels=535723
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/japanese-tag-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/japanese-tag.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6389338123044043, diffPixels=535723
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/japanese-tag-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0083] [WPT reftest] css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-new.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0000942199068773376, diffPixels=79
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0084] [WPT reftest] css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-old.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0000942199068773376, diffPixels=79
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-and-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0085] [WPT reftest] css/css-view-transitions/massive-element-below-viewport-offscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.11147288374933212, diffPixels=93466
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.12414247958171132, diffPixels=104089
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0086] [WPT reftest] css/css-view-transitions/massive-element-below-viewport-offscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.11147288374933212, diffPixels=93466
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.12414247958171132, diffPixels=104089
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0087] [WPT reftest] css/css-view-transitions/massive-element-below-viewport-partially-onscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0088] [WPT reftest] css/css-view-transitions/massive-element-below-viewport-partially-onscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-below-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0089] [WPT reftest] css/css-view-transitions/massive-element-left-of-viewport-offscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.08423856003358522, diffPixels=70631
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09380128425311045, diffPixels=78649
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0090] [WPT reftest] css/css-view-transitions/massive-element-left-of-viewport-offscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.08423856003358522, diffPixels=70631
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09380128425311045, diffPixels=78649
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0091] [WPT reftest] css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0092] [WPT reftest] css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0093] [WPT reftest] css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-new.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.1123363674528662, diffPixels=94190
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.12499045874360735, diffPixels=104800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0094] [WPT reftest] css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-old.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.1123363674528662, diffPixels=94190
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.12499045874360735, diffPixels=104800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0095] [WPT reftest] css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0096] [WPT reftest] css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-on-top-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0097] [WPT reftest] css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-new.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00009779787802457828, diffPixels=82
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0098] [WPT reftest] css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-old.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00009779787802457828, diffPixels=82
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-and-left-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0099] [WPT reftest] css/css-view-transitions/massive-element-right-of-viewport-offscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.08335480116021678, diffPixels=69890
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09281972750171742, diffPixels=77826
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0100] [WPT reftest] css/css-view-transitions/massive-element-right-of-viewport-offscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.08335480116021678, diffPixels=69890
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09281972750171742, diffPixels=77826
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-offscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0101] [WPT reftest] css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-new.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0102] [WPT reftest] css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-old.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 2: diffRatio=0.00011926570490802228, diffPixels=100
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/massive-element-right-of-viewport-partially-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0103] [WPT reftest] css/css-view-transitions/match-element-name.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/auto-name-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/match-element-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/match-element-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/auto-name-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0104] [WPT reftest] css/css-view-transitions/modify-style-via-cssom.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/modify-style-via-cssom-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/modify-style-via-cssom.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/modify-style-via-cssom-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/modify-style-via-cssom.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/modify-style-via-cssom-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0105] [WPT reftest] css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6207195538508511, diffPixels=520451
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6207195538508511, diffPixels=520451
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/multiline-span-with-overflowing-text-and-box-decorations-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0106] [WPT reftest] css/css-view-transitions/named-element-with-fix-pos-child-new.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/named-element-with-fix-pos-child-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/named-element-with-fix-pos-child-new.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0107] [WPT reftest] css/css-view-transitions/named-element-with-fix-pos-child-old.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/named-element-with-fix-pos-child-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/named-element-with-fix-pos-child-old.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0108] [WPT reftest] css/css-view-transitions/names-are-tree-scoped.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03577971147240669, diffPixels=30000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03577971147240669, diffPixels=30000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0110] [WPT reftest] css/css-view-transitions/navigation/root-element-transition-iframe-cross-origin.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/navigation/root-element-transition-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-cross-origin.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.053669567208610026, diffPixels=45000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-cross-origin.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.053669567208610026, diffPixels=45000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0111] [WPT reftest] css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6124055415617129, diffPixels=513480
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6124055415617129, diffPixels=513480
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-with-startVT-on-main-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0112] [WPT reftest] css/css-view-transitions/navigation/root-element-transition-iframe.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/navigation/root-element-transition-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.026954049309213038, diffPixels=22600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.026954049309213038, diffPixels=22600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/root-element-transition-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0125] [WPT reftest] css/css-view-transitions/nested/group-children-sizing-with-border-props.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/group-children-sizing-with-border-props-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-props.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.028486613617281123, diffPixels=23885
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-props-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-props.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.028488998931379284, diffPixels=23887
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-props-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0126] [WPT reftest] css/css-view-transitions/nested/group-children-sizing-with-border.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/group-children-sizing-with-border-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.028165788871078543, diffPixels=23616
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.028165788871078543, diffPixels=23616
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-with-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0127] [WPT reftest] css/css-view-transitions/nested/group-children-sizing.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/group-children-sizing-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.028165788871078543, diffPixels=23616
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.028165788871078543, diffPixels=23616
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/group-children-sizing-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0137] [WPT reftest] css/css-view-transitions/nested/nested-position-with-border.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/nested-position-with-border-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/nested-position-with-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6277908174948478, diffPixels=526380
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/nested-position-with-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/nested-position-with-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6277908174948478, diffPixels=526380
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/nested-position-with-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0138] [WPT reftest] css/css-view-transitions/nested/nested-root-capture-with-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/nested-root-capture-with-clip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/nested-root-capture-with-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6276417353637127, diffPixels=526255
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/nested-root-capture-with-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/nested-root-capture-with-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6272505438516144, diffPixels=525927
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/nested-root-capture-with-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0141] [WPT reftest] css/css-view-transitions/nested/rotated-container.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/rotated-container-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/rotated-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.638989867185711, diffPixels=535770
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/rotated-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/rotated-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.638989867185711, diffPixels=535770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/rotated-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0142] [WPT reftest] css/css-view-transitions/nested/rounded-border-clipper.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested/rounded-border-clipper-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/rounded-border-clipper.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011637947484924815, diffPixels=9758
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested/rounded-border-clipper-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/rounded-border-clipper.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011637947484924815, diffPixels=9758
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested/rounded-border-clipper-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0143] [WPT reftest] css/css-view-transitions/nested-elements-in-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/nested-elements-in-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested-elements-in-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6342955690405313, diffPixels=531834
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/nested-elements-in-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested-elements-in-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6342955690405313, diffPixels=531834
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/nested-elements-in-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0145] [WPT reftest] css/css-view-transitions/new-content-ancestor-clipped-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-ancestor-clipped-2-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6133644378291734, diffPixels=514284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6133644378291734, diffPixels=514284
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0146] [WPT reftest] css/css-view-transitions/new-content-ancestor-clipped.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-ancestor-clipped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5716214411113656, diffPixels=479284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5507499427524617, diffPixels=461784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-ancestor-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0147] [WPT reftest] css/css-view-transitions/new-content-captures-clip-path.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-captures-clip-path-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6399606900236623, diffPixels=536584
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6399606900236623, diffPixels=536584
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0149] [WPT reftest] css/css-view-transitions/new-content-captures-opacity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-captures-opacity-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0150] [WPT reftest] css/css-view-transitions/new-content-captures-positioned-spans.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-captures-positioned-spans-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-positioned-spans.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6396088561941836, diffPixels=536289
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-positioned-spans-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-positioned-spans.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6414801351041906, diffPixels=537858
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-positioned-spans-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0151] [WPT reftest] css/css-view-transitions/new-content-captures-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-captures-root-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0152] [WPT reftest] css/css-view-transitions/new-content-captures-spans.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-captures-spans-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-spans.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6351304289748874, diffPixels=532534
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-captures-spans-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-spans.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6351304289748874, diffPixels=532534
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-captures-spans-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0153] [WPT reftest] css/css-view-transitions/new-content-changes-overflow-left.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-changes-overflow-left-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-left.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-left-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-left.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-left-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0154] [WPT reftest] css/css-view-transitions/new-content-changes-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-changes-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6270799938935959, diffPixels=525784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6270799938935959, diffPixels=525784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-changes-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0155] [WPT reftest] css/css-view-transitions/new-content-container-writing-modes.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-container-writing-modes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-container-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6394538107778032, diffPixels=536159
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-container-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-container-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6394538107778032, diffPixels=536159
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-container-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0156] [WPT reftest] css/css-view-transitions/new-content-element-writing-modes.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-element-writing-modes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-element-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6394824345469812, diffPixels=536183
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-element-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-element-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6394824345469812, diffPixels=536183
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-element-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0157] [WPT reftest] css/css-view-transitions/new-content-escapes-clip-with-abspos-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-escapes-clip-with-abspos-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6280508167315472, diffPixels=526598
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-escapes-clip-with-abspos-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6280508167315472, diffPixels=526598
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0158] [WPT reftest] css/css-view-transitions/new-content-flat-transform-ancestor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-flat-transform-ancestor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-flat-transform-ancestor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6378997786428517, diffPixels=534856
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-flat-transform-ancestor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-flat-transform-ancestor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6378997786428517, diffPixels=534856
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-flat-transform-ancestor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0159] [WPT reftest] css/css-view-transitions/new-content-from-root-display-none.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-from-root-display-none-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-from-root-display-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.018812972292191435, diffPixels=15774
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-from-root-display-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-from-root-display-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.018812972292191435, diffPixels=15774
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-from-root-display-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0160] [WPT reftest] css/css-view-transitions/new-content-has-scrollbars.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-view-transitions/new-content-has-scrollbars-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-has-scrollbars.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.15897641401419738, diffPixels=133296
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-has-scrollbars-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0161] [WPT reftest] css/css-view-transitions/new-content-inline-with-offset-from-containing-block-clipped.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-inline-with-offset-from-containing-block-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6398557362033432, diffPixels=536496
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-inline-with-offset-from-containing-block-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6398557362033432, diffPixels=536496
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0162] [WPT reftest] css/css-view-transitions/new-content-intrinsic-aspect-ratio.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/intrinsic-aspect-ratio-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-intrinsic-aspect-ratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6257633005114114, diffPixels=524680
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/intrinsic-aspect-ratio-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-intrinsic-aspect-ratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6257633005114114, diffPixels=524680
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/intrinsic-aspect-ratio-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0163] [WPT reftest] css/css-view-transitions/new-content-is-empty-div.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-is-empty-div-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-is-empty-div.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-is-empty-div-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-is-empty-div.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-is-empty-div-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0164] [WPT reftest] css/css-view-transitions/new-content-is-inline.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-is-inline-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-is-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.9347127604762995, diffPixels=783723
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-is-inline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-is-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.9347127604762995, diffPixels=783723
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-is-inline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0165] [WPT reftest] css/css-view-transitions/new-content-object-fit-fill.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-object-fit-fill-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-fit-fill.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6383673002060911, diffPixels=535248
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-object-fit-fill-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-fit-fill.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6383673002060911, diffPixels=535248
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-object-fit-fill-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0166] [WPT reftest] css/css-view-transitions/new-content-object-fit-none.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-object-fit-none-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-fit-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6305673231051064, diffPixels=528708
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-object-fit-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-fit-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6305673231051064, diffPixels=528708
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-object-fit-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0167] [WPT reftest] css/css-view-transitions/new-content-object-view-box-clip-path-reference.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-object-view-box-clip-path-reference-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-reference.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6300616365162964, diffPixels=528284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-reference-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-reference.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6163460804518739, diffPixels=516784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-reference-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0168] [WPT reftest] css/css-view-transitions/new-content-object-view-box-clip-path.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-object-view-box-clip-path-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6268414624837798, diffPixels=525584
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6268414624837798, diffPixels=525584
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0169] [WPT reftest] css/css-view-transitions/new-content-object-view-box-overflow-clipped.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-object-view-box-overflow-clipped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0170] [WPT reftest] css/css-view-transitions/new-content-object-view-box-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-object-view-box-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-object-view-box-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0171] [WPT reftest] css/css-view-transitions/new-content-preserve-3d-ancestor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-preserve-3d-ancestor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-preserve-3d-ancestor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-preserve-3d-ancestor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-preserve-3d-ancestor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-preserve-3d-ancestor-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0172] [WPT reftest] css/css-view-transitions/new-content-root-scrollbar-with-fixed-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-root-scrollbar-with-fixed-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.7180177085718648, diffPixels=602032
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-root-scrollbar-with-fixed-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.7180177085718648, diffPixels=602032
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0173] [WPT reftest] css/css-view-transitions/new-content-scaling.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-scaling-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-scaling.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6359056560567895, diffPixels=533184
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-scaling-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-scaling.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6359056560567895, diffPixels=533184
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-scaling-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0174] [WPT reftest] css/css-view-transitions/new-content-subpixel-last-frame.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-subpixel-last-frame-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-subpixel-last-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01777059003129532, diffPixels=14900
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-subpixel-last-frame-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-subpixel-last-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01777059003129532, diffPixels=14900
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-subpixel-last-frame-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0176] [WPT reftest] css/css-view-transitions/new-content-transform-position-fixed.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-content-transform-position-fixed-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-transform-position-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011103637126936875, diffPixels=9310
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-transform-position-fixed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-transform-position-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011008224563010456, diffPixels=9230
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-transform-position-fixed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0177] [WPT reftest] css/css-view-transitions/new-content-with-object-view-box.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-object-view-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-with-object-view-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-with-object-view-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0178] [WPT reftest] css/css-view-transitions/new-content-with-overflow-zoomed.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-overflow-zoomed-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-with-overflow-zoomed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.47294338218456605, diffPixels=396546
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-zoomed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-with-overflow-zoomed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.47294338218456605, diffPixels=396546
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-zoomed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0179] [WPT reftest] css/css-view-transitions/new-content-with-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-content-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6193277230745745, diffPixels=519284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-content-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6193277230745745, diffPixels=519284
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0180] [WPT reftest] css/css-view-transitions/new-element-on-start.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-element-on-start-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-element-on-start.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-element-on-start-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-element-on-start.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-element-on-start-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0181] [WPT reftest] css/css-view-transitions/new-root-vertical-writing-mode.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-root-vertical-writing-mode-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011264645828562705, diffPixels=9445
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011264645828562705, diffPixels=9445
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0182] [WPT reftest] css/css-view-transitions/no-named-elements.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/no-named-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-named-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-named-elements-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-named-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-named-elements-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0183] [WPT reftest] css/css-view-transitions/no-painting-while-render-blocked.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/no-painting-while-render-blocked-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-painting-while-render-blocked.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-painting-while-render-blocked-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-painting-while-render-blocked.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-painting-while-render-blocked-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0185] [WPT reftest] css/css-view-transitions/no-white-flash-before-activation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/no-white-flash-before-activation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-white-flash-before-activation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0017639397755896495, diffPixels=1479
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/no-white-flash-before-activation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-white-flash-before-activation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0017639397755896495, diffPixels=1479
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/no-white-flash-before-activation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0187] [WPT reftest] css/css-view-transitions/object-view-box-new-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/object-view-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/object-view-box-new-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.06817704755362186, diffPixels=57164
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/object-view-box-new-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.06817704755362186, diffPixels=57164
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0188] [WPT reftest] css/css-view-transitions/object-view-box-old-image.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/object-view-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/object-view-box-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.06817704755362186, diffPixels=57164
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/object-view-box-old-image.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.06817704755362186, diffPixels=57164
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0189] [WPT reftest] css/css-view-transitions/offscreen-element-modified-before-coming-onscreen.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/offscreen-element-modified-before-coming-onscreen-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/offscreen-element-modified-before-coming-onscreen.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/offscreen-element-modified-before-coming-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/offscreen-element-modified-before-coming-onscreen.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/offscreen-element-modified-before-coming-onscreen-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0190] [WPT reftest] css/css-view-transitions/old-content-captures-clip-path.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-captures-clip-path-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6341166704831692, diffPixels=531684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6341166704831692, diffPixels=531684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0191] [WPT reftest] css/css-view-transitions/old-content-captures-different-size.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-captures-different-size-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-different-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6160419529043585, diffPixels=516529
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-different-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-different-size.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.618235249217617, diffPixels=518368
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-different-size-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0192] [WPT reftest] css/css-view-transitions/old-content-captures-opacity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-captures-opacity-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.627335222502099, diffPixels=525998
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.627335222502099, diffPixels=525998
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0193] [WPT reftest] css/css-view-transitions/old-content-captures-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-captures-root-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0194] [WPT reftest] css/css-view-transitions/old-content-container-writing-modes.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-container-writing-modes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-container-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6389731699870239, diffPixels=535756
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-container-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-container-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6389731699870239, diffPixels=535756
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-container-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0195] [WPT reftest] css/css-view-transitions/old-content-element-writing-modes.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-element-writing-modes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-element-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6389338123044043, diffPixels=535723
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-element-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-element-writing-modes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6389338123044043, diffPixels=535723
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-element-writing-modes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0196] [WPT reftest] css/css-view-transitions/old-content-escapes-clip-with-abspos-child.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-escapes-clip-with-abspos-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6280508167315472, diffPixels=526598
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-escapes-clip-with-abspos-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6280508167315472, diffPixels=526598
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-escapes-clip-with-abspos-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0197] [WPT reftest] css/css-view-transitions/old-content-has-scrollbars.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-view-transitions/old-content-has-scrollbars-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-has-scrollbars.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.15897641401419738, diffPixels=133296
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-has-scrollbars-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0198] [WPT reftest] css/css-view-transitions/old-content-inline-with-offset-from-containing-block-clipped.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-inline-with-offset-from-containing-block-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6398557362033432, diffPixels=536496
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-inline-with-offset-from-containing-block-clipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6398557362033432, diffPixels=536496
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/inline-with-offset-from-containing-block-clipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0199] [WPT reftest] css/css-view-transitions/old-content-intrinsic-aspect-ratio.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/intrinsic-aspect-ratio-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-intrinsic-aspect-ratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6257633005114114, diffPixels=524680
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/intrinsic-aspect-ratio-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-intrinsic-aspect-ratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6257633005114114, diffPixels=524680
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/intrinsic-aspect-ratio-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0200] [WPT reftest] css/css-view-transitions/old-content-is-empty-div.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-is-empty-div-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-is-empty-div.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-is-empty-div-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-is-empty-div.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-is-empty-div-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0201] [WPT reftest] css/css-view-transitions/old-content-is-inline.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-is-inline-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-is-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.9343024864514159, diffPixels=783379
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-is-inline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-is-inline.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.9343024864514159, diffPixels=783379
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-is-inline-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0202] [WPT reftest] css/css-view-transitions/old-content-object-fit-fill.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-object-fit-fill-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-fit-fill.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6383673002060911, diffPixels=535248
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-object-fit-fill-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-fit-fill.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6383673002060911, diffPixels=535248
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-object-fit-fill-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0203] [WPT reftest] css/css-view-transitions/old-content-object-fit-none.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-object-fit-none-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-fit-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6305673231051064, diffPixels=528708
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-object-fit-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-fit-none.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6305673231051064, diffPixels=528708
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-object-fit-none-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0204] [WPT reftest] css/css-view-transitions/old-content-object-view-box-clip-path-reference.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-object-view-box-clip-path-reference-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-reference.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6300616365162964, diffPixels=528284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-reference-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-reference.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6163460804518739, diffPixels=516784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-reference-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0205] [WPT reftest] css/css-view-transitions/old-content-object-view-box-clip-path.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-object-view-box-clip-path-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6268414624837798, diffPixels=525584
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6268414624837798, diffPixels=525584
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-clip-path-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0206] [WPT reftest] css/css-view-transitions/old-content-object-view-box-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-object-view-box-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-object-view-box-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0207] [WPT reftest] css/css-view-transitions/old-content-root-scrollbar-with-fixed-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-root-scrollbar-with-fixed-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.7180177085718648, diffPixels=602032
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-root-scrollbar-with-fixed-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.7180177085718648, diffPixels=602032
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-scrollbar-with-fixed-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0208] [WPT reftest] css/css-view-transitions/old-content-with-object-view-box.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-object-view-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-with-object-view-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-with-object-view-box.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-object-view-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0209] [WPT reftest] css/css-view-transitions/old-content-with-overflow-zoomed.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-overflow-zoomed-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-with-overflow-zoomed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.47294338218456605, diffPixels=396546
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-zoomed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-with-overflow-zoomed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.47294338218456605, diffPixels=396546
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-zoomed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0210] [WPT reftest] css/css-view-transitions/old-content-with-overflow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/content-with-overflow-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6193277230745745, diffPixels=519284
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6193277230745745, diffPixels=519284
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/content-with-overflow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0211] [WPT reftest] css/css-view-transitions/old-root-vertical-writing-mode.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/new-root-vertical-writing-mode-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-root-vertical-writing-mode.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01685105144645447, diffPixels=14129
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-root-vertical-writing-mode.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01685105144645447, diffPixels=14129
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/new-root-vertical-writing-mode-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0212] [WPT reftest] css/css-view-transitions/outer-padding-inner-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/outer-padding-inner-background-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/outer-padding-inner-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/outer-padding-inner-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/outer-padding-inner-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/outer-padding-inner-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0213] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ancestor-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0214] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-named-element.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-named-element-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-named-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.05319250438897794, diffPixels=44600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-named-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-named-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05319250438897794, diffPixels=44600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-named-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0215] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-no-captured-elements.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-no-captured-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.05848909434394321, diffPixels=49041
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-no-captured-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05848909434394321, diffPixels=49041
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0217] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.04770628196320892, diffPixels=40000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-scrolled-into-view-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0218] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-skipped.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-skipped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-skipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.05857019502328067, diffPixels=49109
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-skipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-skipped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05857019502328067, diffPixels=49109
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-skipped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0220] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe-transparent.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-transparent-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-transparent.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-transparent-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-transparent.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-transparent-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0221] [WPT reftest] css/css-view-transitions/paint-holding-in-iframe.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/paint-holding-in-iframe-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005486222425769025, diffPixels=4600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005486222425769025, diffPixels=4600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/paint-holding-in-iframe-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0222] [WPT reftest] css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5854777307075796, diffPixels=490902
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5854777307075796, diffPixels=490902
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-clip-with-border-radius-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0223] [WPT reftest] css/css-view-transitions/pseudo-element-overflow-hidden.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-element-overflow-hidden-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5929700022899015, diffPixels=497184
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5929700022899015, diffPixels=497184
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-overflow-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0224] [WPT reftest] css/css-view-transitions/pseudo-element-preserve-3d.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-element-preserve-3d-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-preserve-3d.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5924929394702695, diffPixels=496784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-element-preserve-3d-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-preserve-3d.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5924929394702695, diffPixels=496784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-element-preserve-3d-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0225] [WPT reftest] css/css-view-transitions/pseudo-escaped-star-specificity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-escaped-star-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-escaped-star-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0226] [WPT reftest] css/css-view-transitions/pseudo-escaped-star-view-transition-group.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-escaped-star-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-escaped-star-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0227] [WPT reftest] css/css-view-transitions/pseudo-match-escaped-star.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-match-escaped-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-match-escaped-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0228] [WPT reftest] css/css-view-transitions/pseudo-mismatch-escaped-star.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-mismatch-escaped-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-mismatch-escaped-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0229] [WPT reftest] css/css-view-transitions/pseudo-rendering-invalidation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-rendering-invalidation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-rendering-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5924929394702695, diffPixels=496784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-rendering-invalidation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-rendering-invalidation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5924929394702695, diffPixels=496784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-rendering-invalidation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0230] [WPT reftest] css/css-view-transitions/pseudo-with-classes-entry.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-entry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-entry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0231] [WPT reftest] css/css-view-transitions/pseudo-with-classes-exit.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-exit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-exit.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0232] [WPT reftest] css/css-view-transitions/pseudo-with-classes-match-ident.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-ident.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-ident.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0233] [WPT reftest] css/css-view-transitions/pseudo-with-classes-match-multiple-wildcard.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-multiple-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-multiple-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0234] [WPT reftest] css/css-view-transitions/pseudo-with-classes-match-multiple.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-multiple.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-multiple.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0235] [WPT reftest] css/css-view-transitions/pseudo-with-classes-match-wildcard-no-star.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-wildcard-no-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-wildcard-no-star.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0236] [WPT reftest] css/css-view-transitions/pseudo-with-classes-match-wildcard.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-match-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0237] [WPT reftest] css/css-view-transitions/pseudo-with-classes-mismatch-ident.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-ident.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-ident.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0238] [WPT reftest] css/css-view-transitions/pseudo-with-classes-mismatch-partial.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-partial.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-partial.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0239] [WPT reftest] css/css-view-transitions/pseudo-with-classes-mismatch-wildcard.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-mismatch-wildcard.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0240] [WPT reftest] css/css-view-transitions/pseudo-with-classes-multiple-vt-classes.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-multiple-vt-classes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-multiple-vt-classes.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0241] [WPT reftest] css/css-view-transitions/pseudo-with-classes-new-with-class-old-without.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-new-with-class-old-without.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-new-with-class-old-without.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0242] [WPT reftest] css/css-view-transitions/pseudo-with-classes-old-with-class-new-without.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-old-with-class-new-without.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-old-with-class-new-without.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0243] [WPT reftest] css/css-view-transitions/pseudo-with-classes-view-transition-group.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0244] [WPT reftest] css/css-view-transitions/pseudo-with-classes-view-transition-image-pair.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/pseudo-with-classes-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-view-transition-image-pair.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-view-transition-image-pair.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/pseudo-with-classes-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0245] [WPT reftest] css/css-view-transitions/render-pass-backing-logical-bounds.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/render-pass-backing-logical-bounds-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/render-pass-backing-logical-bounds.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6261258682543317, diffPixels=524984
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/render-pass-backing-logical-bounds-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/render-pass-backing-logical-bounds.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6261258682543317, diffPixels=524984
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/render-pass-backing-logical-bounds-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0247] [WPT reftest] css/css-view-transitions/root-captured-as-different-tag.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/old-content-captures-root-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-captured-as-different-tag.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-captured-as-different-tag.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/old-content-captures-root-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0248] [WPT reftest] css/css-view-transitions/root-style-change-during-animation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/root-style-change-during-animation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-style-change-during-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-style-change-during-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-style-change-during-animation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-style-change-during-animation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0249] [WPT reftest] css/css-view-transitions/root-to-shared-animation-end.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/root-to-shared-animation-end-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-end.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6041833638653538, diffPixels=506586
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-end-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-end.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5929700022899015, diffPixels=497184
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-end-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0250] [WPT reftest] css/css-view-transitions/root-to-shared-animation-incoming.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/root-to-shared-animation-incoming-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-incoming.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6261258682543317, diffPixels=524984
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-incoming-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-incoming.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6261258682543317, diffPixels=524984
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/root-to-shared-animation-incoming-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0254] [WPT reftest] css/css-view-transitions/scoped/active-pseudo.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/content-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/active-pseudo.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01610087016258301, diffPixels=13500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/active-pseudo.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0255] [WPT reftest] css/css-view-transitions/scoped/ancestor-display-change.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/ancestor-display-change-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/ancestor-display-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.036733837111670865, diffPixels=30800
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/ancestor-display-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/ancestor-display-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.036733837111670865, diffPixels=30800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/ancestor-display-change-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0260] [WPT reftest] css/css-view-transitions/scoped/clip-on-target-in-callback-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/clip-on-target-in-callback-2-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/clip-on-target-in-callback-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005963285245401115, diffPixels=5000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/clip-on-target-in-callback-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/clip-on-target-in-callback-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/clip-on-target-in-callback-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0263] [WPT reftest] css/css-view-transitions/scoped/display-change-during-transition.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/display-change-during-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/display-change-during-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03733016563621098, diffPixels=31300
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/display-change-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/display-change-during-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.040311808258911536, diffPixels=33800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/display-change-during-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0264] [WPT reftest] css/css-view-transitions/scoped/display-change.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/content-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/display-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01610087016258301, diffPixels=13500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/display-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0266] [WPT reftest] css/css-view-transitions/scoped/from-scale-zero.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/from-scale-zero-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/from-scale-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/from-scale-zero-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/from-scale-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/from-scale-zero-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0269] [WPT reftest] css/css-view-transitions/scoped/mask-image-capture.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/mask-image-capture-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-capture.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.00572475383558507, diffPixels=4800
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-capture-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-capture.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00572475383558507, diffPixels=4800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-capture-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0270] [WPT reftest] css/css-view-transitions/scoped/mask-image-overlay.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/mask-image-overlay-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-overlay.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01144950767117014, diffPixels=9600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-overlay-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-overlay.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/mask-image-overlay-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0272] [WPT reftest] css/css-view-transitions/scoped/new-content.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/content-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/new-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01610087016258301, diffPixels=13500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/new-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0273] [WPT reftest] css/css-view-transitions/scoped/old-content.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/content-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/old-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01610087016258301, diffPixels=13500
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/old-content.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/content-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0275] [WPT reftest] css/css-view-transitions/scoped/paint-order.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/paint-order-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/paint-order.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.005247691015952981, diffPixels=4400
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/paint-order.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005247691015952981, diffPixels=4400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0279] [WPT reftest] css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.014311884588962674, diffPixels=12000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.014311884588962674, diffPixels=12000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-background-stable-under-ancestor-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0280] [WPT reftest] css/css-view-transitions/scoped/scope-containment-pseudo-border.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-containment-pseudo-border-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-containment-pseudo-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.012408403938630639, diffPixels=10404
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-containment-pseudo-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-containment-pseudo-border.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012408403938630639, diffPixels=10404
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-containment-pseudo-border-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0281] [WPT reftest] css/css-view-transitions/scoped/scope-during-transition-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-during-transition-2-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-during-transition-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.09803640943439432, diffPixels=82200
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-during-transition-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-during-transition-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09803640943439432, diffPixels=82200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-during-transition-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0282] [WPT reftest] css/css-view-transitions/scoped/scope-mathml-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-green-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-mathml-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.011412535302648652, diffPixels=9569
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-green-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-mathml-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011412535302648652, diffPixels=9569
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-green-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0283] [WPT reftest] css/css-view-transitions/scoped/scope-replaced-elements.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-replaced-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-replaced-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.06847401915884284, diffPixels=57413
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-replaced-elements-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-replaced-elements.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0683738359667201, diffPixels=57329
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-replaced-elements-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0284] [WPT reftest] css/css-view-transitions/scoped/scope-svg-root.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scope-green-box-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-svg-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01144950767117014, diffPixels=9600
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scope-green-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-svg-root.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scope-green-box-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0287] [WPT reftest] css/css-view-transitions/scoped/scroller-with-child.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/scroller-with-child-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scroller-with-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.025098274940844212, diffPixels=21044
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/scroller-with-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scroller-with-child.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02552166819326769, diffPixels=21399
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/scroller-with-child-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0289] [WPT reftest] css/css-view-transitions/scoped/shadow-roots-cross-tree-morph.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/shadow-roots-cross-tree-morph-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-cross-tree-morph.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-cross-tree-morph-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-cross-tree-morph.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-cross-tree-morph-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0290] [WPT reftest] css/css-view-transitions/scoped/shadow-roots-nested-groups.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-view-transitions/scoped/shadow-roots-nested-groups-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-nested-groups.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/shadow-roots-nested-groups-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0292] [WPT reftest] css/css-view-transitions/scoped/to-scale-zero.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/empty-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/to-scale-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/empty-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/to-scale-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/empty-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0293] [WPT reftest] css/css-view-transitions/scoped/transform-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/scoped/transform-clip-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/transform-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.006309155789634379, diffPixels=5290
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/scoped/transform-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/transform-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006309155789634379, diffPixels=5290
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/scoped/transform-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0297] [WPT reftest] css/css-view-transitions/set-current-time-transform.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/set-current-time-transform-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-current-time-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.02385314098160446, diffPixels=20000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-current-time-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-current-time-transform.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-current-time-transform-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0298] [WPT reftest] css/css-view-transitions/set-current-time.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/set-current-time-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-current-time.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-current-time-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-current-time.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-current-time-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0299] [WPT reftest] css/css-view-transitions/set-universal-specificity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/set-universal-specificity-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-universal-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6305386993359285, diffPixels=528684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/set-universal-specificity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-universal-specificity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6305386993359285, diffPixels=528684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/set-universal-specificity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0300] [WPT reftest] css/css-view-transitions/shadow-part-with-class-inside-shadow-important.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class-inside-shadow-important.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class-inside-shadow-important.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0301] [WPT reftest] css/css-view-transitions/shadow-part-with-class-inside-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class-inside-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class-inside-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0302] [WPT reftest] css/css-view-transitions/shadow-part-with-class.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-class.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0303] [WPT reftest] css/css-view-transitions/shadow-part-with-name-nested.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-name-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-name-nested.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0305] [WPT reftest] css/css-view-transitions/shadow-part-with-name.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/names-are-tree-scoped-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/shadow-part-with-name.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/names-are-tree-scoped-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0306] [WPT reftest] css/css-view-transitions/sibling-frames-transition.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/sibling-frames-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/sibling-frames-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.31607320051904436, diffPixels=265016
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/sibling-frames-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/sibling-frames-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.42515361422792153, diffPixels=356476
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/sibling-frames-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0307] [WPT reftest] css/css-view-transitions/small-scale.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/small-scale-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/small-scale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6281533852377681, diffPixels=526684
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/small-scale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/small-scale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6281533852377681, diffPixels=526684
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/small-scale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0308] [WPT reftest] css/css-view-transitions/snapshot-containing-block-absolute.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/snapshot-containing-block-absolute-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-absolute.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.2636654644683612, diffPixels=221074
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-absolute-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-absolute.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.2636654644683612, diffPixels=221074
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-absolute-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0309] [WPT reftest] css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5927314708800855, diffPixels=496984
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.9862904072208228, diffPixels=826969
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-includes-scrollbar-gutter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0311] [WPT reftest] css/css-view-transitions/snapshot-containing-block-static.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/snapshot-containing-block-static-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-static.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03001917792534921, diffPixels=25170
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-static-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-static.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.029828352797496373, diffPixels=25010
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/snapshot-containing-block-static-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0312] [WPT reftest] css/css-view-transitions/span-with-overflowing-text-and-box-decorations.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/span-with-overflowing-text-and-box-decorations-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-and-box-decorations.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6186049729028319, diffPixels=518678
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-and-box-decorations-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-and-box-decorations.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6186049729028319, diffPixels=518678
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-and-box-decorations-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0313] [WPT reftest] css/css-view-transitions/span-with-overflowing-text-hidden.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/span-with-overflowing-text-hidden-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6269106365926265, diffPixels=525642
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-hidden.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6269106365926265, diffPixels=525642
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-hidden-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0314] [WPT reftest] css/css-view-transitions/span-with-overflowing-text.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/span-with-overflowing-text-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6224667964277536, diffPixels=521916
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6224667964277536, diffPixels=521916
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/span-with-overflowing-text-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0315] [WPT reftest] css/css-view-transitions/table-caption.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/table-caption-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/table-caption.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.639421609037478, diffPixels=536132
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/table-caption-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/table-caption.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.639421609037478, diffPixels=536132
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/table-caption-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0316] [WPT reftest] css/css-view-transitions/transform-origin-view-transition-group.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/transform-origin-view-transition-group-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/transform-origin-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.03530741928097092, diffPixels=29604
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/transform-origin-view-transition-group-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/transform-origin-view-transition-group.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03433659644301962, diffPixels=28790
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/transform-origin-view-transition-group-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0323] [WPT reftest] css/css-view-transitions/view-transition-name-removed-mid-transition.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/css-view-transitions/view-transition-name-removed-mid-transition-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-name-removed-mid-transition.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-name-removed-mid-transition-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0324] [WPT reftest] css/css-view-transitions/view-transition-name-stacking-context-dynamic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-name-stacking-context-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-name-stacking-context-dynamic.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0325] [WPT reftest] css/css-view-transitions/view-transition-types-match-early-mutation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-one-green-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-early-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-early-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0326] [WPT reftest] css/css-view-transitions/view-transition-types-match-early.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-one-green-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-early.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-early.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0327] [WPT reftest] css/css-view-transitions/view-transition-types-match-late-mutation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-one-green-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-late-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6282726509426761, diffPixels=526784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-match-late-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6282726509426761, diffPixels=526784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0328] [WPT reftest] css/css-view-transitions/view-transition-types-matches-case-sensitive.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-matches-case-sensitive-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-case-sensitive.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-case-sensitive-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-case-sensitive.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-case-sensitive-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0329] [WPT reftest] css/css-view-transitions/view-transition-types-matches.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-matches-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.5447866575070606, diffPixels=456784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.5447866575070606, diffPixels=456784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-matches-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0331] [WPT reftest] css/css-view-transitions/view-transition-types-reserved-mutation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-reserved-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6163460804518739, diffPixels=516784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-mutation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6163460804518739, diffPixels=516784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0332] [WPT reftest] css/css-view-transitions/view-transition-types-reserved.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-reserved-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6163460804518739, diffPixels=516784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6163460804518739, diffPixels=516784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-reserved-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0333] [WPT reftest] css/css-view-transitions/view-transition-types-stay.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-types-one-green-square-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-stay.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-stay.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-types-one-green-square-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0334] [WPT reftest] css/css-view-transitions/view-transition-waituntil-animation-manipulation.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/view-transition-waituntil-animation-manipulation-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-waituntil-animation-manipulation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.9863011411342646, diffPixels=826978
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/view-transition-waituntil-animation-manipulation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-waituntil-animation-manipulation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.9863011411342646, diffPixels=826978
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/view-transition-waituntil-animation-manipulation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0335] [WPT reftest] css/css-view-transitions/web-animations-api-parse-pseudo-argument.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/web-animations-api-ref.html?first-pseudo=::view-transition-group(      first ) (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/web-animations-api-parse-pseudo-argument.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0280417525379742, diffPixels=23512
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/web-animations-api-ref.html?first-pseudo=::view-transition-group(%20%20%20%20%20%20first%20)&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/web-animations-api-parse-pseudo-argument.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02981642622700557, diffPixels=25000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/web-animations-api-ref.html?first-pseudo=::view-transition-group(%20%20%20%20%20%20first%20)&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0336] [WPT reftest] css/css-view-transitions/web-animations-api.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/web-animations-api-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/web-animations-api.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.0280417525379742, diffPixels=23512
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/web-animations-api-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/web-animations-api.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02981642622700557, diffPixels=25000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/web-animations-api-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0337] [WPT reftest] css/css-view-transitions/writing-mode-container-resize.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-view-transitions/writing-mode-container-resize-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/writing-mode-container-resize.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  canary page 1: diffRatio=0.6401992214334784, diffPixels=536784
  canary reference render: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/writing-mode-container-resize-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/writing-mode-container-resize.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/writing-mode-container-resize-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

## Errors

- [0074] [WPT reftest] css/css-view-transitions/iframe-transition.sub.html
  triage: pending
  side: canary, v2.47.2
  canary timeout: true
  canary error: TimeoutError: Timeout (10000ms): waiting for viewer ready
  v2.47.2 timeout: true
  v2.47.2 error: TimeoutError: Timeout (10000ms): waiting for viewer ready
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/iframe-transition.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/iframe-transition.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0109] [WPT reftest] css/css-view-transitions/navigation/chromium-paint-holding-timeout.html
  triage: pending
  side: canary, v2.47.2
  canary timeout: true
  canary error: TimeoutError: Timeout (10000ms): waiting for viewer ready
  v2.47.2 timeout: false
  v2.47.2 error: Error: page.evaluate: Error: Could not detect total pages (no spread container found).
    at eval (eval at evaluate (:377:30), <anonymous>:10:11)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
  canary: https://vivliostyle-6bsjwbu2e-vivliostyle.vercel.app/#src=https://wpt.live/css/css-view-transitions/navigation/chromium-paint-holding-timeout.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-view-transitions/navigation/chromium-paint-holding-timeout.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

