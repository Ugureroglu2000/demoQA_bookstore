import { createBdd, test } from "playwright-bdd";
import { expect } from "@playwright/test";
import { BookDetailPage } from "../../src/pages/BookDetailPage";
import { BooksPage } from "../../src/pages/BooksPage";
import { LoginPage } from "../../src/pages/LoginPage";
import { ProfilePage } from "../../src/pages/ProfilePage";

const { Given, When, Then } = createBdd(test);

Given("I open the login page", async ({ page }) => {
  await new LoginPage(page).open();
});

Then("the login page is loaded", async ({ page }) => {
  await new LoginPage(page).assertLoaded();
});

Then("the login fields have accessible names and keyboard focus", async ({ page }) => {
  await new LoginPage(page).assertKeyboardAccessible();
});

When("I sign in using the approved account", async ({ page }) => {
  const username = process.env.DEMOQA_USERNAME;
  const password = process.env.DEMOQA_PASSWORD;
  if (!username || !password) {
    throw new Error("Set DEMOQA_USERNAME and DEMOQA_PASSWORD before running authenticated scenarios.");
  }
  await new LoginPage(page).login(username, password);
});

When("I sign in with invalid credentials", async ({ page }) => {
  await new LoginPage(page).login("nonexistent_test_user_572849", "invalid-test-value");
});

Then("the invalid credentials error is displayed", async ({ page }) => {
  await new LoginPage(page).assertInvalidCredentials();
});

Given("I open the profile without signing in", async ({ page }) => {
  await new ProfilePage(page).open();
});

Then("the profile asks the visitor to sign in", async ({ page }) => {
  await new ProfilePage(page).assertUnauthenticated();
});

Then("the signed-in profile is loaded", async ({ page }) => {
  const username = process.env.DEMOQA_USERNAME;
  if (!username) throw new Error("Set DEMOQA_USERNAME before running authenticated scenarios.");
  await new ProfilePage(page).assertLoaded(username);
});

When("I navigate from the profile to the store", async ({ page }) => {
  await new ProfilePage(page).goToStore();
});

When("I log out", async ({ page }) => {
  await new ProfilePage(page).logout();
});

When("I open the Git Pocket Guide details", async ({ page }) => {
  await new BooksPage(page).openGitPocketGuide();
});

Then("the Git Pocket Guide details are displayed", async ({ page }) => {
  await new BookDetailPage(page).assertGitPocketGuide();
});

When("I return from the book details to the store", async ({ page }) => {
  await new BookDetailPage(page).backToStore();
});

Then("the catalog search is accessible by keyboard", async ({ page }) => {
  const search = new BooksPage(page).searchInput;
  await expect(search).toHaveAccessibleName("Type to search");
  for (let i = 0; i < 50; i++) {
    await page.keyboard.press("Tab");
    if (await search.evaluate((element) => element === document.activeElement)) break;
  }
  await expect(search).toBeFocused();
  await page.keyboard.type("Git Pocket Guide");
  await new BooksPage(page).assertBookVisible("Git Pocket Guide");
});
