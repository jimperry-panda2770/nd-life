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
const quietToast = () => { const e = $('#ktoast'); e.className = ''; try { e.hidePopover(); } catch { /* already gone */ } };
const sayBack = t => { if (t) toast(t); else if (/^Press back/.test($('#ktoast').textContent)) quietToast(); };
// Screens opened from the Menu or the Bag go back there, but only with Back. Their own button still goes straight to the street.
let openedIn = '', byBack = false;
const backNow = () => { byBack = true; setTimeout(() => { byBack = false; }, 60); };
addEventListener('popstate', backNow, true); sheet.addEventListener('cancel', backNow, true);
document.addEventListener('click', e => { if (e.target.closest?.('#leave .stop')) backNow(); const k = sheet.open && e.target.closest?.('#sheet [data-do]') && $('#sheet-title').textContent; if (k === 'Menu' || k === 'Bag') openedIn = k.toLowerCase(); }, true);
sheet.addEventListener('close', () => {
  if (sheet.open) return; const to = openedIn, back = byBack && to && !['Menu', 'Bag'].includes($('#sheet-title')?.textContent);
  // A screen with somewhere of its own to go does that first
  setTimeout(() => { if (sheet.open) return; openedIn = ''; if (back && !$('#ask').open && $('#place').hidden && $('#rest').hidden) ACTIONS[to](); }, onClose ? 80 : 0);
}, true);
addEventListener('DOMContentLoaded', () => Back.start({ back: backStreet, depth: () => 1, say: sayBack }));

