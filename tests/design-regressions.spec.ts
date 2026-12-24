import { expect, test } from '@playwright/test';

// Each test pins a design bug that shipped once (December 2026 audit).

test('the "Explore 4AG" button opens the 4AG page', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('#focus .btn').filter({ hasText: 'Explore 4AG' });
  await button.scrollIntoViewIfNeeded();
  const box = (await button.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/4ag\/?$/);
});

test('the first milestone lines up with its heading at every width', async ({ page }) => {
  for (const width of [390, 820, 1100, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const [dot, heading] = await page.evaluate(() =>
      ['.timeline-dot', '#journey h2'].map((s) => document.querySelector(s)!.getBoundingClientRect().left),
    );
    expect(Math.abs(dot - heading), `at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test('the frosted header survives the CSS build', async ({ page }) => {
  await page.goto('/press');
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect(page.locator('.header-bar')).toHaveCSS('backdrop-filter', /blur/);
  await expect(page.locator('.press-index')).toHaveCSS('backdrop-filter', /blur/);
});

test('desktop dropdowns stay inside a 1024px window', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Hover menus need a mouse.');
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('/');
  const triggers = page.locator('.nav-trigger');
  for (let index = 0; index < (await triggers.count()); index += 1) {
    await triggers.nth(index).hover();
    const panel = page.locator('.nav-panel').nth(index);
    await expect(panel).toBeVisible();
    const box = (await panel.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(1024);
  }
});

test('logo tile names are not clipped on the smallest phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const route of ['/', '/company/canary-foundation']) {
    await page.goto(route);
    const clipped = await page.locator('.logo-tile').evaluateAll((tiles) =>
      tiles.filter((tile) => {
        const edge = tile.getBoundingClientRect().right;
        return Array.from(tile.querySelectorAll('span')).some(
          (el) => el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && getComputedStyle(el).display !== 'inline'
            || el.getBoundingClientRect().right > edge + 1,
        );
      }).map((tile) => tile.textContent?.trim()),
    );
    expect(clipped, route).toEqual([]);
  }
});
