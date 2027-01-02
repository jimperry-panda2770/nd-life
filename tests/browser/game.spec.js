'use strict';
// The game opens, every main screen opens, and it works without the internet.
const { test, expect, SCREENS, started, title, show } = require('./site.js');

test('a new player sees the welcome screen, and can go to the street', async ({ page, site }) => {
  await site.open(page, null); await expect(title(page)).toHaveText('Welcome to ND Life', { timeout: 30_000 });
  await page.getByRole('button', { name: 'Go straight to the street' }).click(); await expect(page.locator('#ksheet')).toBeHidden(); await expect(page.locator('#nav')).toBeVisible();
});

test('every main screen opens, with no blanks in its words', async ({ page, site }) => {
  await site.open(page);
  for (const name of SCREENS) { await show(page, name); const words = await page.locator('#ksheet').innerText(); expect(words.length, name).toBeGreaterThan(20); expect(words, name).not.toMatch(/\bundefined\b|\bNaN\b|\[object |\$\{|<\/?[a-z]+>/); }
});

test('the game is kept when it’s closed and opened again', async ({ page, site }) => {
  await site.open(page); await page.evaluate(() => { st.coins = 555; save(); }); await page.reload(); await started(page);
  expect(await page.evaluate(() => [st.coins, st.name, st.store.wheat.length])).toEqual([555, 'Alex', 2]);
});

test('it opens and saves without the internet', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); await context.setOffline(true); await page.reload(); await started(page);
  for (const name of ['menu', 'map', 'home']) await show(page, name);
  await page.evaluate(() => { st.coins = 777; save(); }); await page.reload(); await started(page); expect(await page.evaluate(() => st.coins)).toBe(777);
});
