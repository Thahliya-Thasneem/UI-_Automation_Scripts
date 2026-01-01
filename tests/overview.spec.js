import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-lyncs.pioapp.net/Homepage');
  await page.getByRole('button', { name: 'Get Started Free' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('qalyncs@gmail.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
  await page.getByRole('textbox', { name: 'Enter your password' }).press('Enter');
  await page.waitForTimeout(30000);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('link', { name: 'Batch Control' }).click();
  await page.getByRole('tab', { name: 'Overview' }).click();
  await page.getByText('Created').first().click();
  await page.goto('https://qa-lyncs.pioapp.net/batch-control');
  await page.getByRole('button').nth(5).click();
  await page.getByRole('button', { name: 'View Details' }).click();
  await page.goto('https://qa-lyncs.pioapp.net/batch-control');
  await page.getByRole('button').nth(5).click();
  await page.getByRole('button', { name: 'Print Label' }).click();
  await page.locator('.rounded-full.p-1').click();
});

