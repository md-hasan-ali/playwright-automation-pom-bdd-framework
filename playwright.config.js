// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  use: {
    headless: false,
    browserName: 'chromium',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 30000,
  },
});
