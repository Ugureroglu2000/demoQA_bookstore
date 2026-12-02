import { createBdd } from "playwright-bdd";
import { test } from "playwright-bdd";
import { BooksPage } from "../../src/pages/BooksPage";

const { Given, When, Then } = createBdd(test);

Given("I open the public books page", async ({ page }) => {
  const booksPage = new BooksPage(page);
  await booksPage.open();
});

Then("the catalog page is loaded", async ({ page }) => {
  await new BooksPage(page).assertLoaded();
});

When("I search for {string}", async ({ page }, query: string) => {
  await new BooksPage(page).search(query);
});

Then("{string} is visible", async ({ page }, title: string) => {
  await new BooksPage(page).assertBookVisible(title);
});

Then("no matching book is displayed", async ({ page }) => {
  await new BooksPage(page).assertNoBookResult();
});
