import { test } from '@playwright/test';
import { QROverview } from '../Pages/QR/QRoverview';

test('QR overview filters', async ({ page }) => {
  const qrOverview = new QROverview(page);


  await page.goto('https://qa-lyncs.pioapp.net/login');
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('qalyncs@gmail.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
  await page.getByText('EnglishArabicSign in to your').click();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(30000);
  await page.getByRole('link', { name: 'QR QR & menu operations' }).click();
  await page.getByRole('button', { name: 'All Store(s)' }).first().click();
  await page.getByRole('textbox', { name: 'Search store...' }).fill('a');
  await page.getByText('Days 200 day').click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.getByRole('button', { name: 'December 17th,' }).first().click();
  await page.getByRole('gridcell', { name: '16' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.getByRole('button', { name: 'All Store(s)' }).click();
  await page.getByRole('textbox', { name: 'Search store...' }).fill('a');
  await page.getByText('Days 200 day').click();
  await page.waitForTimeout(30000);
  await page.getByRole('combobox').filter({ hasText: 'All Ratings' }).click();
  await page.getByRole('option', { name: '★ 1' }).click();
  await page.getByRole('button', { name: 'December 17th, 2025', exact: true }).click();
  await page.getByRole('gridcell', { name: '16' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();
});