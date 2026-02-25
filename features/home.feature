
Feature: Home Page Test

Background:
    Given User is on login page
    When User enters username "standard_user"
    And User enters password "secret_sauce"
    When User clicks login button
    Then User should see dashboard

  Scenario: User can see product details and add to cart successfully
    When Verify the saurce labs backpack product is available on home page
    And User click on the saurce labs backpack
    And User click on add to cart button
    And User click on cart icon
    Then User should see the product in cart page
    

   

