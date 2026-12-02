@Smoke @P0 @Catalog
Feature: DemoQA public book catalog

  Scenario: Catalog loads and search returns a matching book
    Given I open the public books page
    Then the catalog page is loaded
    When I search for "Git Pocket Guide"
    Then "Git Pocket Guide" is visible

  @P1 @Regression
  Scenario: Catalog search has a controlled no-result state
    Given I open the public books page
    Then "Git Pocket Guide" is visible
    When I search for "__no_such_demoqa_book__"
    Then no matching book is displayed
