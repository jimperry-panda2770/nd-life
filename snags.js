// Reality check: if the player turns it on, their own work goes a little wrong now and then, and they decide what to do about it.
// It's off to start with. It never happens while the game is closed, to someone else's work, the first time a job is done, or twice in a row.
const REAL = { off: 'Off', some: 'A little', more: 'More realistic' }, CHANCE = { off: 0, some: 1 / 12, more: 1 / 6 }, PART = { some: .25, more: .5 };
const BIGGER = ['bea', 'june', 'kofi', 'ellis', 'marisol'];
const cleanSnags = o => { // what's waiting to be sorted out, loose goods, and orders
  const n = (v, lo, hi) => Number.isFinite(v) ? Math.round(Math.min(hi, Math.max(lo, v))) : 0, f = { snag: {}, bits: {}, care: {}, luck: {}, order: null, kind: !!o.kind };
  for (const [k, g] of [['mill', 'flour'], ['bakery', 'loaf']]) { const b = n(o.snag?.[k]?.b, 0, CAP * GOODS[g].per); if (b) f.snag[k] = { b }; } if (o.snag?.market) f.snag.market = { low: !!o.snag.market.low };
  for (const g in GOODS) { const b = n(o.bits?.[g], 0, 99); if (b) f.bits[g] = b; } for (const k in JOBS) { if (o.care?.[k] === true) f.care[k] = true; if (o.luck?.[k] === true) f.luck[k] = true; }
  if (o.order && BIGGER.includes(o.order.who) && n(o.order.q, 1, CAP)) f.order = { who: o.order.who, q: n(o.order.q, 1, CAP) }; return f;
};
const items = (g, n) => `${n} ${n === 1 ? GOODS[g].one : GOODS[g].many}`;
let luck = () => Math.random();
// Does something go wrong this time? Checking first, or having help, makes it a third as likely.
function roll(job, k = 1) { const c = CHANCE[st.set.real] * k * (st.care[job] ? 1 / 3 : 1); if (!c || !st.jobs[job].known || st.snag[job]) return false; delete st.care[job]; if (st.luck[job]) { delete st.luck[job]; return false; } if (luck() >= c) return false; st.luck[job] = true; return true; }
// Goods are stored in small batches. Loose ones are kept too, and become a small batch when there are enough.
function settle() { for (const g in st.bits) { while (st.bits[g] >= GOODS[g].per && room4(g)) { st.bits[g] -= GOODS[g].per; st.store[g].push(0); } if (!st.bits[g]) delete st.bits[g]; } }
function addItems(g, n, owed = []) { const u = Math.min(Math.floor(n / GOODS[g].per), owed.length || CAP, CAP - st.store[g].length); for (let i = 0; i < u; i++) st.store[g].push(owed[i] || 0); st.bits[g] = (st.bits[g] || 0) + n - u * GOODS[g].per; settle(); }
const partOf = n => Math.max(1, Math.round(n * PART[st.set.real === 'more' ? 'more' : 'some']));
const sorted = (t, words) => { log('snags', t); if (!st.wins.includes('Sorted out something that went wrong')) cheer('Sorted out something that went wrong'); settle(); save(); bar(); sfx('good'); toast(words); };

/* ---------- Checking first ---------- */
const CARE = { mill: ['Check the wheat', 'The wheat looks clean.'], bakery: ['Check the oven', 'The heat looks right.'], farm: ['Check the leaves', 'The leaves look healthy.'] };
const careBtn = k => st.set.real === 'off' || !CARE[k] || !st.jobs[k].known ? '' : st.care[k] ? `<p class="soft small checked">${icon('tick')} Checked. That makes trouble less likely.</p>` : `<button class="btn" type="button" data-do="care" data-k="${k}">${CARE[k][0]}</button>`;
ACTIONS.care = b => { const k = b.dataset.k; if (auto) return; st.care[k] = true; save(); sfx('tap'); const p = document.createElement('div'); p.innerHTML = careBtn(k); b.replaceWith(p.firstChild); say(`${CARE[k][1]} That makes trouble less likely.`); };

