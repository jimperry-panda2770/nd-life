// The phone's Back button, light and dark, and Feedback on every screen.
// Loads just before back.js, which is shared with the other apps and never changed here.
const SHADES = { system: 'System', light: 'Light', dark: 'Dark' };
// Saves from before 0.9.5 have no choice yet. Evening, Fantastic and high contrast were always dark, so they stay dark.
const okMode = s => s.mode in SHADES ? s.mode : s.hc || s.theme === 'evening' || s.theme === 'fantastic' ? 'dark' : 'system';
// The name tags on the street are drawn, so they need telling when the phone changes between light and dark.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (st.set.mode === 'system') town?.style?.(); });

/* ---------- Back ---------- */
// Settings, looks and anything else outside a form are saved as soon as they're touched, so Back has nothing to ask about them.
for (const k of ['focusin', 'input']) addEventListener(k, e => { const i = e.target; if (i.matches?.('input,select,textarea') && !i.closest('form')) i.dataset.saved = ''; }, true);
// Back on the street: put away the pin bar, or get up. Otherwise it's the first screen.
const backStreet = () => { if (!$('#place').hidden) { ACTIONS.placeoff(); return true; } if (!$('#rest').hidden) { ACTIONS.getup(); return true; } return false; };
const sayBack = t => { if (t) toast(t); else if (/^Press back/.test(toastWords())) quietToast(); };
// Screens opened from the Menu or the Bag go back there, but only with Back. Their own button still goes straight to the street.
let openedIn = '', byBack = false;
const backNow = () => { byBack = true; setTimeout(() => { byBack = false; }, 60); };
addEventListener('popstate', backNow, true); sheet.addEventListener('cancel', backNow, true);
document.addEventListener('click', e => { if (e.target.closest?.('#leave .stop')) backNow(); const k = sheet.open && e.target.closest?.('#ksheet [data-do]') && $('#sheet-title').textContent; if (k === 'Menu' || k === 'Bag') openedIn = k.toLowerCase(); }, true);
sheet.addEventListener('close', () => {
  if (sheet.open) return; const to = openedIn, back = byBack && to && !['Menu', 'Bag'].includes($('#sheet-title')?.textContent);
  // A screen with somewhere of its own to go does that first
  setTimeout(() => { if (sheet.open) return; openedIn = ''; if (back && !$('#ask').open && $('#place').hidden && $('#rest').hidden) ACTIONS[to](); }, onClose ? 80 : 0);
}, true);
addEventListener('DOMContentLoaded', () => Back.start({ back: backStreet, depth: () => 1, say: sayBack }));

