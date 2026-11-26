# best-household-budget-site-20261126-1457-v2

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zetinhere/best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zetinhere/best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Pocket Jars** is a household budget site built on the jar method: payday fills one jar per job — rent, groceries, fun, savings — and you spend only from the jar it belongs to. For the Okafor family — two incomes, two kids, one cat, and $5,850 a month to give a job to. It runs entirely offline in a browser, on a desktop and on a phone, from plain static files: no build step, no libraries, no network requests, nothing leaves the browser.

## What it does

- **My Jars** — the month at a glance: pay in, jarred, spent and still in the jars, a donut of where the pay goes, and fourteen glass jars you can see through, each with its fill level, balance and status (On track, Nearly empty, Empty, Untouched).
- **Payday** — fill the jars: every income line, a fill amount for every jar, live "jarred" and "not yet jarred" totals as you type, and the payday rules the Okafors keep (rent first, fun last).
- **Spend Log** — log a spend from any jar and it deducts at once; filter the log by jar; 44 example transactions, every one adding up to its jar's spent figure.
- **Move Money** — pour money from one jar into another, on purpose and written down (the Fun Jar's $26 top-up from the Buffer Jar is in the log). A jar can only pour out what it holds, and the Rent Jar is never a source.
- **Jar pages** — one page per jar: a big jar with its liquid level, filled / spent / left, a daily pace line for the days left in the month, its own spends and moves, and a verdict on how it is doing.
- **Month Review** — planned against spent for every jar, the month in numbers, four wins, and four specific changes for December written from the family's own figures.
- **How Jars Work** — the six rules of the method, how to start your own jars, and the questions people ask.

Every figure is real and consistent: the 44 transactions add up to each jar's spent total, the fills add up to the $5,550 jarred, and the review page's bars match the jars. Changes save to localStorage and the example household resets from the footer.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — no build step, no install.

## Layout

- `app/index.html` — shell, navigation, mount point
- `app/style.css` — warm paper, terracotta ink, Georgia display type; responsive down to a phone
- `app/main.js` — hash router (`#/`, `#/payday`, `#/spend`, `#/spend/<jar>`, `#/move`, `#/jar/<id>`, `#/review`, `#/guide`)
- `app/data.js` — the Okafor family's example household: 14 jars, 45 transactions, one move, the six jar rules (November 2026)
- `app/store.js` — state, localStorage persistence, money/date formatting, and the actions (spend, move, payday)
- `app/jars.js` — the jar drawings (inline SVG, liquid level from the figures) and jar status words
- `app/charts.js` — SVG donut of where the pay goes, planned-vs-spent bars
- `app/views.js` — the seven page renderers
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged
- `screenshots/` — four real renders of the site (jars, payday, one jar, phone)

## Verify it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice — the two outputs are byte-identical.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
