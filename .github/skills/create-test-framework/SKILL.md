---
name: create-test-framework
description: Gather framework requirements through a questionnaire, confirm the specification, then create or extend a test automation framework with the user's chosen language, tools, architecture, reporting, runner, and documentation. Use for requests to create, scaffold, or configure a test framework from supplied properties, regardless of technology or test style.
---

# Create a test automation framework

## Purpose and boundaries

Create a working framework from the user's requirements, not from a fixed stack.
Support different languages, automation tools, test styles, architectures, and
application types. BDD, Page Object Model, Python, Playwright, and Allure are
options, not requirements.

Follow the sequence: gather information, resolve decisions, confirm the complete
specification, explore, create the test strategy and test plan, then generate
and verify the framework. Editing this skill alone does not authorize framework
generation or dependency installation.

This file is the editable source of the workflow. Change its questions, policies,
or examples to customize future generations. Framework-specific answers belong
in the generated project's documentation, not as permanent defaults here.

## 1. Gather the common properties

Read information already supplied in the conversation and applicable project
guidance. Use the available structured question tool to ask for missing details.
Group related questions into short forms; do not ask again for clear answers.
Allow custom answers rather than restricting users to the examples below.

### How to present questions and answer options

Every question must show possible answers or example input, not just an
open-ended prompt. Apply these rules to follow-up questions as well:

- Use single-select fields for one choice, multi-select fields when several
  choices can apply, and yes/no fields for enablement.
- Always allow a custom answer. Include "Recommend for me" when a technical
  choice needs guidance, and "Not applicable" where appropriate.
- Use free-text fields for names, paths, URLs, and custom constraints, with
  clearly labeled examples in their descriptions. Do not prefill invented
  project values as if the user had supplied them.
- Show only options compatible with earlier answers. Ask dependent questions
  in a subsequent form when their options depend on an unanswered choice.
- Show runtime versions supported by the selected tools after verifying them;
  offer "Recommended supported version" and "Specify a version" rather than
  guessing version numbers.
- Explain defaults briefly and do not silently select a technology. Treat
  "Recommend for me" as a request for a recommendation, not automatic approval.
- Include units and semantics for numeric questions, for example "Parallel
  workers: 1 (serial), 2, 4, or another positive integer."

Use the following option catalog as editable suggestions, not as a fixed list
of supported combinations. Filter it for relevance and verify compatibility.