/* ---------- Feedback: opens over any screen, and that screen waits underneath just as it was ---------- */
const talkButton = () => Kit.talkBtn('round');
// Which screen, and the settings in use. Only the screens named here are ever sent, because some titles hold a name the player typed.
const TITLED = new Set(['Show me around', ...Object.values(OUTSIDE).map(o => o.title), 'Offer to help', 'The beach', 'Ready for the sun?', 'Lying on a towel', 'Sand, sun and sound', 'Looking for shells', 'My keepsake shelf', 'Building in the sand', 'Dipping your toes', 'Watching the waves', 'A picnic', 'The tide pool', 'The shady hut', 'Rinsing off', 'The beach restroom', ...Object.values(SHELL9).map(s => s[0]), ...Object.values(POOL9).map(p => p[0]), 'Chores', 'Around the house', 'Who’s helping?', 'Vacuuming', 'Sweeping the porch', 'Dusting', 'Tidying up', 'Watering the plants', 'Sorting the recycling', 'Taking out the trash', 'Filling the racks', 'Sorting the laundry', 'Scraping the plates', 'Soap for the dishes', 'Soap for the laundry', 'The party room', 'The art studio', 'The teaching kitchen', 'Paint a picture', 'Make a clay pot', 'Paper collage', 'Vegetable soup', 'Pizza', 'Fruit cups', 'Finished', 'At the table', 'Who is it for?', 'The gym', 'Treadmill', 'Exercise bike', 'Hand bike', 'Stretchy bands', 'The mat', 'A gentle stretch', 'The Sensory Room', 'Lights', 'Sound', 'Touch and pressure', 'Moving', 'Scent and air', 'The textured wall', 'Bubble board', 'Sand tray', 'Basket of fidgets', 'Pod swing', 'Crash pad', 'Therapy ball', 'Balance path', 'Climbing wall', 'Sitting in the hall', 'The center restroom', 'Taking turns', 'Swap two people', 'Who does the farm?', 'Who does the mill?', 'Who does the bakery?', 'Who does the market?', 'The slide', 'Have a meal', 'What sounds good?', 'Share something you baked', ...Object.keys(UNIT9).map(k => COOKED[k][0]), ...Object.values(MEALS), ...Object.values(HOW8).map(h => h[0]), 'Play a game', ...Object.values(GAMES).map(g => g[0]), 'Play catch', 'Kick a ball', 'The park restroom', 'In the restroom', 'Street colors', 'About this flag', 'All the flags', 'The history of Pride Month', 'Flags on the buildings', 'Choose a flag', 'In the recliner', 'By the recliner', 'In the rocking chair', 'The fridge', 'A show to watch', 'The Slow Boat', 'Ducks, Mostly', 'Somebody Paints a Fence', 'A book to read', 'A Small Book of Clouds', 'The Fox Who Liked Tuesdays', 'Soups I Have Known', 'Making toast', 'Warming some soup', 'Making pancakes', 'Loading the dishwasher', 'ATM', 'ATM: your PIN', 'A big order', 'A private place', 'A warm drink', 'About this app', 'Add coins', 'All done', 'Backup', 'Bag', 'Batch sizes', 'Bedtime', 'Bicycles', 'Change your PIN', 'Close my accounts', 'Everyone’s gone home', 'Friends', 'Have people over', 'Have something to eat', 'By the sofa', 'How would you like to sit?', 'Having a nap', 'Help', 'How is today?', 'How much goes in each', 'How would you like to order?', 'Let’s stop the game for a moment', 'Lying down', 'Make it calmer', 'Map', 'Menu', 'Move coins between jars', 'My Journal', 'My budget', 'My colors', 'My days', 'My favorites', 'My list', 'My money', 'My own goal', 'My pins', 'New entry', 'New pin', 'Notice board', 'On the sofa', 'Open an account', 'Pick a goal', 'Prices', 'Put it on your phone', 'Put your coins in', 'Report an issue', 'Saving goals', 'Sell crops or flour', 'What would you like to plant?', 'Washing your hands', 'Brushing your teeth', 'Having a shower', 'Having a bath', 'In the bathroom', 'Doing some laundry', 'Painting', 'A puzzle', 'Playing music', 'The model train', 'On the porch', 'A drink outside', 'Stay the night', 'Reminders for you', 'My Photos', 'A photo', 'Hang it at home', 'Have a party', 'Who’s coming?', 'Choose the cake', 'My birthday', 'My birthday party', 'A get-together', 'After the party', 'The quiet spot', 'Your presents', 'Things people gave me', 'The dog', 'The deer', 'The ducks', 'The birds', 'Food pantry', 'Pet and wildlife food', 'Thank you', 'Cook something', 'Homemade cereal', 'Fresh salad', 'Cornbread', 'It’s ready', 'Roll oats', 'Grind corn', 'Set a PIN', 'Settings', 'Share this app', 'Sift the flour', 'Sitting together', 'Spot the trick', 'Start a new game', 'Statement', 'Stop using jars?', 'Street colors', 'Take coins out', 'Take it back?', 'Take your card', 'Take your coins', 'Talk it over', 'Tester checklist', 'The menu', 'The quiet room', 'The shop', 'Transaction canceled', 'Transfer', 'Vote on ideas', 'Welcome back', 'Welcome to ND Life', 'What people remember', 'What the words mean', 'What’s new', 'Where would you like to sit?', 'Who would you like to ask?', 'Who does each job', 'Work priorities', 'Your accounts are open', 'Your card', 'Your day', 'Your entry', 'Your first deposit', 'Your garden', 'Your guides', 'Your look', 'Your pin']);
const known = t => TITLED.has(t) || Object.values(ROOMS).some(r => r.name === t) || Object.values(PLACES).some(p => p.name === t) || Object.values(JOBS).some(j => j.verb === t);
const screenNow = () => {
  if ($('#ask').open) return 'What would help?'; if (!sheet.open) return !$('#rest').hidden ? 'Sitting down' : !$('#place').hidden ? 'Choosing a spot for a pin' : 'The street'; const t = $('#sheet-title').textContent;
  if (known(t)) return t; if (myGuides().some(k => nameOf(k) === t)) return 'With a guide'; return Object.keys(PEOPLE).some(k => k !== 'helper' && t.includes(PEOPLE[k].name)) ? 'With someone from the street' : 'Another screen';
};
const aboutNow = () => { const S = st.set; return `Screen: ${screenNow()}. Colors: ${THEMES[S.theme]}, ${SHADES[S.mode]}${S.hc ? ', high contrast' : ''}. Text size: ${TEXTS[S.text]}. Lettering: ${FONTS[S.font]}. Movement: ${MOTION[S.motion]}. Time of day: ${partNow()}.`; };
APP.context = aboutNow;
// The kit's own window for feedback opens over any screen, and the street waits behind it too.
const feed = Kit.feed, kitTalk = ACTIONS.feedback, feedEnd = () => { if (feed.open) feed.close(); };
ACTIONS.feedback = (b, e) => { kitTalk(b, e); if (feed.open) rest(true); };
feed.addEventListener('close', () => { if (!feed.open && !sheet.open && !$('#ask').open) rest(false); });
// Cancel asks first when something has been typed, just as the phone's Back button does
feed.addEventListener('click', e => { if (e.target.closest('[data-do=close]') && Back.dirty(feed)) { e.stopPropagation(); Back.ask(feedEnd); } }, true);

