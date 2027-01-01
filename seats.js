// Sitting down for people who use a wheelchair, crutches, a walker or a cane, and how the helper shows up on the street.
// Moving onto a seat and staying in a wheelchair count exactly the same. Neither one is ever called better or harder.
const SEATHOW = { ask: 'Ask me', move: 'Move onto it', stay: 'Stay in my wheelchair' }, BESIDE = { beside: 'Beside me', ghost: 'See-through', none: 'No helper' };
const inChair = () => st.look.aid === 'chair', staying = () => inChair() && st.set.seat !== 'move';
// Townspeople and guides who use a wheelchair stay in it. Players choose for themselves.
const staysIn = L => L.aid === 'chair' && (L !== st.look || st.set.seat !== 'move');
const alone = () => st.set.beside === 'none', ghostly = () => st.set.beside === 'ghost', isGuide = id => id === 'helper' || GUIDES.includes(id);

/* ---------- What waits beside a seat ---------- */
const aidArt = L => { const a = L.aid; return a === 'chair' ? `<ellipse cx="40" cy="124" rx="25" ry="4.500" fill="#1b2a22" opacity=".18"/><path d="M22 62v-8M58 62v-8" stroke="#2b343c" stroke-width="5" stroke-linecap="round"/><rect x="20" y="60" width="40" height="34" rx="8" fill="#3f4c57"/><rect x="24" y="64" width="32" height="24" rx="6" fill="#4d5c69"/><rect x="19" y="89" width="42" height="11" rx="5" fill="#5d6f7e"/><path d="M24 100v18M56 100v18" stroke="#3f4c57" stroke-width="4"/><path d="M22 119h14M44 119h14" stroke="#3f4c57" stroke-width="5" stroke-linecap="round"/>${[-1, 1].map(d => `<ellipse cx="${40 + d * 25}" cy="103" rx="5" ry="20" fill="none" stroke="#2b343c" stroke-width="4"/><ellipse cx="${40 + d * 25}" cy="103" rx="1.800" ry="15" fill="#9fb0ba"/>`).join('')}`
  : a === 'walker' ? '<ellipse cx="40" cy="122" rx="24" ry="4" fill="#1b2a22" opacity=".16"/><path d="M18 121V84M62 121V84M18 100H62" fill="none" stroke="#9fb0ba" stroke-width="3.500" stroke-linecap="round"/><path d="M16 84h8M56 84h8" stroke="#33343c" stroke-width="5" stroke-linecap="round"/>'
  : a === 'crutches' ? '<ellipse cx="40" cy="122" rx="14" ry="3.500" fill="#1b2a22" opacity=".16"/><path d="M34 121L44 62M44 121L36 62" stroke="#9fb0ba" stroke-width="3.500" stroke-linecap="round"/><path d="M39 62h10M31 62h10" stroke="#33343c" stroke-width="4.500" stroke-linecap="round"/>'
  : a === 'cane' ? '<ellipse cx="40" cy="122" rx="8" ry="3" fill="#1b2a22" opacity=".16"/><path d="M44 121L38 84q-1-7-8-5" fill="none" stroke="#8a5f42" stroke-width="3.500" stroke-linecap="round"/>' : ''; };
const parked = (L, x, y, k = 1) => !L.aid || L.aid === 'none' || staysIn(L) ? '' : `<g transform="translate(${x} ${y}) scale(${k})">${aidArt(L)}</g>`;
// Someone on a soft seat, such as a sofa or bench. Gives two pieces: who is on the seat, and who or what is beside it at bx, by.
const seated4 = (L, x, y, k, o, bx, by, bk = k) => staysIn(L) ? ['', stand4(L, bx, by, bk, o)] : [stand4(L, x, y, k, { ...o, sit: true }), parked(L, bx, by, bk)];

