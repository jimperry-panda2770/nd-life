'use strict';
// The picture people can add to feedback never shows anything a player typed. Everything here is made up.
const { test, expect, PLAYED, SCREENS } = require('./site.js');

const SECRETS = ['quimbyz', 'xyzzy', '4827'];
const TYPED = { ...PLAYED, name: 'Quimbyz', pron: 'xyzzypro', gender: 'xyzzygen', helper: { name: 'xyzzyhelp' }, pals: { w: { teo: 12, june: 12, wren: 7 }, fam: { june: { word: 'xyzzyfam', name: 'xyzzyfam' } } }, guides: { family: { word: 'Mom', name: 'xyzzymom', hours: 'any' }, second: null, no: false },
  goals: [{ id: 'g1', k: 'own', name: 'xyzzygoal', cost: 50, have: 50 }], pins: [{ x: 300, y: 300, text: 'xyzzypin', id: 'p1' }], list: [{ t: 'xyzzylist', text: 'xyzzylist', id: 'l1' }], bank: { on: true, pin: '4827', chk: 200, sav: 90, due: 12, way: 'card', log: [] } };

test('names and other typed words are covered on every main screen, also with a message showing', async ({ page, site }) => {
  await site.open(page, TYPED);
  const found = await page.evaluate(async ([screens, secrets]) => {
    const words = [], p = CanvasRenderingContext2D.prototype, { fillText } = p, bad = [], own = []; let pictures = 0;
    p.fillText = function (t, ...rest) { if (!this.canvas.isConnected) words.push(String(t)); return fillText.call(this, t, ...rest); };
    const look = where => { words.length = 0; const made = APP.picture(), all = words.join(' ').toLowerCase(); if (!made) { own.push(where); return; } pictures++; if (words.length < 5) bad.push(`${where}: an empty picture`); for (const s of secrets) if (all.includes(s)) bad.push(`${where}: ${s}`); };
    const ways = Object.fromEntries(screens.map(n => [n, () => ACTIONS[n]({ dataset: {} })]));
    Object.assign(ways, { guides: () => ACTIONS.guides(), 'a friend': () => friend('june'), 'who’s coming': () => { setup4 = { ...setup4, at: 'home' }; invited4 = ['helper']; ACTIONS.partywho(); }, goals: () => ACTIONS.goals(), assist: () => { ACTIONS.menu(); ACTIONS.ask(); } });
    for (const [name, go] of Object.entries(ways)) {
      for (const message of ['', 'xyzzyhelp is coming along.']) {
        quietToast(); Working.off(); onClose = null; if ($('#ask').open) $('#ask').close(); if (sheet.open) close(); go(); if (message) Working.done(message);
        look(`${name}${message && ', with a message'}`); await new Promise(done => setTimeout(done, 30));
      }
    }
    Working.off(); p.fillText = fillText; return { bad, pictures, own: [...new Set(own.map(w => w.split(',')[0]))] };
  }, [SCREENS, SECRETS]);
  expect(found.bad).toEqual([]); expect(found.pictures).toBeGreaterThan(40); expect(found.own.sort(), 'the player’s own pages have no picture').toEqual(['journal', 'mylist', 'pins']);
});

test('the picture is offered but not ticked, and the street has none', async ({ page, site }) => {
  await site.open(page); await page.locator('#top [data-do=feedback]').click(); await expect(page.locator('#kfeed')).toBeVisible(); await expect(page.locator('#kfeed .shot')).toHaveCount(0); await page.locator('#kfeed .foot [data-do=close]').click();
  await page.evaluate(() => ACTIONS.settings()); await page.locator('#ksheet .bar [data-do=feedback]').click(); await expect(page.locator('#kfeed .shot')).toHaveCount(1); await expect(page.locator('#kfeed [name=picture]')).not.toBeChecked();
});
