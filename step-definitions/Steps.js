const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/loginPage');
const HomePage = require('../pages/homePage');
const assert = require('assert');

/*==============================================
 Login Steps
===============================================*/

Given('User is on login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('User enters username {string}', async function (username) {
  await this.loginPage.enterUsername(username);
});

When('User enters password {string}', async function (password) {
  await this.loginPage.enterPassword(password);
});

When('User clicks login button', async function () {
  await this.loginPage.clickLogin();
});

Then('User should see dashboard', async function () {
  await assert.strictEqual(
    this.page.url(),'https://www.saucedemo.com/inventory.html'
  );
});


/*==============================================
 Home Page Steps
===============================================*/
Then('Verify the saurce labs backpack product is available on home page', async function () {
  this.homePage = new HomePage(this.page);
  await this.homePage.verifyProductDetails();
})

Then('User click on the saurce labs backpack', async function () {
  await this.homePage.clickOnBackPack();
})

Then('User click on add to cart button', async function () {
  await this.homePage.clickAddToCart();
});

Then('User click on cart icon', async function () {
  await this.homePage.clickOnCartIcon();
});

Then('User should see the product in cart page', async function () {
  await this.homePage.verifyProductInCart();
});