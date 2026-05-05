import { test, expect } from '@playwright/test';

test('Scenario 3 - Input Form Submit', async ({ page }) => {

  await page.goto('https://www.testmuai.com/selenium-playground/');

  await Promise.all([
    page.waitForURL(/input-form-demo/),
    page.locator('a:has-text("Input Form Submit")').first().click()
  ]);

  await expect(page).toHaveURL(/input-form-demo/);

  // ✅ Correct submit button
  const submitBtn = page.locator('#seleniumform button[type="submit"]');

  // Submit empty form
  await submitBtn.click();

  // Form should not submit
  await expect(page.locator('.success-msg')).not.toBeVisible();

  // Fill form
  await page.fill('#name', 'Yogi');
  await page.fill('#inputEmail4', 'yogi@test.com');
  await page.fill('#inputPassword4', 'Password123');
  await page.fill('#company', 'Test Company');
  await page.fill('#websitename', 'https://example.com');

  await page.selectOption('select[name="country"]', 'US');

  await page.fill('#inputCity', 'Dallas');
  await page.fill('#inputAddress1', 'Street 1');
  await page.fill('#inputAddress2', 'Street 2');
  await page.fill('#inputState', 'Texas');
  await page.fill('#inputZip', '75001');

  await submitBtn.click();

  await expect(page.locator('.success-msg'))
    .toContainText('Thanks for contacting us, we will get back to you shortly.');
});