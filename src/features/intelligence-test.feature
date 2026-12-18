@no-browser @intelligence-test
Feature: Step Intelligence Layer Test

  Scenario: Intentional business logic failure
    Given a credit application is submitted with valid details
    When the risk score is evaluated
    Then the approval status should be "approved"
    And the interest rate should be exactly 3.5%