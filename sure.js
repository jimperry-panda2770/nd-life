// Ask before big things happen. Players choose: never, big things, or always. It loads after everything it asks about.
// Big means more than 50 coins, or giving something away for good. Anything bought can still go back for a full refund.
const BIGCOINS = 50, giving = (k, words) => ({ gone: true, yes: 'Give it', words });
const buying = (c, name, yes = 'Buy it') => c && canPay(c) ? { c, yes, words: `${yes === 'Buy it' ? 'Buy' : 'Order'} ${name} for ${coins(c)}?` } : null, selling = (c, name) => c ? { c, yes: 'Sell', words: `Sell ${name} for ${coins(c)}?` } : null, lowName = t => t[0].toLowerCase() + t.slice(1);
const saleNow = n => { if (st.acts.market || !st.store.loaf.length || (st.set.real !== 'off' && (st.order || st.snag.market))) return null; const m = Math.min(n || st.set.batch.market || (mostOf('market') > 1 ? 0 : 1), mostOf('market')); return m ? selling(m * breadPrice(), amount('loaf', m)) : null; };
const SURE = {
  buy: b => st.own[b.dataset.k] ? null : buying(price(b.dataset.k), `the ${lowName((ALLWEAR[b.dataset.k] || DECOR[b.dataset.k])[0])}`),
  place: b => { const f = FURN[b.dataset.k]; return !f || st.own[b.dataset.k] ? null : buying(f[1], `the ${lowName(f[0])}`); },
  buyfood: b => (st.pantry[b.dataset.k] || 0) >= 9 ? null : buying(FOOD[b.dataset.k][1], lowName(FOOD[b.dataset.k][0])),
  buyfeed: b => (st.feed[b.dataset.k] || 0) + BAG4 > FEEDMAX ? null : buying(FEED[b.dataset.k][1], 'a bag of ' + lowName(FEED[b.dataset.k][0])),
  pantrygive: b => { const n = +b.dataset.n, id = b.dataset.k; return n > 0 && n <= giveHas(id) ? { gone: true, yes: 'Leave it', words: `Leave ${giveWords(id, n)} at the food pantry?` } : null; },
  buybike: () => { const g = goalFor('bike'), rest = Math.max(0, BIKECOST - (g ? g.have : 0)); return st.bike || (rest && !canPay(rest)) ? null : { c: BIKECOST, yes: 'Buy it', words: `Buy the ${bikeWord((eyeing || { k: 'two' }).k)} for ${coins(BIKECOST)}?` }; },
  goaluse: b => { const g = st.goals.find(x => x.id === b.dataset.id); return !g || g.have < g.cost || ['own', 'bike'].includes(g.k) || st.own[g.k] ? null : { c: g.cost, yes: 'Buy it', words: `Use the ${coins(g.cost)} you saved to buy the ${lowName(untag(goalName(g)))}?` }; },
  chow: () => buying(costOf(tray), untag(orderWords(tray)), 'Order'), cusual: () => { const u = usualNow(); return u && buying(costOf(u.k), untag(orderWords(u.k)), 'Order'); },
  sellraw: b => { const g = b.dataset.g, n = Math.min(st.set.batch.market || 1, st.store[g].length); return n ? selling(priced(GOODS[g].coins) * n, amount(g, n)) : null; },
  work: b => b.dataset.job === 'market' ? saleNow() : null, worknow: b => b.dataset.job === 'market' ? saleNow(+b.dataset.n) : null,
  fillorder: () => { const o = st.order; return o && selling(o.q * priced(24), amount('loaf', o.q)); },
  givegift: b => { const x = GIFTS[b.dataset.k], n = PEOPLE[b.dataset.who].name; return gaveToday(b.dataset.who) || !canPay(x[1]) ? null : giving('gift', `Give ${n} ${lowName(x[0])}${x[1] ? ` for ${coins(x[1])}` : ''}?`); },
  partygift: b => { const x = GIFTS[b.dataset.k]; return !pt || !x || !canPay(x[1]) ? null : giving('gift', `Give ${hostName()} ${lowName(x[0])}${x[1] ? ` for ${coins(x[1])}` : ''}?`); },
  sharebread: b => loaves() ? giving('bread', `Give ${PEOPLE[b.dataset.who].name} a loaf of your bread?`) : null,
  give9: b => isBake(b.dataset.k) && st.pantry[b.dataset.k] > 0 ? giving('bake', `Give ${PEOPLE[b.dataset.who].name} ${UNIT9[b.dataset.k][1]}?`) : null
};
const asksFor = q => q && (st.set.asks === 'always' || (st.set.asks === 'big' && (q.gone || q.c > BIGCOINS)));
const sureBox = document.createElement('dialog'); sureBox.id = 'sure'; sureBox.setAttribute('aria-labelledby', 'sureT'); document.body.append(sureBox); let sureThen = null;
function askSure(q, then) {
  sureThen = then; sureBox.innerHTML = `<div class="bar"><h2 id="sureT" tabindex="-1">${esc(q.words)}</h2><button class="round" type="button" data-do="read" aria-label="Read aloud">${icon('aloud')}</button></div><div class="body"><p>${q.gone ? q.yes === 'Leave it' ? 'Someone who needs it will take it home.' : 'It’s theirs to keep after this.' : q.yes === 'Sell' ? 'Nothing is sold unless you say so.' : q.yes === 'Order' ? 'Nothing is ordered unless you say so.' : 'If you change your mind later, you can take it back for a full refund.'}</p><div class="two"><button class="btn main" type="button" data-do="sureyes">${q.yes}</button><button class="btn" type="button" data-do="sureno">Not now</button></div><p class="soft small">To be asked more or less often, open Settings, then Comfort and reminders.</p></div>`;
  sureBox.showModal(); $('#sureT').focus({ preventScroll: true });
}
sureBox.addEventListener('close', () => { sureThen = null; hush(); });
ACTIONS.sureyes = () => { const f = sureThen; sureBox.close(); f?.(); }; ACTIONS.sureno = () => sureBox.close();
for (const k in SURE) { const then = ACTIONS[k]; ACTIONS[k] = (b, e) => { const q = SURE[k](b); if (asksFor(q)) askSure(q, () => then(b, e)); else then(b, e); }; }
