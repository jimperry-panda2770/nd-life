// The phone's Back button, light and dark, and Feedback on every screen.
// Loads just before back.js, which is shared with the other apps and never changed here.
const SHADES = { system: 'System', light: 'Light', dark: 'Dark' };
// Saves from before 0.9.5 have no choice yet. Evening, Fantastic and high contrast were always dark, so they stay dark.
const okMode = s => s.mode in SHADES ? s.mode : s.hc || s.theme === 'evening' || s.theme === 'fantastic' ? 'dark' : 'system';
// The name tags on the street are drawn, so they need telling when the phone changes between light and dark.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (st.set.mode === 'system') town?.style?.(); });

/* ---------- Back ---------- */
// Settings, looks and anything else outside a form are saved as soon as they're touched, so Back has nothing to ask about them.
for (const k of ['focusin', 'input']) addEventListener(k, e => { const i = e.target; if (i.matches?.('input,select,textarea') && !i.closest('form') && !Object.hasOwn(i, 'readOnly')) Object.defineProperty(i, 'readOnly', { value: true }); }, true);
// Back on the street: put away the pin bar, or get up. Otherwise it's the first screen.
const backStreet = () => { if (!$('#place').hidden) { ACTIONS.placeoff(); return true; } if (!$('#rest').hidden) { ACTIONS.getup(); return true; } return false; };
const sayBack = t => { const e = $('#ktoast'); if (t) toast(t); else if (/^Press back/.test(e.textContent)) { e.className = ''; try { e.hidePopover(); } catch { /* already gone */ } } };
addEventListener('DOMContentLoaded', () => Back.start({ back: backStreet, depth: () => 1, say: sayBack }));

/* ---------- Feedback: opens over any screen, and that screen waits underneath just as it was ---------- */
const talkbox = $('#talk'), talkEnd = () => { if (talkbox.open) talkbox.close(); }, talkAsk = () => { if (Back.dirty(talkbox)) Back.ask(talkEnd); else talkEnd(); };
const talkButton = () => `<button class="round" type="button" data-do="feedback" aria-label="Feedback">${icon('talk')}</button>`;
ACTIONS.talkend = talkAsk;
talkbox.addEventListener('click', e => { if (e.target === talkbox) talkAsk(); });
talkbox.addEventListener('close', () => { hush(); talkbox.innerHTML = ''; if (!sheet.open && !$('#ask').open) rest(false); });
ACTIONS.feedback = () => {
  if (talkbox.open) return; hush(); const had = store.get('stars') || 0, waiting = (store.get('outbox') || []).length;
  talkbox.innerHTML = `<div class="bar"><h2 id="talk-title" tabindex="-1">Feedback</h2>${speech ? `<button class="round" type="button" data-do="read" aria-label="Read this aloud">${icon('aloud')}</button>` : ''}</div><div class="body"><form id="fb"><fieldset class="stars"><legend>How do you like it?</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}" ${n === had ? 'checked' : ''}><span class="sr">${n} ${n === 1 ? 'star' : 'stars'}: ${WORDS5[n]}</span>${icon('star')}</label>`).join('')}<output>${had ? WORDS5[had] : 'Tap a star'}</output></fieldset>
    <fieldset class="seg"><legend>What would you like to tell us?</legend>${['Idea', 'Problem', 'Question', 'Comment'].map((k, i) => `<label><input type="radio" name="kind" value="${k}" ${i ? '' : 'checked'}><span>${k}</span></label>`).join('')}</fieldset>
    <label class="field">Comment <span class="soft">(optional)</span><textarea name="comment" rows="4" maxlength="1000"></textarea></label>
    <p class="err" role="alert"></p><button class="btn main" type="submit">Send</button><p class="soft small">Sends your stars, comment and the app’s version. No name or email.${waiting ? ` ${waiting} waiting to be sent.` : ''}</p></form></div><div class="foot"><button class="btn" type="button" data-do="talkend">Cancel</button></div>`;
  talkbox.showModal(); rest(true); $('#talk-title').focus({ preventScroll: true });
  const f = $('#fb'), err = $('.err', f), send = $('.main', f); f.oninput = e => { if (e.target.name === 'stars') $('output', f).textContent = WORDS5[e.target.value]; };
  f.onsubmit = async e => {
    e.preventDefault(); const d = new FormData(f), stars = +d.get('stars') || 0, comment = d.get('comment').trim();
    if (!comment && (!stars || stars === had)) { err.textContent = stars ? 'Change your stars or add a comment.' : 'Tap a star or write a comment.'; return; }
    const box = store.get('outbox') || []; box.push({ app: APP.id, id: newId(), phone: phoneId(), version: APP.version, stars: stars === had ? 0 : stars, kind: comment ? d.get('kind') : 'Rating', comment, admin: !!self.IS_ADMIN });
    if (!store.set('outbox', box.slice(-20))) { err.textContent = 'This phone wouldn’t save it. Check that private browsing is off.'; return; }
    if (stars) store.set('stars', stars);
    send.disabled = true; send.textContent = 'Sending…'; toast('Sending your feedback…', true); const left = await sendBox(); if (f.isConnected) talkEnd(); toast(left ? 'Saved. It will be sent later, by itself.' : 'Sent. Thank you!');
  };
};
