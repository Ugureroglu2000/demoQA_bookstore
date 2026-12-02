import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import dotenv from "dotenv";

dotenv.config();

const testDir = defineBddConfig({
  features: "features/**/*.feature",
  steps: "tests/steps/**/*.ts",
});

export default defineConfig({
  testDir,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: true,
  retries: Number(process.env.PLAYWRIGHT_RETRIES ?? "2"),
  workers: Number(process.env.PLAYWRIGHT_WORKERS ?? "2"),
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["allure-playwright", { resultsDir: "allure-results" }],
  ],
  use: {
    baseURL: process.env.DEMOQA_UI_URL ?? "https://demoqa.com/books",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "chromium", testIgnore: "**/authentication.feature.spec.js", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", testIgnore: "**/authentication.feature.spec.js", use: { ...devices["Desktop Firefox"] } },
    { name: "mobile-chromium", testIgnore: "**/authentication.feature.spec.js", use: { ...devices["Pixel 5"] } },
    { name: "auth-chromium", testMatch: "**/authentication.feature.spec.js", use: { ...devices["Desktop Chrome"], trace: "off", screenshot: "off", video: "off" } },
    { name: "auth-firefox", testMatch: "**/authentication.feature.spec.js", use: { ...devices["Desktop Firefox"], trace: "off", screenshot: "off", video: "off" } },
    { name: "auth-mobile-chromium", testMatch: "**/authentication.feature.spec.js", use: { ...devices["Pixel 5"], trace: "off", screenshot: "off", video: "off" } },
  ],
});
