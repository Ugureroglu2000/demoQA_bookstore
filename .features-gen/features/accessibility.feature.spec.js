// Generated from: features/accessibility.feature
import { test } from "playwright-bdd";

test.describe('Catalog accessibility', () => {

  test('Catalog controls have accessible names and keyboard focus', { tag: ['@UI-012', '@P2', '@Accessibility'] }, async ({ Given, Then, page }) => { 
    await Given('I open the public books page', null, { page }); 
    await Then('the catalog search is accessible by keyboard', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/accessibility.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@UI-012","@P2","@Accessibility"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the public books page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the catalog search is accessible by keyboard","stepMatchArguments":[]}]},
]; // bdd-data-end