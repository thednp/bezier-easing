# @thednp/bezier-easing

## Overview

🍬 A Typescript based cubic-bezier easing functions factory for KUTE.js based on UnitBezier

- Published on GitHub: yes (has .git)
- Default branch: `master`
- Entry: `src/index.ts` → `dist/index.js` (UMD browser bundle), `dist/index.mjs` (ESM), `dist/index.d.mts`. ESM-only: no CJS build or `require` export.

## Project Map

- `src/easing-function.ts`: `BezierEasingFunction` interface (callable + curve sampling surface).
- `src/index.ts`: `CubicBezier` class/factory (default export; `static version` from `src/version.ts`).
- `src/version.ts`: package version re-export.
- `test/index.spec.ts`: happy-dom tests (animation-engine fixture drives a rAF ticker; assertions via `@testing-library/dom` + `waitFor`).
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

## Testing

Tests run in happy-dom (`environment: "happy-dom"` in `vite.config.ts`) with
Istanbul coverage of `src/` (maintained at 100%). The animation fixture in
`test/fixtures/basic-animation-engine.ts` drives `requestAnimationFrame`;
keep timing-sensitive assertions on `waitFor` of final styles rather than
fixed sleeps. Coverage directives in `src/` are stripped from `dist/` by the
local `stripCoverageDirectives` plugin in `vite.config.ts` — do not add
`vite-plugin-strip-comments`.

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
