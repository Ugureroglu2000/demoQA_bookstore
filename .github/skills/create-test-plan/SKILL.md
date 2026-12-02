---
name: create-test-plan
description: Gather test planning requirements through a questionnaire, confirm the specification, then generate a comprehensive 17-section test plan document with objectives, scope, features, test approach, automation strategy, traceability matrix, timelines, and sign-off criteria. Use for requests to create or update a test plan for any application, API, or platform regardless of technology or test type. Integrates with create-test-framework skill as part of test automation setup.
---

# Create a comprehensive test plan

## Purpose and boundaries

Create a complete, stakeholder-ready test plan from the user's requirements, not from a template.
Support different application types (Web UI, Mobile, API, Hybrid, Microservices), testing approaches, 
automation frameworks, team compositions, and environments. Functional testing, regression, performance, 
security, and exploratory testing are all options.

Follow the sequence: gather information, resolve decisions, confirm the complete specification, 
then generate and verify the 17-section test plan document with comprehensive requirements traceability.

**Integration Note:** This skill is typically invoked as part of the `create-test-framework` workflow
(see `.github/skills/create-test-framework/SKILL.md`). It can also be used standalone to create
or update test plans for existing projects.

## Workflow Sequence (CRITICAL)

**When used as part of create-test-framework, follow this order:**

```
1. Create Test Strategy (create-test-strategy skill)
   ↓
2. Create Test Plan (this skill - create-test-plan)
   ↓
3. Create Test Framework (create-test-framework skill)
   ↓
4. Update Test Plan & Traceability Matrix (after framework implementation)
```

**Key Points:**
- Do NOT create the framework until BOTH strategy AND plan are approved
- Test plan must be complete before framework implementation begins
- After framework is built, update traceability matrix with actual test mappings
- Final plan reflects implementation reality and serves as release decision document

This file is the editable source of the workflow. Change its questions, policies, or examples to 
customize future test plan generations. Test plan-specific answers belong in the generated plan 
document, not as permanent defaults here.

## 1. Gather the common properties

Read information already supplied in the conversation and applicable project guidance. 
Use the available structured question tool to ask for missing details. Group related questions 
into short forms; do not ask again for clear answers. Allow custom answers rather than 
restricting users to the examples below.

**Important:** Always ask where the test plan document should be saved/created (file path and name) 
before generating. This ensures the document is created in the correct location.

### How to present questions and answer options

Every question must show possible answers or example input, not just an open-ended prompt. 
Apply these rules to follow-up questions as well:

- Use single-select fields for one choice, multi-select fields when several choices can apply, 
  and yes/no fields for enablement.
- Always allow a custom answer. Include "Recommend for me" when a technical choice needs guidance, 
  and "Not applicable" where appropriate.
- Use free-text fields for names, URLs, credentials, and custom constraints, with clearly 
  labeled examples in their descriptions.
- Show only options compatible with earlier answers. Ask dependent questions in a subsequent 
  form when their options depend on an unanswered choice.
- Explain defaults briefly and do not silently select a technology.
- Include units and semantics for numeric questions, for example "Duration: 1 week, 2 weeks, 
  or specify a custom duration."

Use the following option catalog as editable suggestions, not as a fixed list of supported 
combinations. Filter it for relevance and verify compatibility.

