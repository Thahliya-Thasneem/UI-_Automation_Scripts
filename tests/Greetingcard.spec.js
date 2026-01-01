/*import { test, expect } from '@playwright/test';

test('Greeting card design upload', async ({ page }) => {

  test.setTimeout(120000);

  await page.goto('https://qa-lyncs.pioapp.net/login', { waitUntil: 'networkidle' });

  await page.getByPlaceholder('Enter your email').fill('qalyncs@gmail.com');
  await page.getByPlaceholder('Enter your password').fill('password');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForSelector('a:has-text("Greeting Card")');
  await page.getByRole('link', { name: 'Greeting Card' }).click();

  // Create design flow
  await page.getByRole('button', { name: 'Create a Design' }).click();
  await page.getByRole('button', { name: 'Select Brand' }).click();

  await page.locator('div', { hasText: 'Quality Assurance Department' }).nth(1).click();

  await page.getByRole('textbox', { name: 'Title *' }).fill('Birthday');
  await page.getByRole('textbox', { name: 'Description*' }).fill('Birthday wishes');

  await page.getByRole('combobox', { name: 'Font Style' }).click();
  await page.getByRole('option', { name: 'Arial' }).click();

  // Select Image
  await page.getByText('Select Image').click();

  const fileInput = page.locator('input[type="file"]');
  await fileInput.waitFor({ state: 'attached' });  

  await fileInput.setInputFiles('tests/example-screenshot.png');

  // Submit
  await page.locator('button[type="submit"]').click();

});*/
import { test, expect } from '@playwright/test';
test('Greeting card design upload', async ({ page }) => {
  await page.goto('https://qa-lyncs.pioapp.net/greeting/design');
  await page.locator('//*[@name="email"]').fill('qalyncs@gmail.com');
  await page.locator('//*[@name="password"]').fill('password');
  await page.locator('//*[@id="root"]/div/div/div/div/div[2]/div/form/button').click();
 await page.locator('//*[@id="root"]/div/main/div/div[2]/a[12]').click();
 await page.locator('//*[@id="root"]/div/main/div/div/div/div[1]/div[1]/div[2]/button').click();
 
  // Upload a file from the project folder
  await page.getByRole('heading', { name: 'Card Image' }).scrollIntoViewIfNeeded();

 
  await page.setInputFiles('#card-image-input', 'D:\\UI AUTOMATION\\tests\\pexels-frank-wesneck-2154020533-34513508.jpg');
   await page.waitForTimeout(30000);
  await expect(page.locator('text=pexels-frank-wesneck-2154020533-34513508.jpg')).toBevisible();
  //submit form
  await page.locator("button[type='submit']").click();

});

