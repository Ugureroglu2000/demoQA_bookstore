// Generated from: features/book-detail.feature
import { test } from "playwright-bdd";

test.describe('Public book details', () => {

  test('A reader views book details and returns to the catalog', { tag: ['@UI-010', '@P1', '@Regression', '@BookDetails'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the public books page', null, { page }); 
    await When('I open the Git Pocket Guide details', null, { page }); 
    await Then('the Git Pocket Guide details are displayed', null, { page }); 
    await When('I return from the book details to the store', null, { page }); 
    await Then('the catalog page is loaded', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/book-detail.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@UI-010","@P1","@Regression","@BookDetails"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the public books page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I open the Git Pocket Guide details","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the Git Pocket Guide details are displayed","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I return from the book details to the store","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the catalog page is loaded","stepMatchArguments":[]}]},
]; // bdd-data-end