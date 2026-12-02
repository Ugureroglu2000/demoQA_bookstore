---
name: create-test-strategy
description: Gather details about the system under test through a questionnaire (what is tested, UI URL, credentials, API base URL and token, environments, risks, tooling, CI/CD), explore the application or API hands-on to discover every feature, then write a complete Test Strategy document with the 16 standard sections. Use for requests to create, draft, or update a test strategy for a web application, API, mobile app, or a combination of these.
---

# Create a test strategy

---

## 🎯 Skill Overview

This skill guides the creation of a **comprehensive, 16-section Test Strategy document** based on real system exploration and QA best practices. The strategy is specific to your system under test—not a generic template.

### What This Skill Delivers

✅ **Complete Test Strategy Document** (16 sections + 4 appendices)
- Specific to your system under test, not generic
- Based on hands-on exploration of features and risks
- Includes measurable objectives, entry/exit criteria, and quality gates
- Risk register, automation approach, and sign-off requirements
- Professional structure with table of contents and cross-references

✅ **Supporting Documents**
- Exploration findings (features, journeys, anomalies)
- Assumptions and open questions
- Glossary of terms
- Revision history

✅ **Actionable Guidance**
- Framework architecture recommendations
- CI/CD pipeline design
- Test data management strategy
- Roles and responsibilities (RACI matrix)
- Metrics and reporting plan

### How the Skill Works

The skill follows a **5-step process**:

1. **Gather Information** – Structured questionnaires about your system (UI/API, tools, environments, risks)
2. **Explore** – Hands-on investigation of your application to discover all features and edge cases
3. **Confirm** – Present findings and get user approval before writing
4. **Write** – Generate the complete 16-section strategy document
5. **Verify** – Validate document quality against a comprehensive checklist

### Key Features

| Feature | Benefit |
|---|---|
| **System-Specific** | Based on real exploration, not templates |
| **Measurable Criteria** | Entry/exit criteria you can actually verify |
| **Risk-Based** | Identifies and prioritizes testing by risk |
| **Automation Focus** | Defines what to automate and what to keep manual |
| **Quality Gates** | CI/CD integration with pass/fail thresholds |
| **Realistic Estimates** | Test counts, execution times, team involvement |
| **Sign-Off Ready** | Evidence checklists and approval workflows |

### Example: Saucedemo Test Strategy

**Example Deliverable**: [TEST_STRATEGY.md](/Playwright/Sauce/docs/TEST_STRATEGY.md)
- **System**: Saucedemo (Swag Labs) e-commerce demo app
- **Document Size**: 38 KB with table of contents
- **Coverage**: 4 critical journeys × 3 browsers × 2 mobile viewports
- **Automation Target**: 80% automated (~30 test cases)
- **Framework**: Playwright + Python + pytest + GitHub Actions
- **Quality Gates**: 100% pass on smoke tests, ≥95% on full regression
- **Performance SLA**: p95 response time < 2 seconds
- **Sign-Off**: QA Lead + Product Owner approval required

---

## Purpose and boundaries

Produce a test strategy based on the real system under test, not a generic
template. Use this sequence:

1. **Gather information:** ask structured questions.
2. **Explore:** examine the UI, API, and code to find every feature and risk.
3. **Confirm:** present a summary of what you found and the specification, then get approval.
4. **Write:** create the document using all 16 sections.
5. **Verify:** check the document against the checklist in this file.

Do not write the document before exploration is complete and the user has confirmed the
summary. Exploration is read-only. Do not submit real orders or payments, and do not delete data or change account
settings unless the user explicitly allows it for a test environment.

## 1. Gather information

Read anything the user has already given you in the conversation and any existing project files first
(README, test plans, existing tests, CI configuration, `.env.example`). Then use the
structured question tool (`ask_user`) to ask for any missing details. Group related questions into
short forms of no more than 8 fields each. Do not ask again about anything that is already clear. Every question must
show example answers or options, and must accept a custom answer, "Not applicable",
and, where useful, "Recommend for me".

### Form 1: System under test

