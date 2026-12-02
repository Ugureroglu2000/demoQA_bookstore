import { expect, Locator, Page } from "@playwright/test";

export class BookDetailPage {
  readonly isbn: Locator;
  readonly title: Locator;
  readonly author: Locator;
  readonly backButton: Locator;
  readonly expectedIsbn = "9781449325862";
  readonly expectedTitle = "Git Pocket Guide";
  readonly expectedAuthor = "Richard E. Silverman";

  // Initialize reusable book-detail locators.
  constructor(private readonly page: Page) {
    this.isbn = page.locator("#ISBN-wrapper").locator("label").last();
    this.title = page.locator("#title-wrapper").locator("label").last();
    this.author = page.locator("#author-wrapper").locator("label").last();
    this.backButton = page.getByRole("button", { name: "Back To Book Store", exact: true });
  }

  // Assert independent expected values for the chosen book.
  async assertGitPocketGuide(): Promise<void> {
    await expect(this.isbn).toHaveText(this.expectedIsbn);
    await expect(this.title).toHaveText(this.expectedTitle);
    await expect(this.author).toHaveText(this.expectedAuthor);
    await expect(this.backButton).toBeVisible();
  }

  // Return from book details to the catalog.
  async backToStore(): Promise<void> {
    await this.backButton.click();
  }
}
