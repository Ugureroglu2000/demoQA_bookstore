import { test, expect } from "./fixtures";

const nonexistentUserId = "00000000-0000-0000-0000-000000000000";
const invalidUsername = "nonexistent_test_user_572849";
const invalidPassword = "invalid-test-value";

test("@API-001 authorized returns true for a disposable account", async ({ client, account }) => {
  const response = await client.isAuthorized(account.username, account.password);
  expect(response.status()).toBe(200);
  expect(await response.json()).toBe(true);
});

test("@API-003 token generation succeeds for a disposable account", async ({ account }) => {
  expect(account.token.length).toBeGreaterThan(0);
  expect(Number.isNaN(Date.parse(account.tokenExpires))).toBe(false);
});

test("@API-004 invalid credentials do not issue a token", async ({ client }) => {
  const response = await client.generateToken(invalidUsername, invalidPassword);
  expect(response.status()).toBe(200);
  const body: { token?: unknown; status?: unknown } = await response.json();
  expect(body.status).toBe("Failed");
  expect(body.token).toBeNull();
  expect((await client.generateToken("", "")).status()).toBe(400);
});

test("@API-005 create a disposable account with an ID", async ({ account }) => {
  expect(account.userId.length).toBeGreaterThan(0);
});

test("@API-006 duplicate registration is rejected", async ({ client, account }) => {
  const response = await client.createUser(account.username, account.password);
  expect(response.status()).toBe(406);
});

test("@API-007 authorized account lookup returns its identity and collection", async ({ client, account }) => {
  const response = await client.getUser(account.userId, account.token);
  expect(response.status()).toBe(200);
  const body: { userId?: unknown; username?: unknown; books?: unknown } = await response.json();
  expect(body.userId).toBe(account.userId);
  expect(body.username).toBe(account.username);
  expect(Array.isArray(body.books)).toBe(true);
});

test("@API-008 account lookup rejects missing and invalid authorization", async ({ client }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.getUser(nonexistentUserId, token)).status()).toBe(401);
  }
});

test("@API-009 delete a disposable account", async ({ client, account }) => {
  const response = await client.deleteUser(account.userId, account.token);
  expect(response.status()).toBe(204);
  account.deleted = true;
  expect((await client.getUser(account.userId, account.token)).status()).toBe(401);
});

test("@API-010 account deletion rejects missing and invalid authorization", async ({ client }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.deleteUser(nonexistentUserId, token)).status()).toBe(401);
  }
});

test("@API-012 known ISBN returns matching book metadata", async ({ client, catalogIsbns }) => {
  const response = await client.getBook(catalogIsbns[0]);
  expect(response.status()).toBe(200);
  const body: { isbn?: unknown; title?: unknown; author?: unknown } = await response.json();
  expect(body.isbn).toBe(catalogIsbns[0]);
  expect(typeof body.title).toBe("string");
  expect(typeof body.author).toBe("string");
});

test("@API-013 invalid ISBN is rejected", async ({ client }) => {
  expect((await client.getBook("invalid-isbn")).status()).toBe(400);
});

test("@API-014 missing ISBN returns the expected client error", async ({ client }) => {
  expect((await client.getBook()).status()).toBe(400);
});

test("@API-015 add a book to a disposable account", async ({ client, account, catalogIsbns }) => {
  expect((await client.addBooks(account.userId, [catalogIsbns[0]], account.token)).status()).toBe(201);
  const response = await client.getUser(account.userId, account.token);
  expect(response.status()).toBe(200);
  const body: { books: Array<{ isbn: string }> } = await response.json();
  expect(body.books.map((book) => book.isbn)).toContain(catalogIsbns[0]);
});

test("@API-016 adding a book rejects missing and invalid authorization", async ({ client, catalogIsbns }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.addBooks(nonexistentUserId, [catalogIsbns[0]], token)).status()).toBe(401);
  }
});

test("@API-017 replace a book in a disposable account", async ({ client, account, catalogIsbns }) => {
  const [original, replacement] = catalogIsbns;
  expect((await client.addBooks(account.userId, [original], account.token)).status()).toBe(201);
  expect((await client.replaceBook(account.userId, original, replacement, account.token)).status()).toBe(200);
  const response = await client.getUser(account.userId, account.token);
  expect(response.status()).toBe(200);
  const body: { books: Array<{ isbn: string }> } = await response.json();
  expect(body.books.map((book) => book.isbn)).toEqual([replacement]);
});

test("@API-018 replacing a book rejects missing and invalid authorization", async ({ client, catalogIsbns }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.replaceBook(nonexistentUserId, catalogIsbns[0], catalogIsbns[1], token)).status()).toBe(401);
  }
});

test("@API-019 delete one book from a disposable account", async ({ client, account, catalogIsbns }) => {
  const isbn = catalogIsbns[0];
  expect((await client.addBooks(account.userId, [isbn], account.token)).status()).toBe(201);
  expect((await client.deleteBook(account.userId, isbn, account.token)).status()).toBe(204);
  const response = await client.getUser(account.userId, account.token);
  expect(response.status()).toBe(200);
  const body: { books: Array<{ isbn: string }> } = await response.json();
  expect(body.books.map((book) => book.isbn)).not.toContain(isbn);
});

test("@API-020 deleting one book rejects missing and invalid authorization", async ({ client, catalogIsbns }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.deleteBook(nonexistentUserId, catalogIsbns[0], token)).status()).toBe(401);
  }
});

test("@API-021 delete all books from a disposable account", async ({ client, account, catalogIsbns }) => {
  expect((await client.addBooks(account.userId, catalogIsbns, account.token)).status()).toBe(201);
  expect((await client.deleteBooks(account.userId, account.token)).status()).toBe(204);
  const response = await client.getUser(account.userId, account.token);
  expect(response.status()).toBe(200);
  const body: { books: Array<{ isbn: string }> } = await response.json();
  expect(body.books).toHaveLength(0);
});

test("@API-022 deleting all books rejects missing and invalid authorization", async ({ client }) => {
  for (const token of [undefined, "invalid-test-token"]) {
    expect((await client.deleteBooks(nonexistentUserId, token)).status()).toBe(401);
  }
});
