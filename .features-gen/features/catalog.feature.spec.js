// Generated from: features/catalog.feature
import { test } from "playwright-bdd";

test.describe('DemoQA public book catalog', () => {

  test('Catalog loads and search returns a matching book', { tag: ['@Smoke', '@P0', '@Catalog'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the public books page', null, { page }); 
    await Then('the catalog page is loaded', null, { page }); 
    await When('I search for "Git Pocket Guide"', null, { page }); 
    await Then('"Git Pocket Guide" is visible', null, { page }); 
  });

  test('Catalog search has a controlled no-result state', { tag: ['@Smoke', '@P0', '@Catalog', '@P1', '@Regression'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the public books page', null, { page }); 
    await Then('"Git Pocket Guide" is visible', null, { page }); 
    await When('I search for "__no_such_demoqa_book__"', null, { page }); 
    await Then('no matching book is displayed', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/catalog.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Smoke","@P0","@Catalog"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the public books page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the catalog page is loaded","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I search for \"Git Pocket Guide\"","stepMatchArguments":[{"group":{"start":13,"value":"\"Git Pocket Guide\"","children":[{"start":14,"value":"Git Pocket Guide","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then \"Git Pocket Guide\" is visible","stepMatchArguments":[{"group":{"start":0,"value":"\"Git Pocket Guide\"","children":[{"start":1,"value":"Git Pocket Guide","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":13,"pickleLine":11,"tags":["@Smoke","@P0","@Catalog","@P1","@Regression"],"steps":[{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given I open the public books page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then \"Git Pocket Guide\" is visible","stepMatchArguments":[{"group":{"start":0,"value":"\"Git Pocket Guide\"","children":[{"start":1,"value":"Git Pocket Guide","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When I search for \"__no_such_demoqa_book__\"","stepMatchArguments":[{"group":{"start":13,"value":"\"__no_such_demoqa_book__\"","children":[{"start":14,"value":"__no_such_demoqa_book__","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then no matching book is displayed","stepMatchArguments":[]}]},
]; // bdd-data-end