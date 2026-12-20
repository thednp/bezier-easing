import { expect, it, describe } from "vite-plus/test";

import BezierEasing from "../src/index.ts";
import * as Presets from "../src/presets.ts";

describe("BezierEasing Presets Test", () => {
  const entries = Object.entries(Presets);

  it("Exports the expected preset names", () => {
    expect(entries.map(([name]) => name)).to.deep.equal([
      "linear",
      "ease",
      "easeIn",
      "easeOut",
      "easeInOut",
      "bezierSinusoidalIn",
      "bezierSinusoidalOut",
      "bezierSinusoidalInOut",
      "bezierQuadraticIn",
      "bezierQuadraticOut",
      "bezierQuadraticInOut",
      "bezierCubicIn",
      "bezierCubicOut",
      "bezierCubicInOut",
      "bezierQuarticIn",
      "bezierQuarticOut",
      "bezierQuarticInOut",
      "bezierQuinticIn",
      "bezierQuinticOut",
      "bezierQuinticInOut",
      "bezierExponentialIn",
      "bezierExponentialOut",
      "bezierExponentialInOut",
      "bezierCircularIn",
      "bezierCircularOut",
      "bezierCircularInOut",
      "bezierBackIn",
      "bezierBackOut",
      "bezierBackInOut",
    ]);
  });

  entries.forEach(([name, fn]) => {
    it(`Can use ${name}`, () => {
      expect(fn.name).to.eq(name);
      expect(fn(0)).to.eq(0);
      expect(fn(1)).to.eq(1);
    });
  });

  it("Shares the factory cache with the main entry", () => {
    expect(BezierEasing(0, 0, 1, 1, "linear")).to.equal(Presets.linear);
    expect(BezierEasing(0.25, 0.1, 0.25, 1, "ease")).to.equal(Presets.ease);
    expect(BezierEasing(0.42, 0, 0.58, 1, "easeInOut")).to.equal(Presets.easeInOut);
    expect(BezierEasing(0.175, 0.885, 0.32, 1.275, "bezierBackOut")).to.equal(
      Presets.bezierBackOut,
    );
  });
});
