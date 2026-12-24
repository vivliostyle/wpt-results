# canary vs v2.47.2 comparison report

- Compared entries: 1196
- Entries with differences: 132 (pending: 132, triaged: 0)
- Entries with errors: 0 (pending: 0, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 2
- Outcome summary: {"pass":834,"known-fail":130,"changed-fail":1,"unchanged":230,"changed":1}

## Differences

- [0002] [WPT reftest] css/css-ui/accent-color-currentcolor-color-accentcolor-rendering-dynamic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/accentcolor-dynamic-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accent-color-currentcolor-color-accentcolor-rendering-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.024808459277917715, diffPixels=20801
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accentcolor-dynamic-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accent-color-currentcolor-color-accentcolor-rendering-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.024808459277917715, diffPixels=20801
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accentcolor-dynamic-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0003] [WPT reftest] css/css-ui/accent-color-invalidation-currentcolor.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/accent-color-invalidation-currentcolor-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accent-color-invalidation-currentcolor.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0001359629035951454, diffPixels=114
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accent-color-invalidation-currentcolor-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accent-color-invalidation-currentcolor.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0001359629035951454, diffPixels=114
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accent-color-invalidation-currentcolor-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0007] [WPT reftest] css/css-ui/accentcolor-dynamic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/accentcolor-dynamic-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accentcolor-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.024808459277917715, diffPixels=20801
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/accentcolor-dynamic-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accentcolor-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.024808459277917715, diffPixels=20801
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/accentcolor-dynamic-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0015] [WPT reftest] css/css-ui/appearance-invalidate-author-styling-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/appearance-invalidate-author-styling-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/appearance-invalidate-author-styling-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0008038508510800702, diffPixels=674
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/appearance-invalidate-author-styling-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/appearance-invalidate-author-styling-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0008038508510800702, diffPixels=674
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/appearance-invalidate-author-styling-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0052] [WPT reftest] css/css-ui/caret-color-block-shape-text-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-color-block-shape-text-color-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036793469964124877, diffPixels=3085
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036793469964124877, diffPixels=3085
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0053] [WPT reftest] css/css-ui/caret-color-block-shape-text-color-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-color-block-shape-text-color-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00310448629875582, diffPixels=2603
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00310448629875582, diffPixels=2603
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0054] [WPT reftest] css/css-ui/caret-color-block-shape-text-color-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-color-block-shape-text-color-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.004103932905885047, diffPixels=3441
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004103932905885047, diffPixels=3441
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0055] [WPT reftest] css/css-ui/caret-color-block-shape-text-color-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-color-block-shape-text-color-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-005.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.004103932905885047, diffPixels=3441
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-005.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004103932905885047, diffPixels=3441
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-color-block-shape-text-color-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0057] [WPT reftest] css/css-ui/caret-eol-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/reference/caret-eol-001.html (!=)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality: comparison matched but relation is !=
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0058] [WPT reftest] css/css-ui/caret-eol-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/reference/caret-eol-001.html (!=)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-eol-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality: comparison matched but relation is !=
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-eol-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0060] [WPT reftest] css/css-ui/caret-eol-004.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/reference/caret-eol-001.html (!=)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-eol-004.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality: comparison matched but relation is !=
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-eol-004.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/reference/caret-eol-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0072] [WPT reftest] css/css-ui/caret-shape-block-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-color-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00310448629875582, diffPixels=2603
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00310448629875582, diffPixels=2603
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0073] [WPT reftest] css/css-ui/caret-shape-block-color-002.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-color-002-ref.tentative.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-002.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00310448629875582, diffPixels=2603
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-002-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-002.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00310448629875582, diffPixels=2603
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-002-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0074] [WPT reftest] css/css-ui/caret-shape-block-color-003.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-color-003-ref.tentative.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-003.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00310448629875582, diffPixels=2603
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-003-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-003.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00310448629875582, diffPixels=2603
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-003-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0075] [WPT reftest] css/css-ui/caret-shape-block-color-004.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-color-004-ref.tentative.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-004.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.00310448629875582, diffPixels=2603
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-color-004-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-004.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00310448629875582, diffPixels=2603
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-color-004-ref.tentative.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0076] [WPT reftest] css/css-ui/caret-shape-block-empty-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-empty-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-empty-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0077] [WPT reftest] css/css-ui/caret-shape-block-empty-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-empty-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-empty-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0078] [WPT reftest] css/css-ui/caret-shape-block-fallback-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-fallback-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-fallback-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.011807304785894207, diffPixels=9900
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-fallback-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-fallback-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011807304785894207, diffPixels=9900
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-fallback-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0079] [WPT reftest] css/css-ui/caret-shape-block-zoom.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-block-zoom-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-zoom.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.004485583161590719, diffPixels=3761
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-block-zoom-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-zoom.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004485583161590719, diffPixels=3761
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-block-zoom-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0080] [WPT reftest] css/css-ui/caret-shape-underscore-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/caret-shape-underscore-001-notref-1.html (!=)
  reference: css/css-ui/caret-shape-underscore-001-notref-2.html (!=)
  reference: css/css-ui/caret-shape-underscore-001-notref-3.html (!=)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality (css/css-ui/caret-shape-underscore-001-notref-1.html): comparison matched but relation is !=
  canary reference render (css/css-ui/caret-shape-underscore-001-notref-1.html): https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-1.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality (css/css-ui/caret-shape-underscore-001-notref-2.html): comparison matched but relation is !=
  canary reference render (css/css-ui/caret-shape-underscore-001-notref-2.html): https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-2.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality (css/css-ui/caret-shape-underscore-001-notref-3.html): comparison matched but relation is !=
  canary reference render (css/css-ui/caret-shape-underscore-001-notref-3.html): https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-3.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality (css/css-ui/caret-shape-underscore-001-notref-1.html): comparison matched but relation is !=
  v2.47.2 reference render (css/css-ui/caret-shape-underscore-001-notref-1.html): https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-1.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality (css/css-ui/caret-shape-underscore-001-notref-2.html): comparison matched but relation is !=
  v2.47.2 reference render (css/css-ui/caret-shape-underscore-001-notref-2.html): https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-2.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality (css/css-ui/caret-shape-underscore-001-notref-3.html): comparison matched but relation is !=
  v2.47.2 reference render (css/css-ui/caret-shape-underscore-001-notref-3.html): https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/caret-shape-underscore-001-notref-3.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0083] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-attachment-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0084] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0085] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0086] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0087] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0088] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-image-source-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0089] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0090] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-left-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0091] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0092] [WPT reftest] css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-all-elements-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/grouped-kind-of-widget-fallback-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0036256774292038776, diffPixels=3040
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-all-elements-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0533] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-attachment-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0534] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-clip-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-clip-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-clip-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0535] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0536] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-image-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-image-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-image-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0537] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-origin-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-origin-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-origin-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0538] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-position-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-position-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-position-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0539] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-size-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-size-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-background-size-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0540] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0541] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0542] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0543] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0544] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0545] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0546] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0547] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-left-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0548] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-right-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0549] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0550] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-bottom-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0551] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-end-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0552] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-start-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-end-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0553] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-outset-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-outset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-outset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0554] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-repeat-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-repeat-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-repeat-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0555] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-slice-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-slice-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-slice-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0556] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-source-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0557] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-image-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0558] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0559] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0560] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0561] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0562] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0563] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-inline-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0564] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0565] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0566] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-left-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0567] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0568] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0569] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-right-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0570] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-end-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0571] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-start-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-start-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0572] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0573] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-left-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0574] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-right-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0575] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0576] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-meter-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0005593561560186246, diffPixels=469
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-meter-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005593561560186246, diffPixels=469
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-meter-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0577] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-attachment-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-attachment-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0578] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-clip-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-clip-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-clip-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0579] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0580] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-image-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-image-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-image-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0581] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-origin-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-origin-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-origin-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0582] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-position-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-position-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-position-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0583] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-size-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-size-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-background-size-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0584] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0585] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0586] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0587] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0588] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0589] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-block-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0590] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0591] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-left-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0592] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-right-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0593] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0594] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-bottom-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0595] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-end-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0596] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-start-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-end-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0597] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-outset-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-outset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-outset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0598] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-repeat-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-repeat-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-repeat-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0599] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-slice-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-slice-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-slice-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0600] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-source-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-source-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0601] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-image-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0602] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0603] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0604] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-end-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0605] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0606] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0607] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-inline-start-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0608] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0609] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0610] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-left-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0611] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0612] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0613] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-right-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0614] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-end-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-end-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0615] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-start-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-start-start-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0616] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-color-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-color-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0617] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-left-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-left-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0618] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-right-radius-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-right-radius-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0619] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-style-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-style-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0620] [WPT reftest] css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-width-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-fallback-progress-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-generated/kind-of-widget-fallback-progress-border-top-width-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0030532020456453704, diffPixels=2560
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-fallback-progress-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0885] [WPT reftest] css/css-ui/compute-kind-widget-no-fallback-props-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/compute-kind-widget-no-fallback-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-no-fallback-props-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.009264559957255171, diffPixels=7768
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/compute-kind-widget-no-fallback-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-no-fallback-props-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009264559957255171, diffPixels=7768
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/compute-kind-widget-no-fallback-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0890] [WPT reftest] css/css-ui/outline-003.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0017889855736203343, diffPixels=1500
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.014413260438134493, diffPixels=12085
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0913] [WPT reftest] css/css-ui/outline-auto-dynamic-change.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-auto-dynamic-change-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-auto-dynamic-change.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0010161438058163498, diffPixels=852
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-auto-dynamic-change-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-auto-dynamic-change.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0010161438058163498, diffPixels=852
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-auto-dynamic-change-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0918] [WPT reftest] css/css-ui/outline-color-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-color-004-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-color-004.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0010924738569574842, diffPixels=916
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-color-004-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-color-004.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0010924738569574842, diffPixels=916
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-color-004-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0919] [WPT reftest] css/css-ui/outline-dynamic.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-dynamic.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0920] [WPT reftest] css/css-ui/outline-negative-offset-composited-scroll.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-negative-offset-composited-scroll.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary selected pages: test=[1, 2], reference=[1]
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-negative-offset-composited-scroll.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0922] [WPT reftest] css/css-ui/outline-offset-inset-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-offset-inset-001-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.01755591176246088, diffPixels=14720
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-001.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01755591176246088, diffPixels=14720
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-001-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0923] [WPT reftest] css/css-ui/outline-offset-inset-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-offset-inset-002-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.004904205785817876, diffPixels=4112
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-002.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004904205785817876, diffPixels=4112
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-002-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0924] [WPT reftest] css/css-ui/outline-offset-inset-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-offset-inset-003-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.012155560644225632, diffPixels=10192
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-003.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012155560644225632, diffPixels=10192
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-003-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0925] [WPT reftest] css/css-ui/outline-offset-inset-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-offset-inset-004-ref.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-004.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.019082512785283567, diffPixels=16000
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-004-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-004.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.019082512785283567, diffPixels=16000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-004-ref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0926] [WPT reftest] css/css-ui/outline-offset-inset-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-005.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.0004484390504541638, diffPixels=376
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-005.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0004484390504541638, diffPixels=376
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0927] [WPT reftest] css/css-ui/outline-offset-inset-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-ui/outline-offset-inset-006-notref.html (!=)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-006.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary unexpected equality: comparison matched but relation is !=
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/outline-offset-inset-006-notref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-006.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/outline-offset-inset-006-notref.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [0944] [WPT reftest] css/css-ui/resize-generated-content.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  canary result: FAIL
  canary test: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/resize-generated-content.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  canary page 1: diffRatio=0.000021467826883444013, diffPixels=18
  canary reference render: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/resize-generated-content.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.000021467826883444013, diffPixels=18
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

- [1184] [WPT manual] css/css-ui/resize-010.html
  triage: pending
  outcome: changed (baseline=MANUAL, actual=MANUAL)
  page 1: diffRatio=0.01192657049080223, diffPixels=10000
  canary: https://vivliostyle-g7qbk4xt5-vivliostyle.vercel.app/#src=https://wpt.live/css/css-ui/resize-010.html&pixelRatio=0&bookMode=false&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-ui/resize-010.html&pixelRatio=0&bookMode=false&zoom=1&spread=false

