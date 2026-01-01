// pages/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Locators based on your script (getByRole('textbox', { name: 'Enter your email' }))
    this.emailInput = page.getByRole('textbox', { name: 'Enter your email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Enter your password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  /**
   * Performs the full login sequence.
   * @param {string} email - The user's email.
   * @param {string} password - The user's password.
   */
  async login(email, password) {
    // 1. Fill Email
    await this.emailInput.fill(email);

    // 2. Fill Password (and press Enter, as per your original script)
    await this.passwordInput.fill(password);
    await this.passwordInput.press('Enter'); 
    
    // Note: The 'Enter' press might be a custom application shortcut. 
    // In a standard flow, you usually click the Sign In button.
    
    // 3. Click the Sign In button 
    // You had a 30s timeout here. If this step fails, it means the page
    // didn't load properly or the button wasn't enabled.
    // The explicit wait is removed as Playwright's auto-wait is usually sufficient.
    await this.signInButton.click();
  }
  
  /**
   * Confirms successful login by waiting for a key element on the dashboard page.
   * @param {string} expectedDashboardElement - The name of an element on the dashboard (e.g., 'Dashboard Heading').
   */
  async checkSuccessfulLogin(expectedDashboardElement = 'Dashboard') {
    // Wait for a new element on the next page to confirm navigation
    await expect(this.page.getByRole('heading', { name: expectedDashboardElement })).toBeVisible();
    // You could also wait for the URL to change: await this.page.waitForURL('**/dashboard');
  }
}

module.exports = { LoginPage };