import { spawn } from "node:child_process";

type Options = {
  filter?: string;
  parallel: number;
  count: number;
  browser: "chromium" | "firefox" | "mobile-chromium";
  environment: "local" | "test";
  headless: boolean;
  retries: number;
};

function getValue(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

function positiveInteger(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) throw new Error(`${value} is not a positive integer`);
  return parsed;
}

function nonnegativeInteger(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) throw new Error(`${value} is not a nonnegative integer`);
  return parsed;
}

export function parseOptions(args: string[]): Options {
  if (args.includes("--help") || args.includes("-h")) {
    console.log([
      "Usage: npm run runner -- [options]",
      "--filter <name>       Select tests by name or tag",
      "--parallel <count>    Worker count",
      "--count <count>       Repeat count",
      "--browser <name>      chromium | firefox | mobile-chromium",
      "--environment <name>  local | test",
      "--headed              Run headed",
      "--retries <count>     Nonnegative retry count",
    ].join("\n"));
    process.exitCode = 0;
    return { parallel: 2, count: 1, browser: "chromium", environment: "test", headless: true, retries: 2 };
  }

  const browser = getValue(args, "--browser") ?? "chromium";
  if (!["chromium", "firefox", "mobile-chromium"].includes(browser)) {
    throw new Error(`Unsupported browser: ${browser}`);
  }
  const environment = getValue(args, "--environment") ?? "test";
  if (!["local", "test"].includes(environment)) throw new Error(`Unsupported environment: ${environment}`);

  return {
    filter: getValue(args, "--filter"),
    parallel: positiveInteger(getValue(args, "--parallel"), 2),
    count: positiveInteger(getValue(args, "--count"), 1),
    browser: browser as Options["browser"],
    environment: environment as Options["environment"],
    headless: !args.includes("--headed"),
    retries: nonnegativeInteger(getValue(args, "--retries"), 2),
  };
}

function main(): void {
  const options = parseOptions(process.argv.slice(2));
  if (process.argv.includes("--help") || process.argv.includes("-h")) return;
  const bdd = spawn("npx", ["bddgen"], { stdio: "inherit" });
  bdd.on("exit", (bddCode) => {
    if (bddCode !== 0) {
      process.exitCode = bddCode ?? 1;
      return;
    }
    const playwrightArgs = [
      "playwright",
      "test",
      `--project=${options.browser}`,
      `--project=auth-${options.browser}`,
      `--workers=${options.parallel}`,
      `--repeat-each=${options.count}`,
      `--retries=${options.retries}`,
    ];
    if (options.filter) playwrightArgs.push("--grep", options.filter);
    if (!options.headless) playwrightArgs.push("--headed");
    const env = {
      ...process.env,
      DEMOQA_UI_URL: options.environment === "local" ? "http://localhost" : "https://demoqa.com/books",
      DEMOQA_API_URL: "https://demoqa.com",
      PLAYWRIGHT_WORKERS: String(options.parallel),
      PLAYWRIGHT_RETRIES: String(options.retries),
    };
    const child = spawn("npx", playwrightArgs, { stdio: "inherit", env });
    child.on("exit", (code) => { process.exitCode = code ?? 1; });
  });
}

main();
