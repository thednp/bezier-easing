import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import BezierEasingV1 from "./fixture/v1/index.mjs";

type Easing = (t: number) => number;

interface BenchCase {
  name: string;
  params: [number, number, number, number];
}

interface BenchResult extends BenchCase {
  /** v1 ops per second (median). */
  v1: number;
  /** v2 ops per second (median). */
  v2: number;
  /** v2 / v1 ratio, above 1 means v2 is faster. */
  speedup: number;
}

interface Options {
  updateReadme: boolean;
  json: boolean;
  runs: number;
  samples: number;
}

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const README_PATH = resolve(ROOT, "README.md");
const DIST_PATH = resolve(ROOT, "dist/index.mjs");
const BENCH_START = "<!-- BENCH:START -->";
const BENCH_END = "<!-- BENCH:END -->";

const DEFAULT_RUNS = 5;
const DEFAULT_SAMPLES = 1_000_000;

const CASES: BenchCase[] = [
  { name: "ease", params: [0.25, 0.1, 0.25, 1] },
  { name: "cubicOut", params: [0.215, 0.61, 0.355, 1] },
  { name: "backInOut", params: [0.68, -0.55, 0.265, 1.55] },
];

const HELP = `Usage: vpx ./bench/index.ts [options]

Compares the v1 class-based easing function (@thednp/bezier-easing 1.x)
with the v2 function factory (dist/index.mjs). Run \`vp pack\` first.

Options:
  --readme      rewrite the benchmark section in README.md
  --json               print the results as JSON instead of a table
  --runs <n>           timed runs per implementation (default: ${DEFAULT_RUNS})
  --samples <n>        samples per run (default: ${DEFAULT_SAMPLES})
  -h, --help           show this help`;

// Keep the sampled values alive so the JIT cannot eliminate the easing math.
let sink = 0;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  console.error();
  console.error(HELP);
  process.exit(1);
}

function parsePositiveInt(flag: string, raw: string | undefined): number {
  const value = Number(raw);
  if (!raw || !Number.isInteger(value) || value <= 0) {
    fail(`${flag} expects a positive integer, received "${raw ?? ""}".`);
  }
  return value;
}

function parseArgs(argv: string[]): Options {
  const options: Options = {
    updateReadme: false,
    json: false,
    runs: DEFAULT_RUNS,
    samples: DEFAULT_SAMPLES,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log(HELP);
      process.exit(0);
    }
    if (arg === "--readme") {
      options.updateReadme = true;
      continue;
    }
    if (arg === "--json") {
      options.json = true;
      continue;
    }
    if (arg === "--runs" || arg === "--samples") {
      const flag = arg;
      i += 1;
      const value = parsePositiveInt(flag, argv[i]);
      if (flag === "--runs") options.runs = value;
      else options.samples = value;
      continue;
    }
    if (arg.startsWith("--runs=") || arg.startsWith("--samples=")) {
      const [flag, raw] = arg.split("=", 2);
      const value = parsePositiveInt(flag, raw);
      if (flag === "--runs") options.runs = value;
      else options.samples = value;
      continue;
    }
    fail(`unknown argument "${arg}".`);
  }

  return options;
}

/** Runs one timed pass over the samples, returning ops per second. */
function timeOnce(ease: Easing, inputs: Float64Array): number {
  const start = performance.now();
  for (let i = 0; i < inputs.length; i += 1) {
    sink += ease(inputs[i]);
  }
  const elapsedSeconds = (performance.now() - start) / 1000;
  return inputs.length / elapsedSeconds;
}