| Question | Suggested answers or example input |
| --- | --- |
| Project name and application | Free text; examples: `shop-ui-tests`, an internal customer portal |
| Test types (multiple) | Web UI; API; Mobile; Desktop; Unit; Other |
| API testing required as well? | Yes; No |
| API scope, if enabled | Free text; example: endpoints, operations, or user journeys to cover |
| Language | Python; TypeScript; JavaScript; Java; C#; Other; Recommend for me |
| Runtime version | Recommended supported version; Specify a version |
| Automation tool | Playwright; Selenium; Cypress; WebdriverIO; Appium; REST Assured; HTTP client appropriate to the language; Other; Recommend for me |
| Test runner | pytest; Playwright Test; Jest; Vitest; JUnit; TestNG; NUnit; xUnit; MSTest; Other; Recommend for me |
| Test style | BDD/Gherkin; Conventional tests; Data-driven; Keyword-driven; Combination; Other; Recommend for me |
| BDD implementation, if selected | pytest-bdd; Behave; Cucumber; Reqnroll; Other; Recommend for me |
| Architecture | Page Object Model; Screenplay; API client/service objects; Simple test modules; Combination; Other; Recommend for me |
| Target environments (multiple) | Local; Development; Test/QA; Staging; Other |
| Application URL | Free text; example: `https://test.example.com`; Not applicable |
| Browsers/devices (multiple) | Supported Chromium/Chrome, Firefox, WebKit/Safari, or Edge targets; Android; iOS; Custom device; Not applicable |
| Operating systems (multiple) | macOS; Windows; Linux; Android; iOS; Other |
| Initial test scope | User-supplied requirements; Existing tests; Propose a smoke suite for approval |
| Account/test-data source | Environment variables; Existing secret manager; Generated test data; Approved fixtures; Not applicable; Other |
| Destination path | Free text; examples: `/Users/<user>/projects/<name>`, `C:/projects/<name>` |
| Project mode | Create a new framework; Extend an existing framework |
| Reporting enabled | Yes; No; Recommend for me |
| Reporter | Allure; Native HTML reporter; JUnit XML; Other; Recommend for me |
| Failure evidence (multiple) | Screenshots; Traces; Video; Logs; Sanitized request/response details; None |
| Evidence timing | Failures only; Every test; Custom rule |
| Report output | Project-local generated directory; Custom path |
| Report history/retention | Separate results per run; Keep latest run only; Custom retention policy |
| Additional running script | Yes; No; Recommend for me |
| Script type | Native package command; Python; Shell; PowerShell; Other; Recommend for me |
| Runner controls (multiple) | Filter; Parallel; Count; Browser; Environment; Headless; Retries; Custom |
| Filter meaning | Names; Tags/categories; Files; Separate controls for multiple selectors; Other |
| Parallel model | Runner-native workers/processes; Threads if supported; Serial only; Recommend for me |
| Parallel workers | 1 (serial); 2; 4; Another supported positive integer |
| Count meaning | Repeat each selected test; Limit the number of selected tests |
| Count default | 1; 2; 5; Another positive integer |
| Browser selection per run | One browser; Multiple browsers, if supported |
| Headless default | Headless; Headed; Not applicable |
| Retries | Disabled (0); 1; 2; Another supported nonnegative integer |
| Test annotations (multiple) | Priority: P0, P1, P2, P3, ... custom priority; suite: Smoke, Regression; feature names; custom tags/markers; Recommend for me; None |
| Code conventions | Existing project conventions; Language-standard conventions; Custom rules |
| Page strings/locators | Named locator and expected-text variables before methods, with page-level assertions; Compatible existing pattern; Custom rule; Not applicable |
| Function comments | One-line purpose comment for every function; Only non-obvious logic; Existing conventions |
| Documentation (multiple) | README; Test plan with embedded requirements matrix (required); Separate test strategy (required); Additional documents |
| Configuration source | Environment variables; Configuration files without secrets; Existing configuration system; Combination |
| Test-state isolation | Fresh state per test; Approved reusable state with reset; Recommend for me |
| Cleanup | Automatic test-owned resource cleanup; Explicit cleanup command; Custom policy |
| CI integration | None for now; GitHub Actions; Azure Pipelines; GitLab CI; Jenkins; Other |
| Dependency management | Existing project tooling; Standard tooling for the selected language; Custom tool |
| Other constraints | None; Accessibility checks; Custom requirements supplied as text |
| Final confirmation | Approve and create; Edit requirements; Cancel |

### Properties of framework

Ask:

- What is the framework/project name, and what application will it test?
- What test types are needed: web UI, API, mobile, desktop, unit, or a mixture?
- Is API testing required as well? Ask explicitly with a yes/no question. If
  yes, ask which API endpoints, operations, or workflows are in scope and how
  API authentication and test data will be provided; do not request credentials
  in chat.
- Which programming language and runtime version should it use?
- Which automation library/tool and test runner should it use?
- Which test style is wanted: BDD/Gherkin, conventional tests, data-driven,
  keyword-driven, or another style?
- Which architecture is wanted: Page Object Model, Screenplay, API clients,
  another pattern, or a recommendation?
- Which target environments, URLs, browsers/devices, and operating systems
  should be supported?
- Which initial journeys or requirements should be automated, and what
  authorized accounts or test data will be available?
- How should tests be annotated and grouped? Choose any relevant priority
  annotations (for example P0, P1), suite annotations (for example Smoke,
  Regression), feature names, a custom scheme, or a recommendation. Clarify
  whether more than one annotation may be applied to a test.

