'use strict';
/* Gives every test its own copy of the game, on its own address, in a folder like GitHub Pages uses.
   The copy can be changed while the game is open, which is how a published update looks to a phone. */
const base = require('@playwright/test'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { execFileSync } = require('node:child_process');
const { serve } = require('../../scripts/serve.js'), { readApp, offlineFiles, read } = require('../../scripts/project.js');
const ROOT = path.join(__dirname, '..', '..'), APP = readApp(ROOT);

// A game that has been played a little, so nothing introduces itself
const PLAYED = { v: 1, name: 'Alex', coins: 900, day: 9, seen: { welcome: true, help: true }, store: { wheat: [0, 2], flour: [0], loaf: [0, 2] }, set: { motion: 'still', asks: 'never' } };

const copyGame = (from, to) => { for (const f of offlineFiles(read(from, 'sw.js')).filter(f => f !== './').concat('sw.js')) fs.copyFileSync(path.join(from, f), path.join(to, f)); };

const test = base.test.extend({
  // Every page is watched for errors and blocked content. A test that expects some can empty the list.
  errors: [async ({ context }, use) => {
    const errors = [];
    const watch = page => { page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); };
    context.on('page', watch);
    await use(errors);
    base.expect(errors, 'errors in the page').toEqual([]);
  }, { auto: true }],

  site: async ({ context, errors }, use) => {
    void errors;
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'nd-life-')), outside = []; copyGame(ROOT, root);
    const server = await serve({ getRoot: () => root, folder: 'nd-life' }), origin = new URL(server.url).origin;
    // Nothing in a test may reach the internet. Any attempt is written down, and answered with an error.
    await context.route(url => url.origin !== origin && /^https?:/.test(url.href), route => { outside.push(route.request().url()); return route.abort(); });
    const site = {
      url: server.url, root, outside, app: APP,
      edit(name, from, to) { const file = path.join(root, name), text = fs.readFileSync(file, 'utf8'), next = text.replace(from, to); if (next === text) throw new Error(`Nothing changed in ${name}`); fs.writeFileSync(file, next); },
      // Opens the game with something saved before
      async open(page, save = PLAYED) {
        await page.goto(`${server.url}icon-192.png`);
        if (save) await page.evaluate(s => localStorage.setItem('nd-life.save', JSON.stringify(s)), save);
        await page.goto(server.url); await started(page);
      },
      // Waits until the game is saved on the phone and in charge of its own page
      ready: page => page.evaluate(async () => { await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise(done => navigator.serviceWorker.addEventListener('controllerchange', done, { once: true })); }),
      // Puts the game from main here, as it was before this change. Gives back its version, or '' when there isn't one to compare.
      useMain() {
        const from = process.env.CHECK_BASE; if (!from) return '';
        const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 5e7 });
        for (const f of offlineFiles(git('show', `${from}:sw.js`).toString()).filter(f => f !== './').concat('sw.js')) fs.writeFileSync(path.join(root, f), git('show', `${from}:${f}`));
        return readApp(root).version;
      },
      useThis: () => copyGame(ROOT, root)
    };
    await use(site);
    base.expect(outside, 'requests to other websites').toEqual([]);
    await server.close(); fs.rmSync(root, { recursive: true, force: true });
  }
});

const started = page => base.expect(page.locator('#splash')).toBeHidden({ timeout: 60_000 });
const title = page => page.locator('#sheet-title');
const press = page => page.evaluate(() => { window.history.back(); }); // the phone's Back button
// The main screens, and how the game opens each one
const SCREENS = ['menu', 'bag', 'map', 'home', 'journal', 'settings', 'how', 'tour', 'day', 'pins', 'mylist', 'friends', 'jobs', 'look', 'money', 'shop', 'garden', 'news', 'credits', 'beta', 'party', 'cook'];
// Opens one of them, with nothing left over from the one before
const show = async (page, name) => { await page.evaluate(n => { quietToast(); onClose = null; if (sheet.open) close(); ACTIONS[n]({ dataset: {} }); }, name); await base.expect(title(page)).toBeVisible(); };

module.exports = { test, expect: base.expect, APP, PLAYED, SCREENS, started, title, press, show };
