import { test, expect } from "@playwright/test";
import { BookStoreClient } from "../../src/api/BookStoreClient";

test.describe("DemoQA public catalog API", () => {
  test("@API-011 GET /BookStore/v1/Books returns a catalog", async ({ request }) => {
    const client = new BookStoreClient(request);
    const response = await client.getBooks();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.books.length).toBeGreaterThan(0);
    expect(typeof body.books[0].isbn).toBe("string");
    expect(body.books[0].isbn.length).toBeGreaterThan(0);
  });

  test("@API-002 empty and invalid credentials are rejected", async ({ request }) => {
    const client = new BookStoreClient(request);
    const empty = await client.isAuthorized("", "");
    expect(empty.status()).toBe(400);

    const invalid = await client.isAuthorized("nonexistent_test_user_572849", "invalid-test-value");
    expect(invalid.status()).toBe(404);
  });
});