If the user is unsure, recommend a compatible combination with a short reason
and ask for approval. Do not silently select a language, BDD implementation, or
architecture. Do not request real credentials in the questionnaire; agree on
environment variable names or an existing secret-management mechanism.

### Location of framework

Ask:

- What is the absolute destination path?
- Is this a new framework or an extension of an existing project?

Resolve abbreviated/relative locations with the user. Inspect the destination
before writing. Preserve existing files and unrelated changes; ask before
overwriting conflicting content.

### Reporting

Ask whether reporting is required.

If yes, ask:

- Which reporter: Allure, the chosen runner's HTML reporter, another, or a
  recommendation?
- What failure evidence should be attached: screenshots, traces, video, logs,
  request/response details, or none?
- When should evidence be captured: failures only, every test, or another rule?
- Are report output location, history, or retention requirements specified?

Only offer evidence supported by the test type and tool. For API-only tests,
for example, ask about sanitized request/response evidence, not screenshots.
If reporting is no, do not install a reporting adapter or viewer.

### Additional running script

Ask whether a separate running script is required.

If yes, ask:

- What script type and supported platforms are preferred, or may the skill
  recommend a native package command, Python, shell, or PowerShell entry point?
- Which controls are needed: filter, parallel, count, browser, environment,
  headless mode, retries, or custom options?
- What should each selected control mean, and what are its defaults?

Clarify ambiguous controls. In particular:

- Filter: test names, tags/categories, files, or another selector?
- Parallel: number of workers, processes, threads, or another supported model?
- Count: repetitions of each selected test or a limit on selected tests?
- Browser: which supported browser names, and one or multiple per invocation?

Do not treat retries as repetitions. Omit irrelevant controls unless explicitly
requested. If no separate script is wanted, document the native runner commands.

### Additional properties

Ask for any remaining requirements, including:

- Code organization, naming, formatting, comments, and locator/string placement.
  When page objects are selected, include reusable named locator variables,
  expected-text variables, and page-level text/title/description assertions in
  the specification. Resolve conflicting existing conventions before approval.
- Any additional annotation implementation constraints not already captured in
  the test-grouping question, such as required naming or reporting conventions.
- Configuration, test data, isolation, cleanup, and secret handling.
- README content, paths for the required separate test strategy and test plan,
  and any additional documentation needs. The test plan includes its
  requirements matrix.
- CI integration, dependency management, accessibility, or other constraints.

For the required test strategy, invoke the `create-test-strategy` skill when
available and follow `.github/skills/create-test-strategy/SKILL.md` for its
requirements gathering, system exploration, findings confirmation, writing,
and verification. Coordinate its questions and approval gates with framework
creation, and do not write the strategy until its exploration findings have
been confirmed.

For the required test plan, invoke the `create-test-plan` skill when available
and follow `.github/skills/create-test-plan/SKILL.md` for its requirements
gathering, test plan generation, and verification. The test plan workflow will
gather detailed testing requirements, create a comprehensive 17-section test
plan document (including an objectives, scope, features, test approach, test
scenarios, traceability matrix, automation plan, environment, test data, entry/exit
criteria, defect management, roles, schedule, risks, reporting, and sign-off
sections), and verify completeness before framework generation proceeds.

Offer a README covering setup, architecture, execution, reporting, and
troubleshooting. Always create the test strategy and test plan as separate
documents before creating the framework, with the requirements traceability
matrix as a dedicated section inside the plan. Honor any additional
documentation already requested.

### Preserve gathered requirements

- Keep a checklist of every explicit user requirement, answer, applicable
  project constraint, and recommendation the user approved. Classify each as
  confirmed, approved recommendation, not applicable, or unresolved.
- Do not turn an unanswered question, an assumption, or a recommendation into
  an approved requirement. Resolve material gaps and conflicts with the user
  before requesting final approval.
- For each confirmed choice, identify which generated behavior, configuration,
  test, or documentation must reflect it. Preserve explicit "No" answers as
  constraints; for example, do not add reporting or a separate runner when
  declined.

