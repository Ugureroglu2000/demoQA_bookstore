# DemoQA Bookstore Test Framework

## Overview

This TypeScript framework tests the public DemoQA Book Store UI and REST API with Playwright Test, Playwright-BDD, Page Object Model, API service objects, Allure evidence, and GitHub Actions.

- UI: https://demoqa.com/books
- Swagger/API: https://demoqa.com/swagger
- Desktop: Chromium and Firefox
- Mobile: Playwright emulation only

## Setup

```bash
npm ci
npx playwright install --with-deps chromium firefox
cp .env.example .env
```

Set `DEMOQA_USERNAME` and `DEMOQA_PASSWORD` in `.env` or process environment only. Never commit secret values.
Authenticated scenarios require both variables and fail explicitly if they are missing.
Use a dedicated account; do not share credentials in chat.

The API suite creates and deletes disposable accounts and never modifies the
configured UI account. It requires a reachable DemoQA API and at least two
catalog books. Cleanup failures are reported; interruption can leave an account
behind. Two validation checks currently fail: a missing ISBN returns HTTP 500
rather than 400, and deleting a nonexistent user with an invalid token returns
HTTP 200 rather than 401. These expected statuses need API-owner confirmation;
the latter does not demonstrate an actual deletion.

## Commands

```bash
npm run typecheck
npm run lint
npm test
npm run test:ui
npm run test:api
npm run report
npm run runner -- --help
```

## Running Playwright directly

Run commands from the project root. UI tests are generated from the feature
files, so regenerate them after changing features or step definitions before
using `npx playwright test` directly.

### UI tests

```bash
npm run bdd:generate

# All UI projects: Chromium, Firefox, mobile Chromium, and their auth projects
npx playwright test

# Public and authentication tests in Chromium
npx playwright test --project=chromium --project=auth-chromium

# Public tests in Firefox or mobile Chromium
npx playwright test --project=firefox
npx playwright test --project=mobile-chromium
```

`npm run test:ui` also generates the tests and runs both Chromium projects.
Use `auth-firefox` or `auth-mobile-chromium` to select the corresponding
authentication tests. Tests that sign in require the credentials described
in Setup.

### API tests

```bash
npm run test:api
# Equivalent direct command:
npx playwright test -c playwright.api.config.ts
```

Always specify the API config for direct API commands. It uses
`DEMOQA_API_URL` from the process environment, or `https://demoqa.com` by
default; unlike the UI config, it does not load `.env`.

### Filtering tests

Playwright's `--grep` matches a regular expression against test titles and
tags; `--grep-invert` excludes matches. Feature-level tags apply to their
scenarios.

```bash
# UI: select a tag, a scenario name, or a generated feature file
npx playwright test --project=chromium --grep "@P0"
npx playwright test --project=chromium --grep "Catalog loads"
npx playwright test --project=chromium .features-gen/features/catalog.feature.spec.js
npx playwright test --project=chromium --grep-invert "@Regression"

# API: select a file or a test ID
npx playwright test -c playwright.api.config.ts tests/api/catalog.spec.ts
npx playwright test -c playwright.api.config.ts --grep "@API-011"

# Preview selections without running tests
npx playwright test --project=chromium --grep "@P0" --list
npx playwright test -c playwright.api.config.ts --grep "@API-011" --list
```

### Debugging and other options

```bash
# Open Playwright's interactive test UI
npx playwright test --ui --project=chromium
npx playwright test -c playwright.api.config.ts --ui

# Debug a UI scenario with Playwright Inspector
npx playwright test --project=chromium --grep "Catalog loads" --debug

# Debug an API test (no browser is needed for API requests)
npx playwright test -c playwright.api.config.ts --grep "@API-011" --debug

# Watch a UI test in a browser
npx playwright test --project=chromium --grep "Catalog loads" --headed

# Control concurrency, retries, and repetition
npx playwright test --project=chromium --workers=2 --retries=0 --repeat-each=2
npx playwright test -c playwright.api.config.ts --workers=1 --retries=0

# Open the UI HTML report or inspect an existing trace
npx playwright show-report
npx playwright show-trace path/to/trace.zip

# List all available CLI options
npx playwright test --help
```

`--debug` enables Inspector, headed mode, one worker, and an unlimited test
timeout. Both configurations default to two workers and two retries unless
overridden. UI authentication projects intentionally disable trace,
screenshots, and video; avoid overriding this protection because recordings
can expose credentials and account data. The API configuration does not
produce the HTML report.

## Runner

```bash
npm run runner -- --browser chromium --environment test --parallel 2 --count 1 --retries 2 --filter "@P0"
```

Runner options:
- `--filter <name-or-tag>` maps to Playwright grep.
- `--parallel <positive integer>` sets worker count.
- `--count <positive integer>` repeats each selected test.
- `--browser chromium|firefox|mobile-chromium`.
- `--environment local|test`.
- `--headed` runs headed; default is headless.
- `--retries <nonnegative integer>` sets retries; default is 2.

Each selected browser runs its public and corresponding `auth-` project. For
example, native Playwright commands can select `--project=chromium` and
`--project=auth-chromium` separately.

## Architecture

The framework has two independent test paths: browser-based UI scenarios and
HTTP API tests. Both use Playwright Test, but have different configurations
and test directories.

