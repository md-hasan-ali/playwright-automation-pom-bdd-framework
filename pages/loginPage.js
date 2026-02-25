const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    // this.username = page.locator('#user-name');
    // this.password = page.locator('#password');
    // this.loginBtn = page.locator('#login-button');
    // this.inventoryTitle = page.locator('.title');

    this.username = page.locator('xpath=//input[@id="user-name"]');
    this.password = page.locator('xpath=//input[@id="password"]');
    this.loginBtn = page.locator('xpath=//input[@id="login-button"]');
    // this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.inventoryTitle = page.locator('xpath=//span[@class="title"]');
  }
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async enterUsername(user) {
    await expect(this.username).toBeVisible();
    await this.username.fill(user);
  }

  async enterPassword(pass) {
    await expect(this.password).toBeVisible();
    await this.password.fill(pass);
  }

  async clickLogin() {
    await expect(this.loginBtn).toBeEnabled();
    await this.loginBtn.click();
  }

  async verifyLoginSuccess() {
    await expect(this.inventoryTitle).toHaveText('Products');
  }
}

module.exports = LoginPage;
