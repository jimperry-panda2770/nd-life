'use strict';
// The walkthrough, short messages and the phone's Back button, and everything fits a small phone.
const { test, expect, SCREENS, title, press, show } = require('./site.js');
const toastBox = page => page.locator('#ktoast');

test('the walkthrough has five steps, and its buttons stay put', async ({ page, site }) => {
  await site.open(page); await show(page, 'tour'); const places = new Set(), heads = new Set();
  for (let step = 1; step <= 5; step++) {
    await expect(page.locator('#ksheet .foot')).toContainText(`${step} of 5`); heads.add(await page.locator('#ksheet .step h3').innerText());
    places.add(await page.evaluate(() => JSON.stringify([...document.querySelectorAll('#ksheet .foot button')].map(b => Math.round(b.getBoundingClientRect().top)))));
    for (const does of ['ask', 'read', 'feedback', 'close']) await expect(page.locator(`#ksheet .bar [data-do=${does}]`), does).toHaveCount(1);
    if (step < 5) await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  expect(places.size).toBe(1); expect(heads.size).toBe(5); await page.getByRole('button', { name: 'Finish' }).click(); await expect(page.locator('#ksheet')).toBeHidden();
});

test('a message shows over an open screen, leaves the button free, and a tap closes only the message', async ({ page, site }) => {
  await site.open(page); await show(page, 'menu'); await page.evaluate(() => toast('The bread is ready.')); await expect(toastBox(page)).toBeVisible();
  const [message, foot] = await page.evaluate(() => ['#ktoast', '#ksheet .foot .btn'].map(s => document.querySelector(s).getBoundingClientRect().toJSON())); expect(message.bottom).toBeLessThanOrEqual(foot.top);
  await toastBox(page).locator('p').click(); await expect(toastBox(page)).toBeHidden(); await expect(title(page)).toHaveText('Menu');
  await page.evaluate(() => { toast('From the game'); Kit.toast('From the kit'); }); await expect(toastBox(page)).toContainText('From the kit');
});

test('a message that waits stays until the job is finished', async ({ page, site }) => {
  await site.open(page); await page.evaluate(() => toast('Saving…', true)); await page.waitForTimeout(5500); await expect(toastBox(page)).toContainText('Saving…'); await expect(toastBox(page)).toBeVisible();
  await page.evaluate(() => toast('Saved.')); await expect(toastBox(page)).toContainText('Saved.'); await expect(toastBox(page)).toBeHidden({ timeout: 10_000 });
});

test('Back closes a screen, asks before typed words are lost, and needs two presses to leave', async ({ page, site }) => {
  await site.open(page); await page.locator('#nav').getByRole('button', { name: 'Bag' }).click(); await expect(title(page)).toHaveText('Bag'); await press(page); await expect(page.locator('#ksheet')).toBeHidden();
  await page.locator('#top [data-do=feedback]').click(); await page.locator('#kfeed textarea').fill('Half typed'); await press(page); await expect(page.locator('#leave')).toBeVisible(); await expect(page.locator('#kfeed textarea')).toHaveValue('Half typed');
  await page.locator('#leave .stop').click(); await expect(page.locator('#kfeed')).toBeHidden(); await page.waitForTimeout(500); await press(page); await expect(toastBox(page)).toContainText('Press back again'); await expect(page.locator('#nav')).toBeVisible();
});

test('everything fits a small phone with the largest text', async ({ page, site }) => {
  await page.setViewportSize({ width: 320, height: 568 }); await site.open(page); await page.evaluate(() => { st.set.text = 'xxl'; apply(); });
  for (const name of SCREENS) {
    await show(page, name); await page.waitForTimeout(150);
    const wrong = await page.evaluate(() => { const out = [], body = $('.body', sheet); if (body.scrollWidth > body.clientWidth + 1) out.push('scrolls sideways'); for (const b of sheet.querySelectorAll('.bar button, .foot button')) { const r = b.getBoundingClientRect(); if (r.height && (r.left < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)) out.push(b.textContent || b.getAttribute('aria-label')); } return out; });
    expect(wrong, name).toEqual([]);
  }
  await page.evaluate(() => { close(); ACTIONS.feedback(); }); expect(await page.evaluate(() => new Set([...document.querySelectorAll('#kfeed .stars label')].map(l => Math.round(l.getBoundingClientRect().top))).size), 'five stars on one row').toBe(1);
});
