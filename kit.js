// The parts every one of these apps shares: sheets, feedback and ratings, updates, changelog, sharing, installing, read aloud.
// Nothing here is about one app. The app gives its name, version, notes and addresses in version.js.
const $ = (s, el = document) => el.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(APP.id + '.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(APP.id + '.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''));
const ICONS = {
  sun: 'M12 7.500a4.500 4.500 0 1 0 0 9a4.500 4.500 0 1 0 0-9M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400', people: 'M8.500 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M3 20v-2a5.500 5.500 0 0 1 11 0v2M16 6a2.700 2.700 0 1 1 0 5.400M17 14a5 5 0 0 1 4 4.800V20', bowl: 'M3 11.500h18a9 9 0 0 1-18 0zM8 8.500q-1.500-2 0-4M12 8.500q-1.500-2 0-4M16 8.500q-1.500-2 0-4', cal: 'M4 6h16v14H4zM4 10.500h16M8.500 3.500v4M15.500 3.500v4', cloud: 'M7 18.500a4.500 4.500 0 0 1-.5-9a6 6 0 0 1 11.500 1.500a3.800 3.800 0 0 1-.5 7.500z', house: 'M3.500 11.500L12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-5.500h4V20', coin: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M12 8v8', ear: 'M7 10a5 5 0 0 1 10 0c0 3.500-3.500 4-3.500 7.500a3 3 0 0 1-6 .5M10 10a2 2 0 0 1 4 0c0 1.500-1.500 1.700-1.500 3', clock: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M12 7.500V12l3 2', brush: 'M20 4L10.500 13.500M9 12.500a3.300 3.300 0 0 1 3 3c0 3-3 5-8 4.500 1.500-1 1.500-2.500 1.700-4.200A3.300 3.300 0 0 1 9 12.500z', paw: 'M12 12c-2.500 0-5 2.500-5 5a2.500 2.500 0 0 0 3 2.500q2-.7 4 0a2.500 2.500 0 0 0 3-2.500c0-2.500-2.500-5-5-5zM5.500 9.500v1.500M9.500 5.500V7M14.500 5.500V7M18.500 9.500v1.500', dice: 'M5 5h14v14H5zM9 9v.1M15 9v.1M12 12v.1M9 15v.1M15 15v.1', bus: 'M5 5h14v12.500H5zM5 12h14M8 17.500V20M16 17.500V20M8.500 14.800v.1M15.500 14.800v.1', planet: 'M12 6.500a5.500 5.500 0 1 0 0 11a5.500 5.500 0 1 0 0-11M6.800 14c-3 1.700-4.500 3.300-4 4.200 1 1.600 6-.3 11-3.600s8.500-7 7.500-8.500c-.6-.9-2.600-.6-5.300.6', rain: 'M7 14a4 4 0 0 1-.4-8a5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 14zM8 17l-1 3M12.500 17l-1 3M17 17l-1 3', screen: 'M3.500 5.500h17V17h-17zM8.500 20.500h7', spool: 'M7 4h10M7 20h10M8.500 4v16M15.500 4v16M8.500 9l7-2M8.500 13l7-2M8.500 17l7-2', box: 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9', smile: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M8.700 9.500v.6M15.300 9.500v.6M8 13.500q4 5 8 0z',
  tick: 'M5 12.500l4.500 4.500L19 7.500', flag: 'M6 21V4h11l-2 4 2 4H6',
  cup: 'M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3.500v2.500M12 3.500v2.500', pin: 'M12 21.500C8.500 16 5 13 5 9a7 7 0 0 1 14 0c0 4-3.500 7-7 12.500zM12 6.600a2.400 2.400 0 1 0 0 4.800a2.400 2.400 0 1 0 0-4.800', zin: 'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M15.300 15.300L20.500 20.500M10.500 7.700v5.600M7.700 10.500h5.600', zout: 'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M15.300 15.300L20.500 20.500M7.700 10.500h5.600', joy: 'M12 3.200a3.300 3.300 0 1 0 0 6.600a3.300 3.300 0 1 0 0-6.600M12 9.800V15M4.500 15h15v5.500h-15zM16 17.700h.1', moon: 'M20 14.200A8.300 8.300 0 1 1 9.800 4a6.600 6.600 0 0 0 10.200 10.200z', hand: 'M8 12.500V6a1.600 1.600 0 0 1 3.200 0v5V4.300a1.600 1.600 0 0 1 3.200 0V11V5.800a1.600 1.600 0 0 1 3.200 0V14.500c0 4-2.300 6.700-5.800 6.700c-2.700 0-4.200-1.300-5.500-3.600L4 13.700c-.7-1.300 1-2.500 2.100-1.400z', map: 'M3.500 6.500l5.500-2.500 6 2.500 5.500-2.500v13.500l-5.500 2.500-6-2.500-5.500 2.500zM9 4v13.500M15 6.500V20', bag: 'M5 8.500h14l1 12H4zM8.500 8.500V7a3.500 3.500 0 0 1 7 0v1.500', book: 'M5 4.500h12.500a1.500 1.500 0 0 1 1.500 1.500v14H6.500A1.500 1.500 0 0 1 5 18.500zM5 18a1.500 1.500 0 0 1 1.500-1.500H19M9 8.500h6', bars: 'M4 7h16M4 12h16M4 17h16', lock: 'M6 11h12v9.500H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', work: 'M4 8h16v11H4zM9 8V5.500h6V8M4 13h16', save: 'M12 3.500v11m0 0l-4-4m4 4l4-4M5 16v4.500h14V16', walk: 'M13 4.500a1.500 1.500 0 1 0 0 .1M12 8.500l-3 3 .5 4M12 8.500l3.500 3 3 .5M12 8.500l-1 6 3.500 3 .5 4M9.500 15.500L7 21', leaf: 'M5 19C4 9 10 4.500 20 4.500 20.500 15 15 20 7.500 17.500M5 20.500C7.500 15 11 12 15 9.500', pause: 'M8.500 5.500v13M15.500 5.500v13', shield: 'M12 3l7.500 2.800v5.700c0 4.700-3.100 8-7.500 9.500-4.400-1.500-7.500-4.800-7.500-9.500V5.800z', plus: 'M12 5v14M5 12h14', face: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M8.700 10v.6M15.300 10v.6M8.500 14.300q3.500 3 7 0',
  apps: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', info: 'M12 2.8a9.2 9.2 0 1 0 0 18.4a9.2 9.2 0 1 0 0-18.4M12 11v6M12 7.2v.1',
  note: 'M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0zm0 0V5l11-2v12m0 0a3 3 0 1 1-6 0a3 3 0 0 1 6 0z', off: 'M3 3l18 18', talk: 'M4 5h16v11H11l-5 4v-4H4z', help: 'M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18zM9.5 9.5a2.6 2.6 0 1 1 3.7 2.5c-.8.4-1.2.9-1.2 1.7M12 16.8v.1',
  more: 'M5 12h.1M12 12h.1M19 12h.1', gear: 'M12 15.5a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7zM12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7', share: 'M12 15V3m0 0L8 7m4-4l4 4M6 11H5v10h14V11h-1',
  phone: 'M7 2.5h10v19H7zM11 18.5h2', star: 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z', aloud: 'M14.6 2.08a1 1 0 0 1 1.32-.49c.26.14 0 0 0 0h.01l.02.02.3.16q.31.15.8.49c.65.43 1.5 1.1 2.32 2.01A10.8 10.8 0 0 1 22 13.13a1 1 0 0 1-1.98-.26 8.8 8.8 0 0 0-2.13-7.27 10 10 0 0 0-2.8-2.19 1 1 0 0 1-.49-1.33M9.92 4.63a1 1 0 0 0-1.86 0l-5.5 14a1 1 0 0 0 1.86.74L6.15 15h5.7l1.72 4.37a1 1 0 0 0 1.86-.74zM11.07 13H6.93L9 7.73zm4.38-7.4a1 1 0 0 0-.9 1.8c.3.14.8.57 1.23 1.26.42.67.72 1.48.72 2.34a1 1 0 0 0 2 0c0-1.31-.45-2.5-1.03-3.41a5.6 5.6 0 0 0-2.02-1.98', speak: 'M4 9.5v5h3.5L12 18.5v-13L7.500 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11', news: 'M5 4h14v16H5zM8.500 8.500h7M8.500 12h7M8.500 15.500h4', stop: 'M7 7h10v10H7z'
};
// The read aloud icon is from Fluent System Icons, copyright (c) Microsoft Corporation, used under the MIT License: https://github.com/microsoft/fluentui-system-icons
const icon = (n, slash) => `<svg class="ico${n === 'more' ? ' fat' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path${n === 'aloud' ? ' fill="currentColor" stroke="none"' : ''} d="${ICONS[n]}${slash ? ICONS.off : ''}"/></svg>`;
const sheet = $('#sheet'), say = t => { $('#say').textContent = ''; setTimeout(() => { $('#say').textContent = t; }, 60); };
let toastT = 0; const toast = (t, stay) => { const e = $('#ktoast') || $('#toast'); e.textContent = t; e.classList.toggle('busy', !!stay); if (stay) { e.insertAdjacentHTML('afterbegin', '<i class="spin"></i>'); } e.className = stay ? 'on busy' : 'on'; try { if (e.matches(':popover-open')) e.hidePopover(); e.showPopover(); } catch { /* older browser */ } clearTimeout(toastT); if (stay) return; toastT = setTimeout(() => { e.className = ''; try { e.hidePopover(); } catch { /* already gone */ } }, 5000); };
const ACTIONS = {}; let onClose = null;