/* ---------- The picture for feedback ---------- */
// The picture shows the screen just as it is, except for anything the player typed: their name, a helper's name, notes and so on.
// Those words are covered wherever they turn up. A few screens are the player's own, so no picture is offered there at all.
APP.pictures = 'open';
const OWNPAGE = /^(My Journal|My Photos|My days|A private place|Write|New entry|My list|My pins|Backup|My birthday|Hang it at home|Start over.*)$/;
const typed5 = () => { // every word the player could have typed, longest first
  const L = [st.name, st.addrOwn, st.pron, st.gender, st.helper?.name, st.bank?.pin], add = o => { if (typeof o === 'string') L.push(o); }; for (const g of Object.values(st.guides || {})) if (g && typeof g === 'object') { add(g.name); add(g.word); }
  for (const f of Object.values(st.pals?.fam || {})) if (f && typeof f === 'object') { add(f.name); add(f.word); } for (const [A, ...K] of [[st.goals, 'name', 't'], [st.pins, 'text'], [st.list, 't', 'text'], [st.faves, 't'], [st.looks, 'name', 't']]) for (const x of Array.isArray(A) ? A : []) for (const k of K) add(x?.[k]);
  return [...new Set(L.filter(x => x != null && String(x).trim() && String(x) !== HELPER4).map(x => String(x).trim()))].sort((a, b) => b.length - a.length);
};
const HELPER4 = 'Sam'; // the name the helper starts with isn't anybody's
function coverTyped(box) { // puts a cover around those words, and gives back a way to take it off again
  const W = typed5(); if (!W.length) return () => {}; const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${W.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}])`, 'giu'), walk = document.createTreeWalker(box, 4), N = []; while (walk.nextNode()) { re.lastIndex = 0; if (re.test(walk.currentNode.data)) N.push(walk.currentNode); }
  re.lastIndex = 0; // otherwise matchAll starts partway into every word when the last words on the page held a name
  const put = N.map(n => { const f = document.createDocumentFragment(), parts = []; let at0 = 0; for (const m of n.data.matchAll(re)) { if (m.index > at0) parts.push(document.createTextNode(n.data.slice(at0, m.index))); const s = document.createElement('span'); s.dataset.private = ''; s.textContent = m[0]; parts.push(s); at0 = m.index + m[0].length; } if (at0 < n.data.length) parts.push(document.createTextNode(n.data.slice(at0))); f.append(...parts); n.replaceWith(f); return [n, parts]; });
  return () => { for (const [n, parts] of put) { parts[0].before(n); for (const p of parts) p.remove(); } };
}
// The street itself is one big drawing, with name tags and pins in it, so it's left out.
APP.picture = () => {
  if (!sheet.open && !$('#ask').open) return ''; if (sheet.open && (OWNPAGE.test($('#sheet-title').textContent) || sheet.dataset.at === 'journal')) return ''; const off = coverTyped(document.body);
  try { return Snapshot.take('#world, #update, #ktoast, #kfeed, #leave, #backnote, .working, .sr') ? Snapshot.data() : ''; } finally { off(); }
};