| Question | Suggested answers / example input |
| --- | --- |
| What are we going to test? (multi-select) | Web UI; REST API; GraphQL API; Mobile app; Desktop app; Microservice/backend; Other |
| Application/product name | Free text, e.g. `Swag Labs (saucedemo)` |
| Short business description | Free text, e.g. "e-commerce demo shop: login, browse, cart, checkout" |
| Release/project context | New product; New feature; Ongoing regression; Migration; Other |
| Target audience of the document | QA team; Developers; Product/management; Auditors; Mixed |
| Output path and format | Default `docs/TEST_STRATEGY.md`; custom path; Markdown / Confluence-ready Markdown |

### Form 2: UI details (only if UI is in scope)

| Question | Suggested answers / example input |
| --- | --- |
| Application URL(s) per environment | e.g. `https://www.saucedemo.com` (QA), staging URL |
| Is login required? | Yes; No |
| Where are the credentials stored? | Environment variables already exported in the shell (e.g. `UI_USERNAME`, `UI_PASSWORD`); Git-ignored `.env` file path; Secret store reference (e.g. macOS Keychain item, Vault path, Jenkins credential ID); Public demo credentials shown on the login page |
| Username(s) and role(s) | e.g. `standard_user` (standard), `locked_out_user` (negative), admin user. Non-secret usernames only, or the variable name that holds them |
| Password | **Name of the variable or secret reference only** (e.g. `UI_PASSWORD`). Never the value |
| MFA/SSO/CAPTCHA present? | None; MFA; SSO; CAPTCHA; Other |
| Browsers/devices in scope (multi-select) | Chromium/Chrome; Firefox; WebKit/Safari; Edge; Mobile viewports; Real devices |
| Areas explicitly in/out of scope | Free text |

### Form 3: API details (only if an API is in scope)

| Question | Suggested answers / example input |
| --- | --- |
| API base URL(s) per environment | e.g. `https://api.test.example.com/v1` |
| API specification | OpenAPI/Swagger URL or file; Postman collection; GraphQL schema; None |
| Authentication type | Bearer token; API key; OAuth2 client credentials; Basic auth; Cookie/session; None |
| Where is the token / key stored? | **Name of the variable or secret reference only** (e.g. `API_TOKEN`, Keychain item, Vault path). Never the value; How a tester generates one |
| Token lifetime / refresh method | Free text |
| Endpoints/workflows in scope | Free text, e.g. "orders CRUD, payments, auth" |
| Rate limits or destructive endpoints to avoid | Free text |
| Downstream integrations | Payment gateway; Email/SMS; Third-party APIs; Message queues; Other |

### Form 4: Process, tooling, and quality context

| Question | Suggested answers / example input |
| --- | --- |
| Test environments available (multi-select) | Local; Dev; QA/Test; Staging/Pre-prod; Production (smoke only) |
| Automation stack | Playwright/Poncho + Python + pytest; Playwright Test (TS); Selenium; Cypress; REST client; Recommend for me |
| CI/CD system | Jenkins; GitHub Actions; Azure Pipelines; GitLab CI; None yet |
| Defect tracker and workflow | Jira; Azure Boards; GitHub Issues; Other |
| Severity/priority model | P0–P3; Critical/Major/Minor/Trivial; Existing team model |
| Non-functional needs (multi-select) | Performance; Security; Accessibility (WCAG 2.2 AA); Compatibility; Reliability; None |
| Team roles available | Developer; QA/Test Engineer; Automation Engineer; Product Owner; DevOps; Other |
| Known risks, past defects, deadlines, constraints | Free text |
| Who signs off releases | Free text, e.g. "QA Lead + Product Owner" |

Ask follow-up questions when an answer opens up new topics, for example if
SSO is chosen, ask which identity provider is used. If the user declines a form,
proceed with clearly labelled assumptions.

### Handling credentials and tokens

Secrets must never pass through the chat, because chat content is retained in
session history.

- **Never ask for** password, token, or API key values. Ask only where they are
  stored, as an environment variable name or a secret store reference.
- Before exploring, ask the user to make the secrets available outside the chat in one
  of these ways:
  - export them in the terminal that starts VS Code or the agent, e.g.
    `export UI_PASSWORD=...`. The user runs this command themselves.
  - put them in a git-ignored `.env` file. Confirm that `.gitignore` excludes the file.
  - store them in a secret store and give a command that reads them into an
    environment variable, e.g. `export API_TOKEN="$(security find-generic-password -s api-token -w)"`
    for macOS Keychain, or `vault kv get -field=token ...`.
