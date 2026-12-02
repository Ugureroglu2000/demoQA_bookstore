---
name: create-tests
description: Gather requirements for a new implementation or existing functionality, analyze the application and test framework, document scenario coverage and traceability, then create and run user-selected tests and update their coverage status.
---

# Create tests and a coverage document

Follow this workflow when asked to create tests and a coverage document for a feature or existing functionality. Use the user's existing information and project conventions; do not assume a particular language, framework, or test type.

## 1. Gather information

Before creating or changing any documents or tests, ask whether the request concerns a **new implementation** or **existing functionality**. If the user has already answered, do not ask again. Use the available structured question tool to gather missing information in short, related groups, and accept links or paths as well as descriptions.

For a **new implementation**, ask:

- What is the user story or requirement, including acceptance criteria and expected behavior? Where is it implemented?
- Is there a visual image or design? If yes, request the image or a link or path to it.
- Are there API calls? If yes, request the available endpoint, method, request and response examples or schema, authentication method, and relevant error behavior.
- Is there a high-level architecture (HLA) diagram? If yes, request the diagram or a link or path to it.

For **existing functionality**, ask:

- What functionality or property should be tested, and where is it located?
- Are there related tests? If yes, request their locations.
- What are the expected behavior and relevant requirements or acceptance criteria?

For **either case**, ask:

- Where is the test automation framework? Where should the new tests be located?
- Is there a separate development implementation framework or application codebase? If yes, where is it located?
- What environments, test data, and access are available, and are there restrictions on running tests or changing data?

Do not request passwords, tokens, or other secret values. Ask for environment variable names or secret-store references instead. If information or artifacts are unavailable, record the gap and clarify it when necessary rather than inventing details. Do not proceed past a missing detail that is essential to locate the framework, determine expected behavior, or safely run tests.

## 2. Analyze the feature and frameworks

Read the supplied requirements, available images and diagrams, API information, application code, and existing tests. Inspect the test framework's configuration, dependencies, test organization, fixtures, naming conventions, commands, and reporting. Inspect the development framework when its location is provided.

Identify the feature's observable behavior, boundaries, dependencies, risks, and relevant existing coverage. Consider applicable positive, negative, boundary, validation, error-handling, accessibility, security, UI, API, and integration scenarios, without treating irrelevant categories as required. Distinguish evidence from assumptions and note gaps or inaccessible artifacts. Avoid claiming exhaustive coverage when requirements or system behavior are unknown.

For an existing feature, inspect related automated tests and their assertions, not just their names, and map them to scenarios. Identify scenarios that are fully or partially automated and those that still need automation. If coverage cannot be determined from the available evidence, mark it as unknown rather than assuming it is absent or complete.

## 3. Create the initial coverage document

Before creating tests, create a feature-named Markdown coverage document in the test framework's `doc/` folder, following existing naming conventions if appropriate; otherwise use `doc/<feature-name>-coverage.md`, with a filesystem-safe feature name. Update an existing coverage document for the same feature if appropriate, preserving unrelated content. Link or reference supplied requirements and artifacts without copying secrets.

Document all scenarios identifiable from the available evidence, including already-covered and not-yet-covered scenarios. For each scenario include:

- A stable, unique test ID, feature name, scenario and expected outcome.
- A risk-based priority (for example P0 critical, P1 high, P2 medium, P3 low), with the priority definitions.
- The related requirement or acceptance criterion, and any relevant source or artifact reference.
- Existing or planned test location, automation/coverage status, and latest execution result where known.

For an existing feature, the initial document must clearly show which scenarios are already automated, with the corresponding test paths or identifiers, and which need new or additional automation, ordered or grouped by priority. Mark partial and unknown coverage explicitly. Assign priority based on the available requirements and risk evidence; note assumptions where business priority is unclear. Existing automation is not evidence that a test has passed unless a result is known.

Include a **traceability matrix** connecting each requirement or acceptance criterion to its scenario IDs, existing or planned automated tests, and current coverage and execution status. Record untested requirements, unmatched tests, assumptions, and open questions explicitly. If a requirement has no supplied identifier, assign a stable document-local identifier and distinguish it from an official ID. Do not report a planned test as implemented, or an unrun test as passing.

## 4. Ask the user to select tests

Present the document location and a concise list of scenario IDs, features, priorities, and coverage status. Ask the user which IDs to implement; accept individual IDs or ranges. Do not assume that all scenarios are selected. Clarify unknown IDs, ambiguous selections, and scenarios whose expected results cannot be determined before implementing them. Leave unselected scenarios documented as gaps or existing coverage, as appropriate.

## 5. Implement and run the selected tests

Create or update only the selected tests, following the framework's existing patterns and the agreed test location. Reuse fixtures and helpers where appropriate. Avoid duplicating an existing test that already covers a selected scenario; identify it and include it in the validation instead.

Run the smallest existing test command that covers the selected tests, using the configured environment and safe test data. Follow the user's access and data restrictions; do not perform destructive or external side effects without authorization. Report actual results, including failures, skipped tests, environment or access blockers, and the command used. Investigate and fix issues caused by the new tests, but do not claim a pass for tests that could not be run.

## 6. Update coverage and report

Analyze the implemented and existing selected tests against their scenarios and requirements. Update the coverage document and traceability matrix with actual test paths, implementation status, execution results, and remaining gaps. Preserve the distinction between scenario coverage and code coverage; report code coverage only when measured. If execution fails or is blocked, record that outcome and its reason rather than marking the scenario as passing.

Summarize the document and test locations, selected IDs, execution results, and any outstanding gaps or blockers. Never state that all possible scenarios or tests pass unless the available evidence supports that claim.
