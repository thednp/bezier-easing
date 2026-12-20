// src/version.ts
const version = "1.1.0";
// src/index.ts
/**
 * Creates cubic-bezier easing functions for animation engines.
 *
 * @see http://svn.webkit.org/repository/webkit/trunk/Source/WebCore/platform/graphics/UnitBezier.h
 *
 * @class
 */
var CubicBezier = class {
  static version = version;
  cx;
  bx;
  ax;
  cy;
  by;
  ay;
  /**
   * @constructor
   * @param x1 - first point horizontal position
   * @param y1 - first point vertical position
   * @param x2 - second point horizontal position
   * @param y2 - second point vertical position
   * @param functionName - an optional function name
   * @returns a new CubicBezier easing function
   */
  constructor(x1, y1, x2, y2, functionName) {
    const p1x = x1 || 0;
    const p1y = y1 || 0;
    const p2x = x2 || 1;
    const p2y = y2 || 1;
    const isNumber = (n) => typeof n === "number";
    const allNumbers = [x1, y1, x2, y2].every(isNumber);
    const name = functionName
      ? functionName
      : allNumbers
        ? `cubic-bezier(${[p1x, p1y, p2x, p2y].join(",")})`
        : "linear";
    this.cx = 3 * p1x;
    this.bx = 3 * (p2x - p1x) - this.cx;
    this.ax = 1 - this.cx - this.bx;
    this.cy = 3 * p1y;
    this.by = 3 * (p2y - p1y) - this.cy;
    this.ay = 1 - this.cy - this.by;
    const BezierEasing = (t) => this.sampleCurveY(this.solveCurveX(t));
    Object.defineProperty(BezierEasing, "name", { writable: true });
    BezierEasing.name = name;
    return BezierEasing;
  }
  /**
   * @param t - progress [0-1]
   * @return - sampled X value
   */
  sampleCurveX(t) {
    return ((this.ax * t + this.bx) * t + this.cx) * t;
  }
  /**
   * @param t - progress [0-1]
   * @return - sampled Y value
   */
  sampleCurveY(t) {
    return ((this.ay * t + this.by) * t + this.cy) * t;
  }
  /**
   * @param t - progress [0-1]
   * @return - sampled curve derivative X value
   */
  sampleCurveDerivativeX(t) {
    return (3 * this.ax * t + 2 * this.bx) * t + this.cx;
  }
  /**
   * @param x - progress [0-1]
   * @return - solved curve X value
   */
  solveCurveX(x) {
    const epsilon = 1e-6;
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t2 = x;
    let x2 = 0;
    let d2 = 0;
    for (let i = 0; i < 8; i += 1) {
      x2 = this.sampleCurveX(t2) - x;
      if (Math.abs(x2) < epsilon) return t2;
      d2 = this.sampleCurveDerivativeX(t2);
      if (Math.abs(d2) < epsilon) break;
      t2 -= x2 / d2;
    }
    let t0 = 0;
    let t1 = 1;
    t2 = x;
    while (t0 < t1) {
      x2 = this.sampleCurveX(t2);
      if (Math.abs(x2 - x) < epsilon) return t2;
      if (x > x2) t0 = t2;
      else t1 = t2;
      t2 = (t1 - t0) * 0.5 + t0;
    }
    return t2;
  }
};
export { CubicBezier as default };

//# sourceMappingURL=index.mjs.map
