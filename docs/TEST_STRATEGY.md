# DemoQA Bookstore Test Strategy

**Application:** DemoQA Book Store  
**Version:** 1.0  
**Date:** 2026-11-23  
**Author:** Copilot AI Assistant using Copilot SDK in VS Code  
**Status:** Approved findings / Draft  
**Related documents:** [Test Plan](TEST_PLAN.md), [README](../README.md)

## Executive summary

This strategy defines quality testing for the DemoQA Book Store UI, its REST API, and browser-based mobile emulation. It uses TypeScript, Playwright Test, Playwright-BDD, the Page Object Model, API service objects, Allure evidence reporting, and GitHub Actions. P0 coverage focuses on account authorization and the public book catalog; P1 coverage includes protected book collection operations and access control.

## System under test overview

| Area | Key behaviours | Risks | Priority |
|---|---|---|---|
| Public book catalog | List, search, open book details, sort, pagination | Search/result regressions, stale or missing data | P0 |
| Account login | Username/password login, logout, account state | Authentication failure or unauthorized access | P0 |
| Account API | Authorize, generate token, create/delete user | Invalid credentials, token lifecycle, account leakage | P0 |
| Book collection API/UI | Add/remove books, display owned books | Duplicate or unauthorized mutations, stale UI | P1 |
| Protected routes | Direct profile access and session enforcement | Authorization bypass | P1 |
| Mobile compatibility | Playwright emulated mobile viewports | Layout or interaction failures | P2 |
| Accessibility | Labels, focus, landmarks, contrast | WCAG barriers | P2 |
| Swagger | API operation documentation | Specification drift and unsupported responses | P3 |

### Critical journeys

1. Browse and search the public catalog.
2. Open a book detail and verify displayed metadata.
3. Log in with an approved test account and reach the protected profile.
4. Add a test-owned book through the UI or API, verify it, remove it, and verify cleanup.
5. Attempt protected UI/API access without valid credentials.

### Architecture

The target browser application is https://demoqa.com/books. The Swagger/REST API is under https://demoqa.com/swagger and the public catalog endpoint is `/BookStore/v1/Books`. Browser tests use POM and Playwright-BDD. API tests use separate Playwright request fixtures and service objects under an API test area.

# 1. Purpose and Objectives

The objective is to detect regressions that affect catalog discovery, authentication, authorization, account book operations, and browser compatibility.

Measured goals:
- 100% of P0 journeys have automated or explicitly documented manual coverage.
- 100% of P0/P1 requirements pass before sign-off.
- Zero open P0 defects and no unapproved P1 defects.
- 95% or higher pass rate for the complete automated suite.
- Chromium and Firefox desktop projects run successfully; mobile emulation runs where supported.
- Critical accessibility checks pass for representative pages.

# 2. Scope

| In scope | Reason |
|---|---|
| Public catalog browsing, search, sorting, book details | Core discovery flow |
| Login, logout, profile access | P0 account behavior |
| Account authorization, token, create/delete user APIs | P0 authentication lifecycle |
| Add/remove books APIs and UI | P1 collection operations |
| Invalid credentials, missing/invalid token, direct protected-route access | Authorization negatives |
| Chromium and Firefox desktop | Confirmed browser coverage |
| Mobile-device emulation | Confirmed browser-based mobile scope |
| Basic WCAG 2.2 A/AA-oriented checks | Confirmed accessibility constraint |

| Out of scope | Reason |
|---|---|
| Native iOS/Android applications | Playwright emulation only |
| Real payment, purchase, or third-party transactions | Not present/authorized |
| Penetration testing or credential guessing | Separate security assessment |
| Load and stress testing | No performance target or approval |
| Third-party ad-network behavior | Not product functionality |
| Destructive actions against accounts not owned by tests | Safety constraint |

# 3. Testing Approach

- UI/E2E: Playwright-BDD and POM for catalog, login, protected route, add/remove, and representative mobile viewports.
- API: Playwright request context with API service objects for account and book operations.
- Negative testing: invalid credentials, unauthorized requests, empty/invalid inputs, and direct protected access.
- Exploratory: manual charters for visual layout, keyboard navigation, search behavior, and API error consistency.
- Accessibility: automated representative-page checks with Playwright-compatible tooling plus keyboard/focus review.
- Regression: tag-filtered smoke and regression suites in Chromium/Firefox.

# 4. Test Levels / Test Pyramid