/* ---------- Asking once, then remembering ---------- */
const SEATWORDS = {
  bench: ['Sit next to it', 'You stay in your wheelchair, beside the bench', 'You sit on the bench, and your wheelchair waits beside it'],
  picnic: ['Sit next to it', 'You pull up to the table', 'You sit on the bench seat, and your wheelchair waits beside it'],
  swing: ['Stay in my wheelchair', 'This swing has a space for it', 'This swing has a high back, and your wheelchair waits beside it'],
  recliner: ['Sit next to it', 'You stay in your wheelchair, beside the recliner', 'You sit in the recliner, and your wheelchair waits beside it'],
  rocker: ['Sit next to it', 'You stay in your wheelchair, beside the rocking chair', 'You sit in the rocking chair, and your wheelchair waits beside it'],
  slide: ['Stay in my wheelchair', 'You go up the wide ramp, and back down it', 'You move onto the slide, and your wheelchair waits at the bottom'],
  bike: ['Stay in my wheelchair', 'You roll up to a bike made for it', 'You sit on the bike’s seat, and your wheelchair waits beside it'],
  mat: ['Stay in my wheelchair', 'You use the padded table, at just the right height', 'You sit on the mat, and your wheelchair waits beside it'],
  soft: ['Stay in my wheelchair', 'You pick your spot, and everything’s in reach', 'You sink into the soft seat, and your wheelchair waits beside it'],
  pod: ['Stay in my wheelchair', 'This swing is a platform you roll onto', 'You sit inside the pod, and your wheelchair waits beside it'],
  crash: ['Stay in my wheelchair', 'You pull up beside it, and lean in', 'You flop onto the pad, and your wheelchair waits beside it'],
  ball6: ['Stay in my wheelchair', 'You press on the ball, or hold a small one', 'You sit on the ball, and your wheelchair waits beside it'],
  sofa: ['Sit next to it', 'You stay in your wheelchair, beside the sofa', 'You sit on the sofa, and your wheelchair waits beside it'],
  chair: ['Stay in my wheelchair', 'You pull up to the table', 'You sit in the chair, and your wheelchair waits beside it']
};
let seatThen = null, reseat = null;
function seatFirst(k, then) { // true when it has to ask first
  if (!inChair() || st.set.seat !== 'ask') return false; seatThen = then; const w = SEATWORDS[k];
  open('How would you like to sit?', `<div class="choices"><button class="choice" type="button" data-do="seatpick" data-k="move"><b>Move onto it</b><small>${w[2]}.</small></button><button class="choice" type="button" data-do="seatpick" data-k="stay"><b>${w[0]}</b><small>${w[1]}.</small></button></div><p class="soft small">It’ll remember. You can switch whenever you’re sitting down, or in Settings, under Comfort and reminders.</p>`, 'Never mind'); at('seat'); return true;
}
ACTIONS.seatpick = b => { st.set.seat = b.dataset.k === 'move' ? 'move' : 'stay'; save(); const f = seatThen; seatThen = null; onClose = null; f?.(); };
const seatLabel = k => staying() ? 'Move onto it instead' : `${SEATWORDS[k][0]} instead`;
// The button that switches, on any screen where the player is sitting down. again() draws that screen once more.
const seatSwitch = (k, again) => { if (!inChair()) return ''; reseat = again; return `<button class="btn" type="button" data-do="seatswap">${seatLabel(k)}</button>`; };
ACTIONS.seatswap = () => { st.set.seat = staying() ? 'move' : 'stay'; save(); if (sheet.open) { const f = reseat; onClose = null; if (f) keepSpot(f); $('[data-do=seatswap]', sheet)?.focus({ preventScroll: true }); } else seatOn(sitting); };

