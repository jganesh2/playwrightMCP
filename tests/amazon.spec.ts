import { test, expect } from '@playwright/test';

test('navigates to Amazon India homepage', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await expect(page).toHaveURL(/amazon\.in/);
  await expect(page.locator('body')).toBeVisible();
});
