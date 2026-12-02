@Authentication
Feature: Bookstore account access

  @UI-003 @P0 @Smoke
  Scenario: Login page displays its controls
    Given I open the login page
    Then the login page is loaded

  @UI-012 @P2 @Accessibility
  Scenario: Login fields are reachable by keyboard
    Given I open the login page
    Then the login fields have accessible names and keyboard focus

  @UI-004 @UI-007 @P0 @Smoke
  Scenario: An approved user can sign in and view the profile
    Given I open the login page
    When I sign in using the approved account
    Then the signed-in profile is loaded

  @UI-005 @P0 @Regression
  Scenario: Invalid credentials are rejected
    Given I open the login page
    When I sign in with invalid credentials
    Then the invalid credentials error is displayed

  @UI-006 @P1 @Regression
  Scenario: An anonymous visitor cannot view account controls
    Given I open the profile without signing in
    Then the profile asks the visitor to sign in

  @UI-008 @P1 @Regression
  Scenario: An approved user navigates from profile to catalog
    Given I open the login page
    When I sign in using the approved account
    Then the signed-in profile is loaded
    When I navigate from the profile to the store
    Then the catalog page is loaded

  @UI-009 @P1 @Regression
  Scenario: Logging out prevents access to the profile
    Given I open the login page
    When I sign in using the approved account
    Then the signed-in profile is loaded
    When I log out
    Then the login page is loaded
    When I open the profile without signing in
    Then the profile asks the visitor to sign in
