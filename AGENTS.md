# @thednp/bezier-easing

## Overview

🍬 A Typescript based cubic-bezier easing functions factory for KUTE.js based on UnitBezier

- Published on GitHub: yes (has .git)
- Default branch: `master`
- Entry: `src/index.ts` → `dist/index.js` (IIFE/UMD), `dist/index.mjs` (ESM), `dist/index.cjs` (CJS), `dist/index.d.mts` / `dist/index.d.cts`

## Project Map

- `src/easing-function.ts`
- `src/index.ts`
- `vite.config.ts`: Vite+ build, check, test, and staged-file configuration (single config; no separate vitest/tsdown config).
- `dist/`: generated bundles; never edit by hand.

## Commands

| Task                       | Command          |
| -------------------------- | ---------------- |
| Install deps               | `vp install`     |
| Format + lint + type check | `vp check`       |
| Auto-fix                   | `vp check --fix` |
| Build                      | `vp pack`        |
| Test                       | `vp test`        |

## Conventions

- Import test APIs from `vite-plus/test`. Vitest is provided by Vite+; do not add direct `vitest`, `@vitest/ui`, `vite`, `vite-plugin-dts`, or `vite-plugin-strip-comments` dependencies.
- Keep relative source imports with their `.ts` extensions.
- Do not reintroduce Deno tooling (`deno fmt`/`deno lint`, `denoland/setup-deno`).
- Preserve the public API and package exports unless a change is explicitly approved.

## Publish Check

- [ ] No `istanbul ignore` comments in `dist/` (stripCoverageDirectives plugin in `vite.config.ts` handles build-time stripping).
- [ ] `vp check`, `vp pack`, `vp test` pass. Coverage reported by Istanbul.
- [ ] Version bumped in `package.json` and `CHANGELOG.md` updated.
- [ ] CI uses `voidzero-dev/setup-vp` with `vp check` / `vp pack` / `vp test`; no Deno steps.
- [ ] Install docs list, in order: `npm install`, `pnpm add`, `bun add`, `vp add`.
- [ ] Banner only on the IIFE/UMD bundle in `vite.config.ts` `pack` options.
