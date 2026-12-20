declare const version: string;
interface BezierEasingFunction {
  (t: number): number;
  name: string;
}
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
declare function BezierEasing(x1?: number, y1?: number, x2?: number, y2?: number, functionName?: string): BezierEasingFunction;
export { BezierEasingFunction as n, version as r, BezierEasing as t };
//# sourceMappingURL=index-dc847b8f.d.mts.map