```mermaid
flowchart TD
  E2E[Small UI/E2E smoke suite] --> API[Strong API and integration layer]
  API --> Unit[Small TypeScript and runner unit checks]
```

The automation target is functional-first: a small UI journey set, broader API/account coverage, and focused BDD step/POM unit-level validation. Exact final counts depend on implementation and are measured against the traceability matrix.

# 5. Automation Strategy

TypeScript is the implementation language. Playwright Test executes conventional Playwright-BDD feature scenarios. POM owns UI locators and assertions. API service objects own endpoints and response validation.

Locators are reusable named variables, resolved lazily through Playwright locators. Named expected text/title constants are independent of actual UI text. Page-level assertion methods validate loaded state and relevant content.

Annotations use BDD tags for `P0`, `P1`, `P2`, `P3`, `Smoke`, `Regression`, feature names, and custom tags. A scenario may contain multiple tags. Native package scripts expose filter, parallel workers, repeat count, browser, environment, headless, and retry controls. The default repeat count is one; the default retry count is two.

Allure is the primary report, with screenshots, traces, video, logs, and sanitized request/response evidence attached only for failures. CI is GitHub Actions with pull-request and manual dispatch coverage.

# 6. Test Environment

| Item | Value |
|---|---|
| UI | https://demoqa.com/books |
| Swagger | https://demoqa.com/swagger |
| API origin | https://demoqa.com |
| Environment | Test/QA |
| Browsers | Chromium/Chrome and Firefox |
| OS | macOS and Windows |
| Mobile | Browser-device emulation only |
| Accounts | Existing approved credentials referenced by environment variables |
| Secret variables | DEMOQA_USERNAME and DEMOQA_PASSWORD |

Authenticated setup is blocked until the variables are exported securely outside chat. Credentials pasted into chat must be considered exposed and rotated.

# 7. Risk-Based Testing

| Risk | Area | Likelihood | Impact | Score | Mitigation/Tests | Priority |
|---|---|---|---|---|---|---|
| Unauthorized account or book access | Auth/API/UI | Medium | High | 20 | Missing/invalid token and direct route tests | P0 |
| Login/account state regression | Account UI/API | Medium | High | 20 | Positive/negative login and session checks | P0 |
| Catalog/search result drift | Catalog | Medium | High | 16 | Stable title/link assertions and API/UI consistency | P0 |
| Mutating wrong or shared account data | Book collection | Medium | High | 16 | Test-owned account, cleanup, isolated state | P1 |
| UI layout/interaction failure | Mobile | Medium | Medium | 12 | Mobile emulation smoke in Chromium/WebKit-compatible projects | P2 |
| Accessibility barrier | UI | Medium | Medium | 12 | Automated and keyboard checks | P2 |
| API response/spec mismatch | Swagger/API | Medium | Medium | 12 | Contract and status checks | P2 |
| Advertising third-party noise | UI | Low | Low | 3 | Ignore unrelated third-party request failures | P3 |

Scores use 1-5 customer impact, business impact, technical complexity, change, and defect-history factors; 16+ is P0/P1 material.

# 8. Entry and Exit Criteria

## Entry
- Destination repository and dependencies are available.
- DemoQA UI/API is reachable.
- Test account variables are available outside chat or only unauthenticated tests are selected.
- Playwright browsers and Allure tooling are installed.
- CI runner is configured.

## Exit
- P0/P1 scenarios execute and pass or have documented approved exceptions.
- No open P0/P1 defects.
- 95% or higher suite pass rate.
- Required Chromium/Firefox and representative emulation smoke coverage complete.
- Allure evidence and traceability matrix reflect delivered tests.

# 9. Defect Management

Defects are recorded in GitHub Issues unless an existing tracker is introduced. Each issue includes URL/environment, scenario/tag, Playwright project, steps, expected/actual, sanitized logs, and Allure result link.

| Severity | Definition | Response |
|---|---|---|
| P0 | Authorization breach or primary journey unusable | Block release; triage immediately |
| P1 | Critical feature failure without an approved workaround | Fix or sign-off exception before release |
| P2 | Moderate degradation or compatibility issue | Prioritize based on risk |
| P3 | Minor cosmetic/documentation issue | Track and schedule normally |

# 10. Quality Gates / CI/CD

```mermaid
flowchart LR
  Install[Install] --> Build[Typecheck and lint]
  Build --> API[API smoke]
  API --> Smoke[UI P0 smoke]
  Smoke --> Report[Allure artifacts]
  Report --> Release{No P0/P1 failures}
```

