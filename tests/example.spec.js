// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Attendez-vous à ce qu'un titre «contienne» une sous-chaîne.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Cliquez sur le lien « Commencer ».
  await page.getByRole('link', { name: 'Get started' }).click();

  // La page doit comporter un titre intitulé « Installation ».
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
