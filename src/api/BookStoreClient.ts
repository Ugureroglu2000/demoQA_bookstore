import { APIRequestContext, APIResponse } from "@playwright/test";

export class BookStoreClient {
  constructor(private readonly request: APIRequestContext) {}

  async getBooks(): Promise<APIResponse> {
    return this.request.get("/BookStore/v1/Books");
  }

  async getBook(isbn?: string): Promise<APIResponse> {
    return this.request.get("/BookStore/v1/Book", {
      params: isbn === undefined ? {} : { ISBN: isbn },
    });
  }

  async generateToken(userName: string, password: string): Promise<APIResponse> {
    return this.request.post("/Account/v1/GenerateToken", {
      data: { userName, password },
    });
  }

  async isAuthorized(userName: string, password: string): Promise<APIResponse> {
    return this.request.post("/Account/v1/Authorized", {
      data: { userName, password },
    });
  }

  async createUser(userName: string, password: string): Promise<APIResponse> {
    return this.request.post("/Account/v1/User", { data: { userName, password } });
  }

  async getUser(userId: string, token?: string): Promise<APIResponse> {
    return this.request.get(`/Account/v1/User/${encodeURIComponent(userId)}`, {
      headers: this.authorization(token),
    });
  }

  async deleteUser(userId: string, token?: string): Promise<APIResponse> {
    return this.request.delete(`/Account/v1/User/${encodeURIComponent(userId)}`, {
      headers: this.authorization(token),
    });
  }

  async addBooks(userId: string, isbns: string[], token?: string): Promise<APIResponse> {
    return this.request.post("/BookStore/v1/Books", {
      headers: this.authorization(token),
      data: { userId, collectionOfIsbns: isbns.map((isbn) => ({ isbn })) },
    });
  }

  async replaceBook(userId: string, currentIsbn: string, replacementIsbn: string, token?: string): Promise<APIResponse> {
    return this.request.put(`/BookStore/v1/Books/${encodeURIComponent(currentIsbn)}`, {
      headers: this.authorization(token),
      data: { userId, isbn: replacementIsbn },
    });
  }

  async deleteBook(userId: string, isbn: string, token?: string): Promise<APIResponse> {
    return this.request.delete("/BookStore/v1/Book", {
      headers: this.authorization(token),
      data: { userId, isbn },
    });
  }

  async deleteBooks(userId: string, token?: string): Promise<APIResponse> {
    return this.request.delete("/BookStore/v1/Books", {
      headers: this.authorization(token),
      params: { UserId: userId },
    });
  }

  private authorization(token?: string): Record<string, string> {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
}
