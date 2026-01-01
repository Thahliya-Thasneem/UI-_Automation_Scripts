import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-lyncs.pioapp.net/Homepage');
  await page.getByRole('button', { name: 'Get Started Free' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('qalyncs@gmail.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(8000);
  await page.getByRole('link', { name: 'Batch Control' }).click();
  await page.getByRole('tab', { name: 'Overview' }).click();
  await page.getByRole('tab', { name: 'All Batches' }).click();
  await page.getByRole('tab', { name: 'Orders' }).click();
  await page.getByRole('tab', { name: 'All Issues' }).click();
  await page.getByRole('tab', { name: 'Notifications' }).click();
  await page.getByRole('button', { name: 'More navigation options' }).click();
  await page.getByRole('tab', { name: 'Settings' }).click();
});