| Question | Suggested answers or example input |
| --- | --- |
| **APPLICATION & SCOPE** | |
| Application name and description | Free text; examples: `Sauce Demo e-commerce platform`, `Payment Processing API` |
| Application type (multiple) | Web Application (UI); Mobile App (iOS/Android); REST API; GraphQL API; Desktop App; Hybrid (UI + API); Microservices; Other |
| Is this a new feature or existing application? | New feature/product; Existing application update; Existing application regression; Other |
| **UI TESTING DETAILS** | |
| Will you be testing a UI? | Yes; No |
| Application base URL | Free text; examples: `https://www.saucedemo.com`, `https://staging.myapp.com` |
| UI testing environments (multiple) | Development; Staging; QA/Testing; Production (testing only); Custom; Recommend for me |
| Browsers to test (multiple) | Chrome (latest); Firefox (latest); Safari (latest); Edge (latest); All major browsers; Mobile browsers (Safari iOS, Chrome Android); Not applicable; Custom |
| Devices to test (multiple) | Desktop; Tablet; Mobile (iOS); Mobile (Android); Custom device specs; Not applicable |
| Test user accounts available? | Yes, provide details; No, need to create; Recommend for me |
| Test username(s) | Free text; example: `admin@testdomain.com`, `user@testdomain.com` |
| Test password(s) | Free text (securely); example: test account passwords |
| **API TESTING DETAILS** | |
| Will you be testing APIs? | Yes; No |
| API base URL | Free text; examples: `https://api.example.com/v1`, `https://staging-api.example.com` |
| API documentation available? | Yes, provide link; No, need to discover; Recommend for me |
| API documentation format | Swagger/OpenAPI; Postman Collection; README/Wiki; GraphQL Schema; Other; Not applicable |
| API authentication required? | Yes; No |
| API authentication type | API Key; Bearer Token / JWT; Basic Auth; OAuth 2.0; API Signature; None (public); Other |
| API authentication token/key | Free text (securely); example: authentication credentials |
| **TESTING SCOPE & FEATURES** | |
| Main features/user journeys to test (multiple) | User Authentication / Login; User Registration; Dashboard; Product Catalog; Search; Shopping Cart; Checkout; Payment; Order Management; User Profile; Admin Functions; Notifications; Reporting; Integrations; Other; Custom journeys |
| Testing scope description | Free text; example: "Core checkout flow including login, cart, payment, order confirmation" |
| Testing types (multiple) | Functional; Regression; API Testing; UI/E2E Testing; Performance Testing; Security Testing; Accessibility Testing; Localization; Compatibility; Exploratory; Smoke Testing; User Acceptance Testing (UAT); Other; Recommend for me |
| Out of scope items | Free text; example: "Legacy features, third-party integrations, penetration testing" |
| **AUTOMATION & TEST APPROACH** | |
| Will you automate tests? | Yes, full automation; Partial automation (hybrid); Manual testing only; Recommend for me |
| Preferred automation framework (multiple) | Playwright; Selenium; Cypress; Puppeteer; Appium; Postman/Newman; pytest; Jest; Robot Framework; Other; Recommend for me |
| Automation scope percentage | 100% (all scenarios); 70-80%; 50%; Manual only (0%); Recommend for me |
| Test runner / execution tool | Playwright Test; pytest; Jest; JUnit; TestNG; Postman; Custom; Recommend for me |
| CI/CD platform for test execution (multiple) | Jenkins; GitHub Actions; GitLab CI; Azure DevOps; CircleCI; Local/Manual; Other; None (not planned) |
| Test execution frequency | On every commit; On pull requests; Nightly; Weekly; On-demand only; Other |
| **TEAM & ENVIRONMENT** | |
| QA Lead name | Free text; example: `John Smith` |
| Automation engineer(s) | Free text; example: `Jane Doe (100%)`, `Bob Johnson (50%)` |
| Manual tester(s) | Free text; example: `Alice Chen (80%)` |
| Other team members | Free text; example: `Product Manager: Sarah Lee`, `DevOps: Mike Brown` |
| Team capacity | Free text; example: `2 full-time QA engineers, 1 part-time manual tester` |
| Testing environment(s) | Staging; QA/Test; Development; Production (limited); Custom; Recommend for me |
| Environment base URL | Free text; example: for each selected environment |
| **TIMELINE & MILESTONES** | |
| Development completion date | Date; example: `2024-02-15` |
| Testing start date | Date; example: `2024-02-18` |
| Regression testing date | Date; example: `2024-02-25` |
| Defect retesting completion | Date; example: `2024-02-28` |
| Final sign-off date | Date; example: `2024-03-01` |
| Release/go-live date | Date; example: `2024-03-05` |
| Total testing duration | 1 week; 2 weeks; 3 weeks; 4+ weeks; Custom duration |
| **DEFECT & QUALITY CRITERIA** | |
| Target code coverage percentage | 70%; 80%; 85%; 90%; 95%; Other percentage; Not applicable |
| Pass rate threshold for release | 95%+; 90%+; 85%+; Custom percentage |
| Critical defects (P0) acceptance | Zero open P0s; Must document workarounds; Custom policy |
| High defects (P1) acceptance | Zero open P1s; Allow maximum X open; Document workarounds; Custom policy |
| **ADDITIONAL REQUIREMENTS** | |
| Test data setup needed? | Yes, automated setup required; Yes, manual setup; No, existing data sufficient |
| Reporting required? | Yes, HTML/PDF reports; Yes, with metrics dashboard; Yes, basic summary; No reporting needed |
| Report distribution | Slack/Teams updates; Email; Jira/Azure DevOps integration; HTML artifacts; Other |
| Security testing required? | Yes, full security review; Yes, basic security checklist; No, security testing separate |
| Performance testing required? | Yes, load/stress testing; Yes, response time validation; No, performance testing separate |
| Accessibility testing required? | Yes, WCAG compliance; Yes, basic a11y checks; No, accessibility testing separate |
| UAT (User Acceptance Testing) required? | Yes; No; Maybe, depends on stakeholder |
| Test plan documentation format | Markdown; Google Docs; Confluence; Word/PDF; Jira; Other |
| Test plan output destination | Free text; examples: `/Users/<user>/projects/<app>/test-plan.md`, `./docs/test-plan-sauce-demo.md`, `C:/TestPlans/` |
| Test plan file name | Free text; examples: `test-plan.md`, `sauce-demo-test-plan.md`, `TEST_PLAN_SAUCE_DEMO.md` |

