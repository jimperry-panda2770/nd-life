// More to grow and mill: what each crop looks like, choosing what to plant, and turning oats and corn into bags of their own.
// Wheat is still the usual choice. Every crop takes the same time and sells for the same, so there's no best one.
const HARVEST = { wheat: 'Wheat', oats: 'Oats', corn: 'Corn', lettuce: 'Lettuce', tomato: 'Tomatoes', carrot: 'Carrots' };
const MILLS = { wheat: ['flour', 'Make flour'], oats: ['rolled', 'Roll oats', 'oats', 'oats', '#f0e2be'], corn: ['meal', 'Grind corn', 'corn', 'cornmeal', '#f7dc8a'] };
const EXTRAS = Object.keys(GOODS).filter(g => !['wheat', 'flour', 'loaf'].includes(g)); // everything newer than wheat, flour and bread
const cropOf = p => p.k || 'wheat', cropLow = k => HARVEST[k].toLowerCase(), have = g => st.store[g].length * GOODS[g].per + (st.bits[g] || 0), haveSome = () => EXTRAS.filter(g => have(g));
const sown = p => { if (st.crop === 'wheat') delete p.k; else p.k = st.crop; if (st.set.batch.farm > 1) p.n = st.set.batch.farm; };

/* ---------- One plant of each ---------- */
const PLANT = {
  oats: (x, y) => `<path d="M${x} ${y}V${y - 30}q0-6 5-8" stroke="#b9a25a" stroke-width="2.600" fill="none" stroke-linecap="round"/>${[[-6, 28], [6, 30], [-5, 19], [6, 21], [6, 37]].map(([a, b]) => `<path d="M${x} ${y - b - 3}l${a} 3" stroke="#b9a25a" stroke-width="1.500"/><ellipse cx="${x + a}" cy="${y - b + 4}" rx="2.800" ry="5" fill="#ead9a4"/>`).join('')}`,
  corn: (x, y) => `<path d="M${x} ${y}V${y - 36}" stroke="#5c9a4c" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y - 6}q-12-2-13-14M${x} ${y - 12}q12-2 13-14" stroke="#6faa4e" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${x + 4}" cy="${y - 20}" rx="5" ry="10" fill="#f2c230"/><path d="M${x + 1} ${y - 24}h7M${x} ${y - 19}h8M${x + 1} ${y - 14}h7" stroke="#d9a51e" stroke-width="1.300"/><path d="M${x - 1} ${y - 10}q5 5 10 0l-2 4q-3 2-6 0z" fill="#5c9a4c"/><path d="M${x - 5} ${y - 41}l5 6 5-6" stroke="#d9b45c" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
  lettuce: (x, y) => `<ellipse cx="${x}" cy="${y - 7}" rx="12" ry="9" fill="#6faa4e"/><path d="M${x - 11} ${y - 8}q3-9 11-9t11 9q-3-3-5 0-3-4-6 0-3-4-6 0-2-3-5 0z" fill="#93c96a"/><ellipse cx="${x}" cy="${y - 7}" rx="5.500" ry="5" fill="#b9e08c"/>`,
  tomato: (x, y) => `<path d="M${x} ${y}V${y - 34}" stroke="#a5763f" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x}" cy="${y - 18}" rx="11" ry="14" fill="#5c9a4c"/><circle cx="${x - 5}" cy="${y - 12}" r="4.800" fill="#d8493c"/><circle cx="${x + 5}" cy="${y - 20}" r="4.800" fill="#d8493c"/><circle cx="${x - 3}" cy="${y - 27}" r="4" fill="#e2664f"/>`,
  carrot: (x, y) => `<path d="M${x} ${y - 8}l-8-14M${x} ${y - 8}v-18M${x} ${y - 8}l8-14" stroke="#5c9a4c" stroke-width="3.500" stroke-linecap="round"/><path d="M${x - 6} ${y - 9}q6-5 12 0l-3 9h-6z" fill="#ec8a35"/><path d="M${x - 3} ${y - 5}h5" stroke="#c96d1f" stroke-width="1.400"/>`
};
const ripeRows = k => [[40, k === 'lettuce' || k === 'carrot' ? 34 : 44], [0, 72], [0, 102]].map(([, y]) => [22, 45, 68].map(x => PLANT[k](x, y)).join('')).join('');
const bagged = (x, y, g) => sack(x, y).replace('>flour<', `>${{ flour: 'flour', rolled: 'oats', meal: 'corn' }[g]}<`);
const goodArt = g => HARVEST[g] ? plot('ripe', g) : g === 'loaf' ? svg(70, 60, loaf(35, 36, 1, 1.1)) : svg(60, 66, bagged(30, 62, g));

