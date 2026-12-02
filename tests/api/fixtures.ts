import { randomBytes, randomUUID } from "node:crypto";
import { test as base, expect } from "@playwright/test";
import { BookStoreClient } from "../../src/api/BookStoreClient";

export interface DisposableAccount {
  userId: string;
  username: string;
  password: string;
  token: string;
  tokenExpires: string;
  deleted: boolean;
}

interface ApiFixtures {
  client: BookStoreClient;
  account: DisposableAccount;
  catalogIsbns: [string, string];
}

export const test = base.extend<ApiFixtures>({
  client: async ({ request }, use) => {
    await use(new BookStoreClient(request));
  },
  account: async ({ client }, use) => {
    const username = `pwtest_${randomUUID().replace(/-/g, "")}`;
    const password = `A9!a${randomBytes(16).toString("hex")}`;
    let userId: string | undefined;
    let token: string | undefined;
    let account: DisposableAccount | undefined;

    try {
      const create = await client.createUser(username, password);
      expect(create.status(), "Disposable account creation must succeed").toBe(201);
      const created: { userID?: unknown; userId?: unknown } = await create.json();
      const id = created.userID ?? created.userId;
      if (typeof id !== "string" || !id) {
        throw new Error("Disposable account response lacked a user ID; manual cleanup may be required.");
      }
      userId = id;

      const response = await client.generateToken(username, password);
      expect(response.status(), "Disposable account token request must succeed").toBe(200);
      const result: { token?: unknown; status?: unknown; expires?: unknown } = await response.json();
      if (typeof result.token !== "string" || !result.token || result.status !== "Success") {
        throw new Error("Disposable account token was not issued; manual cleanup may be required.");
      }
      token = result.token;
      if (typeof result.expires !== "string" || !result.expires) {
        throw new Error("Disposable account token response lacked an expiry.");
      }
      account = { userId, username, password, token, tokenExpires: result.expires, deleted: false };
      await use(account);
    } finally {
      if (userId && !account?.deleted) {
        if (!token) {
          throw new Error(`Could not clean up disposable account ${userId}: no token was issued.`);
        }
        const cleanup = await client.deleteUser(userId, token);
        if (cleanup.status() !== 204) {
          throw new Error(`Could not clean up disposable account ${userId}: HTTP ${cleanup.status()}.`);
        }
      }
    }
  },
  catalogIsbns: async ({ client }, use) => {
    const response = await client.getBooks();
    expect(response.status()).toBe(200);
    const body: { books?: Array<{ isbn?: unknown }> } = await response.json();
    const values = [...new Set((body.books ?? []).map((book) => book.isbn).filter((isbn): isbn is string => typeof isbn === "string" && isbn.length > 0))];
    if (values.length < 2) throw new Error("The catalog must contain at least two distinct ISBNs.");
    await use([values[0], values[1]]);
  },
});

export { expect } from "@playwright/test";