/* ---------- Sheets ---------- */
function open(title, html, closeWord = 'Close') {
  hush(); onClose = null;
  sheet.innerHTML = `<div class="bar"><h2 id="sheet-title" tabindex="-1">${title}</h2>${speech ? `<button class="round" type="button" data-do="read" aria-label="Read this aloud">${icon('aloud')}</button>` : ''}</div><div class="body">${html}</div><div class="foot"><button class="btn" type="button" data-do="close">${closeWord}</button></div>`;
  if (!sheet.open) sheet.showModal(); $('.body', sheet).scrollTop = 0; $('#sheet-title').focus({ preventScroll: true });
}
const close = () => { if (sheet.open) sheet.close(); };
sheet.addEventListener('close', () => { if (sheet.open) return; hush(); const f = onClose; onClose = null; f?.(); });
sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && ACTIONS[b.dataset.do]) ACTIONS[b.dataset.do](b, e); });
const row = (ico, text, act, now = '') => `<button class="line" type="button" data-do="${act}">${icon(ico)}<span>${text}</span>${now ? `<small>${now}</small>` : ''}</button>`;
ACTIONS.close = close;

/* ---------- Read aloud, with the phone's own voices ---------- */
const speech = window.speechSynthesis; let reading = 0;
function hush() { reading++; try { speech?.cancel(); } catch { /* nothing to stop */ } document.querySelectorAll('.now-reading').forEach(x => x.classList.remove('now-reading')); const b = $('[data-do=read].on'); if (b) { b.classList.remove('on'); b.innerHTML = icon('aloud'); b.setAttribute('aria-label', b.dataset.label || 'Read this aloud'); } }
function speak(text) { if (!speech) return; try { speech.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = APP.rate || 1; speech.speak(u); } catch { /* no voice here */ } }
ACTIONS.read = b => {
  if (b.classList.contains('on')) return hush();
  hush(); const run = reading, box = b.closest('dialog,.sheet') || $('#app');
  const parts = [...box.querySelectorAll('[data-read],h1,h2,h3,p,li,summary,dt,dd,label,tr,.line,.big,.alt')].filter(x => (x.offsetParent || x.closest('dialog')) && !x.closest('.foot') && !x.closest('[aria-hidden=true]') && !x.parentElement.closest('[data-read],li,p,label'));
  b.dataset.label = b.getAttribute('aria-label'); b.classList.add('on'); b.innerHTML = icon('stop'); b.setAttribute('aria-label', 'Stop reading');
  let i = 0; const next = () => {
    if (run !== reading) return; parts[i - 1]?.classList.remove('now-reading'); const p = parts[i++]; if (!p) return hush();
    const t = (p.dataset.read || p.innerText).trim(); if (!t) return next();
    p.classList.add('now-reading'); p.scrollIntoView({ block: 'nearest' });
    const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = APP.rate || 1; u.onend = next; u.onerror = () => { if (run === reading) hush(); }; speech.speak(u);
  }; next();
};

