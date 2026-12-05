import { test, expect } from '@playwright/test';

// 2026-12-05: two things the re-score charged for as layout mistakes.
for (const width of [1440, 1100, 900]) {
  test(`contact portrait ends with the form at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const bottom = (sel: string) => page.locator(sel).evaluate((el) => el.getBoundingClientRect().bottom);
    expect(Math.abs((await bottom('.contact__photo')) - (await bottom('.contact__submit')))).toBeLessThan(12);
  });
}

for (const [width, height] of [[412, 839], [390, 844]]) {
  test(`light: the record covers fit the first screen at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/');
    const bottom = await page.locator('.hero__records-row').evaluate((el) => el.getBoundingClientRect().bottom);
    expect(bottom).toBeLessThanOrEqual(height);
  });
}
