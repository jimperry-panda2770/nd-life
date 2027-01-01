'use strict';
// A phone that has the version on main is offered this one, nothing installs without a yes, and the saved game is kept.
const { test, expect, APP, PLAYED, started } = require('./site.js');
const bar = page => page.locator('#update');
const look = page => page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });

test('updating keeps the saved game, the journal and the settings', async ({ page, site }) => {
  const main = site.useMain() || APP.version; let next = APP.version;
  await site.open(page, { ...PLAYED, set: { ...PLAYED.set, theme: 'seaside' } }); await site.ready(page);
  await page.evaluate(() => { st.coins = 555; st.pins = [okPin({ x: 300, y: 300, text: 'a' })]; save(); store.set('journal', { open: [{ id: 'a', at: 1, title: 'Hi', text: 'x', kind: FEELS[0] }] }); });
  site.useThis();
  if (main === APP.version) { next = '99.0.0'; site.edit('version.js', /\n {2}version: '[^']+'/, `\n  version: '${next}'`); site.edit('version.js', 'notes: [', `notes: [\n    { version: '${next}', date: 'January 1, 2027', main: 'Something new.', items: ['Something new.'] },`); }
  await look(page); await expect(bar(page)).toContainText(`${main} to ${next}`); expect(await page.evaluate(() => APP.version), 'nothing installs by itself').toBe(main);
  await bar(page).getByRole('button', { name: 'Update now' }).click(); await expect(bar(page)).toContainText(`Updated to version ${next}`, { timeout: 60_000 }); await started(page);
  expect(await page.evaluate(() => [APP.version, st.coins, st.name, st.pins.length, st.set.theme, jBox().open.length, st.store.wheat.length])).toEqual([next, 555, 'Alex', 1, 'seaside', 1, 2]);
});