- Check that a secret is available **without printing it**, e.g.
  `[ -n "$API_TOKEN" ] && echo "API_TOKEN is set"`. Never `echo`, `cat`, `printenv`,
  or log a secret value. Do not read a `.env` file with `view` or `cat`. Load it
  in the script that needs it.
- Use secrets only inside commands and scripts that read them from the environment
  (see Exploration below), so the values never appear in tool output.
- If the user pastes a secret into the chat anyway, do not repeat it or use it.
  Ask them to move it to an environment variable or secret store, and recommend
  rotating it because it is now in the chat history.
- **Never** write passwords, tokens, or API keys into the strategy document,
  files, logs, or screenshots. In the document, refer to them by placeholder
  or environment variable name (e.g. `${API_TOKEN}`). For CI, refer to them by
  the secret store or credential ID, e.g. a Jenkins `credentials()` binding.
- Public demo credentials that the application itself displays (e.g. the
  saucedemo usernames and `secret_sauce` on its login page) are not secrets.
  They may be typed directly and listed as test accounts.
- If the user cannot make the secrets available outside the chat, explore only
  the unauthenticated areas, then list the authenticated areas as an open
  question and an assumption.

## 2. Explore the test object

Explore the test object before writing anything. Record your findings in the
session workspace (not in the repo) as an inventory of features, user journeys,
roles, risks, and open questions.

### Web UI exploration

Use the browser tools (`openBrowserPage`, `readPage`, `clickElement`,
`typeInPage`, `screenshotPage`, `navigatePage`) or Playwright scripts:

1. Open each environment URL. Record the title, how long it takes to load, and any console or network
   errors.
2. Log in with every supplied user/role. For real (non-demo) secrets, do not type
   the value with `typeInPage`. Run a Playwright script that reads it from the
   environment, e.g. `page.fill("#password", os.environ["UI_PASSWORD"])`, save
   the session with `storage_state` to a git-ignored file in the session workspace,
   and explore from that session. Take screenshots only after login, never of a
   filled-in password field. Record the behaviour that differs between users
   (e.g. locked-out users, glitchy or slow users, broken UI users).
3. Visit every page and menu. Record each feature and the actions available on it, such as
   sort, filter, add/remove, form fields and their validation, navigation, logout, and reset.
4. Walk through every main journey from start to finish (e.g. login → browse →
   cart → checkout → confirmation). Stop before any real payment or other step that cannot be undone.
5. Try simple negative cases: empty or invalid inputs, wrong credentials, and direct
   URL access to pages that should need login.
6. Note anything that matters for automation: whether stable locators such as `data-test` or ARIA roles exist, iframes,
   dynamic content, and the authentication mechanism (cookies or local storage).
7. Note quick accessibility signals: labels, focus order, contrast, and alt text.

### API exploration

1. Fetch the specification (OpenAPI, Postman, or GraphQL schema), if one exists, and list every endpoint,
   method, parameter, and response code.
2. Using `curl` or a short script, call safe read-only endpoints (`GET`,
   `HEAD`, `OPTIONS`). Reference the token from the environment, e.g.
   `curl -s -H "Authorization: Bearer $API_TOKEN" ...`. Never pass it as a literal,
   use `-v`, or print request headers, because these would expose it. Also call them
   with an invalid token and with no token to check authorisation behaviour.
3. Record response times, status codes, error format, pagination, rate-limit
   headers, versioning, and CORS/security headers.
4. Call write endpoints only if the user explicitly allowed it for a
   non-production environment.

### Code and repository exploration

Look for existing tests, frameworks, CI pipelines, environment configuration,
test data fixtures, and known-defect notes. These show the current coverage,
the tooling that is already in place, and the gaps.

### Exploration summary and confirmation

Present a concise summary to the user containing:
- a feature inventory table showing each area, its key behaviours, the risks, and a proposed priority (P0–P3)
- the critical user journeys
- the observed defects and anomalies
- the assumptions made and any open questions

Ask the user to **Approve and write**, **Edit**, or **Cancel** using `ask_user`.

## 3. Write the test strategy document

Write the document to the agreed path. Base every section on the gathered answers and
the exploration findings. Use real feature names, URLs (without secrets), and
risks, not placeholders. Mark any assumptions with **Assumption:**. Use tables wherever they make the content easier to read.

