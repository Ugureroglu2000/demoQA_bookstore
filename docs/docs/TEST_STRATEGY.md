# Test Strategy: Swag Labs (Saucedemo)

**Document Title**: Test Strategy  
**Application**: Swag Labs (saucedemo)  
**Version**: 1.0  
**Date**: 2026-11-20  
**Author**: Copilot SDK  
**Status**: Draft  
**Related Documents**: EXPLORATION_FINDINGS.md

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Under Test Overview](#system-under-test-overview)
   - [Application Architecture](#application-architecture)
   - [Test Environments](#test-environments)
   - [Feature Inventory](#feature-inventory)
   - [Critical User Journeys](#critical-user-journeys)
3. [Purpose and Objectives](#1-purpose-and-objectives)
   - [Why We Are Testing](#why-we-are-testing)
   - [Measurable Quality Goals](#measurable-quality-goals)
4. [Scope](#2-scope)
   - [In-Scope](#in-scope)
   - [Out-of-Scope](#out-of-scope)
5. [Testing Approach](#3-testing-approach)
   - [Unit and Component Testing](#unit-and-component-testing)
   - [API Testing](#api-testing)
   - [Integration Testing](#integration-testing)
   - [UI/E2E Testing](#uie2e-testing)
   - [Exploratory Testing](#exploratory-testing)
   - [Regression Testing](#regression-testing)
6. [Test Levels / Test Pyramid](#4-test-levels--test-pyramid)
   - [Distribution](#distribution)
7. [Automation Strategy](#5-automation-strategy)
   - [What Will Be Automated](#what-will-be-automated)
   - [What Will Be Manual](#what-will-be-manual)
   - [Tools and Frameworks](#tools-and-frameworks)
   - [Framework Architecture](#framework-architecture)
   - [Locator Strategy](#locator-strategy)
   - [Test Tagging and Filtering](#test-tagging-and-filtering)
   - [CI/CD Integration](#cicd-integration)
8. [Test Environment](#6-test-environment)
   - [Environments](#environments)
   - [Browsers and Devices](#browsers-and-devices)
   - [Operating Systems](#operating-systems)
   - [Test Data](#test-data)
   - [External Services](#external-services)
9. [Risk-Based Testing](#7-risk-based-testing)
   - [Risk Register](#risk-register)
   - [Risk Mitigation Strategy](#risk-mitigation-strategy)
10. [Entry and Exit Criteria](#8-entry-and-exit-criteria)
    - [Entry Criteria](#entry-criteria)
    - [Exit Criteria](#exit-criteria)
11. [Defect Management](#9-defect-management)
    - [How Defects Are Raised](#how-defects-are-raised)
    - [Severity and Priority Definitions](#severity-and-priority-definitions)
    - [Defect Triage](#defect-triage)
    - [Release-Critical Defect Handling](#release-critical-defect-handling)
12. [Quality Gates / CI/CD](#10-quality-gates--cicd)
    - [Pipeline Stages and Gates](#pipeline-stages-and-gates)
    - [Pass Thresholds](#pass-thresholds)
13. [Non-Functional Testing](#11-non-functional-testing)
    - [Performance Testing](#performance-testing)
    - [Security Testing](#security-testing)
    - [Accessibility Testing](#accessibility-testing)
    - [Compatibility Testing](#compatibility-testing)
    - [Reliability and Stability Testing](#reliability-and-stability-testing)
14. [Test Data Management](#12-test-data-management)
    - [Test Data Creation](#test-data-creation)
    - [Data Refresh and Reset](#data-refresh-and-reset)
    - [Sensitive Data Handling](#sensitive-data-handling)
    - [Secret Handling in CI/CD](#secret-handling-in-cicd)
15. [Roles and Responsibilities](#13-roles-and-responsibilities)
    - [RACI Matrix](#raci-matrix)
16. [Metrics and Reporting](#14-metrics-and-reporting)
    - [Key Metrics](#key-metrics)
    - [Reporting](#reporting)
17. [Dependencies and Constraints](#15-dependencies-and-constraints)
18. [Release / Sign-Off Criteria](#16-release--sign-off-criteria)
    - [Evidence Required Before Release](#evidence-required-before-release)
    - [Sign-Off Checklist](#sign-off-checklist)
    - [Sign-Off Process](#sign-off-process)
19. [Appendices](#appendices)
    - [A. Exploration Findings](#a-exploration-findings)
    - [B. Assumptions and Open Questions](#b-assumptions-and-open-questions)
    - [C. Glossary](#c-glossary)
    - [D. Revision History](#d-revision-history)

---

## Executive Summary

This document defines the comprehensive test strategy for Saucedemo, a demo e-commerce web application. The strategy covers functional testing of authentication, product catalog browsing, shopping cart operations, and checkout workflows across six intentionally designed test user types. The approach emphasizes automated testing (80%) of critical journeys with manual testing (20%) for edge cases and exploratory coverage. Testing will execute in GitHub Actions CI/CD across multiple browsers (Chromium, Firefox, WebKit) and mobile viewports, with quality gates at build, unit, integration, and E2E stages.

**Key Objectives**:
- Achieve 100% automation of four critical user journeys
- Maintain 80% overall test automation coverage
- Detect all P0/P1 defects before production release
- Ensure p95 response time < 2 seconds
- Validate basic accessibility compliance (WCAG labels, focus, contrast)
- Support multiple browser and device combinations

---

## System Under Test Overview

### Application Architecture

**Saucedemo** is a lightweight, client-side e-commerce demo application hosted at https://www.saucedemo.com. It serves as a testing sandbox for learning test automation frameworks. The application features:

- **Frontend**: HTML/CSS/JavaScript UI with 6 products, sorting, cart management
- **Authentication**: Session-based login with 6 test user types
- **State Management**: Client-side session and local storage
- **Integrations**: None (no backend API, payment gateway, or email services)

### Test Environments

| Environment | URL | Purpose | Access |
|---|---|---|---|
| QA/Test | https://www.saucedemo.com | Functional testing | Public (demo credentials on login page) |

### Feature Inventory

| Feature Area | Key Features | Status | Risk Priority |
|---|---|---|---|
| **Authentication** | 6 user types (standard, locked_out, problem, performance_glitch, error, visual); login form; logout | Stable | P1 |
| **Product Catalog** | 6 products; sort by name A-Z/Z-A, price low-high/high-low; product images, prices, descriptions | Stable | P1 |
| **Shopping Cart** | Add to cart; remove from cart; cart counter; view cart items; persistence during session | Stable | P1 |
| **Checkout** | 3-step form (billing info, order review, confirmation); calculations (subtotal, tax, total); success message | Stable | P0 |
| **Navigation** | Menu toggle; cart link; logout; page routing | Stable | P2 |
| **Performance** | Page load times; sort operation performance; checkout responsiveness | Variable (performance_glitch_user intentionally slow) | P2 |
| **Accessibility** | Form labels; focus management; color contrast; alt text | Basic coverage | P3 |

### Critical User Journeys

1. **Happy Path - Complete Purchase**: Login → Browse → Add to cart → Checkout → Confirm
2. **Browse and Exit**: Login → Browse → Sort → Logout
3. **Cart Modification**: Login → Add items → View cart → Remove items → Continue shopping
4. **Error Handling**: Login with locked account → See error → Login with valid account

---

## 1. Purpose and Objectives

### Why We Are Testing

Saucedemo is used as a learning and reference application for test automation frameworks. It models real e-commerce workflows (authentication, browsing, checkout) with intentional defects and performance variations that represent common testing scenarios. The strategy ensures that:

- Core user journeys remain stable across browser/device combinations
- Known test user types (locked accounts, error states, performance variations) behave as documented
- Quality gates prevent regression of fixed issues
- Test automation serves as regression suite documentation

### Measurable Quality Goals

| Goal | Target | Measurement |
|---|---|---|
| Critical journey automation | 100% (4 journeys) | Automation coverage report |
| Overall test automation | 80% | Automated / (Automated + Manual) test cases |
| P0/P1 defect escape rate | 0 | Defects reaching production / release |
| p95 response time | < 2 seconds | Load time measurements from performance tests |
| Accessibility compliance | WCAG 2.2 Level A basics | Accessibility audit results |
| Test stability | < 5% flaky tests | Rerun pass rate metric |
| Browser coverage | 3 desktop, 2 mobile | Browsers tested in CI |

---

## 2. Scope

### In-Scope

| Item | Reason |
|---|---|
| **Features** | Login (all 6 user types); Product catalog (sorting, filtering); Shopping cart (add, remove, view); Checkout (3-step form); Logout; Navigation menu |
| **Browsers** | Chromium/Chrome; Firefox; WebKit/Safari |
| **Devices** | Desktop (1920x1080); Mobile viewports (375x667 iPhone, 414x896) |
| **Platforms** | macOS, Linux, Windows (via GitHub Actions) |
| **Testing Types** | Functional (UI/E2E); Performance (p95 response time); Accessibility (WCAG basics); Compatibility (browser/device matrix) |
| **Test Users** | standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user |
| **Environments** | QA only (public demo) |

### Out-of-Scope

| Item | Reason |
|---|---|
| **APIs** | No backend API available; application is client-side |
| **Backend Testing** | No backend services to test |
| **Mobile Native Apps** | Web-based only; no native iOS/Android apps |
| **Payment Processing** | Demo app does not process real payments; checkout ends at confirmation |
| **Data Privacy/GDPR** | Demo app uses no real user data |
| **Load Testing** | No high-volume load scenarios; application designed for single user |
| **Visual Regression** | User decision: not in scope; noted as deferred enhancement |
| **Production Smoke Tests** | Demo app not in production; testing in QA environment only |

---

## 3. Testing Approach

### Unit and Component Testing
Not in scope; application is a monolithic client-side demo with minimal modularity for unit testing.

### API Testing
Out of scope; application has no backend API.

### Integration Testing
Not primary focus; limited integrations in demo application. Tests will verify correct session management and state persistence during user journeys.

### UI/E2E Testing
Primary testing focus. Automated Playwright scripts will execute the four critical user journeys and variations across browser/device matrix.

**Coverage**:
- Login with all 6 user types
- Product catalog browsing and sorting
- Cart operations (add, remove, view)
- Checkout from start to confirmation
- Logout and session clearing
- Negative cases: invalid credentials, empty cart checkout, missing form fields

### Exploratory Testing
Manual exploratory sessions will cover:
- Edge cases not covered by automation
- User experience quality (flow smoothness, button placement, error messages)
- Accessibility spot-checks (focus management, keyboard navigation, screen reader compatibility)
- Cross-browser appearance consistency

**Charter-based exploration**: 2–3 exploratory sessions per release, 60 minutes each, targeting one feature area or user type per session.

### Regression Testing
Automated regression suite (all E2E tests) will run on every commit to main branch and before each release.

---

## 4. Test Levels / Test Pyramid

### Distribution

```
                      △
                    /   \
                  E2E    E2E
                /         \
              /  UI/E2E    \
            /               \
          /    API Tests      \
        /                       \
      / Unit & Component Tests   \
    △                             △
```

**Target Test Counts**:

| Test Level | Count | Purpose | Automation |
|---|---|---|---|
| Unit/Component | 0–5 | Framework setup, test data helpers | 100% |
| API Integration | 0 | N/A (no API in scope) | — |
| UI/E2E | 25–35 | Critical journeys, browser matrix, user types | 100% (Playwright) |
| Exploratory | 2–3 | Manual, charter-based, ad-hoc | Manual |
| **Total Automated** | ~30 | | 100% |

**Rationale**: Application is small and stable; E2E automation provides highest ROI. Minimal unit testing needed for a demo app. Manual exploratory testing adds edge-case coverage.

---

## 5. Automation Strategy

### What Will Be Automated

| Test Case | Why | Tool |
|---|---|---|
| **Login - All 6 User Types** | P1 feature; every user journey starts here; variations must be regression-tested | Playwright + Python + pytest |
| **Product Catalog - Sorting** | P1 feature; sort order is critical (price, name); can be verified deterministically | Playwright |
| **Add/Remove Cart Items** | P1 feature; deterministic verification; high failure impact | Playwright |
| **Checkout End-to-End** | P0 feature; payment/order flow; must not regress | Playwright |
| **Logout** | P1 feature; session management must clear | Playwright |
| **Performance Baseline** | Requirement: p95 < 2 seconds; can be measured in CI | Playwright + timing assertions |
| **Browser Matrix** | Requirement: test across 3 browsers, 2 mobile viewports | Playwright (parallel runs) |

**Total Automated Scenarios**: ~30 cases (see detailed test case table in Appendix)

### What Will Be Manual

| Test Case | Why |
|---|---|
| Exploratory tours (every release) | Discover unexpected issues; assess UX quality |
| Accessibility deep-dive (quarterly) | Full WCAG audit; screen reader testing; keyboard navigation |
| Visual regression (deferred) | User decision: out of scope; can add after first release |
| Performance spike testing | Load beyond single-user scope (future enhancement) |

### Tools and Frameworks

- **Language**: Python 3.9+
- **Test Framework**: pytest (xdist for parallel execution)
- **UI Automation**: Playwright (async API)
- **CI/CD**: GitHub Actions
- **Browsers**: Chromium, Firefox, WebKit
- **Reporting**: pytest-html, JUnit XML (for CI integration)
- **Credentials**: Environment variables (no secrets in code)

### Framework Architecture

**Directory Structure**:
```
Playwright/Saucedemo/
├── tests/
│   ├── e2e/
│   │   ├── test_login.py
│   │   ├── test_checkout.py
│   │   ├── test_cart.py
│   │   ├── test_navigation.py
│   │   └── conftest.py (fixtures, page objects)
│   └── exploratory/
│       └── CHARTERS.md (exploratory test charters)
├── pages/ (page objects)
│   ├── login_page.py
│   ├── inventory_page.py
│   ├── cart_page.py
│   └── checkout_page.py
├── fixtures/
│   └── test_data.py (test user accounts, test products)
├── .github/workflows/
│   ├── ci.yml (run on every PR)
│   └── nightly.yml (extended runs, all browsers)
├── pytest.ini
├── conftest.py (session-level fixtures)
├── README.md
└── docs/
    ├── TEST_STRATEGY.md (this file)
    └── EXPLORATION_FINDINGS.md
```

### Locator Strategy

- **Preferred**: `data-test` attributes where available
- **Secondary**: ARIA roles (`role="button"`, `role="form"`, etc.)
- **Fallback**: Stable class names or CSS selectors
- **Avoid**: Indices, random IDs, generated attributes

**Example**:
```python
# Good
login_button = page.locator('[data-test="login-button"]')
username = page.locator('input[type="text"]')  # or by ARIA role

# Avoid
login_button = page.locator('button:nth-child(3)')
```

### Test Tagging and Filtering

```python
# pytest.mark usage
@pytest.mark.smoke          # Critical journeys; always run
@pytest.mark.regression     # Full regression suite
@pytest.mark.p0             # Highest priority
@pytest.mark.browser[chromium, firefox, webkit]  # Browser variants
@pytest.mark.performance    # Performance assertions
```

**CI Execution**:
- **On every PR**: Smoke tests (critical journeys) on Chromium
- **Before release**: Full regression suite on all browsers and mobile viewports
- **Nightly**: Extended runs with performance profiling

### CI/CD Integration

**GitHub Actions Workflow** (`ci.yml`):
1. Install dependencies (Python, Playwright browsers)
2. Run smoke tests on Chromium (5 min)
3. Report results to PR (pass/fail summary)
4. If PR merges to main: Trigger full regression (15–20 min across all browsers)

**Release Workflow** (`nightly.yml`):
1. Install dependencies
2. Run full regression suite on all browsers (Chromium, Firefox, WebKit)
3. Run performance tests (p95 measurement)
4. Run accessibility checks
5. Generate HTML report and upload as artifact
6. Notify team on Slack/email of results

**Parallel Execution**:
- pytest-xdist: 4 parallel workers per browser
- GitHub Actions matrix: Run 3 browsers in parallel (3 × 4 workers = 12 concurrent tests)
- Expected total time: 15–20 minutes for full suite

**Retries**:
- Flaky tests: Retry once automatically on failure (GitHub Actions `retry-attempts: 2`)
- Manual inspection of persistent failures before release

---

## 6. Test Environment

### Environments

| Environment | URL | Purpose | Credentials | Access |
|---|---|---|---|---|
| QA/Test | https://www.saucedemo.com | Functional testing, automation | 6 test user types (see EXPLORATION_FINDINGS.md) | Public demo |

**Assumption**: Only QA environment is available; production testing is out of scope.

### Browsers and Devices

| Browser | Version | Desktop | Mobile | Purpose |
|---|---|---|---|---|
| Chromium | Latest | 1920×1080 | — | Primary; closest to Chrome |
| Firefox | Latest | 1920×1080 | — | Secondary; rendering engine difference |
| WebKit | Latest | — | 375×667, 414×896 | Mobile Safari equivalent |
| Mobile Chrome | Latest | — | 375×667 (iPhone X), 414×896 (iPhone 12) | Real mobile viewport |

**Browsers Tested in Automation**: Chromium (every PR), Firefox & WebKit (nightly & release)

### Operating Systems

- macOS (CI runner or local development)
- Linux (CI runner via GitHub Actions)
- Windows (documented as supported, tested in CI if runners available)

### Test Data

**Test Users** (public demo credentials, displayed on login page):

| Username | Password | Behavior | Purpose |
|---|---|---|---|
| `standard_user` | `secret_sauce` | Normal workflow | Happy path testing |
| `locked_out_user` | `secret_sauce` | Login blocked (expected error) | Negative testing |
| `problem_user` | `secret_sauce` | UI glitches, rendering issues | Error handling, visual regression |
| `performance_glitch_user` | `secret_sauce` | Slow page loads, delays | Performance testing, timeout handling |
| `error_user` | `secret_sauce` | Error messages on interactions | Error state testing |
| `visual_user` | `secret_sauce` | Visual bugs (intentional) | Visual regression (future) |

**Test Products** (pre-loaded in application):
- Sauce Labs Backpack ($29.99)
- Sauce Labs Bike Light ($9.99)
- Sauce Labs Bolt T-Shirt ($15.99)
- Sauce Labs Fleece Jacket ($49.99)
- Sauce Labs Onesie ($7.99)
- Test.allTheThings() T-Shirt ($15.99)

**Test Data Reset**: N/A — all state is per-session on demo app. Each test run is independent.

### External Services

- **CDN Resources**: Loaded from https://saucedemo.com (non-critical; 401 console errors observed but do not block functionality)

---

## 7. Risk-Based Testing

### Risk Register

| Risk | Area | Likelihood | Impact | Score | Mitigation / Tests | Priority |
|---|---|---|---|---|---|---|
| Login failure (any user type) | Authentication | Low | High | 6 | Automated test for all 6 user types; manual verification per release | P0 |
| Product sort order incorrect | Product Catalog | Low | Medium | 4 | Automated sort tests (all 4 options); verify output order deterministically | P1 |
| Cart item not persisted | Shopping Cart | Low | High | 6 | Automated test: add item, navigate away, return; verify item present | P0 |
| Checkout calculations wrong (subtotal, tax, total) | Checkout | Low | High | 6 | Automated test: verify math for 1-item, 3-item, edge cases; manual review before release | P0 |
| Checkout form validation missing | Checkout | Medium | High | 7 | Automated tests: empty fields, invalid postal code; manual UX review | P0 |
| Session not cleared on logout | Navigation | Low | Medium | 4 | Automated test: logout, then verify cannot access inventory without re-login | P1 |
| Performance degradation (p95 > 2s) | Performance | Medium | Medium | 5 | Automated performance tests in CI; monitor p95 baseline; alert on regression | P1 |
| Cross-browser rendering broken | Compatibility | Low | Medium | 4 | Automated tests on Chromium, Firefox, WebKit; exploratory visual checks | P1 |
| Accessibility non-compliance (labels, focus) | Accessibility | Medium | Low | 3 | Basic automated checks (labels, focus order); quarterly WCAG audit | P2 |
| Memory leak or slowness under repeated actions | Reliability | Low | Medium | 4 | Manual exploratory session (repeated add/remove, sort, page navigation); monitor performance trends | P2 |

### Risk Mitigation Strategy

- **P0 Risks**: Automated regression tests run on every commit; manual verification before release
- **P1 Risks**: Automated tests in nightly suite; exploratory testing per release
- **P2 Risks**: Quarterly accessibility audit; exploratory charters target these areas

---

## 8. Entry and Exit Criteria

### Entry Criteria

Testing may begin when:

- [ ] Code changes are committed to a feature branch
- [ ] GitHub Actions CI passes (builds, linting, if applicable)
- [ ] Test environment (https://www.saucedemo.com) is accessible
- [ ] All 6 test user accounts are available and not locked
- [ ] Automation framework (Playwright, pytest, Python 3.9+) is installed and working
- [ ] Test data setup is complete (test users pre-loaded; no manual data creation needed)

### Exit Criteria

Testing is complete when:

- [ ] All automated smoke tests pass on Chromium
- [ ] All automated regression tests pass on all browsers (Chromium, Firefox, WebKit)
- [ ] Performance tests show p95 response time < 2 seconds
- [ ] Accessibility basic checks pass (labels, contrast, focus)
- [ ] No critical (P0) defects remain open
- [ ] All open P1 defects are documented with workarounds or accepted by Product Owner
- [ ] Exploratory testing (if planned) is complete and findings documented
- [ ] HTML test report is generated and reviewed by QA Lead
- [ ] Sign-off checklist (see Section 16) is completed

---

## 9. Defect Management

### How Defects Are Raised

**Tool**: Jira (issue tracker)  
**Template**:

```
Title: [Component] Short description of issue

Environment: QA (https://www.saucedemo.com)
Test User: [standard_user, locked_out_user, etc.]
Browser: [Chromium, Firefox, WebKit]
Device: [Desktop 1920x1080, Mobile iPhone X]

Steps to Reproduce:
1. 
2. 
3. 

Expected Result:
Actual Result:
Severity: [Critical, Major, Minor, Trivial]
Attachments: [Screenshot, video, error log if applicable]
```

### Severity and Priority Definitions

| Severity | Impact | Example | Priority | SLA |
|---|---|---|---|---|
| **Critical (P0)** | App non-functional; user cannot complete journey | Checkout button doesn't work; login fails for all users | P0 | 1 hour |
| **Major (P1)** | Feature broken or significantly degraded | Sort results incorrect; cart total miscalculated | P1 | 4 hours |
| **Minor (P2)** | Feature works but has cosmetic or minor UX issues | Button text misaligned; console error (non-blocking) | P2 | 24 hours |
| **Trivial (P3)** | Typo, cosmetic issue | Button color slightly off; tooltip text | P3 | No SLA |

### Defect Triage

- **Frequency**: Daily (async Slack/email review) or on-demand before release
- **Triagers**: QA Lead, Developer, Product Owner
- **Actions**: Assign priority, assign owner, link to relevant test case

### Release-Critical Defect Handling

If a P0 or unresolved P1 defect exists before release:
1. Document defect in release notes
2. QA Lead + Product Owner decide: Hold release, release with known issue, or escalate
3. If releasing with known issue: Add mitigating factor to sign-off checklist
4. Add defect to next sprint for fix and re-test

---

## 10. Quality Gates / CI/CD

### Pipeline Stages and Gates

```
Code Commit
    ↓
[Build & Lint]
    ├─ Gate: Build successful
    ├─ Gate: Linting passes
    ↓
[Smoke Tests - Chromium]
    ├─ Gate: 100% pass rate (critical journeys)
    ├─ Gate: No P0 failures
    ↓
[Full Regression - All Browsers] (nightly or on release)
    ├─ Gate: 95%+ pass rate (allow 1 flaky retry)
    ├─ Gate: No P0 failures
    ├─ Gate: Performance p95 < 2 seconds
    ↓
[Release Checklist]
    ├─ Gate: All entry criteria met (Section 8)
    ├─ Gate: Exit criteria met (Section 8)
    ├─ Gate: Sign-off by QA Lead and Product Owner
    ↓
[Merge to Main / Release]
```

### Pass Thresholds

| Stage | Metric | Threshold | Action on Failure |
|---|---|---|---|
| Smoke Tests | Pass Rate | 100% (0 failures) | Block merge to main; require fix and re-test |
| Regression Tests | Pass Rate | ≥95% (allow 1–2 flaky retries) | Manual review; allow merge with QA approval if unrelated to change |
| Regression Tests | P0 Defects | 0 open | Block release |
| Performance Tests | p95 Response Time | < 2 seconds | Block release; investigate regression |
| Performance Tests | p50 Response Time | < 1 second | Recommended (non-blocking warning) |
| Accessibility | Basic Checks | 100% pass | Non-blocking on first release (establish baseline) |

---

## 11. Non-Functional Testing

### Performance Testing

**Requirement**: p95 response time < 2 seconds

**Approach**:
- Measure page load times (navigation, sorting, cart operations) using Playwright's built-in timing
- Extract performance metrics: DOM content loaded, First Contentful Paint, Total time
- Run performance test suite with performance_glitch_user (intentionally slow) to validate it meets expected delays
- Compare performance_glitch_user vs. standard_user to show intentional slowness

**Tool**: Playwright (page.goto() timing, page.evaluate() for performance metrics)

**Test Cases**:
1. Login page load time
2. Product catalog load time
3. Sort operation time (by name, by price)
4. Add to cart operation time
5. Cart page load time
6. Checkout form load time
7. Order confirmation time

**Measurement**:
```python
start = time.time()
page.goto(url, wait_until="networkidle")
load_time = time.time() - start
assert load_time < 2.0, f"Page load took {load_time}s, expected < 2s"
```

**Baselines**:
- standard_user: Expect all operations < 1.5 seconds
- performance_glitch_user: Expect operations 3–5 seconds (intentional; not a failure, validates test user behavior)

### Security Testing

**Scope**: Authentication, session management, input validation

**Approach**:
1. **Authentication**: Test all 6 user types (locked_out_user validates auth denial)
2. **Session Management**: Verify logout clears session; verify cannot access inventory after logout
3. **Input Validation**: Test checkout form with invalid inputs (empty fields, invalid postal codes)
4. **XSS/Injection**: Test product names and descriptions are safely rendered (no raw HTML injection)
5. **HTTPS**: Verify application uses HTTPS (manual check on first test)

**Tests**:
- Login with invalid credentials → Error message
- Login with locked_out_user → Specific error message
- Add item to cart, logout, verify not accessible without re-login
- Checkout form: empty first name → validation error
- Checkout form: empty postal code → validation error

**Tool**: Playwright + pytest + manual HTTPS verification

### Accessibility Testing

**Requirement**: WCAG 2.2 Level A basics (labels, focus management, color contrast)

**Approach**:
- Automated basic checks during E2E tests (verify form labels, focus order)
- Manual quarterly audit using WAVE, Axe, or Lighthouse
- Screen reader testing (manual, using NVDA or JAWS)

**Automated Checks**:
```python
# Form label association
assert page.locator('label[for="user-name"]').count() > 0
assert page.locator('label[for="password"]').count() > 0

# Focus management after login
page.locator('input[name="user-name"]').focus()
focused = page.evaluate("document.activeElement.name")
assert focused == "user-name"
```

**Manual Quarterly Audit**:
- Run Lighthouse accessibility audit in Chrome DevTools
- Use WAVE extension to check for ARIA, contrast, and structure issues
- Keyboard navigation: Tab through entire checkout flow, verify all buttons reachable
- Screen reader: Navigate login form and checkout with NVDA/JAWS

**Tool**: pytest (automated), Lighthouse, WAVE, screen reader software (manual)

### Compatibility Testing

**Browsers**: Chromium, Firefox, WebKit (see Section 6)

**Approach**:
- Automated tests run on all three browsers in CI
- Each browser verifies same test cases (login, sorting, cart, checkout)
- Visual regression deferred (not in first release)

**Device Compatibility**:
- Mobile viewports: 375×667 (iPhone X), 414×896 (iPhone 12)
- Touch actions: Verify buttons and links are tapable (48px minimum)

### Reliability and Stability Testing

**Approach**:
- Measure test flakiness (see Metrics section)
- Monitor test execution logs for intermittent failures
- After 10 test runs, calculate flaky test rate (target < 5%)

**Tests for Stability**:
- Repeat critical journeys 10 times on each browser
- Verify consistent results (no intermittent failures)
- If > 5% failure rate, investigate root cause (timing issue, element not ready, etc.)

---

## 12. Test Data Management

### Test Data Creation

**Public Demo Credentials**: All test user accounts are pre-loaded on https://www.saucedemo.com and displayed on the login page. No creation needed.

**Test Products**: 6 items are pre-loaded in the application. No setup required.

**Test Data Reset**: Each test session is independent. No data cleanup needed after tests.

### Data Refresh and Reset

- **Per Test**: Each test method starts with a fresh browser context (login → perform action → logout)
- **Per Suite**: No shared state between tests
- **Between Releases**: No manual data reset; demo app resets automatically

### Sensitive Data Handling

**Credentials**:
- Never hardcode test user passwords in test code
- Reference as constants in `fixtures/test_data.py`:
  ```python
  TEST_USERS = {
      "standard_user": "secret_sauce",
      "locked_out_user": "secret_sauce",
      # ... etc
  }
  ```
- These are public demo credentials (shown on login page); not secrets

**PII**: Demo app uses no real PII. All test data is fictional.

**Screenshots/Logs**: Any captured screenshots or logs will not include passwords or sensitive form values.

### Secret Handling in CI/CD

**Environment Variables**: Store none; use public demo credentials only

**GitHub Actions**: No secrets required for public demo app testing. If backend API is added in future:
- Store API tokens in GitHub Secrets
- Reference as `${{ secrets.API_TOKEN }}`
- Never print or log token values

---

## 13. Roles and Responsibilities

### RACI Matrix

| Activity | Developer | QA Engineer | Automation Engineer | Product Owner | DevOps |
|---|---|---|---|---|---|
| Define test strategy | C | A/R | C | A | I |
| Develop automation framework | I | — | A/R | — | I |
| Write test cases | I | A/R | — | I | — |
| Execute manual exploratory tests | — | A/R | — | I | — |
| Triage defects | A | R | — | C | — |
| Approve release | — | I | — | A/R | C |
| Maintain test environment | I | — | — | — | A/R |
| Monitor CI/CD pipeline | — | — | I | — | A/R |

**Legend**: A = Accountable (final authority), R = Responsible (does the work), C = Consulted (input), I = Informed (kept in loop)

---

## 14. Metrics and Reporting

### Key Metrics

| Metric | Formula | Target | Source | Frequency | Owner |
|---|---|---|---|---|---|
| **Test Pass Rate** | (Passed / Total) × 100% | ≥95% | CI test report | Per commit | QA Lead |
| **Automation Coverage** | (Automated / Total) × 100% | 80% | Test case inventory | Per release | QA Lead |
| **Flaky Test Rate** | (Flaky tests / Total automated) × 100% | <5% | Test execution logs | Weekly | Automation Engineer |
| **P0 Defect Escape Rate** | (P0 defects found in prod / P0 found in testing) × 100% | 0% | Jira + post-release analysis | Per release | QA Lead |
| **p95 Response Time** | 95th percentile of page load times | <2 sec | Performance test results | Per release | Automation Engineer |
| **Critical Journey Coverage** | (Automated critical journeys / Total critical journeys) × 100% | 100% | Test case mapping | Per release | QA Lead |
| **Defect Density** | (Defects found / Test hours) | Baseline | Jira + test logs | Per release | QA Lead |
| **Test Execution Time** | Total time to run full regression suite | <30 min | CI build log | Per release | Automation Engineer |

### Reporting

**Daily/Per-Commit**:
- CI status badge (pass/fail) on PR
- Summary: "Smoke tests passed on Chromium" or "Smoke tests failed: 1 P0 defect"
- Link to full report

**Weekly**:
- Test execution summary (pass rate, flaky tests)
- Defect trend (open, closed, by priority)
- Automation coverage progress

**Per-Release**:
- Full regression test report (HTML, with screenshots/videos on failure)
- Performance baseline comparison
- Accessibility audit results
- Sign-off checklist
- Release notes (known issues, if any)

**Tools**:
- GitHub Actions: Inline CI status and HTML report artifact
- Jira: Defect tracking and trend reports
- Slack: Notifications on test completion (pass/fail)

---

## 15. Dependencies and Constraints

| Dependency | Type | Risk | Mitigation |
|---|---|---|---|
| Test environment availability (https://www.saucedemo.com) | External | Medium | Monitor environment uptime; use staging as fallback if available |
| GitHub Actions runners | Infrastructure | Low | Public runners are reliable; configure retry on runner failure |
| Playwright browser downloads | Tool | Low | Cache browsers in CI; fallback to system Playwright |
| Test user account lockouts (if demo resets accounts) | Data | Low | Re-verify test users are available before each release |
| Performance of performance_glitch_user (intentional slowness) | Feature | Low | Expected behavior; not a constraint |
| Team availability for manual exploratory testing | Resource | Medium | Schedule 1–2 hours per release; can defer if critical |
| Development team's pace (may add features after strategy created) | Process | Medium | Review strategy quarterly or when new features added |

---

## 16. Release / Sign-Off Criteria

### Evidence Required Before Release

- [ ] **Test Execution Report**: Full regression suite passed (≥95% pass rate, 0 P0 failures)
- [ ] **Coverage Report**: Automation coverage ≥80%; all critical journeys automated
- [ ] **Performance Report**: p95 response time < 2 seconds across all browsers
- [ ] **Accessibility Report**: Basic WCAG checks passed (or documented gaps with owner approval)
- [ ] **Defect Status**: 
  - [ ] 0 P0 defects open
  - [ ] All P1 defects documented with workarounds (if any)
  - [ ] Jira report generated and reviewed
- [ ] **Exploratory Testing**: Manual charter-based session completed (if scheduled)
- [ ] **CI/CD Verification**: All quality gates passed (Section 10)
- [ ] **Browser Compatibility**: Tests passed on Chromium, Firefox, WebKit
- [ ] **Device Compatibility**: Tests passed on desktop and mobile viewports

### Sign-Off Checklist

**QA Lead**:
- [ ] All exit criteria (Section 8) met
- [ ] No critical defects remain
- [ ] Performance targets achieved
- [ ] Manual exploratory testing completed
- [ ] Test report reviewed and approved
- **Signature**: _________________ **Date**: _________

**Product Owner**:
- [ ] Feature requirements met and verified
- [ ] User experience acceptable
- [ ] Any known issues documented and accepted
- [ ] Acceptable to release to users
- **Signature**: _________________ **Date**: _________

### Sign-Off Process

1. QA Lead generates final test report and defect summary
2. QA Lead and Product Owner review report together
3. If all criteria met, both sign the checklist
4. Release may proceed to production or next environment

---

## Appendices

### A. Exploration Findings

Detailed findings from hands-on exploration are documented in [EXPLORATION_FINDINGS.md](./EXPLORATION_FINDINGS.md), including:
- Feature inventory
- Test user types and behaviors
- Critical user journeys
- Observed anomalies
- Test strategy inputs (user decisions on automation target, browsers, etc.)

### B. Assumptions and Open Questions

**Assumptions**:
- Only QA environment (public demo) will be tested
- No production smoke tests required
- No backend API testing required
- Visual regression testing is deferred (not in first release)
- Load testing (high volume) is out of scope
- All test users remain available on demo app

**Open Questions** (for future work):
- If backend API is added, should API testing be included in strategy?
- If Saucedemo is used for load testing, what is the target volume and performance SLA?
- Should visual regression testing be enabled in future release?

### C. Glossary

| Term | Definition |
|---|---|
| **Automation Coverage** | Percentage of test cases executed by automated tests (goal: 80%) |
| **Critical Journey** | Key user workflow that must not fail (login → cart → checkout) |
| **p95 Response Time** | 95th percentile of page load times; performance SLA < 2 seconds |
| **Quality Gate** | Automated or manual check that blocks progression to next stage |
| **Regression Test** | Test run to verify existing functionality still works after changes |
| **Smoke Test** | Small set of critical tests run early to detect major issues |
| **Test User** | Pre-configured account with specific behavior (standard, locked_out, error, etc.) |
| **Test Environment** | Public demo application at https://www.saucedemo.com |
| **Sign-Off** | Formal approval by QA Lead and Product Owner to proceed with release |

### D. Revision History

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-20 | Copilot SDK | Initial strategy document created after exploration |
| — | — | — | — |

---

**Document End**

