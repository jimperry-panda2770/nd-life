// Kitchen call-outs: the short things people say so that nobody gets bumped, cut or burned.
// The player always says "Moving sharp" when there's a knife. It's said their own way: out loud, with a picture, with a card, or by their helper.
const CALLS8 = {
  sharp: ['Moving sharp', 'I’ve got a knife or something sharp. Give me some room.'],
  behind: ['Behind you', 'I’m right behind you, so please don’t step back.'],
  hot: ['Hot, coming through', 'I’m carrying something hot. Let me past, please.'],
  hotbehind: ['Hot behind', 'I’m behind you, and I’m carrying something hot.'],
  corner: ['Corner', 'I’m coming around a corner, where you can’t see me yet.'],
  oven: ['Oven open', 'The oven door’s open, and it’s hot.'],
  heavy: ['Heavy', 'I’m lifting something big. Give me some room.'],
  heard: ['Heard', 'I heard you. Thank you for telling me.']
};
const YOUSAY8 = { say: t => `You: “${t}.”`, point: t => `You tap the picture for “${t}.”`, card: t => `Your card says: “${t}.”`, help: t => alone() ? `You: “${t}.”` : `${esc(buddy().name)} calls it for you: “${t}.”` };
const callIcon = k => k === 'sharp' ? 'M4 18L15 7q3-3 5-3 0 4-3 7l-6 6M4 18l2.500 2.500 3-3' : k === 'oven' ? 'M4 4h16v16H4zM7 9h10v7H7zM7 6.500h.5M11 6.500h.5' : k === 'heard' ? 'M5 12.500l4.500 4.500L19 7.500' : k === 'corner' ? 'M5 20V9q0-4 4-4h10M15 1.500L19 5l-4 3.500' : k === 'heavy' ? 'M4 20h16l-2.500-10h-11zM9 10a3 3 0 1 1 6 0' : k === 'behind' ? 'M9 4a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5M4 20q0-8 5-8M15 7a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5M10 20q0-6 5-6t5 6' : 'M8 9q-2-2.500 0-5M12 9q-2-2.500 0-5M16 9q-2-2.500 0-5M4 12h16q0 7-8 7t-8-7';
for (const k in CALLS8) APP.icons['call-' + k] = callIcon(k);
// The player calls it. Anyone nearby answers "Heard," unless talking is turned down.
const heard8 = id => { if (id === 'amara') return '<p class="soft">You catch her eye first. Amara: (signing) “I see you.”</p>'; const t = said4(id, 'Heard.'); return `<p class="soft">${esc(`${person4(id).name}: ${t === 'Heard.' ? '“Heard.”' : t}`)}</p>`; };
const callOut = (k, near = '') => `<div class="call8"><p>${icon('call-' + k)}<b>${YOUSAY8[st.chat.way](CALLS8[k][0])}</b></p>${near && !hush4 ? heard8(near) : ''}</div>`;
// Someone else calls it, and the player answers
const callFrom = (id, k) => `<div class="call8"><p>${icon('call-' + k)}<b>${PEOPLE[id].name}: “${CALLS8[k][0]}.”</b></p>${hush4 ? '' : `<p class="soft">${YOUSAY8[st.chat.way]('Heard')}</p>`}</div>`;
ACTIONS.callwords = () => { const from = sheet.dataset.at; onClose = null; open('What the words mean', `<p>People in a kitchen say these so that nobody gets hurt. They’re short on purpose.</p><dl class="expect words4">${Object.values(CALLS8).map(([w, t]) => `<div><dt><b>${w}</b></dt><dd>${t}</dd></div>`).join('')}</dl><p class="soft small">Real kitchens use these, too. Yours may have its own words. If someone can’t hear you, catch their eye or tap their shoulder first.</p>${row('talk', 'How you say things', 'talkset', WAYS[st.chat.way])}`, 'Go back'); at('words4'); $('.body', sheet).tabIndex = 0; onClose = () => setTimeout(() => from === 'class' ? classRoom('kitchen') : ACTIONS.cook()); };
// Which calls belong to which step
const HOMECALL8 = { greens: { 1: 'sharp' }, cornbread: { 2: 'oven' }, soup: { 0: 'sharp', 1: 'heavy', 2: 'hot' }, pizza: { 2: 'oven' }, fruitcup: { 1: 'sharp' } };
const usesKnife = (k, i) => HOMECALL8[k]?.[i] === 'sharp' && !((Object.hasOwn(LEARN7, k) || k === 'hpie') && st.craft.touch === 'tool'); // a press or a scoop isn't sharp
const homeCall = (k, i) => { const c = HOMECALL8[k]?.[i]; return !c || (c === 'sharp' && !usesKnife(k, i)) ? '' : callOut(c, st.company ? buddy().id : ''); };
const CLASSCALL8 = { soup: { 1: ['marisol', 'heavy'], 2: ['marisol', 'hot'] }, pizza: { 1: ['roz', 'behind'], 2: ['roz', 'oven'] }, fruitcup: { 0: ['hollis', 'corner'] } };
const classCall = (k, i) => usesKnife(k, i) ? callOut('sharp', CLASS7[k].who) : CLASSCALL8[k]?.[i] ? callFrom(...CLASSCALL8[k][i]) : '';
const bakeCall = s => doing !== 'bakery' ? '' : s === 'Bake' ? callOut('oven', isIn('bakery') ? hostOf('bakery') : '') : s === 'Let them cool' ? callOut('hot', isIn('bakery') ? hostOf('bakery') : '') : '';
// Fewer steps can skip the cutting picture, so the call moves to the step before
const classCalls = (k, i) => { const how = st.set.pace.steps, cut = [0, 1, 2].find(n => usesKnife(k, n)), who = CLASS7[k].who; if (i < 0) return how === 'one' && cut !== undefined ? callOut('sharp', who) : ''; return how === 'few' && cut === 1 && i === 0 ? callOut('sharp', who) : classCall(k, i); };
const homeCalls = (k, i) => { if (st.set.pace.steps !== 'one') return homeCall(k, i); const cut = [0, 1, 2].find(n => usesKnife(k, n)); return cut === undefined ? homeCall(k, k === 'hpie' ? 3 : 2) : homeCall(k, cut); };
const cakeCall = () => pt.L.length && !mine4() ? callFrom(pt.host, 'sharp') : callOut('sharp', pt.L[0] || '');
