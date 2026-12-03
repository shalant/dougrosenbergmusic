import { test, expect } from '@playwright/test';

// The first-visit tune-in (2026-12-02): see src/components/HeroTuneIn.astro.
// The rest of the suite switches it off (localStorage tune=off, set in
// playwright.config.ts); these specs turn it back on for themselves.
test.use({ storageState: { cookies: [], origins: [] } });

const hasPlayer = async (page: import('@playwright/test').Page) =>
  (await page.locator('.hero__badge').count()) > 0;

test('first visit: the strips cover the hero, then lift away and the classes clear', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  // Decided before first paint, and the real photo is still in the page.
  await expect(page.locator('html')).toHaveClass(/tune-in|tune-done/);
  await expect(page.locator('.hero__photo')).toHaveCount(1);
  await expect(page.locator('html')).toHaveClass(/tune-done/, { timeout: 15_000 });
  await expect(page.locator('html')).not.toHaveClass(/tune-in/);
  await expect(page.locator('.hero__strips')).toBeHidden();
  await expect(page.locator('.hero__tune')).toBeHidden();
  expect(errors).toEqual([]);
});

test('once a day: a reload goes straight to the hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/tune-done/, { timeout: 15_000 });
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/tune-in/);
  await expect(page.locator('.hero__strips')).toBeHidden();
});

test('reduced motion never tunes in, in either theme', async ({ browser }) => {
  for (const colorScheme of ['dark', 'light'] as const) {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', colorScheme });
    const p = await ctx.newPage();
    await p.goto('/');
    await expect(p.locator('html')).not.toHaveClass(/tune-in/);
    await ctx.close();
  }
});

test('light theme: paper bars lift, the print develops, the wash settles in (2026-12-02)', async ({
  browser,
}) => {
  const ctx = await browser.newContext({ colorScheme: 'light' });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/tune-in|tune-done/);
  // The soft second bar, not the dark theme's saturated blue.
  const bar = await page
    .locator('.hero__strips i')
    .nth(1)
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bar).toBe('rgb(157, 185, 223)');
  // Always the CSS path in light: the shader canvas never shows.
  await expect(page.locator('.hero__tune')).toBeHidden();
  await expect(page.locator('html')).not.toHaveClass(/tune-gl/);
  // The photo stays at full opacity under the bars and the paper sheet (LCP).
  expect(await page.locator('.hero__photo').evaluate((el) => getComputedStyle(el).opacity)).toBe(
    '1',
  );
  await expect(page.locator('html')).toHaveClass(/tune-done/, { timeout: 15_000 });
  await expect(page.locator('.hero__strips')).toBeHidden();
  await expect
    .poll(
      () => page.locator('.hero__print').evaluate((el) => getComputedStyle(el, '::before').opacity),
      { timeout: 10_000 },
    )
    .toBe('0');
  await expect
    .poll(() => page.locator('.hero__wash').evaluate((el) => getComputedStyle(el).opacity), {
      timeout: 10_000,
    })
    .toBe('1');
  // Once a day, here too.
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/tune-in/);
  expect(errors).toEqual([]);
  await ctx.close();
});

test('the switch: localStorage tune=off skips it', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('tune', 'off'));
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/tune-in/);
});

test('the cover badge plays the first track through the bell player', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('tune', 'off'));
  await page.goto('/');
  if (!(await hasPlayer(page))) test.skip(true, 'no audio in this build');
  const badge = page.locator('.hero__badge');
  const box = (await badge.boundingBox())!;
  // 32px: a 44px box covered the cover link's corner and failed Lighthouse's touch-target check.
  expect(box.width).toBeGreaterThanOrEqual(31);
  expect(box.height).toBeGreaterThanOrEqual(31);
  await expect(badge).toHaveAttribute('aria-label', /^Play /);
  await badge.click();
  await expect(page.locator('.bellp-bar')).toBeVisible();
  await expect(badge).toHaveAttribute('aria-label', /^Pause /);
  await badge.click();
  await expect(badge).toHaveAttribute('aria-label', /^Play /);
});

test('?tune replays it on demand, even after it has played today', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/tune-done/, { timeout: 15_000 });
  await page.goto('/?tune');
  await expect(page.locator('html')).toHaveClass(/tune-in|tune-done/);
  await expect(page.locator('html')).toHaveClass(/tune-done/, { timeout: 15_000 });
});