## 2. Confirm a complete specification

Check that all gathered choices—not only the language, automation library,
test runner, and architecture—are mutually compatible, including test types,
runtime, reporting, runner controls, CI, and project constraints. Use project
files and official documentation/package metadata when needed. If a combination
is unsupported or conflicts with the existing project, explain the constraint
and ask the user to select a viable alternative.

Summarize the collected information using these exact top-level categories:
Include all applicable answers under these categories, including API scope and
the requested separation of API tests/utilities, rather than silently omitting
details that do not fit the category labels.

```text
Properties of framework:
  Name and application:
  Test types and initial scope:
  Language and runtime:
  Automation tool and test runner:
  Style and architecture:
  Target environments and browsers/devices:
  Configuration and test data:
Location of framework:
  Absolute path:
  New or existing project:
Reporting:
  Enabled and reporter:
  Evidence and capture policy:
  Output and retention:
Additional running script:
  Enabled and script type:
  Controls, meanings, and defaults:
additional properties:
  Code conventions:
  Test annotations and grouping:
  Documentation deliverables:
  Other constraints:
```

Mark irrelevant fields as not applicable and explicitly list unresolved items.
Distinguish confirmed user requirements from approved recommendations and any
remaining assumptions. Ask the user to approve or edit the complete summary
using the structured question tool.
Do not generate deliverable files or install dependencies until approval is
received and material decisions are resolved. After approval, follow the
strategy skill's exploration and findings-confirmation gate, then create the
strategy and plan before the framework in the same task. Do not ask for a
second start command; the required strategy findings approval still applies.

## 3. Create the strategy, plan, and framework in sequence

**Workflow order (CRITICAL):**
1. Create Test Strategy (using create-test-strategy skill)
2. Create Test Plan (using create-test-plan skill) ← AFTER strategy approved
3. Create Test Framework (this framework based on strategy & plan)
4. Update Test Plan & Traceability Matrix (after framework implementation)

### Step 3.1: Create Test Strategy

1. Inspect destination contents, repository guidance, and existing tooling.
   Preserve existing project conventions and unrelated files; do not overwrite
   conflicting content without approval.
2. Follow the strategy skill's read-only exploration workflow within the
   approved scope, using only authorized environments and accounts. Do not
   bypass access controls or request credentials in chat. Present the findings
   and obtain the strategy skill's required approval before writing the strategy.
3. Create and verify the separate test strategy at the agreed path using the
   full `create-test-strategy` workflow. Derive candidate scenarios for each
   identified flow, including applicable positive, negative, boundary, and error
   cases. Ground scenarios in supplied requirements and observed behavior; label
   assumptions, unknowns, and inaccessible areas instead of inventing requirements
   or claiming literally exhaustive coverage.

### Step 3.2: Create Test Plan (AFTER strategy is approved)

**IMPORTANT: Do not create the framework until BOTH strategy AND plan are complete and approved.**

1. Invoke the `create-test-plan` skill to generate the comprehensive test plan
   - Use `/create-test-plan` command if available, or use the create-test-plan SKILL.md
   - Follow `.github/skills/create-test-plan/SKILL.md` complete workflow
   - Gather test planning requirements based on:
     * Approved test strategy findings
     * Framework decisions (language, tools, architecture, timeline)
     * Application scope and features identified in strategy
   
2. Generate a comprehensive 17-section test plan document:
     * Section 1: Objective
     * Section 2: Scope
     * Section 3: Features / Requirements to Test
     * Section 4: Test Approach
     * Section 5: Test Scenarios / Coverage
     * Section 6: **Traceability Matrix** (maps requirements to test cases)
     * Section 7: Automation Plan
     * Section 8: Test Environment
     * Section 9: Test Data
     * Section 10: Entry Criteria
     * Section 11: Exit Criteria
     * Section 12: Defect Management
     * Section 13: Roles and Responsibilities
     * Section 14: Schedule / Milestones
     * Section 15: Risks and Dependencies
     * Section 16: Reporting
     * Section 17: Sign-Off

