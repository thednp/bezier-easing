# BezierEasing

[![Coverage Status](https://coveralls.io/repos/github/thednp/bezier-easing/badge.svg)](https://coveralls.io/github/thednp/bezier-easing)
[![ci](https://github.com/thednp/bezier-easing/actions/workflows/ci.yml/badge.svg)](https://github.com/thednp/bezier-easing/actions/workflows/ci.yml)
[![NPM Version](https://img.shields.io/npm/v/@thednp/bezier-easing.svg)](https://www.npmjs.com/package/@thednp/bezier-easing)

A TypeScript cubic-bezier easing function factory for animation engines such as [KUTE.js](https://github.com/thednp/kute.js), based on UnitBezier by Apple — a piece of code found on [Codepen](https://codepen.io/jwdunn/pen/VJGzNm).

`BezierEasing(x1, y1, x2, y2, functionName?)` returns an easing function `(t: number) => number` with a `name` property, ready to hand to any animation engine.

## Install

```sh
npm install @thednp/bezier-easing
```

```sh
pnpm add @thednp/bezier-easing
```

```sh
bun add @thednp/bezier-easing
```

```sh
vp add @thednp/bezier-easing
```

The package is **ESM-only** — there is no CommonJS build or `require` export. It ships two entry points:

- `@thednp/bezier-easing` — the `BezierEasing` factory, `version`, and the `BezierEasingFunction` type;
- `@thednp/bezier-easing/presets` — ready-made easing presets.

For plain browser-global usage, `dist/index.js` is a self-contained IIFE bundle exposing the callable `BezierEasing` global (with `BezierEasing.version`):

```html
<script src="https://cdn.jsdelivr.net/npm/@thednp/bezier-easing/dist/index.js"></script>
<script>
  const easeOut = BezierEasing(0.215, 0.61, 0.355, 1);
</script>
```

## Usage

```ts
import BezierEasing from "@thednp/bezier-easing";

const easeCubicInOut = BezierEasing(0.645, 0.045, 0.355, 1);

const moveItRight = KUTE.to(someTarget, { translateX: 150 }, { easing: easeCubicInOut });
```

_Note: if you're using KUTE.js, you don't have to install this module, the above is just an example on what it does and how to use it._

By default the easing function gets a name from its parameters, e.g. `cubic-bezier(0.645,0.045,0.355,1)`. Calling the factory with no parameters (or with non-number parameters) returns the `linear` easing.

You can set your own unique name like so:

```ts
const easeCubicOut = BezierEasing(0.645, 0.045, 0.355, 1, "myCubicOut");
```

Functions are cached by name: calling `BezierEasing` again with a name that was already registered returns the cached function. Because the name is the cache key, give different curves different names (or omit the name).

The factory accepts any numeric control points, including overshoot values such as `1.275` or `-0.55` for back easings. As with CSS `cubic-bezier()`, `x1` and `x2` are expected in the `[0, 1]` range for a monotonic curve.

### TypeScript

```ts
import type { BezierEasingFunction } from "@thednp/bezier-easing";
```

`BezierEasingFunction` describes the returned easing function: `(t: number) => number` plus a writable `name: string`. The package version is also available as a named export:

```ts
import { version } from "@thednp/bezier-easing";
```

### Presets

Ready-made curves live under the `@thednp/bezier-easing/presets` entry point:

```ts
import { ease, easeInOut, bezierCubicOut, bezierBackInOut } from "@thednp/bezier-easing/presets";
```

All presets are created once at module load and registered in the shared factory cache under their export name.

| Preset                   | Control points                |
| ------------------------ | ----------------------------- |
| `linear`                 | `(0, 0, 1, 1)`                |
| `ease`                   | `(0.25, 0.1, 0.25, 1)`        |
| `easeIn`                 | `(0.42, 0, 1, 1)`             |
| `easeOut`                | `(0, 0, 0.58, 1)`             |
| `easeInOut`              | `(0.42, 0, 0.58, 1)`          |
| `bezierSinusoidalIn`     | `(0.47, 0, 0.745, 0.715)`     |
| `bezierSinusoidalOut`    | `(0.39, 0.575, 0.565, 1)`     |
| `bezierSinusoidalInOut`  | `(0.445, 0.05, 0.55, 0.95)`   |
| `bezierQuadraticIn`      | `(0.55, 0.085, 0.68, 0.53)`   |
| `bezierQuadraticOut`     | `(0.25, 0.46, 0.45, 0.94)`    |
| `bezierQuadraticInOut`   | `(0.455, 0.03, 0.515, 0.955)` |
| `bezierCubicIn`          | `(0.55, 0.055, 0.675, 0.19)`  |
| `bezierCubicOut`         | `(0.215, 0.61, 0.355, 1)`     |
| `bezierCubicInOut`       | `(0.645, 0.045, 0.355, 1)`    |
| `bezierQuarticIn`        | `(0.895, 0.03, 0.685, 0.22)`  |
| `bezierQuarticOut`       | `(0.165, 0.84, 0.44, 1)`      |
| `bezierQuarticInOut`     | `(0.77, 0, 0.175, 1)`         |
| `bezierQuinticIn`        | `(0.755, 0.05, 0.855, 0.06)`  |
| `bezierQuinticOut`       | `(0.23, 1, 0.32, 1)`          |
| `bezierQuinticInOut`     | `(0.86, 0, 0.07, 1)`          |
| `bezierExponentialIn`    | `(0.95, 0.05, 0.795, 0.035)`  |
| `bezierExponentialOut`   | `(0.19, 1, 0.22, 1)`          |
| `bezierExponentialInOut` | `(1, 0, 0, 1)`                |
| `bezierCircularIn`       | `(0.6, 0.04, 0.98, 0.335)`    |
| `bezierCircularOut`      | `(0.075, 0.82, 0.165, 1)`     |
| `bezierCircularInOut`    | `(0.785, 0.135, 0.15, 0.86)`  |
| `bezierBackIn`           | `(0.6, -0.28, 0.735, 0.045)`  |
| `bezierBackOut`          | `(0.175, 0.885, 0.32, 1.275)` |
| `bezierBackInOut`        | `(0.68, -0.55, 0.265, 1.55)`  |

You can use BezierEasing in combination with other libraries like [D3](https://github.com/d3), [Three.js](https://github.com/mrdoob/three.js), [Tween.js](https://github.com/tweenjs/tween.js) and [GSAP](https://greensock.com/gsap/) of course.

## Upgrading from 1.x

- **Call `BezierEasing(...)` without `new`.** The class constructor could only be typed as returning a class instance, so the default export is now a plain factory function whose return type is `BezierEasingFunction`.
- `CubicBezier.version` is now a named export: `import { version } from "@thednp/bezier-easing"`.
- The returned function is now just `(t: number) => number` with a `name` property; the curve coefficients and sampling methods (`cx`, `bx`, `ax`, `sampleCurveX`, `solveCurveX`, …) are no longer exposed.
- The IIFE browser global was renamed from `CubicBezier` to `BezierEasing` and is callable directly: `BezierEasing(0.25, 0.1, 0.25, 1)` (`BezierEasing.version` is available).
- New: `@thednp/bezier-easing/presets` entry point and a name-keyed function cache.

## Benchmarks

The benchmark script compares the v1 class-based easing functions with the 2.0 function factory across a few representative curves. Run the following after `vp pack` to refresh the table with your machine's numbers:

```sh
vpx ./bench/index.ts --update-readme
```

<!-- BENCH:START -->
<!-- Generated by `vpx ./bench/index.ts --update-readme`; do not edit manually. -->

| Easing                                 | v1 (class) ops/sec | v2 (function) ops/sec | Speedup |
| -------------------------------------- | -----------------: | --------------------: | ------: |
| `ease` (0.25, 0.1, 0.25, 1)            |         19,181,809 |            21,929,756 |   1.14x |
| `cubicOut` (0.215, 0.61, 0.355, 1)     |         20,259,080 |            20,847,091 |   1.03x |
| `backInOut` (0.68, -0.55, 0.265, 1.55) |         18,663,183 |            19,376,257 |   1.04x |

_Overall speedup (v2/v1): **1.07x** — Node v26.15.1, median of 5 runs × 1,000,000 samples._
<!-- BENCH:END -->

## Tests & development

This project uses [Vite+](https://viteplus.dev/guide/) (`vp`) for checks, tests, and builds:

```sh
vp install
vp check
vp test
vp pack
```

Coverage is enforced at 100% for statements, branches, functions, and lines.

## License

[MIT License](LICENSE)
