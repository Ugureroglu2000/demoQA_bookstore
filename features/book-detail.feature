@UI-010 @P1 @Regression @BookDetails
Feature: Public book details

  Scenario: A reader views book details and returns to the catalog
    Given I open the public books page
    When I open the Git Pocket Guide details
    Then the Git Pocket Guide details are displayed
    When I return from the book details to the store
    Then the catalog page is loaded
