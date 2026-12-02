import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/api",
  timeout: 30_000,
  fullyParallel: true,
  retries: Number(process.env.PLAYWRIGHT_RETRIES ?? "2"),
  workers: Number(process.env.PLAYWRIGHT_WORKERS ?? "2"),
  reporter: [
    ["list"],
    ["allure-playwright", { resultsDir: "allure-results" }],
  ],
  use: {
    baseURL: process.env.DEMOQA_API_URL ?? "https://demoqa.com",
  },
  projects: [
    { name: "api", use: { ...devices["Desktop Chrome"] } },
  ],
});
