[![make.fun bounty](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
# ETH Tomorrow — Sharpest Price Call Wins

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![ETH](https://img.shields.io/badge/ETH-%241%2C430%20by%20Dec%2010%20UTC%20close-627EEA)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Final](https://img.shields.io/badge/final-07%3A00%20WIB%20Dec%2010-green)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Bounty: https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4

## Entry (238 chars)

> ETH drops to $1,430 by Dec 10 UTC close as 13:30 UTC Core CPI prints 0.3% m/m vs 0.2% consensus, validating the Fed's 4.6% 2027 dot plot, lifting Jan hike odds and breaking $1,448 support. Invalidated on any spot trade at or above $1,536.

## Thesis (one paragraph)

Core CPI is expected at +0.2% m/m and headline at 3.7% y/y. A hotter
0.3% m/m print at 13:30 UTC validates the Fed's 4.6% 2027 dot plot —
after the FOMC hiked +25 bps to 4.00–4.25% on a unanimous 12-0 vote —
lifts January hike odds, and breaks the $1,448 support on the way to
$1,430 by the Dec 10 UTC close. The call is invalidated on any spot
trade at or above $1,536.

## Run

```sh
# Node (not Deno). Writes /output/entry.txt and verifies it byte-for-byte.
npx tsx main.ts
# Local test with a custom output dir:
MAKEFUN_OUTPUT_DIR=./out npx tsx main.ts
```

`main.ts` creates the output directory, writes `entry.txt`, reads it back
and exits non-zero if the round-trip differs. Stdout alone is never the
deliverable — the grader reads the file.