/* ---------- Choosing what to plant. It stays that way until it's changed ---------- */
ACTIONS.croppick = () => { const L = [st.crop, ...Object.keys(HARVEST).filter(k => k !== st.crop)]; open('What would you like to plant?', `<p>Each plot gives 4. They all take the same time, and sell for the same. Pick whatever you like.</p><div class="cafe crops4">${L.map(k => `<button type="button" data-do="cropset" data-k="${k}" class="${k === st.crop ? 'on' : ''}" aria-pressed="${k === st.crop}">${goodArt(k)}<b>${HARVEST[k]}</b>${have(k) ? `<small>You have ${have(k)}</small>` : ''}</button>`).join('')}</div><p class="soft small">Oats and corn can go to the small mill, like wheat. ${PEOPLE.odell.name} and ${PEOPLE.wren.name} only work with wheat, so the rest is yours to do.</p>`, `Keep planting ${cropLow(st.crop)}`); at('crops'); onClose = () => setTimeout(farm); };
ACTIONS.cropset = b => { st.crop = b.dataset.k; save(); sfx('good'); onClose = null; farm(); $('#ft').textContent = `Planting ${cropLow(st.crop)} from now on. Tap a plot.`; };
const plantRow = () => row('leaf', 'What I’m planting', 'croppick', HARVEST[st.crop]);
const farmHas = () => { const L = ['wheat', ...Object.keys(HARVEST).filter(k => k !== 'wheat' && have(k))]; return L.length === 1 ? `You have ${count('wheat')} of ${CAP * 4}.` : `You have ${listOf(L.map(count))}. There’s room for ${CAP * 4} of each.`; };
const pickWord = k => k === 'wheat' ? '' : ` ${cropLow(k)}`;

/* ---------- The mill: one stone, three things it can make ---------- */
const usesOf = (k, a = st.acts[k]) => k === 'mill' && a?.g ? a.g : JOBS[k].uses, makesOf = (k, a = st.acts[k]) => k === 'mill' && a?.g ? MILLS[a.g][0] : JOBS[k].makes, verbOf = (k, a = st.acts[k]) => k === 'mill' && a?.g ? MILLS[a.g][1] : JOBS[k].verb;
const grainNow = () => { const L = Object.keys(MILLS).filter(g => st.store[g].length); return L.includes('wheat') || !L.length ? 'wheat' : L[0]; };
const millSays = t => { const g = st.acts.mill?.g; if (!g || !t) return t; return t === JOBS.mill.verb ? MILLS[g][1] : t.replace('wheat', MILLS[g][2]).replace('flour', MILLS[g][3]); };
const millStep = (k, s) => k !== 'mill' || !st.acts.mill?.g ? s : { ...s, t: millSays(s.t), say: millSays(s.say), word: millSays(s.word) };
// Paints the wheat pictures in the colors of whatever is in the mill
const grain = (x, y, h) => { const g = st.acts.mill?.g; return g ? `<g transform="translate(${x} ${y}) scale(${h / 44})">${PLANT[g](0, 0)}</g>` : wheat(x, y, h, 1); };
const millPaint = s => { const g = st.acts.mill?.g; return g ? s.replaceAll('#fffaf0', MILLS[g][4]).replaceAll('>flour<', g === 'oats' ? '>oats<' : '>corn<') : s; };
function millButtons() { // one button for each thing there is to mill, with the one being planted first
  const L = Object.keys(MILLS).filter(g => st.store[g].length); if (!L.some(g => g !== 'wheat')) return ''; L.sort((a, b) => (b === st.crop) - (a === st.crop));
  return `${L.map((g, i) => `<button class="btn ${i ? '' : 'main'}" type="button" data-do="work" data-job="mill" data-g="${g}">${MILLS[g][1]}</button>`).join('')}<p class="soft small">You have ${listOf(L.map(count))}. ${amount('wheat', 1).replace(' wheat', '')} of anything makes 2 bags.${costLine('mill', 1).replace('for this', 'for 2 bags')}</p>`;
}

/* ---------- Selling anything that isn't bread ---------- */
ACTIONS.raw = () => { const L = ['wheat', 'flour', ...haveSome()]; open('Sell crops or flour', `<p>“I’ll take any of it,” says ${PEOPLE.teo.name}.</p>${L.map(g => { const n = Math.min(st.set.batch.market, st.store[g].length) || 1, b = sum(st.store[g].slice(0, n)), c = priced(GOODS[g].coins) * n; return `<div class="item"><div>${goodArt(g)}</div><p><b>${amount(g, n)}, ${c} coins</b><br><span class="soft">You have ${count(g)}.${b ? ` ${b} coins go to whoever helped make it.` : ''}</span></p><button class="btn main" type="button" data-do="sellraw" data-g="${g}" aria-label="Sell ${amount(g, n)}" ${st.store[g].length ? '' : 'disabled'}>Sell</button></div>`; }).join('')}`, 'Done'); };