## 2. Confirm the specification

Before generating the test plan, review all gathered information with the user:

- Summarize the key decisions: application type, testing scope, automation approach, team, timeline
- Highlight any risks or constraints identified
- Confirm the testing target: scope completeness, feature coverage, automation percentage
- Confirm resource allocation and team availability for the full timeline
- Identify any dependencies on external services, APIs, or third-party integrations
- Confirm entry and exit criteria are clear and achievable

Ask: "Are you ready for me to generate the complete test plan document with all 16 sections?"

## 3. Generate the test plan

Create a comprehensive test plan document with all 16 sections.

### Step 3.1: Add Introductory Content (Before Section 1)

**Start the test plan with an executive summary / introductory section** that includes:

```markdown
# [Application Name] Test Plan

## Document Overview
- **Document Title:** [Application] Test Plan
- **Document Owner / QA Lead:** [Name from team questionnaire]
- **Document Version:** 1.0
- **Last Updated:** [Current Date]
- **Status:** [Draft / In Review / Approved / Active]

## Executive Summary
Brief paragraph (2-3 sentences) summarizing:
- What is being tested (application, scope, type)
- Key testing goals and success criteria
- High-level quality targets (pass rate %, coverage %)
- Timeline overview (start date to release date)
- Team composition and lead

**Example:** "This test plan defines comprehensive quality assurance strategy for the Sauce Demo e-commerce platform. 
Testing will validate login, product catalog, shopping cart, checkout, and order management features across desktop browsers. 
Target quality metrics: 95%+ pass rate, 80%+ test coverage. Testing spans March 11 - April 1, 2024 (22 days) with QA Lead Ugur, 
2 automation engineers, and 3 manual testers."

## Quick Reference
Create a summary table with key metrics:

| Item | Value |
|------|-------|
| **Application** | [Name] |
| **Application Type** | [Web UI / Mobile / API / Hybrid] |
| **Base URL / Environment** | [https://...] |
| **Testing Start Date** | [Date] |
| **Testing End Date / Release Date** | [Date] |
| **Total Duration** | [X weeks/days] |
| **QA Lead** | [Name] |
| **Team Size** | [X people] |
| **Automation Framework** | [Playwright / Selenium / etc.] |
| **Target Pass Rate** | [95%+] |
| **Target Coverage** | [80%+] |
| **Status** | [In Planning / Active / Complete] |

## Table of Contents
1. Objective
2. Scope
3. Features / Requirements to Test
4. Test Approach
5. Test Scenarios / Coverage
6. Traceability Matrix
7. Automation Plan
8. Test Environment
9. Test Data
10. Entry Criteria
11. Exit Criteria
12. Defect Management
13. Roles and Responsibilities
14. Schedule / Milestones
15. Risks and Dependencies
16. Reporting
17. Sign-off
```

### Step 3.2: Add the 16 Sections

Create the main content with all 16 sections:

