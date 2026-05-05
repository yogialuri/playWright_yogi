import { test, expect } from '@playwright/test';

test('Scenario 1 - Simple Form Demo', async ({ page }) => {

  await page.goto('https://www.testmuai.com/selenium-playground/');

  await page.click('text=Simple Form Demo');

  await expect(page).toHaveURL(/simple-form-demo/);

  const message = "Welcome to TestMu AI";

  await page.fill('#user-message', message);

  await page.click('#showInput');

  const output = await page.textContent('#message');

  await expect(output).toBe(message);
});