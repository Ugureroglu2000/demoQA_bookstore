# Bookstore UI scenario coverage

Status: updated after execution, 2026-11-23. This is scenario coverage, not code coverage.
Requirements use the local IDs from [the test plan](TEST_PLAN.md); they are
not official product requirement IDs. Expected behavior is based on the
approved scope and observed DemoQA UI, not a supplied acceptance specification.

## Scope and evidence

- The hosted application at https://demoqa.com/books has no supplied source.
- A read-only login using environment-provided credentials reached `/profile`.
  The profile showed `User Name :`, `Logout`, a collection search field, a
  table, and buttons for going to the store, deleting the account, and deleting
  all books. The observed account collection was empty.
- A fresh browser visiting `/profile` showed the message beginning
  "Currently you are not logged into the Book Store application" rather than
  redirecting. A synthetic invalid login showed "Invalid username or password!".
- Public book details for Git Pocket Guide displayed ISBN, title, author,
  publisher, description and a Back To Book Store button.
- Read-only exploration was approved. No book, account, or other persistent
  data may be modified in the existing account.
- Prior execution evidence from the plan records a Chromium catalog/search
  smoke pass and two API passes. It does not show results for other browsers or
  scenarios.

## Priorities

P0: core authentication or catalog availability. P1: important account
access or navigation. P2: supporting interaction or compatibility.
Priorities are risk-based assumptions, not official product priorities.

## Scenario inventory

| ID | Feature and expected outcome | Priority | Requirement | Test location | Automation / last execution |
|---|---|---|---|---|---|
| UI-001 | Catalog loads, displays a title column, and matching title search shows the book | P0 | REQ-001, REQ-002 | [catalog feature](../features/catalog.feature) | Automated; passed on all three targets |
| UI-002 | Search with no match shows an empty table and page count | P1 | REQ-002 | [catalog feature](../features/catalog.feature) | Automated; passed on all three targets |
| UI-003 | Login page displays username/password fields and login controls | P0 | REQ-004 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-004 | Valid credentials navigate to profile and show the signed-in user and Logout | P0 | REQ-004 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-005 | Synthetic invalid credentials show the observed error and remain on login | P0 | REQ-005 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-006 | Fresh unauthenticated profile shows the login/register message and not account controls | P1 | REQ-006 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-007 | Signed-in profile displays collection table, search, and Go To Book Store | P1 | REQ-004 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-008 | Go To Book Store navigates from profile to the catalog | P1 | REQ-004, REQ-001 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-009 | Logout returns to login and a subsequent profile visit shows the unauthenticated message | P1 | REQ-006 | [authentication feature](../features/authentication.feature) | Automated; passed on all three targets |
| UI-010 | Public book detail displays known ISBN/title/author and can return to catalog | P1 | REQ-003 | [book detail feature](../features/book-detail.feature) | Automated; passed on all three targets |
| UI-011 | Catalog and login journeys work on Firefox and mobile emulation | P2 | REQ-010, REQ-011 | [Playwright config](../playwright.config.ts) and feature files | Automated; passed on Firefox and mobile Chromium |
| UI-012 | Representative pages expose accessible labels and usable keyboard focus | P2 | REQ-012 | [catalog](../features/accessibility.feature), [login](../features/authentication.feature) | Partial: catalog search and login field name/focus checks passed on all three targets |
| UI-013 | Add and remove a test-owned book and verify cleanup | P1 | REQ-009 | Planned: collection feature | Not automated; blocked by read-only restriction on existing account |

## Traceability matrix

| Requirement | Scenario IDs | Coverage / execution |
|---|---|---|
| REQ-001 Catalog | UI-001, UI-008 | Partial; implemented cases passed, author/publisher assertions pending |
| REQ-002 Search | UI-001, UI-002 | Partial; implemented cases passed, author search pending |
| REQ-003 Book details | UI-010 | Partial; ISBN/title/author passed, publisher/description pending |
| REQ-004 Valid login and account | UI-003, UI-004, UI-007, UI-008 | Covered; passed on three targets |
| REQ-005 Invalid login | UI-005 | Covered; passed on three targets |
| REQ-006 Protected access | UI-006, UI-009 | Covered; passed on three targets |
| REQ-009 Book collection mutations | UI-013 | Blocked; mutation not authorized for this account |
| REQ-010/011 Compatibility | UI-011 | Covered for selected scenarios; passed on Firefox and mobile Chromium |
| REQ-012 Accessibility | UI-012 | Partial; catalog search and login checks passed, broader review not run |

API requirements REQ-007 and REQ-008 remain tracked in the test plan; this
inventory is limited to UI scenarios. No unmatched UI tests were identified.
Collection search with populated data and removal behavior are unknown because
the observed collection was empty and mutations are not permitted. Latest
execution: 30 UI test/project executions passed in the full run, and 3 newly
added login accessibility executions passed in a subsequent targeted run. Both
used one worker and no retries on desktop Chromium, desktop Firefox, and mobile
Chromium emulation. The keyboard checks cover catalog search and login fields;
they are not a WCAG compliance audit.
