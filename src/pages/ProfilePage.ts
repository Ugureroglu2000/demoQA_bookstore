import { expect, Locator, Page } from "@playwright/test";

export class ProfilePage {
  readonly userLabel: Locator;
  readonly userValue: Locator;
  readonly logoutButton: Locator;
  readonly search: Locator;
  readonly titleHeader: Locator;
  readonly goToStoreButton: Locator;
  readonly unauthenticatedMessage: Locator;
  readonly expectedUserLabel = "User Name :";
  readonly expectedUnauthenticatedMessage = "Currently you are not logged into the Book Store application";

  // Initialize reusable profile locators.
  constructor(private readonly page: Page) {
    this.userLabel = page.getByText(this.expectedUserLabel, { exact: true });
    this.userValue = page.locator("#userName-value");
    this.logoutButton = page.getByRole("button", { name: "Logout", exact: true });
    this.search = page.getByPlaceholder("Type to search");
    this.titleHeader = page.getByRole("columnheader", { name: "Title", exact: true });
    this.goToStoreButton = page.getByRole("button", { name: "Go To Book Store", exact: true });
    this.unauthenticatedMessage = page.getByText(this.expectedUnauthenticatedMessage, { exact: false });
  }

  // Open the profile directly in the current browser session.
  async open(): Promise<void> {
    await this.page.goto("/profile");
  }

  // Assert authenticated profile content and collection controls.
  async assertLoaded(username: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/profile\/?$/);
    await expect(this.userLabel).toHaveText(this.expectedUserLabel);
    await expect(this.userValue).toBeVisible();
    await expect(this.userValue).toHaveText(username);
    await expect(this.logoutButton).toBeVisible();
    await expect(this.search).toBeVisible();
    await expect(this.titleHeader).toBeVisible();
    await expect(this.goToStoreButton).toBeVisible();
  }

  // Assert that an anonymous visitor cannot see account controls.
  async assertUnauthenticated(): Promise<void> {
    await expect(this.unauthenticatedMessage).toContainText(this.expectedUnauthenticatedMessage);
    await expect(this.logoutButton).toBeHidden();
    await expect(this.goToStoreButton).toBeHidden();
  }

  // Navigate to the book catalog.
  async goToStore(): Promise<void> {
    await this.goToStoreButton.click();
  }

  // End the current browser session.
  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