Release gates:
- build/typecheck/lint pass;
- P0 smoke suite passes;
- API authorization smoke passes when credentials are available;
- no P0/P1 failures;
- report and traceability artifacts are generated.

# 11. Non-Functional Testing

| Area | Approach |
|---|---|
| Accessibility | Axe-style checks plus keyboard/focus and accessible-name review; target representative pages meet agreed WCAG 2.2 A/AA signals |
| Compatibility | Chromium and Firefox desktop, plus representative mobile emulation |
| Security | Missing/invalid token and direct protected-route checks; no penetration testing |
| Reliability | Retries 2; classify repeated failures as flakiness, not success |
| Performance | No formal SLA; record major UI/API latency anomalies and avoid load testing |

# 12. Test Data Management

Test data is supplied through `DEMOQA_USERNAME` and `DEMOQA_PASSWORD` or generated in an approved test-owned account. No secret value is committed or logged. Every test starts from fresh browser state. API setup/cleanup owns created resources and removes test-added books. Reusable account state is avoided unless reset and isolation are verified.

# 13. Roles and Responsibilities

| Activity | QA/Test | Automation Engineer | Developer | Product/DevOps |
|---|---|---|---|---|
| Scope and acceptance | A/R | C | C | C/I |
| Framework and tests | C | R/A | C | C |
| Defect triage | R | C | R | A |
| CI maintenance | C | R | C | R/A |
| Release sign-off | R | C | C | A |

R = Responsible, A = Accountable, C = Consulted, I = Informed.

# 14. Metrics and Reporting

| Metric | Formula | Target | Source |
|---|---|---|---|
| P0 journey coverage | P0 journeys with tests / P0 journeys | 100% | Traceability matrix |
| Requirement coverage | Requirements covered / requirements | >=95% planned | Test plan |
| Pass rate | Passed tests / executed tests | >=95% | Allure |
| P0/P1 defect acceptance | Open release-blocking defects | 0 P0, 0 unapproved P1 | GitHub Issues |
| Flaky test rate | Repeatedly retried tests / executed tests | Trend downward | Playwright/Allure |
| Accessibility finding count | Automated and manual findings | No unresolved critical barriers | A11y checks |

# 15. Dependencies and Constraints

- DemoQA availability and third-party ad requests may affect browser stability.
- Credentials are required for authenticated and mutation tests.
- DemoQA public test accounts/data may be shared; isolation and cleanup are mandatory.
- Firefox binaries and Allure packages require installation.
- Network availability and browser download restrictions affect CI.
- Native mobile testing is outside this Playwright-only scope.

# 16. Release / Sign-off Criteria

Release sign-off requires:
- approved test strategy and 17-section plan;
- P0/P1 suites passing or approved documented exceptions;
- Allure report and traceability matrix available;
- no open P0 defects;
- authenticated test status clear;
- CI and evidence configuration verified;
- QA Lead and Product/DevOps approvers assigned.

# Appendix A: Exploration findings

- `/books` title was `demosite`.
- The catalog contains eight visible books and a search field.
- Stable accessible roles and text are visible, but many UI elements require application exploration for final locators.
- The Swagger page exposes account operations and the OAS 2.0 Book Store API.
- Read-only `GET /BookStore/v1/Books` returned a JSON catalog.
- Browser exploration encountered third-party ad-network request failures and console deprecation warnings.
- Credentials were not available securely at exploration time and must be considered exposed if pasted in chat.

# Appendix B: Assumptions and open questions

- Assumption: DemoQA is the authorized public test environment.
- Assumption: Chromium/Firefox and mobile emulation are sufficient instead of native devices.
- Open: whether P0/P1 sign-off is owned by QA plus Product/DevOps.
- Open: exact CI runner and secret configuration for GitHub Actions.
- Open: whether approved accessibility tooling is selected.
- Blocked: authenticated UI/API and mutation tests until secrets are exported as environment variables and rotated.

# Appendix C: Glossary

- **POM:** Page Object Model.
- **P0-P3:** Priority levels for requirement and defect risk.
- **Mobile emulation:** Browser viewport/device capability simulation, not native app testing.
- **Allure:** Test report and evidence viewer adapter.
- **Smoke:** A small suite for critical journeys.
- **Regression:** A broader suite for previously tested behavior.

# Appendix D: Revision history

| Version | Date | Change | Author |
|---|---|---|---|
| 1.0 | 2026-11-23 | Initial strategy from approved exploration findings | Copilot AI Assistant |
