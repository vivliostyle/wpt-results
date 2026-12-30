# v2.48.0 vs v2.47.2 comparison report

- Compared entries: 421
- Entries with differences: 222 (improvement: 97, pending: 125, triaged: 0)
- Entries with errors: 2 (pending: 2, triaged: 0)
- Timeout entries: 0
- Page count changed: 0
- Screenshot mismatches: 161
- Outcome summary: {"known-fail":60,"pass":198,"expected-change":33,"improvement":97,"changed-fail":21,"regression":11,"error":1}

## Differences

- [0001] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-blur.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-blur-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010762537210899932, diffPixels=9024
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010762537210899932, diffPixels=9024
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0002] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-brightness.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-brightness-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-brightness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-brightness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-brightness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-brightness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0003] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-combined.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-combined-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-combined.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04471986871231204, diffPixels=37496
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-combined-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-combined.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04471986871231204, diffPixels=37496
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-combined-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0004] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-contrast.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-contrast-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-contrast.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-contrast-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-contrast.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-contrast-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0005] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-displacement.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-displacement-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-displacement.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-displacement-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-displacement.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-displacement-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0007] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-grayscale.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-grayscale-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-grayscale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-grayscale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-grayscale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-grayscale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0008] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-hue-rotate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0009] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-invert.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-invert-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-invert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-invert-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-invert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04472463934050836, diffPixels=37500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-invert-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0011] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-saturate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-saturate-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-saturate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-saturate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-saturate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-saturate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0012] [WPT reftest] css/filter-effects/animation/css-backdrop-filters-animation-sepia.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-backdrop-filters-animation-sepia-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-sepia.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-sepia-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-sepia.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-backdrop-filters-animation-sepia-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0013] [WPT reftest] css/filter-effects/animation/css-filters-animation-blur.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-blur-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010762537210899932, diffPixels=9024
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010762537210899932, diffPixels=9024
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0014] [WPT reftest] css/filter-effects/animation/css-filters-animation-brightness.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-brightness-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-brightness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-brightness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-brightness.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-brightness-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0015] [WPT reftest] css/filter-effects/animation/css-filters-animation-combined-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-combined-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-combined-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011686846423937105, diffPixels=9799
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-combined-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-combined-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011686846423937105, diffPixels=9799
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-combined-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0016] [WPT reftest] css/filter-effects/animation/css-filters-animation-contrast.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-contrast-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-contrast.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-contrast-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-contrast.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-contrast-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0017] [WPT reftest] css/filter-effects/animation/css-filters-animation-drop-shadow.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-drop-shadow-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-drop-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0033096233111976187, diffPixels=2775
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-drop-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-drop-shadow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0033096233111976187, diffPixels=2775
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-drop-shadow-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0018] [WPT reftest] css/filter-effects/animation/css-filters-animation-grayscale.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-grayscale-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-grayscale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-grayscale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-grayscale.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-grayscale-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0019] [WPT reftest] css/filter-effects/animation/css-filters-animation-hue-rotate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-hue-rotate-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-hue-rotate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-hue-rotate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-hue-rotate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-hue-rotate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0020] [WPT reftest] css/filter-effects/animation/css-filters-animation-invert.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-invert-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-invert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-invert-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-invert.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-invert-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/filter-effects/animation/css-filters-animation-opacity.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-opacity-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-opacity.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-opacity-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0022] [WPT reftest] css/filter-effects/animation/css-filters-animation-saturate.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-saturate-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-saturate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-saturate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-saturate.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-saturate-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0023] [WPT reftest] css/filter-effects/animation/css-filters-animation-sepia.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/animation/css-filters-animation-sepia-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-sepia.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-sepia-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-sepia.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/animation/css-filters-animation-sepia-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0024] [WPT reftest] css/filter-effects/azimuth-and-elevation.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01669362071597588, diffPixels=13997
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/azimuth-and-elevation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/azimuth-and-elevation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0026] [WPT reftest] css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0050] [WPT reftest] css/filter-effects/backdrop-filter-edge-behavior.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/backdrop-filter-edge-behavior-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-behavior.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004753930997633768, diffPixels=3986
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-behavior-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0051] [WPT reftest] css/filter-effects/backdrop-filter-edge-clipping-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/backdrop-filter-edge-clipping-2-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-clipping-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.001620820929700023, diffPixels=1359
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-edge-clipping-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-clipping-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.001620820929700023, diffPixels=1359
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-edge-clipping-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0052] [WPT reftest] css/filter-effects/backdrop-filter-edge-clipping.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-paint-order-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-clipping.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0010733913441722007, diffPixels=900
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-clipping.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0010733913441722007, diffPixels=900
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-paint-order-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0054] [WPT reftest] css/filter-effects/backdrop-filter-edge-pixels-2.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/backdrop-filter-edge-pixels-2-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-pixels-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0015087111670864818, diffPixels=1265
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-edge-pixels-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-edge-pixels-2.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0015087111670864818, diffPixels=1265
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-edge-pixels-2-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0056] [WPT reftest] css/filter-effects/backdrop-filter-fixed-clip.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/backdrop-filter-fixed-clip-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-fixed-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010620611022059384, diffPixels=8905
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-fixed-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0063] [WPT reftest] css/filter-effects/backdrop-filter-isolation-fixed.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-non-isolation-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-isolation-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0006201816655217159, diffPixels=520
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-non-isolation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-isolation-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.06150770933516526, diffPixels=51572
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-non-isolation-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0067] [WPT reftest] css/filter-effects/backdrop-filter-nested-border-radius-clip-3.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-nested-border-radius-clip-3-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00048064079077932983, diffPixels=403
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00048064079077932983, diffPixels=403
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0068] [WPT reftest] css/filter-effects/backdrop-filter-nested-border-radius-clip-4.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-nested-border-radius-clip-4-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-4.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00018486184260743454, diffPixels=155
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-4-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-4.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00018486184260743454, diffPixels=155
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-4-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0069] [WPT reftest] css/filter-effects/backdrop-filter-nested-border-radius-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-nested-border-radius-clip-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0005343103579879398, diffPixels=448
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0005343103579879398, diffPixels=448
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-nested-border-radius-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0077] [WPT reftest] css/filter-effects/backdrop-filter-plus-mask.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.015536743378368063, diffPixels=13027
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-plus-mask.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-plus-mask.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0080] [WPT reftest] css/filter-effects/backdrop-filter-reference-filter-mutated.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-reference-filter-mutated.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0081] [WPT reftest] css/filter-effects/backdrop-filter-reference-filter.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/backdrop-filter-clip-rect-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-reference-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017106280054957637, diffPixels=14343
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-clip-rect-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0082] [WPT reftest] css/filter-effects/backdrop-filter-root-element.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/backdrop-filter-root-element-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-root-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.019526181207541408, diffPixels=16372
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-root-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-root-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013467483398213877, diffPixels=11292
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-root-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0085] [WPT reftest] css/filter-effects/backdrop-filter-svg-blur.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/backdrop-filter-svg-blur-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filter-svg-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00020155904129455767, diffPixels=169
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-svg-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-svg-blur.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00020155904129455767, diffPixels=169
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-svg-blur-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0086] [WPT reftest] css/filter-effects/backdrop-filter-svg-displacement.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/backdrop-filter-svg-displacement-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-svg-displacement.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-svg-displacement-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0088] [WPT reftest] css/filter-effects/backdrop-filter-svg.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/backdrop-filter-svg-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filter-svg.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/backdrop-filter-svg-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0095] [WPT reftest] css/filter-effects/backdrop-filters-blur-large.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.21688826234638578, diffPixels=181853
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/backdrop-filters-blur-large.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/backdrop-filters-blur-large.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0106] [WPT reftest] css/filter-effects/background-image-blur-repaint.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/background-image-blur-repaint-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/background-image-blur-repaint.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00882685482024273, diffPixels=7401
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/background-image-blur-repaint-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/background-image-blur-repaint.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00882685482024273, diffPixels=7401
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/background-image-blur-repaint-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0114] [WPT reftest] css/filter-effects/css-backdrop-filter-transform-clip.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/css-backdrop-filter-transform-clip-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/css-backdrop-filter-transform-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010520427829936646, diffPixels=8821
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/css-backdrop-filter-transform-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/css-backdrop-filter-transform-clip.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010520427829936646, diffPixels=8821
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/css-backdrop-filter-transform-clip-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0117] [WPT reftest] css/filter-effects/drop-shadow-currentcolor-dynamic-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0118] [WPT reftest] css/filter-effects/drop-shadow-currentcolor-dynamic-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0119] [WPT reftest] css/filter-effects/drop-shadow-currentcolor-dynamic-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-98-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-98-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/drop-shadow-currentcolor-dynamic-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-98-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0129] [WPT reftest] css/filter-effects/dynamic-filter-changes-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/dynamic-filter-changes-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/dynamic-filter-changes-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.07816197236852149, diffPixels=65536
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/dynamic-filter-changes-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/dynamic-filter-changes-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.07816197236852149, diffPixels=65536
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/dynamic-filter-changes-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0131] [WPT reftest] css/filter-effects/effect-reference-after-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.012165101900618274, diffPixels=10200
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/effect-reference-after-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-after-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0133] [WPT reftest] css/filter-effects/effect-reference-displacement-negative-scale-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-displacement-negative-scale-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-displacement-negative-scale-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008587130753377605, diffPixels=7200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-displacement-negative-scale-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0134] [WPT reftest] css/filter-effects/effect-reference-feimage-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-feimage-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-feimage-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016935730096939165, diffPixels=14200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-feimage-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0135] [WPT reftest] css/filter-effects/effect-reference-feimage-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-feimage-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-feimage-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016935730096939165, diffPixels=14200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-feimage-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0136] [WPT reftest] css/filter-effects/effect-reference-feimage-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/effect-reference-feimage-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/effect-reference-feimage-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.016935730096939165, diffPixels=14200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/effect-reference-feimage-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-feimage-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016935730096939165, diffPixels=14200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-feimage-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0137] [WPT reftest] css/filter-effects/effect-reference-feimage-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-feimage-004-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-feimage-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.016935730096939165, diffPixels=14200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-feimage-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0138] [WPT reftest] css/filter-effects/effect-reference-lighting-no-light.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-lighting-no-light.tentative-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-lighting-no-light.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-lighting-no-light.tentative-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0139] [WPT reftest] css/filter-effects/effect-reference-local-url-with-base-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-local-url-with-base-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-local-url-with-base-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-local-url-with-base-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0140] [WPT reftest] css/filter-effects/effect-reference-merge-no-inputs.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-merge-no-inputs.tentative-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-merge-no-inputs.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-merge-no-inputs.tentative-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0141] [WPT reftest] css/filter-effects/effect-reference-obb-dimensions.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-obb-dimensions-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-obb-dimensions.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008587130753377605, diffPixels=7200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-obb-dimensions-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0142] [WPT reftest] css/filter-effects/effect-reference-on-span.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-on-span-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-on-span.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0038212731852530343, diffPixels=3204
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-on-span-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0143] [WPT reftest] css/filter-effects/effect-reference-on-transparent-element.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-on-transparent-element-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-on-transparent-element.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-on-transparent-element-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0144] [WPT reftest] css/filter-effects/effect-reference-rename-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.012165101900618274, diffPixels=10200
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/effect-reference-rename-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-rename-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0145] [WPT reftest] css/filter-effects/effect-reference-rename-002.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/effect-reference-rename-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-rename-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0147] [WPT reftest] css/filter-effects/effect-reference-source-alpha-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/effect-reference-source-alpha-002-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/effect-reference-source-alpha-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/effect-reference-source-alpha-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0148] [WPT reftest] css/filter-effects/empty-element-with-filter-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/empty-element-with-filter-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0149] [WPT reftest] css/filter-effects/empty-element-with-filter-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/empty-element-with-filter-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0150] [WPT reftest] css/filter-effects/empty-element-with-filter-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/empty-element-with-filter-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0151] [WPT reftest] css/filter-effects/empty-element-with-filter.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/empty-element-with-filter-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/empty-element-with-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03434852301351042, diffPixels=28800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/empty-element-with-filter-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0152] [WPT reftest] css/filter-effects/feComposite-intersection-feTile-input-svg.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/feComposite-intersection-feTile-input-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feComposite-intersection-feTile-input-svg.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023376078161972368, diffPixels=19600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feComposite-intersection-feTile-input-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0153] [WPT reftest] css/filter-effects/feComposite-intersection-feTile-input.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/feComposite-intersection-feTile-input-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feComposite-intersection-feTile-input.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023376078161972368, diffPixels=19600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feComposite-intersection-feTile-input-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0154] [WPT reftest] css/filter-effects/feDropShadow-negative-deviation.svg
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00007155942294481338, diffPixels=60
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feDropShadow-negative-deviation.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feDropShadow-negative-deviation.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0155] [WPT reftest] css/filter-effects/feGaussianBlur-edgeMode-duplicate.svg
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/reference/feGaussianBlur-edgeMode-duplicate-ref.svg (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feGaussianBlur-edgeMode-duplicate.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009042725746126249, diffPixels=7582
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/feGaussianBlur-edgeMode-duplicate-ref.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0156] [WPT reftest] css/filter-effects/feGaussianBlur-negative-deviation.svg
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.00003816502557056713, diffPixels=32
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feGaussianBlur-negative-deviation.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feGaussianBlur-negative-deviation.svg&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0157] [WPT reftest] css/filter-effects/feGaussianBlur-stdDeviation-axis-zero.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.002289901534234028, diffPixels=1920
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feGaussianBlur-stdDeviation-axis-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feGaussianBlur-stdDeviation-axis-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0159] [WPT reftest] css/filter-effects/feImage-orientation.tentative.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.11156591099916037, diffPixels=93544
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feImage-orientation.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-orientation.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0160] [WPT reftest] css/filter-effects/feImage-with-hidden-container-defs.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-defs.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0161] [WPT reftest] css/filter-effects/feImage-with-hidden-container-filter.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-filter.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0162] [WPT reftest] css/filter-effects/feImage-with-hidden-container-linearGradient.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-linearGradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0163] [WPT reftest] css/filter-effects/feImage-with-hidden-container-mask.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-mask.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0164] [WPT reftest] css/filter-effects/feImage-with-hidden-container-pattern.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-pattern.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0165] [WPT reftest] css/filter-effects/feImage-with-hidden-container-radialGradient.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-hidden-container-radialGradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0166] [WPT reftest] css/filter-effects/feImage-with-text-viewport-dependence.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feImage-with-text-viewport-dependence.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0168] [WPT reftest] css/filter-effects/fecolormatrix-display-p3.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/fecolormatrix-display-p3-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.015548669948858866, diffPixels=13037
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023086262499045874, diffPixels=19357
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0169] [WPT reftest] css/filter-effects/fecolormatrix-negative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/fecolormatrix-negative-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.45697966758262726, diffPixels=383161
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-negative-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0170] [WPT reftest] css/filter-effects/fecolormatrix-special-value.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/fecolormatrix-special-value-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecolormatrix-special-value.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecolormatrix-special-value-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-special-value.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03577971147240669, diffPixels=30000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-special-value-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0171] [WPT reftest] css/filter-effects/fecolormatrix-type.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/fecolormatrix-type-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-type.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-type-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0172] [WPT reftest] css/filter-effects/fecomponenttransfer-display-p3.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/fecolormatrix-display-p3-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecomponenttransfer-display-p3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.023578829860316005, diffPixels=19770
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecomponenttransfer-display-p3.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.023578829860316005, diffPixels=19770
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecolormatrix-display-p3-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0173] [WPT reftest] css/filter-effects/fecomposite-non-zero-inoffset-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/fecomposite-non-zero-inoffset-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fecomposite-non-zero-inoffset-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/fecomposite-non-zero-inoffset-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0174] [WPT reftest] css/filter-effects/feconvolve-divisor.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feconvolve-divisor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feconvolve-divisor.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0175] [WPT reftest] css/filter-effects/feconvolve-region-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/feconvolve-region-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feconvolve-region-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/feconvolve-region-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0176] [WPT reftest] css/filter-effects/feconvolve-region-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/feconvolve-region-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feconvolve-region-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.047707474620258, diffPixels=40001
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/feconvolve-region-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0177] [WPT reftest] css/filter-effects/feconvolvematrix-order-removal.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feconvolvematrix-order-removal.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feconvolvematrix-order-removal.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0178] [WPT reftest] css/filter-effects/fedisplacementmap-non-uniform-transform-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/fedisplacementmap-non-uniform-transform-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fedisplacementmap-non-uniform-transform-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/fedisplacementmap-non-uniform-transform-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0179] [WPT reftest] css/filter-effects/feflood-with-filter-reference.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feflood-with-filter-reference.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0180] [WPT reftest] css/filter-effects/feimage-element-ref-geometry.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.10151419738951226, diffPixels=85116
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feimage-element-ref-geometry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-element-ref-geometry.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0181] [WPT reftest] css/filter-effects/feimage-huge-subregion.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feimage-huge-subregion.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-huge-subregion.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0182] [WPT reftest] css/filter-effects/feimage-subregion-beyond-filter-region.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-subregion-beyond-filter-region.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0183] [WPT reftest] css/filter-effects/feimage-svg-fragment.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feimage-svg-fragment.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-svg-fragment.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0184] [WPT reftest] css/filter-effects/feimage-svg-preserveaspectratio-slice.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-svg-preserveaspectratio-slice.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0185] [WPT reftest] css/filter-effects/feimage-svg-resolution.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-svg-resolution.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0186] [WPT reftest] css/filter-effects/feimage-svg-root-preserveaspectratio.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feimage-svg-root-preserveaspectratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feimage-svg-root-preserveaspectratio.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0187] [WPT reftest] css/filter-effects/fespecularlighting-alpha-max-component.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/lime-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-alpha-max-component.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/lime-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0188] [WPT reftest] css/filter-effects/fespecularlighting-lighting-color-black.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-lighting-color-black.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0189] [WPT reftest] css/filter-effects/fespecularlighting-specularconstant-clamped.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/white-100x100-gray-frame.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-specularconstant-clamped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/white-100x100-gray-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0190] [WPT reftest] css/filter-effects/fespecularlighting-specularconstant-near-zero.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-specularconstant-near-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0191] [WPT reftest] css/filter-effects/fespecularlighting-specularconstant-zero.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fespecularlighting-specularconstant-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-specularconstant-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0192] [WPT reftest] css/filter-effects/fespecularlighting-white-highlight-opaque.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/white-100x100-gray-frame.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fespecularlighting-white-highlight-opaque.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/white-100x100-gray-frame.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0193] [WPT reftest] css/filter-effects/feturbulence-seed-clamped-boundary.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011460241584611862, diffPixels=9609
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-clamped-boundary.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-clamped-boundary.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0194] [WPT reftest] css/filter-effects/feturbulence-seed-clamped.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011460241584611862, diffPixels=9609
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-clamped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-clamped.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0195] [WPT reftest] css/filter-effects/feturbulence-seed-differs.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/feturbulence-seed-differs-ref.html (!=)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-differs.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 unexpected equality: comparison matched but relation is !=
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/feturbulence-seed-differs-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0196] [WPT reftest] css/filter-effects/feturbulence-seed-fraction-toward-zero.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.022922868483321885, diffPixels=19220
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-fraction-toward-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-fraction-toward-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0197] [WPT reftest] css/filter-effects/feturbulence-seed-initial-value.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011461434241660943, diffPixels=9610
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-initial-value.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-initial-value.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0198] [WPT reftest] css/filter-effects/feturbulence-seed-negative.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.02289901534234028, diffPixels=19200
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0199] [WPT reftest] css/filter-effects/feturbulence-seed-truncate-negative.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.02289901534234028, diffPixels=19200
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-truncate-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-truncate-negative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0200] [WPT reftest] css/filter-effects/feturbulence-seed-truncate-positive.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.022934795053812684, diffPixels=19230
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-truncate-positive.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-truncate-positive.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0201] [WPT reftest] css/filter-effects/feturbulence-seed-zero.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011461434241660943, diffPixels=9610
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/feturbulence-seed-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/feturbulence-seed-zero.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0210] [WPT reftest] css/filter-effects/filter-cb-dynamic-1a.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-cb-dynamic-1-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-cb-dynamic-1a.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-cb-dynamic-1-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-cb-dynamic-1a.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-cb-dynamic-1-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0219] [WPT reftest] css/filter-effects/filter-effect-remove-unattached.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/filter-effect-remove-unattached-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-effect-remove-unattached.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00011926570490802228, diffPixels=100
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/filter-effect-remove-unattached-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0220] [WPT reftest] css/filter-effects/filter-external-001-test.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/filter-external-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-external-001-test.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-external-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0222] [WPT reftest] css/filter-effects/filter-function/filter-function-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0223] [WPT reftest] css/filter-effects/filter-function/filter-function-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0224] [WPT reftest] css/filter-effects/filter-function/filter-function-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0226] [WPT reftest] css/filter-effects/filter-function/filter-function-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0227] [WPT reftest] css/filter-effects/filter-function/filter-function-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0228] [WPT reftest] css/filter-effects/filter-function/filter-function-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0230] [WPT reftest] css/filter-effects/filter-function/filter-function-conic-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-conic-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-conic-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.18682853408136785, diffPixels=156649
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-conic-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-conic-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.18682853408136785, diffPixels=156649
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-conic-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0231] [WPT reftest] css/filter-effects/filter-function/filter-function-linear-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-linear-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-linear-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.18834678650484696, diffPixels=157922
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-linear-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-linear-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.18834678650484696, diffPixels=157922
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-linear-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0232] [WPT reftest] css/filter-effects/filter-function/filter-function-radial-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-radial-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-radial-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.1805229562628807, diffPixels=151362
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-radial-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-radial-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.1805229562628807, diffPixels=151362
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-radial-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0233] [WPT reftest] css/filter-effects/filter-function/filter-function-repeating-conic-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-repeating-conic-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-conic-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.09431531944126402, diffPixels=79080
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-conic-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-conic-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09431531944126402, diffPixels=79080
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-conic-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0234] [WPT reftest] css/filter-effects/filter-function/filter-function-repeating-linear-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-repeating-linear-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-linear-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.09394678841309824, diffPixels=78771
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-linear-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-linear-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09394678841309824, diffPixels=78771
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-linear-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0235] [WPT reftest] css/filter-effects/filter-function/filter-function-repeating-radial-gradient.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-function/filter-function-repeating-radial-gradient-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-radial-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.09368201854820243, diffPixels=78549
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-radial-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-radial-gradient.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.09368201854820243, diffPixels=78549
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function/filter-function-repeating-radial-gradient-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0244] [WPT reftest] css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.49410469620639647, diffPixels=414289
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.49410469620639647, diffPixels=414289
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-in-3d-transformed-ancestor-child-crossing-eye-plane-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0250] [WPT reftest] css/filter-effects/filter-outsets-clipped-by-document-edge.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-outsets-clipped-by-document-edge-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-outsets-clipped-by-document-edge.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.2283747423860774, diffPixels=191484
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-outsets-clipped-by-document-edge-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-outsets-clipped-by-document-edge.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.2283747423860774, diffPixels=191484
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-outsets-clipped-by-document-edge-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0253] [WPT reftest] css/filter-effects/filter-region-calc-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-calc-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0254] [WPT reftest] css/filter-effects/filter-region-html-content-viewport.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-html-content-viewport.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02552286085031677, diffPixels=21400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0255] [WPT reftest] css/filter-effects/filter-region-negative-positioned-child-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-region-negative-positioned-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-negative-positioned-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0256] [WPT reftest] css/filter-effects/filter-region-transformed-child-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-region-transformed-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-transformed-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0257] [WPT reftest] css/filter-effects/filter-region-transformed-composited-child-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-region-transformed-composited-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-transformed-composited-child-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0258] [WPT reftest] css/filter-effects/filter-region-units-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-region-units-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0261] [WPT reftest] css/filter-effects/filter-scaling-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.04055033966872758, diffPixels=34000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-scaling-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-scaling-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0262] [WPT reftest] css/filter-effects/filter-subregion-01.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/filter-subregion-01-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-subregion-01.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.05377929165712541, diffPixels=45092
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-subregion-01-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0264] [WPT reftest] css/filter-effects/filter-target-offscreen-below-viewport-001.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/filter-target-offscreen-below-viewport-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.013919500419815281, diffPixels=11671
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0265] [WPT reftest] css/filter-effects/filter-target-offscreen-below-viewport-002.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/filter-target-offscreen-below-viewport-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.0074314460728188685, diffPixels=6231
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0266] [WPT reftest] css/filter-effects/filter-target-offscreen-below-viewport-003.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/filter-target-offscreen-below-viewport-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.01059437256697962, diffPixels=8883
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-target-offscreen-below-viewport-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0267] [WPT reftest] css/filter-effects/filter-turbulence-invalid-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/filter-turbulence-invalid-001-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-turbulence-invalid-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04770628196320892, diffPixels=40000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/filter-turbulence-invalid-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0269] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-001.tentative.sub.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-001.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0270] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-002.tentative.sub.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-002.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0271] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-003.tentative.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-003.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0272] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-004.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-004.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-004.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0273] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-005.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-005.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-005.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0274] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-006.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filter-url-cross-origin-iframe-006-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-006.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-006.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0275] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-007.tentative.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-007.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0276] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-008.tentative.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-008.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-008.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0277] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-009.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-009.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-009.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0278] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-010.tentative.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-010.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-010.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0279] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-011.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-011.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-011.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0280] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-012.tentative.sub.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/filter-url-cross-origin-iframe-012-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-012.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0281] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-013.tentative.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-013.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-013.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0282] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-014.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-014.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-014.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0283] [WPT reftest] css/filter-effects/filter-url-cross-origin-iframe-015.tentative.sub.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-015.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-iframe-015.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0284] [WPT reftest] css/filter-effects/filter-url-cross-origin-object-001.tentative.sub.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-object-001.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-cross-origin-object-001.tentative.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0285] [WPT reftest] css/filter-effects/filter-url-same-origin-iframe-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-same-origin-iframe-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0286] [WPT reftest] css/filter-effects/filter-url-same-origin-iframe-002.sub.html
  triage: pending
  outcome: known-fail (baseline=ERROR, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-same-origin-iframe-002.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0290] [WPT reftest] css/filter-effects/filtered-html-is-not-container.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/filtered-html-is-not-container-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filtered-html-is-not-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00023853140981604457, diffPixels=200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filtered-html-is-not-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filtered-html-is-not-container.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.025761392260132816, diffPixels=21600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filtered-html-is-not-container-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0292] [WPT reftest] css/filter-effects/filtered-inline-applies-to-float.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/filtered-inline-applies-to-float-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filtered-inline-applies-to-float.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0019082512785283565, diffPixels=1600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filtered-inline-applies-to-float-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0306] [WPT reftest] css/filter-effects/fixed-pos-filter-clip-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/fixed-pos-filter-clip-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fixed-pos-filter-clip-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.2283747423860774, diffPixels=191484
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/fixed-pos-filter-clip-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fixed-pos-filter-clip-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.24958734066101823, diffPixels=209270
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/fixed-pos-filter-clip-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0308] [WPT reftest] css/filter-effects/hidpi-invert-filter-background.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/hidpi-invert-filter-background-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/hidpi-invert-filter-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/hidpi-invert-filter-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/hidpi-invert-filter-background.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.6401992214334784, diffPixels=536784
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/hidpi-invert-filter-background-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0311] [WPT reftest] css/filter-effects/kernel-unit-length-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.020844067246775056, diffPixels=17477
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/kernel-unit-length-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/kernel-unit-length-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0312] [WPT reftest] css/filter-effects/kernel-unit-length-002.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.020844067246775056, diffPixels=17477
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/kernel-unit-length-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/kernel-unit-length-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0313] [WPT reftest] css/filter-effects/lighting-region.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/lighting-region-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/lighting-region.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/lighting-region-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0314] [WPT reftest] css/filter-effects/limiting-cone-angle.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.011909873292115106, diffPixels=9986
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/limiting-cone-angle.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/limiting-cone-angle.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0315] [WPT reftest] css/filter-effects/morphology-mirrored.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/morphology-mirrored.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006201816655217159, diffPixels=5200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0316] [WPT reftest] css/filter-effects/reference-filter-geometry-001.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-geometry-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.10376116326997939, diffPixels=87000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0317] [WPT reftest] css/filter-effects/reference-filter-geometry-002.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-geometry-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00834859934356156, diffPixels=7000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0318] [WPT reftest] css/filter-effects/reference-filter-geometry-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/reference-filter-geometry-003-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0319] [WPT reftest] css/filter-effects/reference-filter-geometry-004.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-geometry-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.24993798183344784, diffPixels=209564
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0320] [WPT reftest] css/filter-effects/reference-filter-geometry-005.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-geometry-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00353026486527746, diffPixels=2960
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0321] [WPT reftest] css/filter-effects/reference-filter-geometry-006.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/reference-filter-geometry-006-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0322] [WPT reftest] css/filter-effects/reference-filter-geometry-007.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-geometry-007-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00572475383558507, diffPixels=4800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/reference-filter-geometry-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0323] [WPT reftest] css/filter-effects/reference-filter-geometry-008.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.15266010228226853, diffPixels=128000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0324] [WPT reftest] css/filter-effects/reference-filter-geometry-009.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.016472979161896037, diffPixels=13812
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0325] [WPT reftest] css/filter-effects/reference-filter-geometry-010.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.15266010228226853, diffPixels=128000
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference-filter-geometry-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0326] [WPT reftest] css/filter-effects/reference-filter-update-on-attribute-change-001.html
  triage: pending
  outcome: regression (baseline=PASS, actual=FAIL)
  reference: css/filter-effects/reference/reference-filter-update-on-attribute-change-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference-filter-update-on-attribute-change-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/reference-filter-update-on-attribute-change-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0327] [WPT reftest] css/filter-effects/remove-filter-repaint.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/remove-filter-repaint-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/remove-filter-repaint.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0037306312495229373, diffPixels=3128
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/remove-filter-repaint-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/remove-filter-repaint.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0037306312495229373, diffPixels=3128
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/remove-filter-repaint-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0333] [WPT reftest] css/filter-effects/svg-empty-hidden-foreignobject-with-filter-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-empty-hidden-foreignobject-with-filter-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0334] [WPT reftest] css/filter-effects/svg-external-filter-resource.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-external-filter-resource.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0335] [WPT reftest] css/filter-effects/svg-feflood-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feflood-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feflood-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10733913441722005, diffPixels=90000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feflood-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0336] [WPT reftest] css/filter-effects/svg-feimage-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feimage-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feimage-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10733913441722005, diffPixels=90000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feimage-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0337] [WPT reftest] css/filter-effects/svg-feimage-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feimage-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feimage-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10733913441722005, diffPixels=90000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feimage-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0338] [WPT reftest] css/filter-effects/svg-feimage-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feimage-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feimage-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10733913441722005, diffPixels=90000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feimage-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0339] [WPT reftest] css/filter-effects/svg-feimage-004.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feimage-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feimage-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.10733913441722005, diffPixels=90000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feimage-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0340] [WPT reftest] css/filter-effects/svg-feimage-005.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feimage-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0341] [WPT reftest] css/filter-effects/svg-feoffset-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-feoffset-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-feoffset-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.11926570490802228, diffPixels=100000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-feoffset-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0342] [WPT reftest] css/filter-effects/svg-filter-filter-units-user-space.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-filter-filter-units-user-space-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-filter-units-user-space.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.06523834058468819, diffPixels=54700
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-filter-filter-units-user-space-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0343] [WPT reftest] css/filter-effects/svg-filter-gradient-interpolation.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.08163141172429586, diffPixels=68445
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/svg-filter-gradient-interpolation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-gradient-interpolation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0344] [WPT reftest] css/filter-effects/svg-filter-primitive-units-user-space.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/svg-filter-primitive-units-user-space-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-primitive-units-user-space.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.07990802228837493, diffPixels=67000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-filter-primitive-units-user-space-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0345] [WPT reftest] css/filter-effects/svg-filter-user-space-viewport-change.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-user-space-viewport-change.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0346] [WPT reftest] css/filter-effects/svg-filter-vs-clip-path.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-vs-clip-path.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004750353026486528, diffPixels=3983
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0347] [WPT reftest] css/filter-effects/svg-filter-vs-mask.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-filter-vs-mask.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004750353026486528, diffPixels=3983
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0352] [WPT reftest] css/filter-effects/svg-mutation-fedropshadow-stddeviation.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.006168422257842913, diffPixels=5172
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/svg-mutation-fedropshadow-stddeviation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-mutation-fedropshadow-stddeviation.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0364] [WPT reftest] css/filter-effects/svg-relative-urls-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/svg-relative-urls-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/svg-relative-urls-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.027433497442943287, diffPixels=23002
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/svg-relative-urls-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-relative-urls-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.027433497442943287, diffPixels=23002
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/svg-relative-urls-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0368] [WPT reftest] css/filter-effects/svg-sourcegraphic-currentcolor-dynamic-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/svg-sourcegraphic-currentcolor-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-sourcegraphic-currentcolor-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0370] [WPT reftest] css/filter-effects/svg-unknown-input-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/svg-unknown-input-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-unknown-input-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-unknown-input-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0371] [WPT reftest] css/filter-effects/svg-unknown-input-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/svg-unknown-input-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-unknown-input-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-unknown-input-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0372] [WPT reftest] css/filter-effects/svg-visibility-hidden-element-with-filter-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-visibility-hidden-element-with-filter-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0373] [WPT reftest] css/filter-effects/svg-visibility-hidden-element-with-filter-002.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-visibility-hidden-element-with-filter-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0374] [WPT reftest] css/filter-effects/svg-visibility-hidden-element-with-filter-003.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/svg-visibility-hidden-element-with-filter-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0375] [WPT reftest] css/filter-effects/tainting-css-dropshadow-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-css-dropshadow-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0377] [WPT reftest] css/filter-effects/tainting-feblend-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feblend-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0379] [WPT reftest] css/filter-effects/tainting-fecomponenttransfer-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fecomponenttransfer-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0381] [WPT reftest] css/filter-effects/tainting-fecomposite-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fecomposite-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0383] [WPT reftest] css/filter-effects/tainting-feconvolvematrix-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feconvolvematrix-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0385] [WPT reftest] css/filter-effects/tainting-fediffuselighting-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fediffuselighting-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0391] [WPT reftest] css/filter-effects/tainting-fedisplacementmap-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fedisplacementmap-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0393] [WPT reftest] css/filter-effects/tainting-fedropshadow-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fedropshadow-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0397] [WPT reftest] css/filter-effects/tainting-feflood-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feflood-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0403] [WPT reftest] css/filter-effects/tainting-feflood-007.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feflood-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0404] [WPT reftest] css/filter-effects/tainting-feflood-008.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feflood-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0405] [WPT reftest] css/filter-effects/tainting-feflood-009.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feflood-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0408] [WPT reftest] css/filter-effects/tainting-fegaussianblur-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fegaussianblur-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0410] [WPT reftest] css/filter-effects/tainting-femorphology-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-femorphology-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0412] [WPT reftest] css/filter-effects/tainting-feoffset-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-feoffset-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0414] [WPT reftest] css/filter-effects/tainting-fespecularlighting-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fespecularlighting-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0418] [WPT reftest] css/filter-effects/tainting-fetile-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-blue-stripe-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/tainting-fetile-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-blue-stripe-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0420] [WPT reftest] css/filter-effects/visibility-hidden-element-with-filter-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/filter-effects/reference/green-100x100.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/visibility-hidden-element-with-filter-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/reference/green-100x100.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

## Errors

- [0236] [WPT reftest] css/filter-effects/filter-function-cross-origin-iframe-001.sub.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Failed to load https://wpt.live/css/filter-effects/filter-function-cross-origin-iframe-001.sub.html. This may be caused by network error, incorrect URL, or the server not allowing cross-origin resource sharing (CORS).
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Failed to load https://wpt.live/css/filter-effects/filter-function-cross-origin-iframe-001.sub.html. This may be caused by network error, incorrect URL, or the server not allowing cross-origin resource sharing (CORS).
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-function-cross-origin-iframe-001.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-function-cross-origin-iframe-001.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0286] [WPT reftest] css/filter-effects/filter-url-same-origin-iframe-002.sub.html
  triage: pending
  side: v2.47.2
  timeout: false
  error: Error: Viewer error: Failed to load https://wpt.live/css/filter-effects/filter-url-same-origin-iframe-002.sub.html. This may be caused by network error, incorrect URL, or the server not allowing cross-origin resource sharing (CORS).
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/filter-effects/filter-url-same-origin-iframe-002.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/filter-effects/filter-url-same-origin-iframe-002.sub.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

