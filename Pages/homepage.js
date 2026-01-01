// pages/HomePage.js
const { expect } = require('@playwright/test');

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.getStartedButton = page.getByRole('button', { name: 'Get Started Free' });
    this.homePageURL = 'https://qa-lyncs.pioapp.net/Homepage';
  }

  /**
   * Navigates to the homepage and confirms it has loaded.
   */
  async goto() {
    await this.page.goto(this.homePageURL);
    // Assertion to ensure a key element (the button) is visible
    await expect(this.getStartedButton).toBeVisible(); 
  }

  /**
   * Clicks the "Get Started Free" button to proceed to the login/sign-up flow.
   */
  async clickGetStarted() {
    await this.getStartedButton.click();
    // After clicking, the page may change, so we wait for a common element on the next page
    // The next element is handled in the LoginPage, but we can wait for navigation here if needed.
  }
}

module.exports = { HomePage };