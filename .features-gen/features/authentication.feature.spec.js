// Generated from: features/authentication.feature
import { test } from "playwright-bdd";

test.describe('Bookstore account access', () => {

  test('Login page displays its controls', { tag: ['@Authentication', '@UI-003', '@P0', '@Smoke'] }, async ({ Given, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await Then('the login page is loaded', null, { page }); 
  });

  test('Login fields are reachable by keyboard', { tag: ['@Authentication', '@UI-012', '@P2', '@Accessibility'] }, async ({ Given, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await Then('the login fields have accessible names and keyboard focus', null, { page }); 
  });

  test('An approved user can sign in and view the profile', { tag: ['@Authentication', '@UI-004', '@UI-007', '@P0', '@Smoke'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in using the approved account', null, { page }); 
    await Then('the signed-in profile is loaded', null, { page }); 
  });

  test('Invalid credentials are rejected', { tag: ['@Authentication', '@UI-005', '@P0', '@Regression'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in with invalid credentials', null, { page }); 
    await Then('the invalid credentials error is displayed', null, { page }); 
  });

  test('An anonymous visitor cannot view account controls', { tag: ['@Authentication', '@UI-006', '@P1', '@Regression'] }, async ({ Given, Then, page }) => { 
    await Given('I open the profile without signing in', null, { page }); 
    await Then('the profile asks the visitor to sign in', null, { page }); 
  });

  test('An approved user navigates from profile to catalog', { tag: ['@Authentication', '@UI-008', '@P1', '@Regression'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in using the approved account', null, { page }); 
    await Then('the signed-in profile is loaded', null, { page }); 
    await When('I navigate from the profile to the store', null, { page }); 
    await Then('the catalog page is loaded', null, { page }); 
  });

  test('Logging out prevents access to the profile', { tag: ['@Authentication', '@UI-009', '@P1', '@Regression'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in using the approved account', null, { page }); 
    await Then('the signed-in profile is loaded', null, { page }); 
    await When('I log out', null, { page }); 
    await Then('the login page is loaded', null, { page }); 
    await When('I open the profile without signing in', null, { page }); 
    await Then('the profile asks the visitor to sign in', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/authentication.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":["@Authentication","@UI-003","@P0","@Smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the login page is loaded","stepMatchArguments":[]}]},
  {"pwTestLine":11,"pickleLine":10,"tags":["@Authentication","@UI-012","@P2","@Accessibility"],"steps":[{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then the login fields have accessible names and keyboard focus","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":15,"tags":["@Authentication","@UI-004","@UI-007","@P0","@Smoke"],"steps":[{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When I sign in using the approved account","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then the signed-in profile is loaded","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":21,"tags":["@Authentication","@UI-005","@P0","@Regression"],"steps":[{"pwStepLine":23,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When I sign in with invalid credentials","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then the invalid credentials error is displayed","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":27,"tags":["@Authentication","@UI-006","@P1","@Regression"],"steps":[{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Context","textWithKeyword":"Given I open the profile without signing in","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then the profile asks the visitor to sign in","stepMatchArguments":[]}]},
  {"pwTestLine":33,"pickleLine":32,"tags":["@Authentication","@UI-008","@P1","@Regression"],"steps":[{"pwStepLine":34,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When I sign in using the approved account","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then the signed-in profile is loaded","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When I navigate from the profile to the store","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then the catalog page is loaded","stepMatchArguments":[]}]},
  {"pwTestLine":41,"pickleLine":40,"tags":["@Authentication","@UI-009","@P1","@Regression"],"steps":[{"pwStepLine":42,"gherkinStepLine":41,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When I sign in using the approved account","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then the signed-in profile is loaded","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When I log out","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"Then the login page is loaded","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When I open the profile without signing in","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then the profile asks the visitor to sign in","stepMatchArguments":[]}]},
]; // bdd-data-end