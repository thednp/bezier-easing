## CubicBezier

[![Coverage Status](https://coveralls.io/repos/github/thednp/bezier-easing/badge.svg)](https://coveralls.io/github/thednp/bezier-easing)
[![ci](https://github.com/thednp/bezier-easing/actions/workflows/ci.yml/badge.svg)](https://github.com/thednp/bezier-easing/actions/workflows/ci.yml)
[![NPM Version](https://img.shields.io/npm/v/@thednp/bezier-easing.svg)](https://www.npmjs.com/package/@thednp/bezier-easing)

A Typescript sourced cubic-bezier class to create easing functions as used in [KUTE.js](https://github.com/thednp/kute.js). The module is based on UnitBezier by Apple, a piece of code found on [Codepen](https://codepen.io/jwdunn/pen/VJGzNm).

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

The package is **ESM-only** — there is no CommonJS build or `require` export. For plain browser-global usage, `dist/index.js` is a self-contained IIFE bundle exposing the `CubicBezier` global:

```html
<script src="https://cdn.jsdelivr.net/npm/@thednp/bezier-easing/dist/index.js"></script>
```

## Usage

```ts
import CubicBezier from "@thednp/bezier-easing";

const easeCubicInOut = new CubicBezier(0.645, 0.045, 0.355, 1);

const moveItRight = KUTE.to(someTarget, { translateX: 150 }, { easing: easeCubicInOut });
```

_Note: if you're using KUTE.js, you don't have to install this module, the above is just an example on what it does and how to use it._

By default, new easing functions get a name with the parameters. EG: `cubic-bezier(0.645,0.045,0.355,1)`

However, you can set your own unique name like so:

```js
const easeCubicInOut = new CubicBezier(0.645, 0.045, 0.355, 1, "myCubicOut");
```

You can use CubicBezier in combination with other libraries like [D3](https://github.com/d3), [Three.js](https://github.com/mrdoob/three.js), [Tween.js](https://github.com/tweenjs/tween.js) and [GSAP](https://greensock.com/gsap/) of course.

## Tests & development

This project uses [Vite+](https://viteplus.dev/guide/) (`vp`) for checks, tests, and builds:

```sh
vp install
vp check
vp test
vp pack
```

## License

MIT License