### Project structure

```text
features/                    UI scenarios written in Gherkin, with tags
tests/
  steps/                     Given/When/Then implementations for UI scenarios
  api/
    catalog.spec.ts          Public catalog and credential API checks
    swagger.spec.ts          Account and book API checks
    fixtures.ts              API client, disposable account, and catalog data
src/
  pages/                     Page objects: Books, BookDetail, Login, Profile
  api/BookStoreClient.ts     HTTP operations for account and book endpoints
scripts/run-tests.ts         Optional UI runner and CLI option mapping
playwright.config.ts         UI/BDD configuration and browser projects
playwright.api.config.ts     API configuration and api project
package.json                 Dependencies and npm commands
.github/workflows/           GitHub Actions workflow
docs/                        Test plan, strategy, and coverage documents
```

`.features-gen/` contains generated Playwright tests; regenerate it with
`npm run bdd:generate` rather than editing those files directly.
`test-results/`, `playwright-report/`, and `allure-results/` contain run
outputs, not test source.

### UI execution flow

```text
features/*.feature -> bddgen -> .features-gen/ -> Playwright UI project
                                                  |
                              tests/steps/ <- scenario steps
                                   |
                              src/pages/ -> browser -> DemoQA UI
```

1. A feature file describes behavior as Gherkin scenarios and tags such as
   `@P0` and `@Smoke`. Playwright-BDD reads the features and step definitions
   configured in `playwright.config.ts` and generates Playwright tests.
2. Playwright runs the generated tests in the selected browser project. Each
   scenario's Given/When/Then text is connected to a matching function in
   `tests/steps/`, which receives Playwright's `page` fixture.
3. Step functions use page objects in `src/pages/` for locators, navigation,
   actions, and assertions. For example, the catalog scenario in
   `features/catalog.feature` calls steps in `tests/steps/catalog.steps.ts`,
   which use `BooksPage` to open the store, search, and check the result.
4. Public and authentication scenarios use separate projects. Each public
   project excludes `authentication.feature`, while its matching `auth-`
   project runs that feature with recordings disabled. Mobile Chromium uses
   device emulation, not a physical device.

To extend UI coverage, add or update a scenario in `features/`, reuse or
implement its steps in `tests/steps/`, and put reusable page interactions
and assertions in the appropriate page object. Regenerate before running
Playwright directly.

### API execution flow

```text
playwright.api.config.ts -> tests/api/*.spec.ts -> BookStoreClient
                                   |                    |
                              fixtures.ts          Playwright request
                                                        |
                                                   DemoQA API
```

API tests are ordinary Playwright tests, not generated from Gherkin. The API
config discovers `tests/api/`, supplies the API base URL, and selects the
`api` project. `BookStoreClient` wraps account and book endpoints using
Playwright's request context; tests assert the returned status and body.

For example, `catalog.spec.ts` constructs the client with the `request`
fixture and checks the public books response. `swagger.spec.ts` imports the
extended test from `fixtures.ts`: its `client` fixture supplies the service
object, `account` creates a disposable user and token and attempts cleanup
after the test, and `catalogIsbns` obtains two distinct catalog ISBNs when
needed. Cleanup errors are reported, and interrupted runs can leave a user
behind. To add an API check, add a test in `tests/api/`, reuse the fixtures
when needed, and add an endpoint method to `BookStoreClient` if necessary.

### Configuration, runner, and CI

- The UI config loads `.env`, defines browser projects and reporters, and
  supplies `DEMOQA_UI_URL`; the API config uses `DEMOQA_API_URL` from the
  process environment. Both allow `PLAYWRIGHT_WORKERS` and
  `PLAYWRIGHT_RETRIES` to override their defaults.
- `npm test` generates and runs all UI projects; `npm run test:ui` runs the
  two Chromium UI projects; `npm run test:api` runs the separate API suite.
  The optional runner generates UI tests and translates its options into
  Playwright arguments; it does not run the API suite.
- The GitHub Actions workflow runs on pull requests and manual dispatch. It
  installs dependencies and browsers, runs typecheck, lint, and `npm test`,
  then uploads UI report and result directories even on failure. It does not
  currently run `npm run test:api`. UI credentials are supplied through
  GitHub secrets.

## Reporting

Public UI failures retain screenshots, traces, and video. Authentication
projects disable these recordings to avoid exposing credentials and account
data; their test status and errors remain in reports. Treat all reports as
potentially sensitive. Allure results are written to `allure-results/`; the
native HTML report is written to `playwright-report/`.

Generate Allure:

```bash
npm run report
npx allure open allure-report
```

## Troubleshooting

- Missing browsers: run `npx playwright install --with-deps chromium firefox`.
- Missing authenticated coverage: export `DEMOQA_USERNAME` and `DEMOQA_PASSWORD` securely.
- Third-party ad failures: ignore network noise that is unrelated to DemoQA application assertions.
- `.env` is ignored and must not be committed.

## Documents

- [Test strategy](docs/TEST_STRATEGY.md)
- [Test plan](docs/TEST_PLAN.md)
- [Bookstore UI coverage](docs/bookstore-ui-coverage.md)
- [Bookstore API coverage](docs/bookstore-api-coverage.md)