function median(values: number[]): number {
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/**
 * Measures both implementations with warmed-up JIT and interleaved runs,
 * alternating the order so CPU drift affects both sides equally.
 */
function measurePair(
  v1: Easing,
  v2: Easing,
  inputs: Float64Array,
  runs: number,
): { v1: number; v2: number } {
  for (let i = 0; i < inputs.length; i += 1) {
    sink += v1(inputs[i]) + v2(inputs[i]);
  }

  const timingsV1: number[] = [];
  const timingsV2: number[] = [];
  for (let run = 0; run < runs; run += 1) {
    if (run % 2 === 0) {
      timingsV1.push(timeOnce(v1, inputs));
      timingsV2.push(timeOnce(v2, inputs));
    } else {
      timingsV2.push(timeOnce(v2, inputs));
      timingsV1.push(timeOnce(v1, inputs));
    }
  }

  return { v1: median(timingsV1), v2: median(timingsV2) };
}

function geometricMean(values: number[]): number {
  const total = values.reduce((sum, value) => sum + Math.log(value), 0);
  return Math.exp(total / values.length);
}

const formatNumber = (value: number): string => Math.round(value).toLocaleString("en-US");
const formatSpeedup = (value: number): string => `${value.toFixed(2)}x`;

function printTable(results: BenchResult[], options: Options): void {
  const nameWidth = Math.max("Easing".length, ...results.map((result) => result.name.length));
  const rows = results.map((result) => ({
    name: result.name.padEnd(nameWidth),
    v1: formatNumber(result.v1).padStart(12),
    v2: formatNumber(result.v2).padStart(12),
    speedup: formatSpeedup(result.speedup).padStart(9),
  }));

  console.log(
    `BezierEasing benchmark — Node ${process.version}, median of ${options.runs} runs × ${formatNumber(options.samples)} samples`,
  );
  console.log();
  console.log(
    `Easing${" ".repeat(nameWidth - 6)}  ${"v1 ops/sec".padStart(12)}  ${"v2 ops/sec".padStart(12)}  ${"Speedup".padStart(9)}`,
  );
  console.log(`${"-".repeat(nameWidth)}  ${"-".repeat(12)}  ${"-".repeat(12)}  ${"-".repeat(9)}`);
  for (const row of rows) {
    console.log(`${row.name}  ${row.v1}  ${row.v2}  ${row.speedup}`);
  }
  console.log();
  const overall = geometricMean(results.map((result) => result.speedup));
  console.log(`Overall speedup (v2/v1): ${formatSpeedup(overall)}`);
}

/** Formats a markdown table the same way oxfmt does, so README stays clean. */
function formatMarkdownTable(
  headers: string[],
  aligns: Array<"left" | "right">,
  rows: string[][],
): string[] {
  const widths = headers.map((header, column) =>
    Math.max(header.length, ...rows.map((row) => row[column].length)),
  );
  const pad = (value: string, width: number, align: "left" | "right"): string =>
    align === "right" ? value.padStart(width) : value.padEnd(width);

  const headerRow = `| ${headers.map((header, column) => pad(header, widths[column], "left")).join(" | ")} |`;
  const separatorRow = `| ${aligns
    .map((align, column) =>
      align === "right" ? `${"-".repeat(widths[column] - 1)}:` : "-".repeat(widths[column]),
    )
    .join(" | ")} |`;
  const dataRows = rows.map(
    (row) =>
      `| ${row.map((cell, column) => pad(cell, widths[column], aligns[column])).join(" | ")} |`,
  );

  return [headerRow, separatorRow, ...dataRows];
}

function renderReadmeBlock(results: BenchResult[], options: Options): string {
  const overall = geometricMean(results.map((result) => result.speedup));
  const rows = results.map((result) => [
    `\`${result.name}\` (${result.params.join(", ")})`,
    formatNumber(result.v1),
    formatNumber(result.v2),
    formatSpeedup(result.speedup),
  ]);

  return [
    "<!-- Generated by `vpx ./bench/index.ts --update-readme`; do not edit manually. -->",
    "",
    ...formatMarkdownTable(
      ["Easing", "v1 (class) ops/sec", "v2 (function) ops/sec", "Speedup"],
      ["left", "right", "right", "right"],
      rows,
    ),
    "",
    `_Overall speedup (v2/v1): **${formatSpeedup(overall)}** — Node ${process.version}, median of ${options.runs} runs × ${formatNumber(options.samples)} samples._`,
  ].join("\n");
}

function updateReadme(block: string): void {
  const readme = readFileSync(README_PATH, "utf8");
  const start = readme.indexOf(BENCH_START);
  const end = readme.indexOf(BENCH_END, start === -1 ? 0 : start);
  if (start === -1 || end === -1) {
    throw new Error(`README.md is missing the ${BENCH_START} / ${BENCH_END} benchmark markers.`);
  }

  const next = `${readme.slice(0, start)}${BENCH_START}\n${block}\n${BENCH_END}${readme.slice(end + BENCH_END.length)}`;
  writeFileSync(README_PATH, next);
  console.log(`Updated ${README_PATH} with the benchmark results.`);
}

async function benchmark(options: Options): Promise<BenchResult[]> {
  if (!existsSync(DIST_PATH)) {
    fail("dist/index.mjs is missing. Run `vp pack` before benchmarking.");
  }
  const { default: BezierEasingV2 } = await import("../dist/index.mjs");

  // Sample evenly across the middle of the curve so boundary shortcuts
  // (x <= 0 and x >= 1) do not skew the solver measurements.
  const inputs = new Float64Array(options.samples);
  for (let i = 0; i < options.samples; i += 1) {
    inputs[i] = (i + 0.5) / options.samples;
  }

  const results: BenchResult[] = [];
  for (const item of CASES) {
    const v1 = new BezierEasingV1(...item.params) as unknown as Easing;
    const v2: Easing = BezierEasingV2(...item.params);
    const { v1: opsV1, v2: opsV2 } = measurePair(v1, v2, inputs, options.runs);
    results.push({ ...item, v1: opsV1, v2: opsV2, speedup: opsV2 / opsV1 });
  }

  return results;
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  const results = await benchmark(options);

  if (!Number.isFinite(sink)) {
    throw new Error("benchmark accumulator became non-finite");
  }

  if (options.json) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    printTable(results, options);
  }

  if (options.updateReadme) {
    updateReadme(renderReadmeBlock(results, options));
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  fail(message);
});
