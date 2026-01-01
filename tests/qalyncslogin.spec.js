import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {
  await page.goto('https://qa-lyncs.pioapp.net');
  //await page.waitForTimeout(2000);
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('qalyncs@gmail.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000); 
  //  console.log(await page.locator("(//div[contains(@class,'absolute inset-0')])[1]").textContent());
await page.waitForLoadState('networkidle');
 const moduleNames = await page.locator('div.grid a').allTextContents();
 console.log('Modules Found:', moduleNames); 
  

});