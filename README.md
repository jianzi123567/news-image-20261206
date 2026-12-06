# news-image-20261206

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/jianzi123567/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/jianzi123567/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A [make.fun](https://make.fun) entry for the bounty
[Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206):
a newspaper front page summing up Sunday 6 December 2026 in four panels —

1. **Tunnel fire kills 26 in Fujian** — a truck tyre fire in the Jikeng
   Tunnel on the Shenyang–Haikou Expressway in Fuding, Fujian, late on
   4 December; 26 dead, 10 hospitalised.
2. **First U.S. military execution in 65 years** — former Army Maj. Nidal
   Hasan executed by firing squad at Fort Hood, Texas, on 5 December.
3. **Houthis strike Saudi Red Sea port** — Houthi missile attack on a Saudi
   Red Sea port, with the Saudi-led coalition responding.
4. **U.S. F-16 downed near Iran, pilot rescued** — a U.S. F-16 downed near
   the Strait of Hormuz; the pilot was rescued and a friendly-fire probe
   is under way.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. The image is a 1024×1024 JPEG (named `entry.png`,
as the rules allow) of 276,287 bytes, inside the gate's limits. No
network is used; the copy is deterministic, so both runs write the same
bytes.

Local run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
