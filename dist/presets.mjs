import { t as BezierEasing } from "./src-4911222c.mjs";
// src/presets.ts
const linear = BezierEasing(0, 0, 1, 1, "linear");
const ease = BezierEasing(.25, .1, .25, 1, "ease");
const easeIn = BezierEasing(.42, 0, 1, 1, "easeIn");
const easeOut = BezierEasing(0, 0, .58, 1, "easeOut");
const easeInOut = BezierEasing(.42, 0, .58, 1, "easeInOut");
const bezierSinusoidalIn = BezierEasing(.47, 0, .745, .715, "bezierSinusoidalIn");
const bezierSinusoidalOut = BezierEasing(.39, .575, .565, 1, "bezierSinusoidalOut");
const bezierSinusoidalInOut = BezierEasing(.445, .05, .55, .95, "bezierSinusoidalInOut");
const bezierQuadraticIn = BezierEasing(.55, .085, .68, .53, "bezierQuadraticIn");
const bezierQuadraticOut = BezierEasing(.25, .46, .45, .94, "bezierQuadraticOut");
const bezierQuadraticInOut = BezierEasing(.455, .03, .515, .955, "bezierQuadraticInOut");
const bezierCubicIn = BezierEasing(.55, .055, .675, .19, "bezierCubicIn");
const bezierCubicOut = BezierEasing(.215, .61, .355, 1, "bezierCubicOut");
const bezierCubicInOut = BezierEasing(.645, .045, .355, 1, "bezierCubicInOut");
const bezierQuarticIn = BezierEasing(.895, .03, .685, .22, "bezierQuarticIn");
const bezierQuarticOut = BezierEasing(.165, .84, .44, 1, "bezierQuarticOut");
const bezierQuarticInOut = BezierEasing(.77, 0, .175, 1, "bezierQuarticInOut");
const bezierQuinticIn = BezierEasing(.755, .05, .855, .06, "bezierQuinticIn");
const bezierQuinticOut = BezierEasing(.23, 1, .32, 1, "bezierQuinticOut");
const bezierQuinticInOut = BezierEasing(.86, 0, .07, 1, "bezierQuinticInOut");
const bezierExponentialIn = BezierEasing(.95, .05, .795, .035, "bezierExponentialIn");
const bezierExponentialOut = BezierEasing(.19, 1, .22, 1, "bezierExponentialOut");
const bezierExponentialInOut = BezierEasing(1, 0, 0, 1, "bezierExponentialInOut");
const bezierCircularIn = BezierEasing(.6, .04, .98, .335, "bezierCircularIn");
const bezierCircularOut = BezierEasing(.075, .82, .165, 1, "bezierCircularOut");
const bezierCircularInOut = BezierEasing(.785, .135, .15, .86, "bezierCircularInOut");
const bezierBackIn = BezierEasing(.6, -.28, .735, .045, "bezierBackIn");
const bezierBackOut = BezierEasing(.175, .885, .32, 1.275, "bezierBackOut");
const bezierBackInOut = BezierEasing(.68, -.55, .265, 1.55, "bezierBackInOut");
export { bezierBackIn, bezierBackInOut, bezierBackOut, bezierCircularIn, bezierCircularInOut, bezierCircularOut, bezierCubicIn, bezierCubicInOut, bezierCubicOut, bezierExponentialIn, bezierExponentialInOut, bezierExponentialOut, bezierQuadraticIn, bezierQuadraticInOut, bezierQuadraticOut, bezierQuarticIn, bezierQuarticInOut, bezierQuarticOut, bezierQuinticIn, bezierQuinticInOut, bezierQuinticOut, bezierSinusoidalIn, bezierSinusoidalInOut, bezierSinusoidalOut, ease, easeIn, easeInOut, easeOut, linear };

//# sourceMappingURL=presets.mjs.map