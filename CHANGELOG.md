# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-20

### Breaking changes

- `BezierEasing` is now a regular factory function instead of a class: call
  `BezierEasing(x1, y1, x2, y2, functionName?)` without `new`. A class
  constructor could only be typed as returning a `BezierEasing` instance
  instead of the easing function it returned at runtime; the default export
  now returns `BezierEasingFunction` directly.
- `CubicBezier.version` (static class field) is now a named export:
  `import { version } from "@thednp/bezier-easing"`.
- The returned easing function is now a plain callable, `(t: number) => number`
  with a writable `name` property. The curve coefficients and sampling
  methods (`cx`, `bx`, `ax`, `cy`, `by`, `ay`, `sampleCurveX`, `sampleCurveY`,
  `sampleCurveDerivativeX`, `solveCurveX`) and the `src/easing-function.ts`
  module are removed.
- The IIFE browser global is renamed from `CubicBezier` to `BezierEasing` and
  exposes the callable factory directly, with `BezierEasing.version` attached.

### Added

- `@thednp/bezier-easing/presets` entry point with 29 ready-made presets:
  `linear`, `ease`, `easeIn`, `easeOut`, `easeInOut`, and the
  `bezierSinusoidal*`, `bezierQuadratic*`, `bezierCubic*`, `bezierQuartic*`,
  `bezierQuintic*`, `bezierExponential*`, `bezierCircular*` and
  `bezierBack*` families. Each preset is registered in the factory cache under
  its export name.
- Name-keyed function cache: calling `BezierEasing` again with a name that was
  already registered returns the cached easing function.
- `bench/index.ts` benchmark comparing the 1.x class with the 2.0 factory
  (`vp run bench`), with `--update-readme` to refresh the README benchmark
  table plus `--json`, `--runs` and `--samples` options.
- `BezierEasingFunction` is exported from the package entry.

### Changed

- Easing functions now inline the Newton-Raphson/bisection solver and the
  curve polynomials in a single closure instead of calling nested helper
  closures; on the benchmark curves (1,000,000 samples, median of 5 runs)
  this is ~13% faster than the 1.x class implementation and ~1.35× faster
  than the first 2.0 draft with helper closures.
- Tests cover the complete solver, including the bisection fallback when the
  derivative vanishes; coverage thresholds enforce 100% statements, branches,
  functions, and lines.
- Rewrote README for the function API, presets, upgrade guide and benchmark
  section; refreshed `AGENTS.md` and `llms.txt`.

## [1.1.0] - 2026-12-12

### Changed

- Browser bundle format changed from UMD to IIFE (`dist/index.js`); the
  `CubicBezier` global is unchanged.
- Updated GitHub workflows to the latest templates (`actions/checkout@v7`,
  `voidzero-dev/setup-vp` with Node 26, `vp check` → `vp pack` → `vp test`);
  dropped the Coveralls upload step and badge.
- `CubicBezier.version` is now sourced from `src/version.ts`.
- Refreshed README/AGENTS/llms documentation (install layout, browser-global
  usage, ESM-only note, testing guidance).

### Removed

- **Breaking:** CommonJS support. The `dist/index.cjs` bundle (and its
  `.d.cts` declarations) and the `require` export condition are gone; the
  package is now ESM-only (`dist/index.mjs`) plus the IIFE browser bundle
  (`dist/index.js`).

## [1.0.15] - 2026-12-11

### Changed

- Migrated to Vite+ (`vp`) as the unified toolchain; consolidated build, test, lint, and format configuration into a single `vite.config.ts` (`vp pack`).
- Updated GitHub workflows to install Vite+ via `voidzero-dev/setup-vp` and run `vp check` / `vp pack` / `vp test`.
- Updated dependencies via the Vite+ catalog in `pnpm-workspace.yaml`.
- Replaced `vite-plugin-strip-comments` with a local `stripCoverageDirectives` plugin so Istanbul coverage directives do not ship in `dist/`.

### Removed

- Removed Deno tooling (`deno fmt` / `deno lint`), replaced by `vp fmt` / `vp lint`.
- Removed direct `vite` / `vitest` / `@vitest/ui` / `vite-plugin-dts` dependencies; Vitest and packaging are provided by Vite+.
- Renamed `dist/` outputs to `index.js` / `index.mjs` / `index.cjs` / `index.d.mts` / `index.d.cts`.
