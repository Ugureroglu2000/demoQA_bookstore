# Bookstore API scenario coverage

Updated after execution, 2026-11-23. The source is DemoQA's
[Swagger UI](https://demoqa.com/swagger), which embeds an OpenAPI 2.0 document.
Identifiers below are local traceability IDs, not official product requirements.
Scenario coverage is not code coverage.

## Safety and execution constraints

- The existing account is read-only. Positive write and delete scenarios may
  operate only on a newly generated disposable account and its own collection.
- Cleanup must delete the disposable account and report failures explicitly. An
  interrupted create request or cleanup failure can leave an orphaned account;
  document that risk without printing credentials or tokens.
- A separate token-lifecycle probe issued a second token, then received HTTP
  401 when deleting with the first token. One generated probe account may
  remain; its identifier and credentials were not retained, so automated
  cleanup is no longer possible. Ask the service operator to identify and
  remove the orphaned `pwtest_` account created during this investigation.
- Positive catalog operations depend on at least two distinct available ISBNs.
- Existing API tests are [catalog.spec.ts](../tests/api/catalog.spec.ts).
  They cover the public catalog GET and empty-credential authorization rejection;
  a prior session reported both passing. They do not prove token authorization.
- Safe exploration observed a valid book GET (200), an invalid ISBN GET (400),
  and an unauthenticated account GET (401). A missing ISBN GET returned 500
  with an HTML server error; Swagger lists 400 for "Not Found" but does not
  specify a missing-parameter response. The expected 400 is an assumption
  requiring confirmation, not a verified missing-parameter contract.

## Priorities

P0 protects authentication and public catalog availability. P1 covers account
lifecycle, collection mutation, and authorization. P2 covers validation and
error-handling boundaries.

## Scenario inventory

| ID | Operation and expected outcome | Priority | Source | Test location / status |
|---|---|---|---|---|
| API-001 | `POST /Account/v1/Authorized`: valid disposable credentials return authorization success | P0 | Swagger 200 | Automated; passed |
| API-002 | Same operation rejects empty or invalid credentials | P0 | Swagger 400/404 | Automated; passed |
| API-003 | `POST /Account/v1/GenerateToken`: valid disposable credentials return a successful token and expiry | P0 | Swagger 200 / TokenViewModel | Automated; passed |
| API-004 | Same operation rejects invalid or missing credentials without issuing a token | P1 | Swagger 400 / TokenViewModel | Automated; passed |
| API-005 | `POST /Account/v1/User`: create a uniquely named disposable account | P1 | Swagger 201 / CreateUserResult | Automated; passed |
| API-006 | Same operation rejects duplicate registration | P2 | Swagger 404/406 | Automated; passed |
| API-007 | `GET /Account/v1/User/{UUID}`: authorized disposable account returns its ID and collection | P1 | Swagger 200 / GetUserResult | Automated; passed |
| API-008 | Same operation rejects missing or invalid authorization | P1 | Swagger 401 | Automated; passed |
| API-009 | `DELETE /Account/v1/User/{UUID}`: delete the disposable account and verify access fails | P1 | Swagger 204/401 | Automated; passed |
| API-010 | Same delete operation rejects missing or invalid authorization | P1 | Assumption: unauthorized requests return 401 | Automated; **failed**: invalid token returned HTTP 200 for a nonexistent user |
| API-011 | `GET /BookStore/v1/Books`: 200 with a nonempty book list and usable ISBNs | P0 | Swagger 200 / AllBooksModal | Automated; passed |
| API-012 | `GET /BookStore/v1/Book`: known ISBN returns matching metadata | P1 | Swagger 200 / BookModal | Automated; passed |
| API-013 | Same operation rejects an invalid ISBN | P2 | Swagger 400 | Automated; passed |
| API-014 | Same operation rejects a missing ISBN with a client error | P2 | Swagger requires ISBN | Automated; **failed**: HTTP 500, expected 400 |
| API-015 | `POST /BookStore/v1/Books`: add a catalog ISBN to the disposable account | P1 | Swagger 201 / AddListOfBooks | Automated; passed |
| API-016 | Same operation rejects missing or invalid authorization | P1 | Swagger 401 | Automated; passed |
| API-017 | `PUT /BookStore/v1/Books/{ISBN}`: replace a disposable account's book with another ISBN | P1 | Swagger 200 / ReplaceIsbn | Automated; passed |
| API-018 | Same operation rejects missing or invalid authorization | P1 | Swagger 401 | Automated; passed |
| API-019 | `DELETE /BookStore/v1/Book`: remove one book from the disposable account and verify | P1 | Swagger 204 / StringObject | Automated; passed |
| API-020 | Same operation rejects missing or invalid authorization | P1 | Swagger 401 | Automated; passed |
| API-021 | `DELETE /BookStore/v1/Books`: remove all books from the disposable account and verify | P1 | Swagger 204 / UserId | Automated; passed |
| API-022 | Same operation rejects missing or invalid authorization | P1 | Swagger 401 | Automated; passed |

All scenarios link to [catalog tests](../tests/api/catalog.spec.ts) or
[Swagger tests](../tests/api/swagger.spec.ts); disposable setup and cleanup are
in [fixtures](../tests/api/fixtures.ts). Latest full run: 20 passed, 2 failed,
0 skipped, using one worker and no retries.

## Endpoint traceability matrix

Each operation is mapped to positive and negative scenarios where applicable.
Probe observations are distinguished from the latest automated results.

| Local requirement | Swagger operation | Scenarios | Coverage / execution |
|---|---|---|---|
| API-REQ-01 | POST `/Account/v1/Authorized` | API-001, API-002 | Automated; passed |
| API-REQ-02 | POST `/Account/v1/GenerateToken` | API-003, API-004 | Automated; passed |
| API-REQ-03 | POST `/Account/v1/User` | API-005, API-006 | Automated; passed |
| API-REQ-04 | GET `/Account/v1/User/{UUID}` | API-007, API-008 | Automated; passed |
| API-REQ-05 | DELETE `/Account/v1/User/{UUID}` | API-009, API-010 | Automated; API-010 failed for invalid token |
| API-REQ-06 | GET `/BookStore/v1/Books` | API-011 | Automated; passed |
| API-REQ-07 | GET `/BookStore/v1/Book` | API-012, API-013, API-014 | Automated; API-014 failed |
| API-REQ-08 | POST `/BookStore/v1/Books` | API-015, API-016 | Automated; passed |
| API-REQ-09 | PUT `/BookStore/v1/Books/{ISBN}` | API-017, API-018 | Automated; passed |
| API-REQ-10 | DELETE `/BookStore/v1/Book` | API-019, API-020 | Automated; passed |
| API-REQ-11 | DELETE `/BookStore/v1/Books` | API-021, API-022 | Automated; passed |

## Assumptions and open questions

- The live service may differ from Swagger in status codes and error shapes;
  actual discrepancies must not be hidden with broad status-code assertions.
- Deleting a user returned 204 and subsequent access with the token returned
  401; the latter establishes access revocation, not independent proof of
  physical deletion.
- API-014 assumes missing ISBN should return 400; Swagger requires the
  parameter but does not specify the missing-parameter response.
- API-010 found that deleting a nonexistent user with an invalid token
  returned HTTP 200 and a "User Id not correct!" error body. This violates
  the assumed 401 status; Swagger lists 200 and 401 without specifying
  precedence for an invalid token plus nonexistent ID. This does not
  demonstrate deletion of an account.
- Service-side token expiry, account cleanup guarantees, and rate limits were
  not supplied. Generating a second token may revoke the first. The existing
  user must never be deleted or modified.