1. **Objective** - What are we validating? Success criteria, testing goals.
2. **Scope** - In scope (features, platforms, APIs, user roles) and out of scope (why certain items excluded).
3. **Features / Requirements to Test** - User stories, customer journeys, acceptance criteria.
4. **Test Approach** - How testing will be performed (component, API, integration, UI, E2E, regression, exploratory).
5. **Test Scenarios / Coverage** - Happy paths, negative scenarios, boundary cases, error handling, critical journeys.
6. **Traceability Matrix** - Maps requirements to test cases, ensures all features have corresponding tests, tracks coverage per requirement.
7. **Automation Plan** - What to automate, what stays manual, framework, CI/CD integration, test structure.
8. **Test Environment** - Environment config, services, browsers, devices, access requirements.
9. **Test Data** - Test accounts, customer states, valid/invalid data, setup and cleanup requirements.
10. **Entry Criteria** - When testing can start (build deployed, env ready, APIs up, data available, team ready).
11. **Exit Criteria** - When testing stops (P0/P1 passed, regression done, coverage met, sign-offs received).
12. **Defect Management** - How defects are raised, severity/priority levels, triage workflow, retesting expectations.
13. **Roles and Responsibilities** - Who executes tests, who automates, who fixes defects, who approves release.
14. **Schedule / Milestones** - Phases, dates, durations, owners, critical path.
15. **Risks and Dependencies** - Identified risks, mitigations, external dependencies.
16. **Reporting** - Cadence (daily, weekly, pre-release), metrics, templates, sign-off evidence.
17. **Sign-off** - Evidence required, known issues, final approvers and dates.

Insert the user's specific answers into each section. Use realistic examples where data is incomplete.
Generate the plan in markdown format ready for sharing with stakeholders.

### Section 6: Traceability Matrix

**Purpose:** Map each requirement/feature to the test cases that cover it. Demonstrates test coverage and ensures no requirement is left untested.

**What to include:**

1. **Matrix Format:**
   - Column 1: Requirement ID (e.g., REQ-001, FEAT-Login)
   - Column 2: Requirement Description (feature name, user story)
   - Column 3: Test Scenario ID (e.g., TC-001, TS-001)
   - Column 4: Test Case Name
   - Column 5: Coverage Status (Covered / Partial / Not Covered)
   - Column 6: Automation Status (Automated / Manual / Planned)

2. **Example Matrix:**

| Requirement ID | Requirement | Test Scenario ID | Test Case Name | Coverage | Automation |
|---|---|---|---|---|---|
| REQ-001 | User Login - Valid Credentials | TS-001 | Valid login success | Covered | Automated |
| REQ-001 | User Login - Valid Credentials | TS-002 | Remember me functionality | Covered | Automated |
| REQ-002 | User Login - Invalid Credentials | TS-003 | Invalid password error | Covered | Automated |
| REQ-002 | User Login - Invalid Credentials | TS-004 | Locked account handling | Covered | Automated |
| REQ-003 | Product Catalog - Browse | TS-005 | Display product list | Covered | Automated |
| REQ-003 | Product Catalog - Browse | TS-006 | Pagination | Covered | Manual |
| REQ-004 | Shopping Cart - Add Item | TS-007 | Add product to cart | Covered | Automated |
| REQ-005 | Checkout - Validation | TS-008 | Required fields validation | Covered | Automated |

3. **Coverage Summary:**
   - Total Requirements: X
   - Fully Covered: X (%)
   - Partially Covered: X (%)
   - Not Covered: X (%)

4. **Key Metrics:**
   - Requirements Coverage %: Percentage of requirements with at least one test case
   - Test Scenario Count: Total number of test scenarios
   - Automation Coverage %: % of test scenarios automated vs. manual

### Step 3.3: Save and Confirm

**Save the document** to the user-specified file path and name (from gathering step).
Confirm the file location and provide a summary of what was created.

Include in summary:
- File path and name
- File size and line count
- Key metrics (sections, test scenarios, timeline, team size)
- Quality targets (pass rate, coverage)
- Next action: "Review the test plan with your team"

## 4. Verify the test plan

After generating, verify completeness:

- [ ] All 17 sections populated with user data
- [ ] Application scope clearly defined (in-scope and out-of-scope items listed)
- [ ] Testing approach matches application type and team capacity
- [ ] Test scenarios mapped to requirements in Traceability Matrix
- [ ] Coverage metrics calculated and targets met
- [ ] Automation strategy realistic for timeline and resources
- [ ] Entry and exit criteria achievable
- [ ] Timeline realistic and includes contingency time
- [ ] Risks and dependencies identified
- [ ] Roles and responsibilities clear
- [ ] Sign-off criteria documented
- [ ] Ready for stakeholder approval

Ask user: "Review the generated test plan. Are there any sections you'd like to refine or update?"