/* ---------- Sitting down on the street ---------- */
const SEAT = { bench: [766, 366, 'You’re sitting by the pond. Stay as long as you like.', -4], swing: [568, 424, 'Back and forth. Nothing else to do.', -14], picnic: [730, 1712, 'You’re at the picnic table. Stay as long as you like.', -14] };
const BESIDES = { bench: [850, 374], swing: [742, 448], picnic: [828, 1726] }, HIGHBACK = [650, 424], SPACE4 = [650, 430];
let sitting = null, restTo = null;
let restTall = 0; new ResizeObserver(() => { restTall = $('#rest').offsetHeight; }).observe($('#rest')); // the view moves up, so the buttons never cover the seat
function seatOn(k) { // puts the player on the seat, or beside it
  const m = town.me, stay = staying(), [x, y] = stay ? k === 'swing' ? SPACE4 : BESIDES[k] : k === 'swing' && inChair() ? HIGHBACK : SEAT[k]; sitting = k;
  Object.assign(m, { x, y, path: [], then: null, sit: true, stay, swing: k === 'swing', lift: stay ? 0 : SEAT[k][3] }); m.tex = null; m.pic.setFlipX(false); town.swingAs(k === 'swing' && stay); town.park(stay ? null : BESIDES[k]);
  const b = $('#seatsw'); b.hidden = !inChair(); b.textContent = seatLabel(k); if (k !== 'swing') offSwing(); else if (swinger) onSwing(); swingBtn();
}
function sit(k, there, quiet) { // quiet: a break or a pause never stops to ask
  if (!town || (!quiet && seatFirst(k, () => { close(); sit(k, there); }))) return; log('rests'); if (there) town.jump(...(k === 'picnic' ? [730, 1744] : PLACES.park.spot));
  seatOn(k); $('#rest p').textContent = SEAT[k][2]; $('#rest').hidden = false; $('#nav').hidden = true; if (!st.seen.rest) { st.seen.rest = true; cheer('Took a break when I wanted one'); }
}
function stand() { if (!town?.me?.sit) return; offSwing(); const m = town.me; m.sit = m.swing = m.stay = false; m.lift = 0; sitting = null; town.swingAs(false); town.park(null); const s = nearest(m.x, m.y + 60); m.x = s[0]; m.y = s[1]; $('#rest').hidden = true; $('#nav').hidden = false; if (restTo) { const f = restTo; restTo = null; f(); } }
ACTIONS.getup = stand;

/* ---------- Swinging next to someone. They come only when asked, and can say maybe later ---------- */
const SWINGASK = 'Would you like to swing with me', SWINGLATER = ['Maybe later. Thank you for asking me.', 'Not just now. Ask me again whenever you like.'];
const SWINGYES = { odell: 'Go on, then. Slowly.', wren: 'Yes. I like that it’s the same every time.', roz: 'Race you! No. No racing. Just swinging.', teo: 'I haven’t done this in years. Yes, please.', june: 'You know I will.', marisol: 'Ay, my knees! Yes. Of course, yes.', kofi: 'Yes. It has a good rhythm.', bea: 'Ooh, lovely. I’m in.', ellis: 'Yes! The sky’s better from up here.', hollis: 'Yes, please. I’ll count them. Quietly.' };
let swinger = null; const saidLater = new Set(), swingName = () => person4(swinger).name;
const swingBtn = () => { const b = $('#swingpal'); b.hidden = sitting !== 'swing'; b.dataset.do = swinger ? 'swingalone' : 'swingask'; b.textContent = swinger ? 'I’d like to swing alone' : 'Ask someone to swing with me'; const s = $('#swingsnap'); s.hidden = sitting !== 'swing' || !swinger; delete s.dataset.did; s.removeAttribute('aria-disabled'); $('span', s).textContent = 'Keep a photo'; };
function onSwing() { // the player keeps the swing that suits them, and the friend takes the other one
  const b = town.people[swinger]; if (!b) { swinger = null; return; } const left = inChair(), chair4 = staysIn(person4(swinger).look), beside = left && chair4;
  const [x, y] = beside ? [502, 452] : left ? SEAT.swing : chair4 ? SPACE4 : HIGHBACK; b.inn = false; Object.assign(b, { x, y, path: [], then: null, sit: true, stay: chair4, swing: !beside, lift: chair4 ? 0 : -14, tex: null }); b.pic.setFlipX(false); town.swingAs(town.me.stay || (chair4 && !left));
}
function offSwing(quiet) {
  if (!swinger) return; const id = swinger, b = town.people[id]; swinger = null; town.swingAs(!!town.me.swing && !!town.me.stay);
  if (b) { b.sit = b.swing = b.stay = false; b.lift = 0; b.tex = null; b.pic.setAngle(0); [b.x, b.y] = nearest(b.x, 470); b.wait = 26000; const to = ROUTINE[id].spots.find(p => Math.hypot(p[0] - 610, p[1] - 440) > 160); if (to && !walksWith(id)) town.walk(b, to); }
  if (quiet) return; const n = person4(id).name; log('together', `swung with ${n}`); if (FOLK.includes(id)) warm(id, 'do', 2); cheer(`Swung next to ${n}`); save();
}
const swingReply = id => { const no = FOLK.includes(id) && !saidLater.has(id) && chance4() < .15; if (no) saidLater.add(id); return no ? anyOf(SWINGLATER) : SWINGYES[id] || 'I’d love to.'; };
function swingWith(id, words) { if (!town || seatFirst('swing', () => { close(); swingWith(id, words); })) return; onClose = null; close(); if (sitting !== 'swing') sit('swing', 1, 1); offSwing(); swinger = id; onSwing(); swingBtn(); $('#rest p').textContent = words; sfx('good'); }
ACTIONS.swingask = () => swingList(''); ACTIONS.swingalone = () => { const n = swingName(); offSwing(); swingBtn(); $('#rest p').textContent = `${n} says, “Enjoy the quiet.” ${SEAT.swing[2]}`; $('#swingpal').focus({ preventScroll: true }); };
const swingList = note => { const L = [...myGuides().filter(around), ...FOLK]; open('Who would you like to ask?', `${note}<p>They’ll take the swing next to yours. You can stop whenever you like.</p><div class="goods folks">${L.map(id => `<button type="button" class="good" data-do="swingwith" data-who="${id}"><span aria-hidden="true">${person(person4(id).look)}</span><b>${esc(person4(id).name)}</b></button>`).join('')}</div>`, 'Never mind'); at('swing'); };
const swingAsked = () => ASKHOW[st.chat.way](SWINGASK);
ACTIONS.swingwith = b => { const id = b.dataset.who, a = swingReply(id), n = person4(id).name; if (SWINGLATER.includes(a)) { swingList(`<p class="you">${esc(swingAsked())}</p>${bubble(`${esc(n)}: ${words4(id, a)}`)}<p>That’s fine. You can ask someone else.</p>`); $('#ksheet .body').scrollTop = 0; return; } swingWith(id, `${swingAsked()} ${n}: “${said4(id, a)}”`); };
ACTIONS.swingtogether = b => { const id = b.dataset.who, a = swingReply(id); if (SWINGLATER.includes(a)) return chatScreen(id, swingAsked(), a, `<button class="btn main" type="button" data-do="together" data-who="${id}">Ask about something else</button>`); chatScreen(id, swingAsked(), a, `<button class="btn main" type="button" data-do="swinggo" data-who="${id}">Let’s go</button>`, 'Changed my mind'); };
ACTIONS.swinggo = b => { const id = b.dataset.who; swingWith(id, `${PEOPLE[id].name} takes the swing next to yours. Back and forth, side by side.`); };

