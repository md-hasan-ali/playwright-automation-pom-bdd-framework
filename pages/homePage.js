const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.backPack = page.locator('//div[normalize-space()="Sauce Labs Backpack"]');
    this.addToCartBtn = page.locator('//button[@id="add-to-cart"]');
    this.cartIcon = page.locator('//a[@class="shopping_cart_link"]');
  }
  async verifyProductDetails() {
    await expect(this.backPack).toHaveText('Sauce Labs Backpack');
  }
  async clickOnBackPack() {
    await this.backPack.click();
  }
  async clickAddToCart() {
    await this.addToCartBtn.click();
  }
  async clickOnCartIcon() {
    await this.cartIcon.click();
  }
  async verifyProductInCart() {
    await expect(this.backPack).toHaveText('Sauce Labs Backpack');
  }
}

module.exports = HomePage;