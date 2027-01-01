// Having a meal: breakfast, lunch or dinner, at any time, at home, at the café or as a picnic, alone or with up to four others.
// Skipping one never costs anything. Nothing here counts food, measures it, or has an opinion about how much anybody eats.
const MEALS = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };
const MEALAT = { home: ['Home', 'at home', 'home'], cafe: ['Café', 'at the café', 'cafe'], park: ['Park', 'in the quiet park', 'park'], beach: ['Beach', 'at the beach', 'beach'] };
const EASY = { breakfast: ['oatmeal', 'toast', 'fruitcup', 'milk', 'plain'], lunch: ['grilled', 'soup', 'salad', 'juice', 'plain'], dinner: ['noodles', 'potato', 'ricebowl', 'milk', 'plain'] }; // always in the kitchen, always free
let plan9 = null, dine = null, meal9 = null, pack9 = [];

/* ---------- Food by name. c: is something from the café's kitchen or an easy meal, and p: is from the player's own cupboard ---------- */
const isDish9 = x => typeof x === 'string' && (x.startsWith('c:') ? Object.hasOwn(CAFE, x.slice(2)) : x.startsWith('p:') && (Object.hasOwn(FOOD, x.slice(2)) || Object.hasOwn(COOKED, x.slice(2))));
const food9 = x => x[0] === 'c' ? { name: CAFE[x.slice(2)][0], art: CAFE[x.slice(2)][2] } : { name: foodIs(x.slice(2))[0], art: foodIs(x.slice(2))[2] };
const bite9 = (x, late) => x[0] === 'c' ? mouthful(x.slice(2), late) : { ...biteOf(x.slice(2)), late };
const menuArt9 = L => L.map((x, i) => { const s = L.length > 4 ? .46 : .56, gap = Math.min(66, 300 / L.length); return `<g transform="translate(${(180 + (i - (L.length - 1) / 2) * gap - 50 * s).toFixed(1)} ${(214 - 84 * s).toFixed(1)}) scale(${s})">${food9(x).art}</g>`; }).join('');

/* ---------- Which meal, where, and who with ---------- */
const mealNow = () => ({ morning: 'breakfast', afternoon: 'lunch' })[partNow()] || 'dinner';
const eaters = k => k === 'home' ? guestsNow() : playersNow().filter(id => !st.pals.near[id]);
ACTIONS.havemeal = b => { const { at: k, who: id } = b?.dataset || {}, from = FOLK.includes(id) ? () => friend(id) : { home: () => inside('kitchen'), cafe, park, beach: () => picnic9() }[k] || null; plan9 = { t: mealNow(), at: Object.hasOwn(MEALAT, k) ? k : id && !canVisit(id) ? 'cafe' : 'home', L: id && playersNow().includes(id) ? [id] : [], from }; dine = null; pack9 = []; planMeal(); };
const mealBack = from => { if (from) setTimeout(from); };
function planMeal() {
  const d = plan9, all = eaters(d.at); d.L = d.L.filter(id => all.includes(id)); onClose = null;
  open('Have a meal', `${pick('meal-t', MEALS, d.t, 'Which meal?')}${pick('meal-at', Object.fromEntries(Object.entries(MEALAT).map(([k, v]) => [k, v[0]])), d.at, 'Where?')}<h3>Who with?</h3><p class="soft">Nobody is fine, and four is the most.</p>${all.length ? `<div class="goods folks">${all.map(id => `<button type="button" class="good" data-do="mealwho" data-who="${id}" aria-pressed="${d.L.includes(id)}"><span aria-hidden="true">${person(person4(id).look)}</span><b>${esc(person4(id).name)}</b></button>`).join('')}</div>` : ''}${d.at === 'home' && FOLK.some(id => !canVisit(id)) ? '<p class="soft small">Neighbors can come over once you’re friends. Anyone can join you somewhere else.</p>' : ''}<button class="btn main" type="button" data-do="mealfood">${d.at === 'cafe' ? 'See the menu' : 'Choose the food'}</button>`, 'Not now'); at('meal'); onClose = () => mealBack(d.from);
}
ACTIONS.mealwho = b => { const d = plan9, id = b.dataset.who; if (!d || !eaters(d.at).includes(id)) return; if (d.L.includes(id)) d.L = d.L.filter(x => x !== id); else if (d.L.length >= 4) { toast('Four is the most. It stays cozy that way.'); return; } else d.L.push(id); sfx('tap'); keepSpot(planMeal); $(`[data-do=mealwho][data-who="${id}"]`, sheet)?.focus({ preventScroll: true }); say(`${d.L.length} coming`); };
function mealChange(n, el) { if (n !== 'meal-t' && n !== 'meal-at') return false; if (!plan9) return true; const k = n.slice(5); if (Object.hasOwn(k === 't' ? MEALS : MEALAT, el.value)) { plan9[k] = el.value; sfx('tap'); keepSpot(planMeal); $(`[name=${n}][value=${el.value}]`, sheet)?.focus({ preventScroll: true }); } return true; }

