# @thednp/bezier-easing

## Overview

🍬 A TypeScript based cubic-bezier easing function factory for KUTE.js and other animation engines, based on UnitBezier by Apple.

- Published on GitHub: yes (has .git)
- Default branch: `master`
- Entries:
  - `src/index.ts` → `dist/index.mjs` (ESM), `dist/index.d.mts`: default-exported `BezierEasing` factory, named `version` and `BezierEasingFunction` type.
  - `src/presets.ts` → `dist/presets.mjs` (ESM), `dist/presets.d.mts`: ready-made presets for the `./presets` subpath export.
  - `src/index-iife.ts` → `dist/index.js` (IIFE, minified): self-contained browser bundle exposing the callable `BezierEasing` global with `BezierEasing.version`.
- ESM-only: no CJS build or `require` export (plus the IIFE browser bundle).

## Project Map

- `src/index.ts`: `BezierEasing` factory (default export; no `new`), `BezierEasingFunction` interface, name-keyed function cache, named `version` re-export.
- `src/index-iife.ts`: IIFE entry; attaches `version` to the factory and default-exports it so the browser global is callable.
- `src/presets.ts`: 29 preset easing functions (`linear`, `ease`, `easeIn/Out/InOut` and the `bezier*` families), created at module load and registered in the shared factory cache.
- `src/version.ts`: package version re-export.
- `bench/index.ts`: v1 (class, `bench/fixture/v1/index.mjs`) vs v2 (function, `dist/index.mjs`) benchmark. Options: `--update-readme` rewrites the README block between `<!-- BENCH:START -->` and `<!-- BENCH:END -->`, plus `--json`, `--runs`, `--samples`, `--help`. Requires `vp pack` first; bench is lint-ignored but format-checked.
- `test/index.spec.ts`: happy-dom tests (animation-engine fixture drives a rAF ticker; assertions via `@testing-library/dom` + `waitFor`), cache, naming, bisection fallback and `version`.
- `test/presets.spec.ts`: preset names, boundary values (`0` → `0`, `1` → `1`), and shared factory cache with the main entry.
- `vite.config.ts`: Vite+ build, check, test, and staged-file configuration (single config; no separate vitest/tsdown config). ESM pack has two entries (`index`, `presets`) with code splitting; coverage thresholds are 100%.
- `dist/`: generated bundles; never edit by hand.

## Commands

| Task                       | Command                                 |
| -------------------------- | --------------------------------------- |
| Install deps               | `vp install`                            |
| Format + lint + type check | `vp check`                              |
| Auto-fix                   | `vp check --fix`                        |
| Build                      | `vp pack`                               |
| Test                       | `vp test`                               |
| Benchmark                  | `vp run bench` / `vpx ./bench/index.ts` |
| Benchmark + README update  | `vpx ./bench/index.ts --update-readme`  |

## Testing

Tests run in happy-dom (`environment: "happy-dom"` in `vite.config.ts`) with
Istanbul coverage of `src/` maintained at 100% (thresholds enforce 100%
statements, branches, functions, and lines). The animation fixture in
`test/fixtures/basic-animation-engine.ts` drives `requestAnimationFrame`;
keep timing-sensitive assertions on `waitFor` of final styles rather than
fixed sleeps. Coverage directives in `src/` are stripped from `dist/` by the
local `stripCoverageDirectives` plugin in `vite.config.ts` — do not add
`vite-plugin-strip-comments`.

## Conventions

- Import test APIs from `vite-plus/test`. Vitest and coverage are provided by Vite+; do not add direct `@vitest/ui`, `vite`, `vite-plugin-dts`, or `vite-plugin-strip-comments` dependencies.
- Keep relative source imports with their `.ts` extensions.
- Do not reintroduce Deno tooling (`deno fmt`/`deno lint`, `denoland/setup-deno`).
- Preserve the public API and package exports unless a change is explicitly approved.
- Keep the README benchmark markers (`<!-- BENCH:START -->` / `<!-- BENCH:END -->`) when editing docs; regenerate with `vpx ./bench/index.ts --update-readme` after `vp pack`.
- The presets entry shares the factory cache with the main entry (same chunk); keep both in one ESM pack with code splitting so preset names resolve to the same cached functions.

## Publish Check

- [ ] No `istanbul ignore` comments in `dist/` (stripCoverageDirectives plugin in `vite.config.ts` handles build-time stripping).
- [ ] `vp check`, `vp pack`, `vp test` pass (100% coverage thresholds). Run `vpx ./bench/index.ts --update-readme` if the benchmark section should reflect the release build.
- [ ] Version bumped in `package.json` and `CHANGELOG.md` updated.
- [ ] CI uses `voidzero-dev/setup-vp` with `vp check` / `vp pack` / `vp test`; no Deno steps.
- [ ] Install docs list, in order: `npm install`, `pnpm add`, `bun add`, `vp add`.
- [ ] Banner only on the IIFE bundle in `vite.config.ts` `pack` options.
