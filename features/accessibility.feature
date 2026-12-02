@UI-012 @P2 @Accessibility
Feature: Catalog accessibility

  Scenario: Catalog controls have accessible names and keyboard focus
    Given I open the public books page
    Then the catalog search is accessible by keyboard