/* ---------- Feedback and ratings: kept on the phone until they have been received ---------- */
const phoneId = () => { let p = store.get('phone'); if (!p) store.set('phone', p = newId()); return p; };
const WORDS5 = ['', 'Not good', 'Could be better', 'It’s okay', 'Good', 'Love it'];
ACTIONS.feedback = () => {
  const had = store.get('stars') || 0, waiting = (store.get('outbox') || []).length;
  open('Feedback', `<form id="fb"><fieldset class="stars"><legend>How do you like it?</legend>${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}" ${n === had ? 'checked' : ''}><span class="sr">${n} ${n === 1 ? 'star' : 'stars'}: ${WORDS5[n]}</span>${icon('star')}</label>`).join('')}<output>${had ? WORDS5[had] : 'Tap a star'}</output></fieldset>
    <fieldset class="seg"><legend>What would you like to tell us?</legend>${['Idea', 'Problem', 'Question', 'Comment'].map((k, i) => `<label><input type="radio" name="kind" value="${k}" ${i ? '' : 'checked'}><span>${k}</span></label>`).join('')}</fieldset>
    <label class="field">Comment <span class="soft">(optional)</span><textarea name="comment" rows="4" maxlength="1000"></textarea></label>
    <p class="err" role="alert"></p><button class="btn main" type="submit">Send</button><p class="soft small">Sends your stars, comment and the app’s version. No name or email.${waiting ? ` ${waiting} waiting to be sent.` : ''}</p></form>`, 'Cancel');
  const f = $('#fb'); f.oninput = e => { if (e.target.name === 'stars') $('output', f).textContent = WORDS5[e.target.value]; };
  f.onsubmit = async e => {
    e.preventDefault(); const d = new FormData(f), stars = +d.get('stars') || 0, comment = d.get('comment').trim();
    if (!comment && (!stars || stars === had)) { $('.err', f).textContent = stars ? 'Change your stars or add a comment.' : 'Tap a star or write a comment.'; return; }
    const box = store.get('outbox') || []; box.push({ app: APP.id, id: newId(), phone: phoneId(), version: APP.version, stars: stars === had ? 0 : stars, kind: comment ? d.get('kind') : 'Rating', comment, admin: !!self.IS_ADMIN });
    if (!store.set('outbox', box.slice(-20))) { $('.err', f).textContent = 'This phone wouldn’t save it. Check that private browsing is off.'; return; }
    if (stars) store.set('stars', stars);
    $('.main', f).disabled = true; $('.main', f).textContent = 'Sending…'; toast('Sending your feedback…', true); const left = await sendBox(); close(); toast(left ? 'Saved. It will be sent later, by itself.' : 'Sent. Thank you!');
  };
};
let sending = null;
const sendBox = () => sending ||= (async () => {
  let box = store.get('outbox') || [];
  while (APP.inbox && box.length) {
    let ok = false; try { const r = await fetch(APP.inbox, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(box[0]), signal: AbortSignal.timeout(20000) }); ok = (await r.json()).ok === true; } catch { /* no signal */ }
    if (!ok) break; const id = box[0].id; box = (store.get('outbox') || []).filter(m => m.id !== id); store.set('outbox', box);
  }
  return box.length;
})().finally(() => { sending = null; });
addEventListener('online', () => sendBox());

/* ---------- Share and install ---------- */
async function shareText(text) {
  if (navigator.share) { try { await navigator.share({ title: APP.name, text, url: APP.url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + ' ' + APP.url); toast('Copied. Paste it into a message.'); } catch { toast(APP.url); }
}
ACTIONS.share = () => open('Share this app', `<img class="qr" src="qr.svg" alt="QR code that opens ${APP.name}" width="230" height="230"><p class="center">Someone nearby can point their camera at this.</p><button class="btn main" type="button" data-do="sharelink">Send the link</button>`);
ACTIONS.sharelink = () => shareText(APP.invite || `Try ${APP.name}.`);
let offer = null; const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; });
addEventListener('appinstalled', () => { offer = null; toast(`Installed. Look for ${APP.name} on your Home Screen.`); });
ACTIONS.install = () => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), droid = /Android/.test(ua);
  const W = [['Android phone', ['Open this page in Chrome.', 'Tap the three dots at the top right.', 'Tap <b>Add to Home screen</b> or <b>Install app</b>.'], droid], ['iPhone or iPad', ['Open this page in Safari.', 'Tap the Share button, the square with an arrow pointing up.', 'Tap <b>Add to Home Screen</b>.'], ios], ['Computer', ['Open this page in Chrome or Edge.', 'Click the install icon at the right end of the address bar.'], !ios && !droid]].sort((a, b) => b[2] - a[2]);
  open('Put it on your phone', installed() ? '<p>It’s already installed. You’re using it now.</p>' : `<p>It opens from its own icon and works without a signal.</p>${offer ? '<button class="btn main" type="button" data-do="installnow">Install now</button>' : ''}${W.map((w, i) => `<details ${i ? '' : 'open'}><summary>${w[0]}</summary><ol>${w[1].map(t => `<li>${t}</li>`).join('')}</ol></details>`).join('')}`);
};
ACTIONS.installnow = async () => { const o = offer; offer = null; close(); if (o) { o.prompt(); try { await o.userChoice; } catch { /* closed */ } } };

/* ---------- Help, credits and what's new ---------- */
const newer = (a, b) => { const x = String(a).split('.'), y = String(b).split('.'); for (let i = 0; i < 3; i++) if ((+x[i] || 0) !== (+y[i] || 0)) return (+x[i] || 0) > (+y[i] || 0); return false; };
const notes = (list, from) => list.map(n => `<details ${n === list[0] || (from && newer(n.version, from)) ? 'open' : ''}><summary>Version ${esc(n.version)}, ${esc(n.date)}${from && newer(n.version, from) ? ' <span class="tag">New</span>' : ''}</summary><ul>${n.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('');
function help(topics, lead = '') {
  open('Help', `<p class="ver" data-read="${APP.name}, version ${APP.version}">Version ${APP.version}</p><label class="field"><span class="sr">Search Help</span><input id="hs" type="search" placeholder="Search Help" autocomplete="off"></label><div id="hl">${lead}${topics.map(([t, b]) => `<details class="topic" name="help"><summary>${t}</summary>${b.map(p => `<p>${p}</p>`).join('')}</details>`).join('')}${row('news', 'What’s new', 'news')}</div><p id="hn" class="soft" hidden>Nothing found. Try a different word.</p>`);
  const news = APP.notes.flatMap(n => n.items.map(t => [`Version ${n.version}`, t])), all = $('#hl').innerHTML;
  $('#hs').oninput = e => {
    const q = e.target.value.trim().toLowerCase(), l = $('#hl'); if (!q) { l.innerHTML = all; $('#hn').hidden = true; return; }
    const hit = topics.filter(([t, b]) => (t + ' ' + b.join(' ')).replace(/<[^>]+>/g, '').toLowerCase().includes(q)), nh = news.filter(n => n[1].toLowerCase().includes(q));
    l.innerHTML = hit.map(([t, b]) => `<h3>${t}</h3>${b.map(p => `<p>${p}</p>`).join('')}`).join('') + nh.map(n => `<h3>${n[0]}</h3><p>${esc(n[1])}</p>`).join(''); $('#hn').hidden = !!(hit.length + nh.length); say(hit.length + nh.length ? `${hit.length + nh.length} found` : 'Nothing found');
  };
}
ACTIONS.apps = () => { if (!APP.more) return; const a = document.createElement('a'); a.href = APP.more; a.target = '_blank'; a.rel = 'noopener'; a.click(); };
ACTIONS.credits = () => open('About this app', `<p class="by">Made by Jim Perry and Claude.</p><dl><dt>Jim Perry</dt><dd>The idea, the decisions and the testing</dd><dt>Claude</dt><dd>The design, code and writing. Claude is an AI made by Anthropic.</dd></dl>${APP.thanks ? `<p>${APP.thanks}</p>` : ''}${APP.more ? `<p><a class="btn" href="${esc(APP.more)}" target="_blank" rel="noopener">See more of our apps</a></p>` : ''}<p class="soft small">${APP.name}, version ${APP.version}</p>`);

/* ---------- Updates: a new version downloads quietly, then waits for a yes ---------- */
let reg = null, ready = null, wanted = false, cameFrom = null;
ACTIONS.news = () => open('What’s new', `<p>You have version ${APP.version}.</p>${ready ? `<h3>Ready to install</h3>${notes(ready.app.notes.filter(n => newer(n.version, APP.version)), APP.version)}<button class="btn main" type="button" data-do="update">Update now</button><h3>Already installed</h3>` : ''}${notes(APP.notes, cameFrom)}${ready ? '' : '<button class="btn" type="button" data-do="check">Check for an update</button>'}`);
function banner() {
  const u = $('#update'); if (!ready) { u.innerHTML = ''; return; }
  const n = ready.app.notes.filter(x => newer(x.version, APP.version));
  u.innerHTML = `<div class="up"><p><b>Update ready: ${APP.version} to ${esc(ready.app.version)}</b><br>${esc(n[0]?.main || 'Small fixes.')}</p><div><button class="btn main" type="button" data-do="update">Update now</button><button class="btn" type="button" data-do="news">What’s new</button><button class="btn" type="button" data-do="later">Later</button></div></div>`;
}
ACTIONS.later = () => { $('#update').innerHTML = ''; };
ACTIONS.update = b => { wanted = true; b.disabled = true; b.textContent = 'Updating…'; toast('Installing the update…', true); const w = reg?.waiting; if (w) w.postMessage('update'); else location.reload(); setTimeout(() => location.reload(), 6000); };
ACTIONS.check = async b => { b.disabled = true; b.textContent = 'Checking…'; toast('Checking for an update…', true); try { await reg.update(); await new Promise(ok => setTimeout(ok, 2500)); toast(ready ? 'An update is ready.' : reg?.installing ? 'An update is downloading.' : 'You have the latest version.'); } catch { toast('Couldn’t check. Try again with a signal.'); } if (!ready) { b.disabled = false; b.textContent = reg?.installing ? 'Downloading the update…' : 'You have the latest version'; } };
async function found(w) {
  const app = await new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = e => ok(e.data); w.postMessage('about', [c.port2]); setTimeout(() => ok(null), 3000); });
  if (!app) return; if (app.version === APP.version) { w.postMessage('update'); return; }
  ready = { app }; if (APP.busy?.()) APP.waiting?.(); else banner();
}
function startUpdates(before) { // before: the version last seen, for apps that kept it somewhere else
  const LAST = store.get('version') || before;
  if (LAST && newer(APP.version, LAST)) { cameFrom = LAST; $('#update').innerHTML = `<div class="up"><p><b>Updated to version ${APP.version}</b></p><div>${typeof beta === 'object' ? beta.button() : ''}<button class="btn" type="button" data-do="news">What’s new</button><button class="btn" type="button" data-do="later">OK</button></div></div>`; }
  store.set('version', APP.version); sendBox();
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (wanted) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
    reg = r; if (r.waiting && had) found(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) found(w); }); });
    let last = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 36e5) { last = Date.now(); r.update().catch(() => {}); sendBox(); } });
  }).catch(() => {});
}

/* ---------- Looks ---------- */
const TEXTS = { normal: 'Standard', large: 'Large', xl: 'Larger', xxl: 'Largest' }, MODES = { auto: 'Match my phone', light: 'Light', dark: 'Dark' };
const seg = (name, set, now) => `<div class="seg">${Object.entries(set).map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${v === now ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;

// Names a game can use when it has its own open() and toast().
const kitOpen = open, kitToast = toast;