3. Verify test plan completeness:
   - All 17 sections are populated with project-specific details
   - Requirements Traceability Matrix includes:
     * Requirement IDs mapped to test scenarios
     * Coverage status (Covered/Partial/Not Covered)
     * Automation status (Automated/Manual/Planned)
     * Coverage metrics and summaries
   - Entry/Exit criteria are aligned with framework timeline
   - Test approach matches approved framework architecture
   - Confirm plan file exists and is nonempty

### Step 3.3: Create Test Framework (AFTER both strategy AND plan approved)

1. Verify both strategy and test plan documents are complete and approved:
   - Test Strategy: documented at agreed path, findings confirmed
   - Test Plan: 17-section document generated, traceability matrix complete
   - Do NOT proceed to framework creation if either is missing or incomplete

2. Use the selected ecosystem's standard package manager and project layout.
   Verify dependency compatibility; declare dependencies before installing them.
   Prefer project-local tooling and do not install global tools without approval.

3. Implement only the approved stack and features. Do not force a universal
   directory structure or add unused libraries. Use the approved answers as
   acceptance criteria: every confirmed requirement must be implemented or
   explicitly documented as not applicable, and no unapproved feature may be
   added.
   As soon as the native test command and configuration exist, create the
   approved additional runner at its agreed path, wire it to that command, and
   implement its agreed controls. Verify its help/usage entry point before
   writing the README. A README command or a planned file is not a delivered
   runner; do not defer runner creation until documentation is finished. If a
   separate runner was declined, retain the native command only.

4. Keep test types clearly separated. When API testing is approved alongside
   web UI testing, put API tests in a distinct API test area and create
   API-specific reusable utilities/clients separately from UI tests and UI
   utilities. Share only genuinely common configuration or helpers. Do not add
   API tests or dependencies when API testing was declined or is out of scope.

5. Separate test intent from reusable interactions and configuration. Use
   Gherkin and step definitions only for BDD; page objects only where selected
   and applicable; API clients or other patterns where appropriate.

6. Add an executable test scope based on approved requirements and the agreed
   scenario set. Do not invent business coverage or leave passing placeholder
   tests.

7. Apply the agreed test annotations using the selected runner's native
   markers/tags where possible. Keep priorities (such as P0/P1) distinct from
   suite types (such as Smoke/Regression) and feature grouping; allow agreed
   combinations, and do not silently invent categories.

8. Implement requested reporting and evidence, and finish validating the
    already-created runner and its controls.

9. Write documentation matching the implemented commands and behavior using
    the bounded documentation workflow below. Update the strategy and plan as
    needed to reflect implementation evidence.

### Step 3.4: Update Test Plan & Traceability Matrix (AFTER framework implementation)

After the test framework is implemented and tests are created, update the test plan:

1. Update the Traceability Matrix section in the test plan against the actual 
   delivered tests:
   - Link each requirement to its implemented test(s)
   - Mark implementation status as Complete/Planned/Deferred
   - Set execution status as "not run" until verified
   - Update coverage metrics based on actual test count

2. Reconcile the test plan with observed framework structure:
   - Verify all 17 sections still align with implementation
   - Update Test Approach section if framework differs from plan
   - Update Automation Plan with actual tool/framework details
   - Review and update Entry/Exit Criteria if needed

3. Update the Traceability Matrix again with execution results:
   - Mark tests as run/not run after test execution
   - Update coverage statistics
   - Note any gaps or unimplemented scenarios
   - Document workarounds or deferred requirements

### Step 3.5: Verification

Check the delivered files, behavior, and documentation against the approved
requirement checklist. If a requirement cannot be implemented as approved,
explain why and get the user's decision before substituting a different
behavior or technology.

Use stable selectors and the tool's synchronization mechanisms for UI tests.
Isolate mutable state between tests and parallel workers. Keep secrets outside
source control. Surface invalid configuration and operational failures clearly.
Apply requested code conventions consistently, including any one-line function
comments or declarations-before-methods rule.