/* ---------- What to eat ---------- */
const joined9 = L => L.length ? ` with ${listOf(L.map(id => esc(person4(id).name)))}` : '', dineWords = () => `${MEALS[dine.t]}${joined9(dine.L)}. ${dine.L.length ? 'Everyone orders their own, so this is just for you.' : 'Take all the time you like.'}`;
ACTIONS.mealfood = () => { const d = plan9; if (!d) return; onClose = null; if (d.at === 'cafe') { dine = d; tray = []; menuPart = ''; sfx('tap'); return ACTIONS.cmenu(); } pack9 = []; packMeal(); };
function packMeal() {
  const d = plan9, mine = Object.keys(st.pantry).filter(k => foodIs(k) && st.pantry[k] > 0), n9 = x => pack9.filter(y => y === x).length; onClose = null;
  const tile = (x, small) => `<button type="button" data-do="mealadd" data-k="${x}" class="${n9(x) ? 'on' : ''}">${svg(100, 100, food9(x).art, 'aria-hidden="true"')}<b>${food9(x).name}</b><small>${small}</small>${n9(x) ? `<i class="n">${n9(x)}<span class="sr"> chosen</span></i>` : ''}</button>`;
  open('What sounds good?', `<p>${d.at === 'home' ? 'Tap anything you’d like' : 'Tap anything you’d like to pack'}, up to ${ORDERMAX} things.${d.L.length ? ' Everyone brings a little something, too.' : ''}</p><h3>Something easy</h3><div class="cafe">${EASY[d.t].map(k => tile('c:' + k, 'Free')).join('')}</div>${mine.length ? `<h3>From your cupboard</h3><div class="cafe">${mine.map(k => tile('p:' + k, `You have ${st.pantry[k]}`)).join('')}</div>` : ''}${pack9.length ? `<div class="tray"><b>${d.at === 'home' ? 'On the table' : 'In the basket'}</b><ul>${pack9.map((x, i) => `<li>${food9(x).name}<button class="x" type="button" data-do="mealdrop" data-i="${i}" aria-label="Take off: ${food9(x).name}">&times;</button></li>`).join('')}</ul><button class="btn main" type="button" data-do="mealgo">Sit down and eat</button></div>` : '<button class="btn" type="button" data-do="mealgo">Not hungry. Just sit down</button>'}`, 'Go back'); at('meal'); onClose = () => setTimeout(planMeal);
}
ACTIONS.mealadd = b => { const x = b.dataset.k, d = plan9; if (!d || !isDish9(x) || (x[0] === 'c' && !EASY[d.t].includes(x.slice(2)))) return; if (pack9.length >= ORDERMAX) { toast(`That’s ${ORDERMAX} things. You can always have more later.`); return; } if (x[0] === 'p' && pack9.filter(y => y === x).length >= (st.pantry[x.slice(2)] || 0)) { toast('That’s all you have of that one.'); return; } pack9.push(x); sfx('tap'); keepSpot(packMeal); $(`[data-do=mealadd][data-k="${x}"]`, sheet)?.focus({ preventScroll: true }); say(`${food9(x).name} added.`); };
ACTIONS.mealdrop = b => { const [x] = pack9.splice(+b.dataset.i, 1); keepSpot(packMeal); $('[data-do=mealgo]', sheet)?.focus({ preventScroll: true }); if (x) say(`${food9(x).name} taken off.`); };
ACTIONS.mealgo = () => { const d = plan9; if (!d) return; for (const x of pack9) if (x[0] === 'p') { const k = x.slice(2); if (st.pantry[k] && !--st.pantry[k]) delete st.pantry[k]; } dine = d; const L = pack9; pack9 = []; save(); eatMeal(L); };
ACTIONS.justsit9 = () => { if (dine) eatMeal([]); };

