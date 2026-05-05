import { test, expect } from '@playwright/test';

test('Scenario 2 - Drag & Drop Slider', async ({ page }) => {

  await page.goto('https://www.testmuai.com/selenium-playground/');

  await page.click('text=Drag & Drop Sliders');

  const slider = page.locator('input[value="15"]');

  await slider.fill('95');

  await expect(slider).toHaveValue('95');
});

