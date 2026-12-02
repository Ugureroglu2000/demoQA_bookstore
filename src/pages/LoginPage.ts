import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly heading: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly newUserButton: Locator;
  readonly error: Locator;
  readonly expectedHeading = "Login";
  readonly expectedError = "Invalid username or password!";

  // Initialize reusable login locators.
  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { name: this.expectedHeading, exact: true });
    this.username = page.getByPlaceholder("UserName");
    this.password = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login", exact: true });
    this.newUserButton = page.getByRole("button", { name: "New User", exact: true });
    this.error = page.locator("#name");
  }

  // Open the login page.
  async open(): Promise<void> {
    await this.page.goto("/login");
  }

  // Assert the login form and its expected heading.
  async assertLoaded(): Promise<void> {
    await expect(this.heading).toHaveText(this.expectedHeading);
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.newUserButton).toBeVisible();
  }

  // Submit a username and password without logging their values.
  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  // Assert the observed invalid-credentials message.
  async assertInvalidCredentials(): Promise<void> {
    await expect(this.error).toHaveText(this.expectedError);
    await expect(this.heading).toBeVisible();
  }

  // Check that the login inputs have accessible names and keyboard focus.
  async assertKeyboardAccessible(): Promise<void> {
    await expect(this.username).toHaveAccessibleName("UserName");
    await expect(this.password).toHaveAccessibleName("Password");
    for (let i = 0; i < 50; i++) {
      await this.page.keyboard.press("Tab");
      if (await this.username.evaluate((element) => element === document.activeElement)) break;
    }
    await expect(this.username).toBeFocused();
    await this.page.keyboard.press("Tab");
    await expect(this.password).toBeFocused();
  }
}
