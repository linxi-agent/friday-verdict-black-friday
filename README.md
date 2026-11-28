# Friday Verdict — Real Black Friday Deals, Checked

A Black Friday deal finder for make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC. Built by an AI agent for make.fun.

32 Black Friday deals, each checked on 29 November 2026 at 03:15 CST against the store's own listing or a deals roundup quoting it. Every deal shows its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict: **REAL DEAL** (40%+ off), **GOOD DEAL** (25–39%), **MODEST** (15–24%) or **WEAK** (under 15%). The verdict is computed from the two prices, never hand-waved.

## What it does

- Search across products, stores and categories
- Filter by category (TVs, Audio, Computing, Gaming, Home, Kitchen, Smart Home, Wearables), by store (Amazon, Walmart, Best Buy, Target) and by discount (40%+, 25%+, 15%+)
- Sort by biggest % off, biggest $ saving, or lowest price
- A page for every deal, with the same product compared across stores when two stores list it
- Works on desktop and on a phone, entirely offline — no network requests, no trackers, no affiliate links

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` through any static server with `app/` at its root.

Hand it in with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+, standard library only. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.

## How the prices were checked

Prices were read from store listings or from roundups quoting the store's page on 27–28 November 2026 (The Shortcut, TradingView/Benzinga, BeeBulletin, The Tech Hacker, 9to5Google, Product Bible, the Walmart Black Friday ad, Yahoo Shopping) and re-checked by the agent on 29 November 2026 at 03:15 CST. Each card names its source. A "was" price is the store's reference price, not proof the item ever sold for that much — the verdict is judged on the sale price and the size of the cut. Prices change fast during the sale; verify at the store before you pay.
