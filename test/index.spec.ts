import { expect, it, describe } from "vite-plus/test";
import { getByText, waitFor } from "@testing-library/dom";

import BezierEasing, { version } from "../src/index.ts";
import BezierEasingIife from "../src/index-iife.ts";
import pkg from "../package.json" with { type: "JSON" };
import round4 from "./fixtures/round4.ts";
import Tween from "./fixtures/basic-animation-engine.ts";
import easingParams from "./fixtures/easing-params.ts";

const getExampleDOM = () => {
  // This is just a raw example of setting up some DOM
  // that we can interact with. Swap this with your UI
  // framework of choice 😉
  const div = document.createElement("div");
  div.innerHTML = `<button>Test</button>`;

  // const button = div.querySelector('button')
  return div;
};

describe("BezierEasing Test", () => {
  it("Can do basic function, no parameters => linear", () => {
    const linear = BezierEasing();
    expect(linear.name).to.equal("linear");

    [0, 0.25, 0.5, 0.75, 1].forEach((step) => {
      expect(round4(linear(step))).to.equal(step);
    });
    expect(linear(-1)).to.equal(0);
    expect(linear(2)).to.equal(1);
  });

  it("Can reuse cached function", () => {
    const linear = BezierEasing();
    expect(linear.name).to.equal("linear");

    // cache is keyed by name, so a second call with the same name and a
    // different curve still returns the first function
    const eased = BezierEasing(0.25, 0.1, 0.25, 1, "cachedEase");
    const sameName = BezierEasing(0.9, 0.9, 0.9, 0.9, "cachedEase");
    expect(sameName).to.equal(eased);
    expect(BezierEasing(0.25, 0.1, 0.25, 1, "cachedEase")).to.equal(eased);
  });

  it("Can name a function from its parameters", () => {
    const unnamed = BezierEasing(0.645, 0.045, 0.355, 1);
    expect(unnamed.name).to.equal("cubic-bezier(0.645,0.045,0.355,1)");

    const partial = BezierEasing(0.645);
    expect(partial.name).to.equal("linear");
  });

  it("Falls back to bisection when the derivative vanishes", () => {
    // x2 = 2 makes x(t) non-monotonic with a stationary point at t = 1/√2.
    // Newton starts from t = x, so x = 1/√2 lands on that stationary point,
    // the zero derivative breaks the loop and bisection solves the curve.
    const ease = BezierEasing(1, 0, 2, 1, "vanishingDerivative");
    expect(ease(0)).to.equal(0);
    expect(ease(1)).to.equal(1);
    expect(round4(ease(1 / Math.SQRT2))).to.equal(0.1513);
  });

  it("Exposes the package version", () => {
    expect(version).to.equal(pkg.version);
  });

  it("IIFE entry exports the callable factory with version", () => {
    expect(BezierEasingIife).to.equal(BezierEasing);
    expect(BezierEasingIife.version).to.equal(pkg.version);
    expect(BezierEasingIife(0.25, 0.1, 0.25, 1).name).to.equal("cubic-bezier(0.25,0.1,0.25,1)");
  });

  it("Can do basic function, cubicOut", () => {
    const cubicOut = BezierEasing(...easingParams[3], "cubicOut");
    expect(cubicOut.name).to.equal("cubicOut");

    [0, 0.25, 0.5, 0.75, 1].forEach((step) => {
      const roundedValue = round4(cubicOut(step));
      if ([0, 1].includes(step)) {
        expect(roundedValue).to.equal(step);
      } else {
        expect(roundedValue).to.not.equal(step);
      }
    });
  });

  easingParams.forEach((params, i) => {
    it(`Can do basic animation #${i}`, async () => {
      const container = getExampleDOM();
      const ease = BezierEasing(...params);
      function updateTween(this: Tween, t: number) {
        const { propsEnd, propsStart, element } = this;

        Object.keys(propsEnd).forEach((prop) => {
          const a = propsStart[prop];
          const b = propsEnd[prop];
          Object.assign(element.style, { [prop]: `${a + (b - a) * t}px` });
          // element.style[prop as any] = (a + (b - a) * t) + 'px';
        });
      }
      const btn = getByText(container, "Test");
      new Tween(btn, { left: 0 }, { left: 250 }, 100, ease).onUpdate(updateTween).start();

      await waitFor(() => {
        expect(btn.style.left).to.equal("250px");
      });
    });
  });
});
