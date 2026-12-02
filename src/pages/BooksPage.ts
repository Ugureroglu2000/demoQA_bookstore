import { expect, Locator, Page } from "@playwright/test";

export class BooksPage {
  readonly searchInput: Locator;
  readonly loginButton: Locator;
  readonly bookRows: Locator;
  readonly tableTitle: Locator;
  readonly expectedTitle: string;
  readonly gitPocketGuideLink: Locator;
  readonly catalogLinks: Locator;
  readonly emptyPageIndicator: Locator;
  readonly expectedEmptyPage = "Page 1 of 0";

  constructor(private readonly page: Page) {
    this.searchInput = page.getByRole("textbox", { name: "Type to search" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.bookRows = page.locator(".rt-tbody .rt-tr-group");
    this.tableTitle = page.getByRole("columnheader", { name: "Title" });
    this.expectedTitle = "demosite";
    this.gitPocketGuideLink = page.getByRole("link", { name: "Git Pocket Guide", exact: true });
    this.catalogLinks = page.getByRole("table").getByRole("link");
    this.emptyPageIndicator = page.getByText(this.expectedEmptyPage, { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto("/books");
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(this.expectedTitle);
    await expect(this.searchInput).toBeVisible();
    await expect(this.tableTitle).toBeVisible();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async assertBookVisible(title: string): Promise<void> {
    await expect(this.page.getByRole("link", { name: title })).toBeVisible();
  }

  async assertNoBookResult(): Promise<void> {
    await expect(this.catalogLinks).toHaveCount(0);
    await expect(this.emptyPageIndicator).toHaveText(this.expectedEmptyPage);
  }

  // Open the known catalog entry for the detail scenario.
  async openGitPocketGuide(): Promise<void> {
    await this.gitPocketGuideLink.click();
  }
}