/* ---------- Eating it ---------- */
const MEALSAY = ['Thanks for asking me. I like eating with somebody.', 'No need to talk. This is nice.', 'Mine’s good. How’s yours?', 'I always save the best bit for last.', 'We should do this again. Or not. Either’s fine.', 'It tastes better when I’m not in a hurry.', 'I had the same thing yesterday. No regrets.', 'Pass me a napkin? Thank you.'];
const MEALSIT = { home: ['You sit down at your own table.', 'Everyone finds a seat at your table.'], cafe: ['Marisol brings it all over on one tray.', 'Marisol pushes two tables together, and everyone sits down.'], park: ['You sit in the shade, near the pond.', 'You put it all out in the shade, near the pond.'], beach: ['You sit where you can see the water.', 'You put it all out where everyone can see the water.'] };
function eatMeal(F, before = '') { const d = dine; if (!d) return; plan9 = null; dine = null; meal9 = { ...d, F: F.filter(isDish9), n: 0, chat: Math.floor(Math.random() * MEALSAY.length), before }; if (d.at !== 'home' && town && !town.me.sit) town.jump(...PLACES[d.at].spot); for (const id of d.L) log('met', person4(id).name); if (meal9.F.length) eatenNow(); sfx('good'); drawMeal(); $('.body', sheet).scrollTop = 0; }
function drawMeal() {
  const m = meal9, { F, L, n } = m, x = F.length ? F[n % F.length] : '', eat = x && eats() && n ? bite9(x) : null, who9 = L.length ? L[m.chat % L.length] : '', shot = () => shotOf(MEALAT[m.at][2], L, L.length ? `${MEALS[m.t]} together` : MEALS[m.t], { prop: 'meal', menu: F }); onClose = null;
  const words = !n ? `${m.before ? m.before + ' ' : ''}${MEALSIT[m.at][L.length ? 1 : 0]}${F.length ? '' : ' You’re not hungry, and that’s fine.'}` : `${eatWords(bite9(x), '')} ${['There’s no rush.', 'It’s just right.', 'You can stop whenever you like.', 'Mm.'][n % 4]}`;
  open(MEALS[m.t], `<div class="roomwrap">${groupArt(shot(), eat)}</div><p role="status">${words}</p>${who9 && !hush4 ? bubble(`${L.length > 1 ? `${esc(person4(who9).name)}: ` : ''}${words4(who9, MEALSAY[m.chat % MEALSAY.length])}`) : ''}${F.length && eats() ? `<button class="btn main big" type="button" data-do="mealeat">${n ? 'Have some more' : 'Start eating'}</button>` : ''}${L.length ? `<div class="two"><button class="btn" type="button" data-do="mealchat">Chat a little</button><button class="btn" type="button" data-do="mealhush" aria-pressed="${hush4}">${hush4 ? 'Talking is fine' : 'Less talking'}</button></div>` : ''}${F.length ? washRow(drawMeal) : ''}${snapRow(shot)}`, 'I’m finished'); at('over'); onClose = endMeal;
}
const reMeal = k => { onClose = null; keepSpot(drawMeal); $(`[data-do=${k}]`, sheet)?.focus({ preventScroll: true }); };
ACTIONS.mealeat = () => { if (!meal9?.F.length) return; meal9.n++; meal9.before = ''; eatenNow(); sfx('tap'); reMeal('mealeat'); };
ACTIONS.mealchat = () => { if (!meal9?.L.length) return; hush4 = false; meal9.chat++; sfx('tap'); reMeal('mealchat'); };
ACTIONS.mealhush = () => { if (!meal9) return; hush4 = !hush4; reMeal('mealhush'); };
function endMeal() {
  const m = meal9; if (!m) return; meal9 = null; const names = L => listOf(L.map(id => person4(id).name)), did = `${m.t}${m.L.length ? ` with ${names(m.L)}` : ''} ${MEALAT[m.at][1]}`;
  if (m.F.length) log('meals', did); else if (m.L.length) log('together', `sat with ${names(m.L)} at ${m.t}`); for (const id of m.L) if (FOLK.includes(id)) warm(id, 'do', 2); save(); mealBack(m.from); if (m.L.length) setTimeout(() => toast(`${m.L.length > 1 ? 'Everyone' : person4(m.L[0]).name} had a nice time, too.`));
}