/* ---------- Feedback: opens over any screen, and that screen waits underneath just as it was ---------- */
const talkbox = $('#talk'), talkEnd = () => { if (talkbox.open) talkbox.close(); }, talkAsk = () => { if (Back.dirty(talkbox)) Back.ask(talkEnd); else talkEnd(); };
const talkButton = () => `<button class="round" type="button" data-do="feedback" aria-label="Feedback">${icon('talk')}</button>`;
// Which screen, and the settings in use. Only the screens named here are ever sent, because some titles hold a name the player typed.
const TITLED = new Set(['ATM', 'ATM: your PIN', 'A big order', 'A private place', 'A warm drink', 'About this app', 'Add coins', 'All done', 'Backup', 'Bag', 'Batch sizes', 'Bedtime', 'Bicycles', 'Change your PIN', 'Close my accounts', 'Everyone’s gone home', 'Friends', 'Have people over', 'Have something to eat', 'By the sofa', 'How would you like to sit?', 'Having a nap', 'Help', 'How is today?', 'How much goes in each', 'How would you like to order?', 'Let’s stop the game for a moment', 'Lying down', 'Make it calmer', 'Map', 'Menu', 'Move coins between jars', 'My Journal', 'My budget', 'My colors', 'My days', 'My favorites', 'My list', 'My money', 'My own goal', 'My pins', 'New entry', 'New pin', 'Notice board', 'On the sofa', 'Open an account', 'Pick a goal', 'Prices', 'Put it on your phone', 'Put your coins in', 'Report an issue', 'Saving goals', 'Sell wheat or flour', 'Set a PIN', 'Settings', 'Share this app', 'Sift the flour', 'Sitting together', 'Spot the trick', 'Start a new game', 'Statement', 'Stop using jars?', 'Street colors', 'Take coins out', 'Take it back?', 'Take your card', 'Take your coins', 'Talk it over', 'Tester checklist', 'The menu', 'The quiet room', 'The shop', 'Transaction canceled', 'Transfer', 'Vote on ideas', 'Welcome back', 'Welcome to ND Life', 'What people remember', 'What the words mean', 'What’s new', 'Where would you like to sit?', 'Who does each job', 'Work priorities', 'Your accounts are open', 'Your card', 'Your day', 'Your entry', 'Your first deposit', 'Your garden', 'Your guides', 'Your look', 'Your pin']);
const screenNow = () => {
  if ($('#ask').open) return 'What would help?'; if (!sheet.open) return !$('#rest').hidden ? 'Sitting down' : !$('#place').hidden ? 'Choosing a spot for a pin' : 'The street'; const t = $('#sheet-title').textContent;
  if (TITLED.has(t) || Object.values(ROOMS).some(r => r.name === t) || Object.values(PLACES).some(p => p.name === t) || Object.values(JOBS).some(j => j.verb === t) || TOUR.some(x => x[0] === t)) return t; if (myGuides().some(k => nameOf(k) === t)) return 'With a guide'; return Object.keys(PEOPLE).some(k => k !== 'helper' && t.includes(PEOPLE[k].name)) ? 'With someone from the street' : 'Another screen';
};
const aboutNow = () => { const S = st.set; return `Screen: ${screenNow()}. Colors: ${THEMES[S.theme]}, ${SHADES[S.mode]}${S.hc ? ', high contrast' : ''}. Text size: ${TEXTS[S.text]}. Lettering: ${FONTS[S.font]}. Movement: ${MOTION[S.motion]}. Time of day: ${partNow()}.`; };
let inuse = '';
ACTIONS.talkend = talkAsk;
talkbox.addEventListener('click', e => { if (e.target === talkbox) talkAsk(); });
talkbox.addEventListener('close', () => { hush(); talkbox.innerHTML = ''; if (!sheet.open && !$('#ask').open) rest(false); });
function talkThanks(said) {
  talkbox.innerHTML = `<div class="bar"><h2 id="talk-title" tabindex="-1">Feedback</h2>${speech ? `<button class="round" type="button" data-do="read" aria-label="Read this aloud">${icon('aloud')}</button>` : ''}</div><div class="body"><p role="status"><b>${said}</b></p><p>Is there anything else you’d like to tell us?</p></div><div class="foot"><div class="two"><button class="btn" type="button" data-do="feedback">Send another</button><button class="btn main" type="button" data-do="talkend">Done</button></div></div>`; $('#talk-title').focus({ preventScroll: true });
}
ACTIONS.feedback = () => {
  if (talkbox.open && $('#fb')) return; hush(); if (!talkbox.open) inuse = aboutNow(); // Send another keeps the first screen
  const had = store.get('stars') || 0, waiting = (store.get('outbox') || []).length;
  talkbox.innerHTML = `<div class="bar"><h2 id="talk-title" tabindex="-1">Feedback</h2>${speech ? `<button class="round" type="button" data-do="read" aria-label="Read this aloud">${icon('aloud')}</button>` : ''}</div><div class="body"><form id="fb"><fieldset class="stars"><legend>How do you like it?</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}" ${n === had ? 'checked' : ''}><span class="sr">${n} ${n === 1 ? 'star' : 'stars'}: ${WORDS5[n]}</span>${icon('star')}</label>`).join('')}<output>${had ? WORDS5[had] : 'Tap a star'}</output></fieldset>
    <fieldset class="seg"><legend>What would you like to tell us?</legend>${['Idea', 'Problem', 'Question', 'Comment'].map((k, i) => `<label><input type="radio" name="kind" value="${k}" ${i ? '' : 'checked'}><span>${k}</span></label>`).join('')}</fieldset>
    <label class="field">Comment <span class="soft">(optional)</span><textarea name="comment" rows="4" maxlength="1000"></textarea></label>
    <label class="check"><input type="checkbox" name="about" checked><span>Include where I was in the game<small>${esc(inuse)}</small></span></label>
    <p class="err" role="alert"></p><button class="btn main" type="submit">Send</button><p class="soft small">Sends your stars, comment, the app’s version and a random number for this phone. No name or email.${waiting ? ` ${waiting} waiting to be sent.` : ''}</p></form></div><div class="foot"><button class="btn" type="button" data-do="talkend">Cancel</button></div>`;
  if (!talkbox.open) talkbox.showModal(); rest(true); $('#talk-title').focus({ preventScroll: true });
  const f = $('#fb'), err = $('.err', f), send = $('.main', f); f.oninput = e => { if (e.target.name === 'stars') $('output', f).textContent = WORDS5[e.target.value]; };
  f.onsubmit = async e => {
    e.preventDefault(); const d = new FormData(f), stars = +d.get('stars') || 0, comment = d.get('comment').trim();
    if (!comment && (!stars || stars === had)) { err.textContent = stars ? 'Change your stars or add a comment.' : 'Tap a star or write a comment.'; return; }
    const box = store.get('outbox') || []; box.push({ app: APP.id, id: newId(), phone: phoneId(), version: APP.version, stars: stars === had ? 0 : stars, kind: comment ? d.get('kind') : 'Rating', comment, admin: !!self.IS_ADMIN, ...(d.get('about') ? { details: inuse } : {}) });
    if (!store.set('outbox', box.slice(-20))) { err.textContent = 'This phone wouldn’t save it. Check that private browsing is off.'; return; }
    if (stars) store.set('stars', stars);
    send.disabled = true; send.textContent = 'Sending…'; toast('Sending your feedback…', true); const left = await sendBox(); const said = left ? 'Saved. It will be sent later, by itself.' : 'Sent. Thank you!'; if (f.isConnected) { quietToast(); talkThanks(said); } else toast(said);
  };
};
