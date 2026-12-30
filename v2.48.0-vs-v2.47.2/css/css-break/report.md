# v2.48.0 vs v2.47.2 comparison report

- Compared entries: 1242
- Entries with differences: 260 (improvement: 24, pending: 236, triaged: 0)
- Entries with errors: 15 (pending: 15, triaged: 0)
- Timeout entries: 0
- Page count changed: 24
- Screenshot mismatches: 31
- Outcome summary: {"pass":967,"known-fail":221,"expected-change":4,"error":15,"changed-fail":11,"improvement":24}

## Differences

- [0008] [WPT reftest] css/css-break/area-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/area-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/area-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.015743073047858942, diffPixels=13200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/area-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/area-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.015743073047858942, diffPixels=13200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/area-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0010] [WPT reftest] css/css-break/background-attachment-fixed.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/background-attachment-fixed-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/background-attachment-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/background-attachment-fixed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/background-attachment-fixed.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/background-attachment-fixed-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0021] [WPT reftest] css/css-break/block-end-aligned-abspos-with-overflow.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.004157602473093657, diffPixels=3486
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-end-aligned-abspos-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-end-aligned-abspos-with-overflow.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0046] [WPT reftest] css/css-break/borders-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/borders-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04264822341805969, diffPixels=35759
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04264822341805969, diffPixels=35759
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0047] [WPT reftest] css/css-break/borders-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/borders-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04092483398213877, diffPixels=34314
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.04092483398213877, diffPixels=34314
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0048] [WPT reftest] css/css-break/borders-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/borders-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.03548870315243111, diffPixels=29756
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/borders-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03548870315243111, diffPixels=29756
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/borders-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0086] [WPT reftest] css/css-break/box-decoration-break-clone-inline-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/box-decoration-break-clone-inline-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0009064193573009694, diffPixels=760
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0009064193573009694, diffPixels=760
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0094] [WPT reftest] css/css-break/break-after-empty-block-after-margin-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-after-empty-block-after-margin-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-after-empty-block-after-margin-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0108] [WPT reftest] css/css-break/break-between-avoid-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-between-avoid-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002294672162430349, diffPixels=1924
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-between-avoid-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002294672162430349, diffPixels=1924
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0119] [WPT reftest] css/css-break/break-float-dynamic-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-float-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-float-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0120] [WPT reftest] css/css-break/break-float-dynamic-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-float-dynamic-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-float-dynamic-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0123] [WPT reftest] css/css-break/break-inside-avoid-trailing-empty-block-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-inside-avoid-trailing-empty-block-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007155942294481337, diffPixels=6000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-inside-avoid-trailing-empty-block-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007155942294481337, diffPixels=6000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0124] [WPT reftest] css/css-break/break-inside-avoid-trailing-empty-block-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-inside-avoid-trailing-empty-block-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-inside-avoid-trailing-empty-block-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0125] [WPT reftest] css/css-break/break-overflowed-block-dynamic-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-overflowed-block-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-overflowed-block-dynamic-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.041742996717807804, diffPixels=35000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0145] [WPT reftest] css/css-break/fieldset-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/fieldset-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/fieldset-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.031486146095717885, diffPixels=26400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/fieldset-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/fieldset-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.031486146095717885, diffPixels=26400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/fieldset-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0164] [WPT reftest] css/css-break/flexbox/flex-fragmented-with-float-descendant-001.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page count: v2.48.0=2, v2.47.2=1
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/flex-fragmented-with-float-descendant-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/flex-fragmented-with-float-descendant-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0292] [WPT reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-058.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-058.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-058.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0370] [WPT reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-043.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-043.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-043.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0529] [WPT reftest] css/css-break/grid/grid-item-fragmentation-039.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-039.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-039.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0557] [WPT reftest] css/css-break/grid/grid-lanes/box-decoration-break-clone-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0559] [WPT reftest] css/css-break/grid/grid-lanes/box-decoration-break-clone-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0561] [WPT reftest] css/css-break/grid/grid-lanes/box-decoration-break-clone-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/box-decoration-break-clone-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0562] [WPT reftest] css/css-break/grid/grid-lanes/column-break-after-propagation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-break-after-propagation-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007454106556751393, diffPixels=6250
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007454106556751393, diffPixels=6250
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0563] [WPT reftest] css/css-break/grid/grid-lanes/column-break-after-propagation-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-break-after-propagation-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-break-after-propagation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0564] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0565] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0566] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.003816502557056713, diffPixels=3200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.003816502557056713, diffPixels=3200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0567] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0568] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005009159606136936, diffPixels=4200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005009159606136936, diffPixels=4200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0569] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-006-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005247691015952981, diffPixels=4400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005247691015952981, diffPixels=4400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0570] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-007-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0571] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-008-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-008-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-008-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0572] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-009-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0009541256392641783, diffPixels=800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0009541256392641783, diffPixels=800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0573] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-010-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002862376917792535, diffPixels=2400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002862376917792535, diffPixels=2400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0574] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-011.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007155942294481337, diffPixels=6000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007155942294481337, diffPixels=6000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0575] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-012.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-012-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0019082512785283565, diffPixels=1600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0019082512785283565, diffPixels=1600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0576] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-013.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0577] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-014.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0578] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-015.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014311884588962675, diffPixels=1200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0579] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-016.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-016-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0580] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-017.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-017-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010018319212273872, diffPixels=8400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-017-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010018319212273872, diffPixels=8400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-017-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0581] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-018.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-018-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006917410884665293, diffPixels=5800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-018-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006917410884665293, diffPixels=5800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-018-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0582] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-019.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-019-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00930272498282574, diffPixels=7800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-019-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00930272498282574, diffPixels=7800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-019-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0583] [WPT reftest] css/css-break/grid/grid-lanes/column-early-breaks-020.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-early-breaks-020-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-020-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-early-breaks-020-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0584] [WPT reftest] css/css-break/grid/grid-lanes/column-fragmented-baselines-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-fragmented-baselines-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0003244027173498206, diffPixels=272
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0003244027173498206, diffPixels=272
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0585] [WPT reftest] css/css-break/grid/grid-lanes/column-fragmented-baselines-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-fragmented-baselines-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00030532020456453706, diffPixels=256
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00030532020456453706, diffPixels=256
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0586] [WPT reftest] css/css-break/grid/grid-lanes/column-fragmented-baselines-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-fragmented-baselines-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.042961892221967786, diffPixels=36022
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.042961892221967786, diffPixels=36022
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0587] [WPT reftest] css/css-break/grid/grid-lanes/column-fragmented-baselines-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-fragmented-baselines-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.03161733837111671, diffPixels=26510
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.03161733837111671, diffPixels=26510
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-fragmented-baselines-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0590] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005848790168689413, diffPixels=4904
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005848790168689413, diffPixels=4904
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0591] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004357968857339135, diffPixels=3654
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004357968857339135, diffPixels=3654
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0592] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0594] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0595] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01112987558201664, diffPixels=9332
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01112987558201664, diffPixels=9332
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0596] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0597] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-010.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-010.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-010.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0014908213113502787, diffPixels=1250
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0598] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-011.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011534186321654835, diffPixels=9671
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011534186321654835, diffPixels=9671
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0599] [WPT reftest] css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-012.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008744561483856194, diffPixels=7332
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-grid-lanes-oof-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008744561483856194, diffPixels=7332
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0600] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0601] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010435749179451951, diffPixels=8750
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010435749179451951, diffPixels=8750
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0603] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0604] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0605] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0606] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0607] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0608] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0609] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0610] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-011.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0611] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-012.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0613] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-014.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0614] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-015.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0615] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0616] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-017.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.019082512785283567, diffPixels=16000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.019082512785283567, diffPixels=16000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0617] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.045130142737195636, diffPixels=37840
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.045130142737195636, diffPixels=37840
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-018-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0618] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-019.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.014311884588962674, diffPixels=12000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.014311884588962674, diffPixels=12000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0619] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009732081520494618, diffPixels=8160
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009732081520494618, diffPixels=8160
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-020-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0620] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-021.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-021.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-021.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0621] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-022.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-022.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-022.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0622] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-023.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0623] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-024-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0624] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-025.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-025.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-025.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0625] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-026.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-026.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-026.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0626] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-027.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-027.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-027.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0627] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-028.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-028.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.022660483932524234, diffPixels=19000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-028.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.022660483932524234, diffPixels=19000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0628] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-029.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-029.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-029.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0629] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-030.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-030.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013119227539882452, diffPixels=11000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-030.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013119227539882452, diffPixels=11000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0630] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-031.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-031.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-031.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0631] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-032.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-032.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00417429967178078, diffPixels=3500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-032.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00417429967178078, diffPixels=3500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0632] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-033.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-033.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005366956720861003, diffPixels=4500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-033.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005366956720861003, diffPixels=4500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0633] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-034.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-034.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-034.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01610087016258301, diffPixels=13500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0634] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-035.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-035.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-035.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0635] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-036.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-036.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010733913441722006, diffPixels=9000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-036.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010733913441722006, diffPixels=9000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0636] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-037.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-037.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.001192657049080223, diffPixels=1000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-037.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.001192657049080223, diffPixels=1000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0637] [WPT reftest] css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-038.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-038.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-multi-lane-fragmentation-038.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0643] [WPT reftest] css/css-break/grid/grid-lanes/column-single-lane-fragmentation-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008944927868101672, diffPixels=7500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0644] [WPT reftest] css/css-break/grid/grid-lanes/column-single-lane-fragmentation-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0645] [WPT reftest] css/css-break/grid/grid-lanes/column-single-lane-fragmentation-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0029816426227005574, diffPixels=2500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0647] [WPT reftest] css/css-break/grid/grid-lanes/column-single-lane-fragmentation-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007752270819021449, diffPixels=6500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007752270819021449, diffPixels=6500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0656] [WPT reftest] css/css-break/grid/grid-lanes/grid-lanes-container-fragmentation-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square-only.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-container-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-container-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square-only.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0658] [WPT reftest] css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.14696516487291048, diffPixels=123225
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0659] [WPT reftest] css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02617047362796733, diffPixels=21943
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02617047362796733, diffPixels=21943
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/grid-lanes-fragmentation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0663] [WPT reftest] css/css-break/grid/grid-lanes/overflow-clip-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/overflow-clip-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0664] [WPT reftest] css/css-break/grid/grid-lanes/overflow-clip-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/overflow-clip-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.02027516983436379, diffPixels=17000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02027516983436379, diffPixels=17000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0665] [WPT reftest] css/css-break/grid/grid-lanes/overflow-clip-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/overflow-clip-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010733913441722006, diffPixels=9000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010733913441722006, diffPixels=9000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0666] [WPT reftest] css/css-break/grid/grid-lanes/overflow-clip-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/overflow-clip-006-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008587130753377605, diffPixels=7200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.008587130753377605, diffPixels=7200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/overflow-clip-006-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0667] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0668] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0669] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0670] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0671] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0672] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.012880696130066408, diffPixels=10800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.012880696130066408, diffPixels=10800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0673] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-007-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.026715517899396992, diffPixels=22400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.026715517899396992, diffPixels=22400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0674] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0675] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0676] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-010-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.015266010228226852, diffPixels=12800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.015266010228226852, diffPixels=12800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-010-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0677] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-011.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-011-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-011-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0678] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-012.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-012-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-012-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0679] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-013.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.013357758949698496, diffPixels=11200
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0680] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-014.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-014-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-014-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-014-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0681] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-015.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-015-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0219448897030761, diffPixels=18400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-015-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0219448897030761, diffPixels=18400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-015-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0682] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-016.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-016-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006917410884665293, diffPixels=5800
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006917410884665293, diffPixels=5800
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-016-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0683] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-017.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-breaks-017-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-017-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-017-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0684] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-019.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0685] [WPT reftest] css/css-break/grid/grid-lanes/row-breaks-020.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-breaks-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0686] [WPT reftest] css/css-break/grid/grid-lanes/row-early-breaks-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0687] [WPT reftest] css/css-break/grid/grid-lanes/row-early-breaks-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01144950767117014, diffPixels=9600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-early-breaks-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0688] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007871536523929471, diffPixels=6600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007871536523929471, diffPixels=6600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0689] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0690] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007633005114113426, diffPixels=6400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0691] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-004-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01717426150675521, diffPixels=14400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01717426150675521, diffPixels=14400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-004-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0692] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0693] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-005-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-005-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0694] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-007-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006678879474849248, diffPixels=5600
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-007-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0695] [WPT reftest] css/css-break/grid/grid-lanes/row-expansion-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-expansion-008-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.010018319212273872, diffPixels=8400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-008-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.010018319212273872, diffPixels=8400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-expansion-008-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0697] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0698] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0701] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011534186321654835, diffPixels=9671
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011534186321654835, diffPixels=9671
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0702] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0703] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0704] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011726204106556752, diffPixels=9832
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0705] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-item-oof-013-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-oof-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.011330241966262117, diffPixels=9500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-oof-013-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0706] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0707] [WPT reftest] css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-011.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.007752270819021449, diffPixels=6500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-grid-lanes-oof-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.007752270819021449, diffPixels=6500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0708] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0710] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0711] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-004.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-004.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0712] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-005.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0713] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-006.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0714] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-007.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0715] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-008.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0716] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0717] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0718] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-011.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.009541256392641783, diffPixels=8000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0719] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-012.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-012.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0720] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-013.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-013.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0721] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-014.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0722] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-015.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0723] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-016.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0724] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-017.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0725] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-018.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0726] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005366956720861003, diffPixels=4500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005366956720861003, diffPixels=4500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-019-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0727] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-020.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0728] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005128425311044959, diffPixels=4300
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005128425311044959, diffPixels=4300
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-021-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0729] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-022.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-022.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-022.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0730] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-023.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0731] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-024.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0732] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002862376917792535, diffPixels=2400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002862376917792535, diffPixels=2400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-025-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0733] [WPT reftest] css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-026.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-026.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-multi-lane-fragmentation-026.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002385314098160446, diffPixels=2000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0734] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0736] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0737] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-004.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-004.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-004.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.017889855736203344, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0738] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-005.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-005.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.001192657049080223, diffPixels=1000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-005.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.001192657049080223, diffPixels=1000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0742] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0743] [WPT reftest] css/css-break/grid/grid-lanes/row-single-lane-fragmentation-010.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-single-lane-fragmentation-010.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0744] [WPT reftest] css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0745] [WPT reftest] css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00417429967178078, diffPixels=3500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00417429967178078, diffPixels=3500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-002-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0746] [WPT reftest] css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006559613769941226, diffPixels=5500
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.006559613769941226, diffPixels=5500
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/row-subgrid-fragmentation-003-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0812] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-016.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004412831081596825, diffPixels=3700
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004412831081596825, diffPixels=3700
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0813] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-017.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004412831081596825, diffPixels=3700
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004412831081596825, diffPixels=3700
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0851] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-055.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-055.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00010733913441722005, diffPixels=90
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-055.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00010733913441722005, diffPixels=90
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0889] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-093.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/out-of-flow-in-multicolumn-093-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-093.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0001777059003129532, diffPixels=149
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-093-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-093.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0001777059003129532, diffPixels=149
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-093-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0893] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-097.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-200px-square.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-097.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004055033966872758, diffPixels=3400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-200px-square.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-097.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004055033966872758, diffPixels=3400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-200px-square.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0894] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-098.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-200px-square.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-098.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004055033966872758, diffPixels=3400
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-200px-square.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-098.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004055033966872758, diffPixels=3400
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-200px-square.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0901] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-105.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/out-of-flow-in-multicolumn-105-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-105.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-105-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-105.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-105-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0902] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-106.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/out-of-flow-in-multicolumn-106-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-106.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.02385314098160446, diffPixels=20000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-106-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0904] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-109.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-109.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-109.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.004770628196320892, diffPixels=4000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0915] [WPT reftest] css/css-break/out-of-flow-in-multicolumn-120.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-120.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/out-of-flow-in-multicolumn-120.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0035779711472406685, diffPixels=3000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0942] [WPT reftest] css/css-break/overflow-clip-014.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0943] [WPT reftest] css/css-break/overflow-clip-015.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0944] [WPT reftest] css/css-break/overflow-clip-016.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-016.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0945] [WPT reftest] css/css-break/overflow-clip-017.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-017.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0946] [WPT reftest] css/css-break/overflow-clip-018.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflow-clip-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0949] [WPT reftest] css/css-break/overflow-clip-021.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflow-clip-021.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-021.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0951] [WPT reftest] css/css-break/overflow-clip-023.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflow-clip-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0952] [WPT reftest] css/css-break/overflow-clip-024.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflow-clip-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-024.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0953] [WPT reftest] css/css-break/overflow-clip-025.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflow-clip-025.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflow-clip-025.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1005] [WPT reftest] css/css-break/table/monolithic-overflow-006.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/monolithic-overflow-006.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.005963285245401115, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1039] [WPT reftest] css/css-break/table/repeated-section/svg-dynamic-opacity.tentative.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/repeated-section/svg-dynamic-opacity.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/repeated-section/svg-dynamic-opacity.tentative.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.01192657049080223, diffPixels=10000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1093] [WPT reftest] css/css-break/table/table-rowspan-001.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/reference/ref-filled-green-100px-square.xht (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-rowspan-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.002113388290970155, diffPixels=1772
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/reference/ref-filled-green-100px-square.xht&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1130] [WPT reftest] css/css-break/transform-009.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/transform-009-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.014693534844668345, diffPixels=12320
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.014693534844668345, diffPixels=12320
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-009-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1144] [WPT reftest] css/css-break/webkit-box-decoration-break-clone-inline-001.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/box-decoration-break-clone-inline-001-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/webkit-box-decoration-break-clone-inline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0009064193573009694, diffPixels=760
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/webkit-box-decoration-break-clone-inline-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.0009064193573009694, diffPixels=760
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/box-decoration-break-clone-inline-001-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1170] [WPT print-reftest] css/css-break/abspos-001-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/abspos-001-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.0625, diffPixels=5000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.0625, diffPixels=5000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1171] [WPT print-reftest] css/css-break/abspos-002-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/abspos-002-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-002-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.0016375, diffPixels=131
  v2.48.0 page 2: diffRatio=0.1466375, diffPixels=11731
  v2.48.0 page 3: diffRatio=0.1875, diffPixels=15000
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-002-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-002-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.1875, diffPixels=15000
  v2.47.2 page 3: diffRatio=0.1875, diffPixels=15000
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-002-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1172] [WPT print-reftest] css/css-break/abspos-003-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/abspos-003-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-003-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/abspos-003-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-003-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/abspos-003-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1175] [WPT print-reftest] css/css-break/block-001-wm-vlr-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/block-001-wm-vlr-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-001-wm-vlr-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-001-wm-vlr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-001-wm-vlr-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-001-wm-vlr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1176] [WPT print-reftest] css/css-break/block-001-wm-vrl-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/block-001-wm-vrl-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-001-wm-vrl-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-001-wm-vrl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-001-wm-vrl-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-001-wm-vrl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1177] [WPT print-reftest] css/css-break/block-002-wm-vlr-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/block-002-wm-vlr-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-002-wm-vlr-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-002-wm-vlr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-002-wm-vlr-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-002-wm-vlr-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1178] [WPT print-reftest] css/css-break/block-002-wm-vrl-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/block-002-wm-vrl-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-002-wm-vrl-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/block-002-wm-vrl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-002-wm-vrl-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/block-002-wm-vrl-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1180] [WPT print-reftest] css/css-break/break-inside-avoid-multicol-001-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/break-inside-avoid-multicol-001-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-inside-avoid-multicol-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.2, diffPixels=27648
  v2.47.2 page 2: diffRatio=0.2, diffPixels=27648
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-inside-avoid-multicol-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1181] [WPT print-reftest] css/css-break/break-inside-avoid-multicol-iframe-crash-print.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.0025642126555224794, diffPixels=2150
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/break-inside-avoid-multicol-iframe-crash-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/break-inside-avoid-multicol-iframe-crash-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1183] [WPT print-reftest] css/css-break/firefox-bug-2026295-print.html
  triage: pending
  outcome: expected-change (baseline=PASS, actual=PASS)
  page 1: diffRatio=0.014989313792840242, diffPixels=12568
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/firefox-bug-2026295-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/firefox-bug-2026295-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1184] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.006597222222222222, diffPixels=912
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.15724826388888888, diffPixels=21738
  v2.47.2 page 2: diffRatio=0.17078269675925925, diffPixels=23609
  v2.47.2 page 3: diffRatio=0.21878616898148148, diffPixels=30245
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-063-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1185] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.04884259259259259, diffPixels=6752
  v2.48.0 page 2: diffRatio=0.046238425925925926, diffPixels=6392
  v2.48.0 page 3: diffRatio=0.050130208333333336, diffPixels=6930
  v2.48.0 page 4: diffRatio=0.29737413194444445, diffPixels=41109
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2, 3, 4]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-064-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1186] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3, 4], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-075-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1187] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3, 4, 5], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-076-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1188] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.08663917824074074, diffPixels=11977
  v2.48.0 page 2: diffRatio=0.2029441550925926, diffPixels=28055
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.08663917824074074, diffPixels=11977
  v2.47.2 page 2: diffRatio=0.2029441550925926, diffPixels=28055
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-080-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1189] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-081a-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1190] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-081b-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1191] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-081c-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1192] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-081d-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-081-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1193] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-082a-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1194] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-082b-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1195] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-082c-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1196] [WPT print-reftest] css/css-break/flexbox/multi-line-row-flex-fragmentation-082d-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/multi-line-row-flex-fragmentation-082-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1197] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-060-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-060-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-060-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.008333333333333333, diffPixels=1152
  v2.48.0 page 2: diffRatio=0.0988498263888889, diffPixels=13665
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-060-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-060-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.16072048611111112, diffPixels=22218
  v2.47.2 page 2: diffRatio=0.10610532407407407, diffPixels=14668
  v2.47.2 page 3: diffRatio=0.21889467592592593, diffPixels=30260
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-060-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1198] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-065-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-065-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-065-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-065-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-065-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-065-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1199] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-066-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-066-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-066-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-066-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1200] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-068a-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1201] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-068b-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1202] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-068c-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1203] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-068d-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-068-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1204] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-069a-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1205] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-069b-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1206] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-069c-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1207] [WPT print-reftest] css/css-break/flexbox/single-line-column-flex-fragmentation-069d-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-column-flex-fragmentation-069-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1208] [WPT print-reftest] css/css-break/flexbox/single-line-row-flex-fragmentation-042-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-row-flex-fragmentation-042-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-042-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-042-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-042-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-042-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1209] [WPT print-reftest] css/css-break/flexbox/single-line-row-flex-fragmentation-045-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-row-flex-fragmentation-045-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-045-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-045-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-045-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-045-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1210] [WPT print-reftest] css/css-break/flexbox/single-line-row-flex-fragmentation-046-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/flexbox/single-line-row-flex-fragmentation-046-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-046-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-046-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-046-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/flexbox/single-line-row-flex-fragmentation-046-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1211] [WPT print-reftest] css/css-break/float-with-large-margin-bottom-cross-page-001-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/float-with-large-margin-bottom-cross-page-001-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/float-with-large-margin-bottom-cross-page-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.06666666666666667, diffPixels=9216
  v2.48.0 page 2: diffRatio=0.08981481481481482, diffPixels=12416
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/float-with-large-margin-bottom-cross-page-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/float-with-large-margin-bottom-cross-page-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.06666666666666667, diffPixels=9216
  v2.47.2 page 2: diffRatio=0.08981481481481482, diffPixels=12416
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/float-with-large-margin-bottom-cross-page-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1214] [WPT print-reftest] css/css-break/ink-overflow-001-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: about:blank (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/ink-overflow-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=Infinity, diffPixels=Infinity (dimension mismatch)
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=about:blank&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/ink-overflow-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=Infinity, diffPixels=Infinity (dimension mismatch)
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=about:blank&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1215] [WPT print-reftest] css/css-break/overflowed-abs-pos-with-percentage-height-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/overflowed-abs-pos-with-percentage-height-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflowed-abs-pos-with-percentage-height-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflowed-abs-pos-with-percentage-height-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1216] [WPT print-reftest] css/css-break/overflowing-block-002-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/overflowing-block-002-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflowing-block-002-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1], reference=[1, 2]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/overflowing-block-002-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflowing-block-002-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/overflowing-block-002-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1218] [WPT print-reftest] css/css-break/root-margin-001-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/root-margin-001-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/root-margin-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.002697790245019464, diffPixels=2262
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/root-margin-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/root-margin-001-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/root-margin-001-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1220] [WPT print-reftest] css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print.html
  triage: pending
  outcome: changed-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 4: diffRatio=0.00027908174948477213, diffPixels=234
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 4: diffRatio=0.001272565071368598, diffPixels=1067
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/repeated-section/fixedpos-in-footer-forced-break-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1221] [WPT print-reftest] css/css-break/table/table-fragmentation-001a-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-001a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.125, diffPixels=17280
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.125, diffPixels=17280
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1222] [WPT print-reftest] css/css-break/table/table-fragmentation-001b-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-001a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.125, diffPixels=17280
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.125, diffPixels=17280
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1223] [WPT print-reftest] css/css-break/table/table-fragmentation-001c-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-001c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.125, diffPixels=17280
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.125, diffPixels=17280
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1224] [WPT print-reftest] css/css-break/table/table-fragmentation-001d-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-001c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 2: diffRatio=0.125, diffPixels=17280
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 2: diffRatio=0.125, diffPixels=17280
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-001c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1225] [WPT print-reftest] css/css-break/table/table-fragmentation-002a-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-002a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1226] [WPT print-reftest] css/css-break/table/table-fragmentation-002b-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-002a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1227] [WPT print-reftest] css/css-break/table/table-fragmentation-002c-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-002c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1228] [WPT print-reftest] css/css-break/table/table-fragmentation-002d-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-002c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 3: diffRatio=0.1267722800925926, diffPixels=17525
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-002c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1229] [WPT print-reftest] css/css-break/table/table-fragmentation-003a-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-003a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1230] [WPT print-reftest] css/css-break/table/table-fragmentation-003b-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-003a-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003b-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003a-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1231] [WPT print-reftest] css/css-break/table/table-fragmentation-003c-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-003c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1232] [WPT print-reftest] css/css-break/table/table-fragmentation-003d-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-fragmentation-003c-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003d-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-fragmentation-003c-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1235] [WPT print-reftest] css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2, 3, 4], reference=[1, 2, 3]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2, 3, 4], reference=[1, 2, 3]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/table/table-row-group-break-inside-avoid-later-forced-break-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1237] [WPT print-reftest] css/css-break/trailing-margin-before-empty-block-002-print.html
  triage: not-needed
  outcome: improvement (baseline=FAIL, actual=PASS)
  reference: css/css-break/trailing-margin-before-empty-block-002-print-ref.html (==)
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/trailing-margin-before-empty-block-002-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/trailing-margin-before-empty-block-002-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1238] [WPT print-reftest] css/css-break/transform-022-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/transform-022-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-022-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-022-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-022-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-022-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1240] [WPT print-reftest] css/css-break/transform-024-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/transform-024-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-024-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 selected pages: test=[1, 2], reference=[1, 2, 3, 4, 5]
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/transform-024-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-024-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 selected pages: test=[1, 2], reference=[1, 2, 3, 4, 5]
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/transform-024-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [1241] [WPT print-reftest] css/css-break/underflow-from-next-page-print.html
  triage: pending
  outcome: known-fail (baseline=FAIL, actual=FAIL)
  reference: css/css-break/underflow-from-next-page-print-ref.html (==)
  v2.48.0 result: FAIL
  v2.48.0 test: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/underflow-from-next-page-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.48.0 page 1: diffRatio=0.00008467865048469583, diffPixels=71
  v2.48.0 reference render: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/underflow-from-next-page-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 result: FAIL
  v2.47.2 test: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/underflow-from-next-page-print.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2 page 1: diffRatio=0.00008467865048469583, diffPixels=71
  v2.47.2 reference render: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/underflow-from-next-page-print-ref.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

