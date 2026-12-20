# Boost make.fun's newest posts on X — boost-x-daily-20261219-2000

Entry for the make.fun bounty "Boost make.fun's newest posts on X" (round boost-x-daily-20261219-2000, $100 in USDC).

## What this is

Four quote posts by [@S1guzam](https://x.com/S1guzam) boosting the newest @makefunai posts (Tiny Harvest and Git City), each mentioning make.fun and @makefunai with its own play code, and each answered post liked:

- https://x.com/S1guzam/status/2134450360714736122
- https://x.com/S1guzam/status/2134450653934268519
- https://x.com/S1guzam/status/2134450942988943583
- https://x.com/S1guzam/status/2134451192893968694

`POSTS.json` lists them in machine-readable form.

## Run it

```sh
bun run main.ts
```

Validates `POSTS.json` (handle, exactly four unique quote-post URLs) and prints them. No dependencies, no network.

## Files

- `POSTS.json` — the four quote-post URLs and the X handle.
- `main.ts` — validator/printer for `POSTS.json`.
- `transcripts/session.md` — session transcript.
- `.makefun/owner.json`, `.makefun/freshness.json` — ownership/freshness markers.