### Page object implementation rules

When Page Object Model is selected:

- Locate elements once as reusable, descriptively named locator variables or
  fields, initialized before action/assertion methods using the language's
  normal constructor or field conventions. Methods must use those variables
  rather than repeating inline selector expressions.
- Store locator abstractions, not eagerly resolved DOM elements or element
  handles that can become stale. For tools without lazy locators, store named
  selector definitions and resolve them through the existing helper when used.
  For repeated components, use a named parameterized locator helper.
- Assign expected page text, titles, and descriptions to named constants,
  fields, or approved test-data variables before methods. Keep expected values
  independent of actual UI text; never read text and assert it equals itself.
- Implement meaningful assertions inside the relevant page object, such as
  `assert_loaded`, `assert_title`, or `assert_description`. Reuse the named
  locators and expected values with the selected tool's retrying assertions or
  supported waits. Check the browser title through its native assertion API
  where applicable; not every page needs all three kinds of checks.
- Tests or BDD steps must call these assertion methods at relevant journey
  checkpoints. Cover the in-scope page text, title, or description established
  by requirements and application exploration; visibility or URL checks alone
  do not replace content assertions. Keep scenario orchestration in tests or
  steps, not inside page objects.
- Verify locator reuse, expected-value reuse, and invocation of page assertions
  during review and smoke execution. Do not add empty assertion methods or
  invented expected copy to satisfy the structure.

### Reporting implementation rules

- Use the selected reporter's supported adapter and lifecycle hooks.
- Attach evidence to the correct test result before relevant resources close.
  Avoid duplicate attachments and collisions between concurrent workers.
- If failure evidence cannot be captured, report why without replacing the
  original test failure or creating resources solely to disguise missing evidence.
- Sanitize sensitive evidence and ignore generated artifacts in source control.
- Distinguish the test adapter from any separately required viewer/CLI.
  Missing report-viewing tools must not conceal test results.

### Runner implementation rules

- Treat an approved additional runner as a required executable deliverable,
  not documentation-only work. Verify the file/package entry point exists,
  resolves the native runner from the supported working directory, and exposes
  the documented invocation. Set executable permissions when direct execution
  is the agreed interface.
- Validate controls and values before execution and provide useful help.
- Map options to native runner capabilities where possible; avoid custom
  orchestration when existing tools meet the requirement.
- Pass arguments safely without shell evaluation of user-provided strings.
- Preserve test exit status, including failures and empty selections.
- Define selection, repetition, browser expansion, and parallelism interactions
  explicitly. Do not silently reinterpret unsupported options.
- Keep cleanup scoped to known generated paths and preserve unrelated results.
- Add focused tests for nontrivial argument mapping, invalid values, and
  exit-status propagation.

### Documentation rules

#### Bounded documentation workflow

- Create and verify the strategy at step 3 and the initial test plan/matrix at
  step 4 before creating framework files. Then create executable framework files
  and the approved runner before the README. Update the plan as implementation
  evidence becomes available.
- Use file-edit tools to write documentation directly. After creating the
  required strategy and plan and the executable framework files, create a
  concise, complete README, then add any agreed detail in bounded section-sized
  edits. Do not use an interactive editor, a long shell heredoc, or a
  long-running command to generate Markdown.
- Read back each written document to confirm it was saved. If a write fails or
  stalls, inspect the tool result and destination before retrying; resume only
  missing sections rather than regenerating the entire document. Do not
  repeatedly issue the same failing write. If a bounded retry also fails,
  report the blocker explicitly and leave the documentation requirement marked
  incomplete. If the strategy or initial test plan is blocked, do not proceed
  with framework generation; otherwise continue independent implementation and
  verification.
- Do not launch tests, dependency installation, report servers, or viewers as
  part of a documentation write. Keep verification separate, bound commands
  with suitable timeouts, and do not wait for an interactive viewer to exit.
- Before handover, check that every agreed document and runner entry point
  exists and is nonempty, and that README commands match actual files and
  configuration. Report missing deliverables as incomplete, never as success.

