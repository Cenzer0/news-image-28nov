# news-image-28nov

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Cenzer0/news-image-28nov/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Cenzer0/news-image-28nov/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

# The World Today — Saturday 28 November 2026

A newspaper front page that sums up the world's news of Saturday 28 November
2026 in one image, built for the make.fun competition `news-image-20261128`.

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`). The image is a 1024×1024
front page drawn with PIL and DejaVu fonts: a lead story plus six panels and
five briefs, twelve stories across six continents. No network, no randomness:
every run writes byte-identical output.

## The stories

1. **Afghanistan (lead)** — Blast beside a school in Kunar kills 10 pupils
   and wounds 110; officials blame negligence at the explosives depot.
2. **Ukraine war** — Russia claims a record 1,246 Ukrainian drones downed
   overnight; Kyiv proposes a Black Sea ceasefire for food exports.
3. **Red Sea** — Saudi air defences intercept a Houthi cruise missile aimed
   at Riyadh, the third weapon fired at the kingdom in 72 hours.
4. **Taiwan** — Voters decide local races and a nuclear-power referendum as
   China sends 33 warplanes and eight warships around the island.
5. **Australia** — Conservatives win a landslide in Victoria's state
   election, ending 12 years of Labor government.
6. **Myanmar** — Military airstrikes kill dozens, including about 20 people
   at a wedding venue.
7. **Kenya** — Doomsday pastor Paul Mackenzie is convicted of the
   manslaughter of 123 followers he told to fast to death.

Also in the footer: Spain's snap election, Germany's record €556bn budget,
two MSF staff killed in Gaza, the EU budget deadlock, and Uganda's first
mRNA Ebola vaccine trial.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=7gqwf76w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>