/* ---------- My helper on the street: beside me, see-through, or nobody ---------- */
const besidePick = () => pick('beside', BESIDE, st.set.beside, 'My helper on the street') + `<p class="soft small">${{ beside: 'They look and move like everyone else.', ghost: 'They’re pale, stay near you, and never get in the way of a tap. Talk to them from the Map or the Assist button.', none: 'Nobody helps you unless you change this. The Assist button still gives hints and can do a step for you. Everyone is saved, just as they were.' }[st.set.beside]}</p>`;
const besideNow = () => { if (alone()) { st.company = false; if (isGuide(swinger)) { offSwing(); swingBtn(); } } askWho = 'helper'; save(); bar(); paleGuides(); };
let outlined = false; // in high contrast, see-through people get a clear outline, so their pictures are drawn again
const paleGuides = () => { const want = ghostly() && st.set.hc; if (want === outlined) return; outlined = want; for (const g of myGuides()) repaint(g); };
const outline = c => { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); for (let i = 0; i < 16; i++) x.drawImage(c, Math.cos(i * Math.PI / 8) * 5, Math.sin(i * Math.PI / 8) * 5); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#000'; x.fillRect(0, 0, o.width, o.height); const p = document.createElement('canvas'); p.width = c.width; p.height = c.height; const y = p.getContext('2d'); y.drawImage(o, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, o.width, o.height); for (let i = 0; i < 16; i++) x.drawImage(c, Math.cos(i * Math.PI / 8) * 3, Math.sin(i * Math.PI / 8) * 3); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, o.width, o.height); y.drawImage(o, 0, 0); y.globalAlpha = .75; y.drawImage(c, 0, 0); return p; };
// Who is walking with the player: a companion, or a see-through helper who always stays near.
const walksWith = id => id === st.pal && !alone() && (st.company || ghostly());
const doer = () => alone() ? 'The game' : aide().name;
ACTIONS['h-bring'] = () => { askClose(); st.set.beside = 'beside'; besideNow(); toast(`${st.helper.name} is back, just as before.`); };
