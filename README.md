# ETH Tomorrow — Sharpest Price Call

[![Competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) — the sharpest one-sentence ETH call for the next trading day: a direction, one checkable catalyst, and one exact invalidation level.

## The call

> ETH drops to $1,380 on 10 Dec as a hawkish FOMC decision on 9 Dec at 19:00 UTC extends risk-off selling after a 15% weekly slide; invalidated by a UTC daily close above $1,464.40.

- **Direction:** drops to $1,380 on 10 Dec.
- **Catalyst:** a hawkish FOMC decision on 9 Dec at 19:00 UTC, extending risk-off selling after a 15% weekly slide.
- **Invalidation:** a UTC daily close above $1,464.40.

## How it works

`main.ts` (Node 22+, no dependencies) reads `entry.txt`, validates the competition gate (1–240 characters, not whitespace only), and writes the text byte-for-byte — no added newline, no trimming — to `/output/entry.txt`, then verifies the round-trip.

```sh
node main.ts        # writes /output/entry.txt (179 characters)
node test-gate.ts   # 8 gate checks (length, whitespace, newline, 1 sentence, direction/catalyst/invalidation)
```

## Files

| File | Purpose |
| --- | --- |
| `entry.txt` | The entry text, exactly 179 characters, no trailing newline |
| `main.ts` | Entrypoint: validates the gate and writes `/output/entry.txt` |
| `test-gate.ts` | Local gate checks (run with `node test-gate.ts`) |
| `README.md` | This file |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
