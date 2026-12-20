import { version } from "./version.ts";

export interface BezierEasingFunction {
  (t: number): number;
  name: string;
}

const BezierEasingCache = new Map<string, BezierEasingFunction>();

/** Solver tolerance for the Newton-Raphson and bisection loops. */
const EPSILON = 1e-6;

/** Maximum Newton-Raphson iterations before falling back to bisection. */
const NEWTON_ITERATIONS = 8;

/**
 * Creates a cubic-bezier easing function for animation engines.
 *
 * The easing function maps progress `t` in the `[0, 1]` range to the curve's
 * Y value; values outside the range clamp to `0` and `1`. Functions are
 * cached by name: a call with an already registered name returns the cached
 * function.
 *
 * @param x1 - first control point horizontal position
 * @param y1 - first control point vertical position
 * @param x2 - second control point horizontal position
 * @param y2 - second control point vertical position
 * @param functionName - optional unique name; defaults to
 *   `cubic-bezier(x1,y1,x2,y2)` when all control points are numbers, or
 *   `"linear"` otherwise
 * @returns the easing function with its `name` property set
 * @see https://github.com/WebKit/WebKit/blob/main/Source/WebCore/platform/graphics/UnitBezier.h
 */
function BezierEasing(
  x1?: number,
  y1?: number,
  x2?: number,
  y2?: number,
  functionName?: string,
): BezierEasingFunction {
  const allNumbers =
    typeof x1 === "number" &&
    typeof y1 === "number" &&
    typeof x2 === "number" &&
    typeof y2 === "number";
  const p1x = x1 || 0;
  const p1y = y1 || 0;
  const p2x = x2 || 1;
  const p2y = y2 || 1;
  const name =
    functionName || (allNumbers ? `cubic-bezier(${p1x},${p1y},${p2x},${p2y})` : "linear");

  const existing = BezierEasingCache.get(name);
  if (existing) return existing;

  // Coefficients of the x(t) and y(t) cubic polynomials.
  // First and last control points are implied to be (0, 0) and (1, 1).
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;

  // The solver and both polynomials live in this single function instead of
  // nested helper closures: closure-context loads per Newton iteration cost
  // ~25% on curves that need several iterations.
  const easingFunction: BezierEasingFunction = (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    let param = t;

    // Newton-Raphson: solve x(param) = t for the curve parameter
    for (let i = 0; i < NEWTON_ITERATIONS; i += 1) {
      const dx = ((ax * param + bx) * param + cx) * param - t;
      if (Math.abs(dx) < EPSILON) {
        return ((ay * param + by) * param + cy) * param;
      }
      const derivative = (3 * ax * param + 2 * bx) * param + cx;
      if (Math.abs(derivative) < EPSILON) break;
      param -= dx / derivative;
    }

    // Bisection fallback for curves Newton-Raphson cannot solve
    let min = 0;
    let max = 1;
    param = t;
    while (min < max) {
      const current = ((ax * param + bx) * param + cx) * param;
      if (Math.abs(current - t) < EPSILON) {
        return ((ay * param + by) * param + cy) * param;
      }
      if (t > current) min = param;
      else max = param;
      param = (max - min) * 0.5 + min;
    }

    // istanbul ignore next @preserve
    return ((ay * param + by) * param + cy) * param;
  };

  Object.defineProperty(easingFunction, "name", { writable: true, value: name });
  BezierEasingCache.set(name, easingFunction);

  return easingFunction;
}

export { BezierEasing as default };
export { version };