Allow user to request adjustments to specific sections without regenerating the entire plan.

## 5. Update Test Plan After Framework Implementation

**When framework implementation is complete**, the test plan should be updated to reflect actual implementation:

### Traceability Matrix Updates

1. **Link Requirements to Implemented Tests:**
   - Verify each requirement has mapped test cases
   - Update with actual test names and IDs (TC-001, etc.)
   - Mark coverage status as Covered, Partial, or Not Covered

2. **Mark Implementation Status:**
   - Planned: Test case designed but not yet implemented
   - Implemented: Test code exists and is integrated
   - Skipped: Requirement deferred or not tested
   - Blocked: Test cannot be implemented due to constraints

3. **Update Coverage Metrics:**
   - Calculate actual coverage % based on implemented tests
   - Compare against original targets
   - Document any gaps or unimplemented scenarios

### Plan Section Updates

1. **Test Approach:** Confirm automation tools and frameworks match implemented choices
2. **Automation Plan:** Update with actual test count, automation percentage, CI/CD pipeline details
3. **Test Environment:** Verify environments used in framework match planned environments
4. **Test Data:** Document actual test data setup implemented
5. **Entry/Exit Criteria:** Confirm achieved or adjust based on framework constraints

### Post-Implementation Verification

1. All test scenarios are linked to requirements in traceability matrix
2. Coverage metrics are updated and accurate
3. Implementation status is clearly documented
4. Test plan reflects actual framework capabilities and constraints
5. Traceability matrix can serve as basis for release decision

## Common customizations

- **For regression-only testing:** Emphasize regression test suite, existing test coverage, areas of change.
- **For API-only testing:** Focus on endpoint coverage, contract testing, negative scenarios, performance/load testing.
- **For UI-only testing:** Emphasize browser/device coverage, accessibility, E2E journeys, visual regression.
- **For hybrid testing (UI + API):** Balance both concerns, integration points, end-to-end flows through API.
- **For mobile testing:** Include device types, iOS/Android specifics, app lifecycle, offline scenarios.
- **For performance testing:** Add performance benchmarks, load scenarios, stress testing, baselines.
- **For security testing:** Include threat model, OWASP checklist, authentication/authorization testing, data protection.
- **For early-stage features:** Emphasize exploratory testing, prototype feedback, iterative testing approach.
- **For release-critical features:** Stricter exit criteria, broader regression coverage, UAT involvement, sign-off requirements.

## Tips for success

✅ **Be Specific:** Define scope clearly; vague scopes lead to creep and missed testing.
✅ **Be Realistic:** Add contingency time for dependencies and unknowns (typically +20-30%).
✅ **Be Collaborative:** Involve Dev, Product, and QA early; align on acceptance criteria.
✅ **Be Flexible:** Plan for changes; build in buffer time.
✅ **Document Everything:** Provide clear entry/exit criteria, sign-off requirements, known issues.
✅ **Communicate:** Weekly updates prevent surprises and stakeholder misalignment.
✅ **Automate Smartly:** Focus on ROI (critical paths, regression flows), not 100% coverage.
✅ **Know Your Limits:** Acknowledge what won't be tested and explain why.

## Example test plan scenarios

### Example 1: Sauce Demo E-commerce (Web UI + API)
- **Application:** Sauce Demo e-commerce platform
- **Type:** Web Application + REST API
- **Features:** Login, product catalog, cart, checkout, order management
- **Timeline:** 3 weeks
- **Team:** 1 QA Lead + 2 Automation Engineers + 1 Manual Tester
- **Automation:** Playwright (UI) + pytest (API)
- **Target Coverage:** 85%

### Example 2: Payment Processing API
- **Application:** Payment API
- **Type:** REST API (no UI)
- **Endpoints:** /auth, /transactions, /refunds, /webhooks
- **Timeline:** 2 weeks
- **Team:** 1 QA Engineer
- **Automation:** Postman + Newman + pytest
- **Target Coverage:** 90%

### Example 3: Mobile Banking App (iOS & Android)
- **Application:** Mobile Banking App
- **Type:** Native iOS + Android
- **Features:** Login, account view, transfers, bill pay, notifications
- **Timeline:** 4 weeks
- **Team:** 1 QA Lead + 1 Mobile QA + 1 Manual Tester
- **Automation:** Appium (iOS & Android)
- **Target Coverage:** 80%

---

**Last Updated:** November 2024
**Version:** 1.0