## Errors

- [0482] [WPT reftest] css/css-break/grid/grid-container-fragmentation-007.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-container-fragmentation-007.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-container-fragmentation-007.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-container-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-container-fragmentation-007.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0483] [WPT reftest] css/css-break/grid/grid-container-fragmentation-008.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-container-fragmentation-008.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-container-fragmentation-008.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-container-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-container-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0490] [WPT reftest] css/css-break/grid/grid-item-009.html
  triage: pending
  side: v2.48.0
  timeout: false
  error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-009.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-009.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0492] [WPT reftest] css/css-break/grid/grid-item-fragmentation-002.html
  triage: pending
  side: v2.48.0
  timeout: false
  error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-002.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-002.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0493] [WPT reftest] css/css-break/grid/grid-item-fragmentation-003.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-003.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-003.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-003.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0495] [WPT reftest] css/css-break/grid/grid-item-fragmentation-005.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-005.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-005.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-005.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0498] [WPT reftest] css/css-break/grid/grid-item-fragmentation-008.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-008.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-008.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-008.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0501] [WPT reftest] css/css-break/grid/grid-item-fragmentation-011.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-011.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-011.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0504] [WPT reftest] css/css-break/grid/grid-item-fragmentation-014.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-014.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-014.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-014.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0505] [WPT reftest] css/css-break/grid/grid-item-fragmentation-015.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-015.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-015.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-015.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0508] [WPT reftest] css/css-break/grid/grid-item-fragmentation-018.html
  triage: pending
  side: v2.48.0
  timeout: false
  error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-018.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-018.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0510] [WPT reftest] css/css-break/grid/grid-item-fragmentation-020.html
  triage: pending
  side: v2.48.0
  timeout: false
  error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-020.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-020.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0513] [WPT reftest] css/css-break/grid/grid-item-fragmentation-023.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-023.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-item-fragmentation-023.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-item-fragmentation-023.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0648] [WPT reftest] css/css-break/grid/grid-lanes/column-single-lane-fragmentation-011.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-011.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-011.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-single-lane-fragmentation-011.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

- [0650] [WPT reftest] css/css-break/grid/grid-lanes/column-subgrid-fragmentation-001.html
  triage: pending
  side: v2.48.0, v2.47.2
  v2.48.0 timeout: false
  v2.48.0 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-lanes/column-subgrid-fragmentation-001.html (429)
  v2.47.2 timeout: false
  v2.47.2 error: Error: Viewer error: Error: Failed to fetch a source document from https://raw.githack.com/web-platform-tests/wpt/master/css/css-break/grid/grid-lanes/column-subgrid-fragmentation-001.html (429)
  v2.48.0: https://vivliostyle.github.io/viewer/v2.48.0/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-subgrid-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false
  v2.47.2: https://vivliostyle.github.io/viewer/v2.47.2/#src=https://wpt.live/css/css-break/grid/grid-lanes/column-subgrid-fragmentation-001.html&pixelRatio=0&bookMode=false&userStyle=data:,body{margin:8px}&zoom=1&spread=false