Always provide the agreed README and separate test strategy and test plan.
Create the strategy by following `.github/skills/create-test-strategy/SKILL.md`
in full. Its exploration, confirmation, 16-section structure, appendices, and
verification checklist apply; the framework test plan remains a separate
deliverable with its own requirements traceability matrix.

The `## Requirements Traceability Matrix` section in the test plan must include
requirement ID,
source/assumption, requirement, priority, test/scenario ID and link,
implementation status, and execution status. Create the initial matrix before
framework generation and update it after tests are generated and executed.
The test plan must include concrete scenarios, priorities, prerequisites,
execution sequence, entry/exit criteria, deliverables, responsibilities, and
constraints. After tests run, append a post-execution quality, coverage, and
traceability report, followed by actionable quality-improvement suggestions, to
the end of the test plan.

Link documentation to delivered tests. Distinguish planned, implemented, passed,
failed, and not-run states. Never mark unexecuted tests as passed.

## 4. Verify and hand over

Use the smallest relevant checks for the selected stack:

1. Validate syntax/build/types and test discovery.
2. Verify that the approved runner file/entry point exists and its help command
   terminates successfully. Run focused runner tests and verify each approved
   control, including execution through the runner rather than only direct
   native test commands.
3. Execute the agreed smoke tests against the authorized environment.
   For page objects, confirm those tests invoke page-level content assertions
   using named locators and independent expected-text/title/description values.
4. Check a combined-controls run, verifying actual selected/executed counts,
   browser choices, and isolation rather than only process success.
5. If failure evidence is enabled, use a controlled failing test to check a
   nonzero exit status, failed report result, and correctly linked nonempty
   evidence. Verify worker association when parallelism is enabled.
6. Keep deliberately failing checks outside the default suite and remove
   temporary validation files after use.
7. Generate/view the report when tooling is available. If blocked, verify what
   is possible and state precisely what remains unverified.
8. Reconcile documentation and traceability with observed results.
9. Review test quality (including assertion relevance, isolation, stability,
   and maintainability) and coverage against approved requirements and the
   explored application scope. Verify that every in-scope requirement has an
   appropriate test or a documented gap, and that matrix implementation and
   execution statuses agree with the delivered tests and actual run results.
   Also verify each approved questionnaire answer against the delivered
   framework, configuration, commands, and documentation; report any
   requirement that is incomplete, blocked, or intentionally not applicable.
10. Append a "Post-Execution Quality, Coverage, and Traceability Report"
    section to the test plan. Summarize the tests run and outcomes,
    test-quality findings, requirement/scenario coverage and gaps, matrix
    consistency, and blocked or unverified areas. Report quantitative coverage
    only when it was actually measured, identifying its basis. If a test could
    not be run, mark it not run/blocked and state why; never imply it passed.
11. Immediately after that report, append a "Quality Improvement Suggestions"
    section to the test plan. List specific, prioritized, evidence-based
    suggestions that address observed test-quality issues or meaningful
    coverage gaps; state expected benefit and a concise next action. Do not
    present speculative changes as defects, and say when no actionable
    suggestions were identified.

Conclude with the destination, delivered features, checks run, and limitations.
Do not claim complete verification when tools, access, or credentials are missing.

## Example input, not a default

```text
Properties of framework: Python, Playwright, BDD, Page Object Model
Location of framework: /Users/UEL01/Playwright/Saucedemo
Reporting: Allure; attach screenshots on failure
Additional running script: Yes; filter, parallel, count, browser
additional properties:
  Put strings and locators before page methods.
  Add a one-line purpose comment above each function.
  README: setup, basic properties, architecture, runner usage.
  Include the requirements matrix inside the test plan.
```

For this example, still resolve count/filter semantics, application scope, and
other missing decisions before confirmation. A TypeScript non-BDD framework,
a Java API framework, or a C# desktop framework must follow the same questionnaire
without inheriting Python, Playwright, BDD, screenshot, or SauceDemo assumptions.
