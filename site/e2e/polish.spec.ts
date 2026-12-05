import { test, expect } from '@playwright/test';

// The 2026-12-04 fixes for what the bad-cop score charged for.
test('phone: long lists start at eight and open on request', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const list = page.locator('#artist-list');
  const button = page.locator('[data-show-all="artist-list"]');
  const total = await list.locator('li').count();
  expect(total).toBeGreaterThan(8);
  await expect(list.locator('li:visible')).toHaveCount(8);
  await button.click();
  await expect(list.locator('li:visible')).toHaveCount(total);
  await expect(button).toHaveAttribute('aria-expanded', 'true');
});

test('desktop: the lists are whole and there is no button', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const list = page.locator('#school-list');
  await expect(list.locator('li:visible')).toHaveCount(await list.locator('li').count());
  await expect(page.locator('[data-show-all="school-list"]')).toBeHidden();
});

test('the empty sheet-music viewer opens a piece on request', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-viewer-active]')).toBeHidden();
  await page.locator('[data-sheet-random]').click();
  await expect(page.locator('[data-viewer-active]')).toBeVisible();
  await expect(page.locator('[data-viewer-title]')).not.toBeEmpty();
});