Start with a header that includes: title, application, version/date, author, status
(Draft/Approved), and the documents it relates to. Follow it with a short **Executive summary** and a
**System under test overview**, which covers the architecture, environments, a feature inventory table,
and the critical journeys. Then include these sections, in this order:

1. **Purpose and Objectives**: why we are testing and the measurable quality goals
   (e.g. "no P0/P1 defects reach production; 100% of critical journeys automated").
2. **Scope**: in-scope and out-of-scope tables covering features, platforms,
   browsers/devices, APIs, and integrations, each with a reason.
3. **Testing Approach**: unit/component, API, integration, UI/E2E,
   exploratory (with charters), and regression testing, including how each applies to this system.
4. **Test Levels / Test Pyramid**: the target distribution (many unit tests, strong
   API/integration tests, a small set of E2E tests), with the planned test counts or percentages and an
   ASCII or Mermaid pyramid diagram.
5. **Automation Strategy**: what will be automated and what will stay manual, with reasons. Also cover the tools
   (e.g. Playwright/Poncho, Python, pytest, Jenkins), framework architecture,
   locator strategy, tagging (smoke/regression/P0–P3), and how tests run in CI/CD,
   including parallel runs, retries, and reports.
6. **Test Environment**: the environments and their URLs, the supported browsers, devices, and operating systems,
   the test data needed, and the external services needed, including any stubs or mocks.
7. **Risk-Based Testing**: a risk register table (Risk, Area, Likelihood,
   Impact, Score, Mitigation/Tests, Priority). Score each risk on customer impact, business impact,
   technical complexity, recent changes, and previous defects.
8. **Entry and Exit Criteria**: the conditions that must be met for testing to start and to finish, written so they can be measured.
9. **Defect Management**: how defects are raised (tool and template), the severity
   and priority definitions table, who triages them and how often, the SLA for blockers,
   and how release-critical defects are handled.
10. **Quality Gates / CI/CD**: the gates in each pipeline stage (build, unit tests,
    API/integration tests, critical automation, no release blockers) with pass thresholds.
    Include a Mermaid pipeline diagram where helpful.
11. **Non-Functional Testing**: performance (targets such as p95 response time and
    load profile), security (OWASP Top 10, authentication and session checks),
    accessibility (WCAG level and tools), reliability/stability, and compatibility.
    Give the approach and tools for each.
12. **Test Data Management**: how data is created, how it is refreshed or reset, how personal or sensitive
    data is handled (masking, no production PII), where reusable automation data is kept, and how secrets
    are handled (environment variables or a vault).
13. **Roles and Responsibilities**: a RACI table covering Developer, QA/Test Engineer,
    Automation Engineer, Product Owner, DevOps, and others.
14. **Metrics and Reporting**: pass/fail trends, defect leakage, automation
    stability, flaky test rate, critical journey coverage, and escaped production
    defects. For each metric, give the formula, target, source, how often it is reported, and who reads it.
15. **Dependencies and Constraints**: external teams and services, environment and
    device availability, test data limits, deadlines, and the risks each one brings.
16. **Release / Sign-off Criteria**: the evidence required (reports, coverage, open
    defect list, non-functional results), the sign-off checklist, and who makes the final
    release decision.

End with these appendices: **Exploration findings**, which lists the defects and anomalies observed;
**Assumptions and open questions**; a **Glossary**; and a **Revision history**.

## 4. Verify

Before reporting completion, check that:

- all 16 sections are present, in order, and specific to the system under test
- every feature found during exploration appears in Scope and in the Risk register
- every critical journey has an owner, a test level, and an automation decision
- the entry and exit criteria, quality gates, and sign-off criteria can be measured
- the document contains no secrets. Check each secret variable without printing it,
  e.g. `grep -qF -- "$API_TOKEN" docs/TEST_STRATEGY.md && echo "LEAK: API_TOKEN" || echo "ok"`.
  Also search for patterns that look like secrets, such as `Bearer ey`, `password=`, and long
  random strings. Expect no matches
- Markdown renders correctly (tables and Mermaid blocks)

Report the file path, a short summary of the key risks and decisions, and any open
questions the user still needs to answer.