/* ---------- What happened, and what the player can do ---------- */
const burnt = (x, y, k = 1) => loaf(x, y, 1, k).replaceAll('#d18f45', '#4a332a').replaceAll('#f6dca6', '#7a5a48');
const speck = '<g fill="#6d8a4a"><circle cx="34" cy="46" r="3"/><circle cx="46" cy="58" r="2.500"/><circle cx="30" cy="64" r="2"/><circle cx="42" cy="40" r="2"/></g>';
const blighted = () => plot('ripe').replace('</svg>', '<g fill="#5b4a3a" opacity=".85">' + [[24, 34], [40, 26], [60, 38], [70, 62], [30, 66], [52, 74], [66, 92], [22, 94]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.500"/>`).join('') + '</g></svg>');
const choice = (act, title, words, off = '') => `<button class="choice" type="button" data-do="snag" data-k="${act}" ${off ? 'disabled' : ''}><b>${title}</b><small>${off || words}</small></button>`;
let snagJob = null, sifts = 0;
function sortOut(job) {
  const s = job === 'farm' ? st.plots[sel]?.b && { b: 1 } : st.snag[job]; if (!s) return; snagJob = job; sifts = 0; let title, pic, words, why, C;
  if (job === 'farm') { const p = st.plots[sel], N = (p.n || 1) * 4, bad = partOf(N), cost = (p.n || 1) * 2, free = st.coins < cost; title = 'Blight on a plot'; pic = `<div class="pic">${blighted()}</div>`; words = `Some of this wheat has brown spots. It’s called blight, and it happens to every farmer.`; why = 'Checking the leaves before you pick makes it less likely.';
    C = choice('pick', 'Pick what’s good', `You get ${items('wheat', N - bad)} of ${N} now.`) + choice('treat', free ? 'Treat it, free' : `Treat it, ${coins(cost)}`, `${free ? 'Odell has some spray to share. ' : ''}You get all ${N} wheat now.`) + choice('clear', 'Clear it and plant again', `No wheat this time, and nothing to pay. The next crop on this plot is sure to be healthy.`); }
  if (job === 'mill') { const b = s.b, save4 = Math.ceil(b / 2); title = 'Something in the flour'; pic = `<div class="pic">${svg(150, 84, sack(42, 76) + speck.replace('<g', '<g transform="translate(8 -2)"') + sack(108, 76))}</div>`; words = `Bits of weed seed got into ${items('flour', b)}. The rest is fine and put away.`; why = 'Checking the wheat before you mill makes it less likely.';
    C = choice('sift', 'Sift it', `A few taps to save ${items('flour', save4)}${b > save4 ? ` of ${b}` : ''}.`) + choice('feed', `Sell it as animal feed, ${coins(b * 2)}`, 'Less than good flour, and chickens love it.') + choice('bin', 'Throw it out', 'Clean the mill while you’re there, so the next batch is less likely to go wrong.'); }
  if (job === 'bakery') { const b = s.b, need = Math.ceil(b / 4), have = st.store.flour.length; title = 'Some loaves burned'; pic = `<div class="pic">${svg(220, 70, [0, 1, 2, 3].map(i => (i < Math.min(b, 3) ? burnt : loaf)(32 + i * 52, 44, ...(i < Math.min(b, 3) ? [.9] : [1, .9]))).join(''))}</div>`; words = `${b === 1 ? 'One loaf' : `${b} loaves`} got too hot. The rest are fine and put away. Roz burns some too.`; why = 'Checking the oven before you finish makes it less likely.';
    C = choice('toast', `Sell as toast and crumbs, ${coins(b * 2)}`, 'Less than fresh bread, and nothing is wasted.') + choice('give', 'Give them to the birds', 'No coins. June tells people about it, so someone will want a big order soon.') + choice('again', 'Bake them again', `Uses ${items('flour', need * 2)}. You get ${items('loaf', b)}.`, have < need ? `You’d need ${items('flour', need * 2)}. It can wait until you have it.` : ''); }
  if (job === 'market') { title = 'A slow day'; pic = `<div class="pic">${person(PEOPLE.teo.look)}</div>`; words = 'Hardly anyone is buying bread right now. Shops all have days like this.'; why = 'It isn’t anything you did.';
    C = choice('low', 'Lower the price', 'Sell 4 loaves for 16 coins, not 20.') + choice('wait', 'Wait for another day', 'Keep your bread. It never goes stale, and next time will be busier.') + choice('swap', 'Do something else', 'The shop, the café and the bench are all open.'); }
  open(title, `${pic}<p>${words}</p><p class="soft small">${why}</p><div class="choices">${C}</div>`, 'Decide later'); at('snag'); if (job === 'farm') onClose = () => setTimeout(farm);
}
const DO = {
  pick: () => { const p = st.plots[sel], N = (p.n || 1) * 4, got = N - partOf(N); Object.assign(p, { s: 'empty' }); delete p.b; delete p.n; delete p.auto; addItems('wheat', got); log('wheat', got / 4); sorted('found blight and picked the good wheat', `${items('wheat', got)} picked.`); farm(); },
  treat: () => { const p = st.plots[sel], c = (p.n || 1) * 2, N = (p.n || 1) * 4; if (st.coins >= c) { st.coins -= c; log('spent', c); } Object.assign(p, { s: 'empty' }); delete p.b; delete p.n; delete p.auto; addItems('wheat', N); log('wheat', N / 4); sorted('treated some blight', `It worked. ${items('wheat', N)} picked.`); farm(); },
  clear: () => { const p = st.plots[sel]; Object.assign(p, { s: 'growing', at: now(), ok: true }); delete p.b; delete p.auto; sorted('cleared some blight and planted again', 'Cleared and planted. This one will be healthy.'); farm(); },
  sift: () => { sifts = 0; drawSift(); }, sifted: () => { const n = Math.ceil(st.snag.mill.b / 2); delete st.snag.mill; addItems('flour', n); sorted('sifted some flour', `You saved ${items('flour', n)}.`); after('mill'); },
  feed: () => { const c = st.snag.mill.b * 2; delete st.snag.mill; st.coins += c; log('earned', c); sorted('sold some flour as animal feed', `Sold. ${c} more coins.`); after('mill'); },
  bin: () => { delete st.snag.mill; st.care.mill = true; sorted('cleaned the mill', 'All clean. The next batch has a better chance.'); after('mill'); },
  toast: () => { const c = st.snag.bakery.b * 2; delete st.snag.bakery; st.coins += c; log('earned', c); sorted('sold burned bread as toast', `Sold. ${c} more coins.`); after('bakery'); },
  give: () => { delete st.snag.bakery; st.kind = true; sorted('gave burned bread to the birds', 'The birds are delighted.'); after('bakery'); },
  again: () => { const b = st.snag.bakery.b, need = Math.ceil(b / 4); if (st.store.flour.length < need) return; st.store.flour.splice(0, need); delete st.snag.bakery; addItems('loaf', b); log('loaf', b / 4); sorted('baked some bread again', `${items('loaf', b)}, golden this time.`); after('bakery'); },
  low: () => { st.snag.market.low = true; log('snags', 'lowered the price on a slow day'); save(); work('market'); }, wait: () => { delete st.snag.market; sorted('waited out a slow day', 'Your bread is safe. Try again whenever you like.'); after('market'); }, swap: () => { delete st.snag.market; save(); close(); ACTIONS.map(); }
};
const after = id => { onClose = null; close(); setTimeout(() => visit(id)); };
ACTIONS.snag = b => { const j = snagJob, ok = j === 'farm' ? st.plots[sel]?.b : st.snag[j]; if (!ok || b.disabled) return; onClose = null; DO[b.dataset.k](); };
function drawSift() { const goal4 = st.set.pace.steps === 'all' ? 4 : 1, p = sifts / goal4; open('Sift the flour', `${room('#efe6d6', '#c79a6c', `<g transform="translate(${sifts % 2 ? 8 : 0} 0)"><path d="M96 70h168v24q-84 34-168 0z" fill="#c9ced0"/><path d="M96 70h168" stroke="#8e9aa4" stroke-width="9" stroke-linecap="round"/><path d="M112 78h136M120 88h120" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/><g fill="#6d8a4a">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${130 + i * 20}" cy="${64 - i % 2 * 5}" r="4"/>`).join('')}</g></g>${p < 1 ? [0, 1, 2, 3, 4].map(i => `<path d="M${132 + i * 24} 112v${10 + i % 3 * 8}" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>`).join('') : ''}<path d="M${180 - 30 - p * 60} 206q${30 + p * 60} ${-30 - p * 90} ${60 + p * 120} 0z" fill="#fffaf0"/>`)}<p>Tap to shake the sieve. Good flour falls through, and the seeds stay behind.</p><button class="btn main big" type="button" data-do="sift1">Shake</button>`, 'Decide later'); at('snag'); }
ACTIONS.sift1 = () => { if (!st.snag.mill) return; sifts++; sfx('tap'); if (sifts >= (st.set.pace.steps === 'all' ? 4 : 1)) { onClose = null; DO.sifted(); return; } drawSift(); $('[data-do=sift1]', sheet)?.focus({ preventScroll: true }); };

/* ---------- Where it connects to the jobs ---------- */
// After the player finishes making something: returns what went wrong, or nothing.
function spoil(job, g, owed) { const n = owed.length * GOODS[g].per; if (!roll(job)) { st.store[g].push(...owed); log(g, owed.length); return 0; } const b = partOf(n); st.snag[job] = { b }; addItems(g, n - b, owed); if (n > b) log(g, (n - b) / GOODS[g].per); return b; }
// Before a sale starts: a slow day, or someone with a big order. Giving bread away makes the next one a big order.
function marketDay() { if (st.set.real === 'off' || !st.store.loaf.length) return false; if (st.snag.market) { if (st.snag.market.low) return false; sortOut('market'); return true; } if (st.order) { bigOrder(); return true; }
  const kind = st.kind && st.jobs.market.known; if (!kind && !roll('market', 2)) return false; if (kind || luck() < .5) { st.kind = false; st.order = { who: BIGGER[Math.floor(luck() * BIGGER.length) % BIGGER.length], q: Math.min(CAP, Math.max(2, st.store.loaf.length + Math.floor(luck() * 2))) }; save(); bigOrder(); } else { st.snag.market = {}; save(); sortOut('market'); } return true; }
const FOR = { bea: 'for her old bus crew', june: 'for a picnic by the pond', kofi: 'for his music group', ellis: 'for a painting day', marisol: 'for the café' };
function bigOrder() { const o = st.order, n = PEOPLE[o.who].name, ok = st.store.loaf.length >= o.q; open('A big order', `<div class="pic">${person(PEOPLE[o.who].look, { happy: 1 })}</div><p>${n} would like ${amount('loaf', o.q)} ${FOR[o.who]}, and will pay ${o.q * 24} coins. That’s 4 extra for every 4 loaves.</p><p class="soft small">You have ${count('loaf')}. There’s no deadline.</p>${ok ? '<button class="btn main" type="button" data-do="fillorder">Sell to ' + n + '</button>' : `<button class="btn main" type="button" data-do="goto" data-place="${st.store.flour.length ? 'bakery' : 'farm'}">Make some more first</button>`}<button class="btn" type="button" data-do="usualsale">Sell to the usual customers</button><button class="btn" type="button" data-do="noorder">Say no thank you to ${n}</button>`, 'Decide later'); at('snag'); }
ACTIONS.fillorder = () => { const o = st.order; if (!o || st.store.loaf.length < o.q || st.acts.market) return; st.acts.market = { step: 0, p: 0, owed: st.store.loaf.splice(0, o.q), price: 24, who: o.who }; st.order = null; save(); work('market'); };
ACTIONS.usualsale = () => { const most = mostOf('market'); if (!st.set.batch.market && most > 1) howMany('market', most); else work('market', st.set.batch.market || 1); };
ACTIONS.noorder = () => { const n = PEOPLE[st.order?.who]?.name; st.order = null; save(); after('market'); if (n) toast(`${n} says that’s quite all right.`); };
const priceNow = () => { const low = st.snag.market?.low; if (low) delete st.snag.market; return low ? { price: 16 } : {}; };
const waitingRow = id => { if (id === 'market' && st.acts.market) return ''; if (id === 'market' && st.order) return row('star', `${PEOPLE[st.order.who].name}’s big order`, 'seeorder', amount('loaf', st.order.q)); return st.snag[id] && !st.snag[id].low ? row('star', { mill: 'Sort out the flour with seeds in it', bakery: 'Sort out the burned bread', market: 'It’s a slow day' }[id], `sortout" data-k="${id}`) : ''; };
ACTIONS.seeorder = () => bigOrder(); ACTIONS.sortout = b => sortOut(b.dataset.k);
// Turning it off puts right anything that was waiting.
function realOff() { for (const [k, g] of [['mill', 'flour'], ['bakery', 'loaf']]) if (st.snag[k]) addItems(g, st.snag[k].b); const any = Object.keys(st.snag).length || st.plots.some(p => p.b); st.snag = {}; st.care = {}; st.luck = {}; for (const p of st.plots) delete p.b; settle(); save(); return any; }
ACTIONS.realoff = () => { st.set.real = 'off'; const any = realOff(); ACTIONS.calmer(); toast(any ? 'Reality check is off, and everything that went wrong is put right.' : 'Reality check is off.'); };
