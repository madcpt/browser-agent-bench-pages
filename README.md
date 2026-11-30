# Browser Agent Bench — public scorecard

**English** · [简体中文](README.zh-CN.md)

[Open the live site](https://madcpt.github.io/browser-agent-bench-pages/?lang=en)

A standalone GitHub Pages presentation of the 2026-11-16 and 2026-11-30 benchmark snapshots. Contains page assets, four tool-level aggregates, and generated public task definitions / UI previews. No per-attempt results, raw sessions, credentials or grader implementation are included.

## Latest addition: CloakBrowser (2026-11-30)

CloakBrowser SDK 0.7.3 / browser build 156.0.8078.47.1, through a custom CLI/CDP adapter: 18/18 functional UI passes and 4/4 official Turnstile test-mode passes. All 22 valid tasks used 25,856,325 tokens, 502 model outputs, 480 agent tool calls and 1,570 browser CLI calls. Two quota interruptions consumed another 649,005 tokens and are excluded from scores.

**Protocol caveat:** four tasks (`cap-10-editors`, `combo-4`, `journey-1`, `journey-2`) overlapped browser calls despite the sequential-call instruction. Treat UI grading and protocol compliance separately. Historical tools have not had the same overlap audit. CloakBrowser ran serially on a later date; timings and custom tool stacks are not controlled engine comparisons. Every task has one repetition.

Only reviewed tool-level aggregates are published. The complete evaluation source repository remains private; this public repository contains the scorecard, task definitions and interactive previews, not the full grader or original logs.

## Language selection

Use the language selector in the page header, or share `?lang=en` / `?lang=zh`. The browser remembers the selection. Task deep links (`#task=<id>`), scoring weights, task filters and the selected stage are preserved when switching.

The leaderboard, tool profiles, methodology, task titles and task instructions are bilingual. Original task controls, option values and target strings retain their wording to preserve task semantics; preview notices and instructions follow the selected language.

Page translations live in `i18n.js`; Chinese task translations are in `task-translations.zh.json`. English task instructions are exported from the original manifests.

## Preview

Serve this directory with any static server, for example `python3 -m http.server 4189 --bind 127.0.0.1`, and open the root URL. There are no build dependencies, analytics or external asset requests.

## Publish

GitHub Settings → Pages → Deploy from a branch → `main` / `(root)`. `.nojekyll` makes this a plain static deployment.

## Update

Edit the four explicitly reviewed aggregate records at the start of `app.js` and the snapshot date/conditions in `index.html`. Preserve component-bucket denominators and token categories. Do not copy raw logs or the removed `results/` tree into this repository.

Default quality = singles 40% + combinations 30% + journeys 30%. Token value = quality per weighted token, normalized to the best observed stack = 100. Composite = quality 80% + token value 20%. Turnstile official test modes are separate. These are exploratory, single-repetition scores, not monetary prices or a stable leaderboard.

## Shared task previews

`task-catalog.json` and `demo/assets/` are generated from the original benchmark's task manifests, public stage briefs and React components. They contain no evaluation records or grader implementation. Each task has a deep link at `#task=<id>` and a full preview at `demo/lab.html?task=<id>`.

Regenerate from the local benchmark checkout (with its existing build dependencies installed):

```sh
node scripts/export-tasks.mjs ../browser-agent-bench
```

The exporter records the source commit. It substitutes only a static-preview persistence adapter and asset paths; it does not change the original evaluation code. Public previews store drafts locally, do not grade outcomes, use same-origin iframe presentation, and do not offer Turnstile server verification. `scripts/demo-api.js` is preview infrastructure, not an authoritative grader.
