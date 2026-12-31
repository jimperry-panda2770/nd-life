// Conversations: choosing what to talk about, what they say back, and what they remember. The words are in chats.js.
let conv = null; const lineAt = {}, askedToday = {};
const smart = t => t.replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’'), said4 = (id, t) => id === 'kofi' ? `(tap, tap) “${t}”` : id === 'amara' ? `(signing) “${t}”` : t;
const linesOf = {}; for (const [id, all] of Object.entries({ ...SAYS, ...GSAYS })) { linesOf[id] = {}; for (const l of all.split('\n')) { const [k, ...L] = l.split('|'); linesOf[id][k] = L.map(smart); } }
const topicName = k => TOPICS[k][0], anyOf = L => L[Math.floor(Math.random() * L.length)];
const words4 = (id, t) => esc(said4(id, smart(t).replace('{who}', person4(id).name)));

/* ---------- One screen of a conversation ---------- */
const ASKING = { say: k => `You ask: “${topicName(k)}?”`, point: k => `You point to the picture for “${topicName(k)}”.`, card: k => `Your card says: “${topicName(k)}?”`, help: k => `${alone() ? 'You ask' : buddy().name + ' asks for you'}: “${topicName(k)}?”` };
function chatScreen(id, you, line, more, close4 = 'Bye for now') {
  const p = person4(id); open(esc(p.name), `<div class="pic who">${person(p.look, { happy: 1 })}</div>${you ? `<p class="you">${esc(you)}</p>` : ''}${bubble(words4(id, line))}${more}`, close4); at('chat');
}
const topicTile = (id, k) => `<button type="button" class="topic" data-do="topic" data-who="${id}" data-k="${k}">${icon(TOPICS[k][2])}<span>${topicName(k)}</span></button>`;
const other = id => `<button class="btn" type="button" data-do="topics" data-who="${id}">Something else</button>`;
function topics(id) {
  const out = st.chat.avoid, group = g => Object.keys(TOPICS).filter(k => TOPICS[k][1] === g && !out.includes(k)).map(k => topicTile(id, k)).join('');
  open(`Talk with ${esc(person4(id).name)}`, `<form id="cf"><label class="field"><span class="sr">Search, or type anything you like</span><input type="search" name="t" maxlength="200" autocomplete="off" placeholder="Search, or type anything"></label><button class="btn main" type="submit">Say it</button></form><p class="err" role="alert"></p>
    <button class="btn" type="button" data-do="surprise" data-who="${id}">Surprise me</button><div id="tl"><h3>Daily life</h3><div class="topics">${group('life')}</div><h3>Interests</h3><div class="topics">${group('fun')}</div></div><p id="tn" class="soft" hidden>No topic by that name. Tap Say it to ask anyway.</p>
    ${row('talk', 'How you talk', 'talkset', WAYS[st.chat.way])}${row('book', 'What people remember', 'recall')}`, 'Bye for now'); at('topics');
  const f = $('#cf'), i = f.elements.t; i.oninput = () => { const q = plain(i.value); let n = 0; for (const b of sheet.querySelectorAll('.topic')) { const T = TOPICS[b.dataset.k], hit = !q || T[0].toLowerCase().includes(q) || (' ' + T[3]).includes(' ' + q); b.hidden = !hit; n += hit; } $('#tn').hidden = !!n; for (const h of sheet.querySelectorAll('#tl h3')) h.hidden = ![...h.nextElementSibling.children].some(b => !b.hidden); if (q) say(`${n} found`); };
  f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (!t) { $('.err', sheet).textContent = 'Type a word or two, or tap a topic.'; return; } understand(id, t); };
}
ACTIONS.topics = b => topics(b.dataset.who); ACTIONS.talkset = () => settings(5);
ACTIONS.topic = b => about(b.dataset.who, b.dataset.k);
ACTIONS.surprise = b => { const id = b.dataset.who, L = Object.keys(TOPICS).filter(k => !st.chat.avoid.includes(k) && k !== conv?.k), mine = L.filter(k => LOVES[id].includes(k) || st.chat.likes.includes(k)); about(id, anyOf(Math.random() < .4 && mine.length ? mine : L), `You say: “Surprise me.”`); };
function about(id, k, you) { log('met', person4(id).name); conv = { id, k, step: 0 }; st.chat.last[id] = k; warm(id, 'talk'); if (!st.seen.chatted) { st.seen.chatted = true; cheer('Started a conversation'); } save(); tell(you || ASKING[st.chat.way](k)); }
function tell(you) {
  const { id, k, step } = conv, key = id + k, L = linesOf[id][k], i = lineAt[key] = ((lineAt[key] ?? -1) + 1) % L.length, line = L[i];
  if (step === 1 && st.chat.ask && askedToday[key] !== st.day && !st.chat.avoid.includes(k)) { askedToday[key] = st.day; const [q, ...R] = ASKS[k]; return chatScreen(id, '', `${line} ${q}`, `<div class="replies" role="group" aria-label="What you could say">${R.map((r, n) => `<button class="btn" type="button" data-do="reply" data-n="${n}">${esc(smart(r[0].replace(/^[+-]/, '')))}</button>`).join('')}<button class="btn" type="button" data-do="nosay">I’d rather not say</button><button class="btn" type="button" data-do="justsit">Can we just sit?</button></div>`); }
  const last = step >= 2, whoElse = last ? Object.keys(LOVES).filter(x => x !== id && PEOPLE[x] && LOVES[x].includes(k)) : [], w = whoElse.length ? anyOf(whoElse) : null;
  chatScreen(id, you, w ? `${line} ${anyOf(SEND).replace('{who}', PEOPLE[w].name)}` : line, `${w ? `<button class="btn" type="button" data-do="chat" data-who="${w}">Go and find ${PEOPLE[w].name}</button>` : ''}<div class="two">${last ? '' : '<button class="btn main" type="button" data-do="moreof">Tell me more</button>'}${other(id)}${last ? `<button class="btn" type="button" data-do="justsit">Can we just sit?</button>` : ''}</div>`);
}
ACTIONS.moreof = () => { conv.step++; tell('You ask to hear more.'); };
const learnAbout = (k, how) => { const c = st.chat; c.likes = c.likes.filter(x => x !== k); c.avoid = c.avoid.filter(x => x !== k); if (how) c[how].push(k); save(); };
ACTIONS.reply = b => {
  const { id, k } = conv, [t, back] = ASKS[k][+b.dataset.n + 1], like = t[0] === '+'; if (like) learnAbout(k, 'likes'); if (t[0] === '-') learnAbout(k, 'avoid');
  sfx('tap'); chatScreen(id, `You: “${smart(t.replace(/^[+-]/, ''))}”`, back + (like && LOVES[id].includes(k) ? ' ' + anyOf(SHARED) : ''), `<div class="two">${t[0] === '-' ? '' : '<button class="btn main" type="button" data-do="moreof">Tell me more</button>'}${other(id)}</div>`);
};
ACTIONS.nosay = () => { const { id } = conv; chatScreen(id, 'You: “I’d rather not say.”', MANNERS[id][0], `<div class="two"><button class="btn main" type="button" data-do="moreof">Tell me more</button>${other(id)}</div>`); };
ACTIONS.justsit = b => { log('rests'); const id = b.dataset.who || conv.id; warm(id, 'sit'); if (!st.seen.rest) { st.seen.rest = true; cheer('Took a break when I wanted one'); save(); } open('Sitting together', `${skyPicture(partNow())}<div class="pic pair">${person(person4(id).look, { happy: 1 })}${person(st.look, { happy: 1 })}</div>${bubble(words4(id, MANNERS[id][1]))}<p class="soft">Neither of you needs to say anything.</p>`, 'I’m ready to go'); at('chat'); };

/* ---------- Their own news: one small story each, a part a day ---------- */
const storyOf = id => { const [t, ...L] = STORY[id].split('|'); return [smart(t), L.map(smart)]; };
const newsFrom = id => (st.chat.part[id] || 0) < storyOf(id)[1].length && st.chat.heard[id] !== st.day;
ACTIONS.whatsnew = b => {
  const id = b.dataset.who, c = st.chat, [, L] = storyOf(id), fresh4 = newsFrom(id); warm(id, 'talk'); let line; conv = { id, k: 'day', step: 0 };
  if (fresh4) { line = L[c.part[id] || 0]; c.part[id] = (c.part[id] || 0) + 1; c.heard[id] = st.day; save(); } else line = (c.part[id] || 0) >= L.length ? STORYEND : anyOf(NONEWS);
  chatScreen(id, 'You ask what’s new.', line, `${c.part[id] > 1 ? `<button class="btn" type="button" data-do="sofar" data-who="${id}">The story so far</button>` : ''}<div class="two"><button class="btn main" type="button" data-do="topics" data-who="${id}">Talk about something</button><button class="btn" type="button" data-do="justsit">Can we just sit?</button></div>`);
};
ACTIONS.sofar = b => { const id = b.dataset.who, [t, L] = storyOf(id); open(t, L.slice(0, st.chat.part[id] || 0).map(x => `<p>${esc(said4(id, x))}</p>`).join('') + ((st.chat.part[id] || 0) < L.length ? '<p class="soft small">More another day.</p>' : ''), 'Back'); onClose = () => setTimeout(() => talk(id)); };
function chatWays(id) { const k = st.chat.last[id]; return `<button class="btn main" type="button" data-do="topics" data-who="${id}">Talk about something</button>${k && !st.chat.avoid.includes(k) ? row(TOPICS[k][2], `Carry on about “${topicName(k)}”`, 'carryon" data-who="' + id) : ''}`; }
ACTIONS.carryon = b => about(b.dataset.who, st.chat.last[b.dataset.who], 'You pick up where you left off.');

/* ---------- Understanding what you type. It happens on the phone, and nothing is kept or sent ---------- */
const plain = t => t.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}' ?!.-]/gu, ' ').replace(/\s+/g, ' ').trim();
const WEAK = new Set('day today doing going busy morning afternoon evening good great best win fun favorite old night play playing make making watch watching next later smile game time bright glad happy trip old hard'.split(' '));
function findTopic(t) {
  const W = t.replace(/[^\p{L}\p{N}' ]/gu, ' ').split(/\s+/).filter(Boolean); let best = null, top = 0;
  for (const [k, T] of Object.entries(TOPICS)) { const keys = T[3].split(' '); let n = 0; for (const w of new Set(W)) { const w1 = w.replace(/'s$/, ''); if (keys.includes(w) || keys.includes(w1) || (w1.length > 4 && w1.endsWith('s') && keys.includes(w1.slice(0, -1)))) n += WEAK.has(w1) ? .4 : 1 + w1.length / 100; } if (n > top) { top = n; best = k; } }
  return top >= .8 || (top > 0 && W.length <= 4) ? best : null;
}
function findFeeling(t) {
  if (!/\b(i|i'm|im|i've|ive|my|me|feel|feeling|today)\b/.test(t) && t.split(' ').length > 2) return null;
  if (/\b(not|n't|never|don't feel|dont feel)\b.{0,12}\b(happy|great|good|glad|okay|ok|fine|well)\b/.test(t)) return 'sad';
  for (const [k, [keys]] of Object.entries(FEELING)) if (keys.split(' ').some(w => new RegExp(`\\b${w.replace(/_/g, ' ')}\\b`).test(t))) return k; return null;
}
function understand(id, raw) {
  const t = plain(raw), you = `You: “${raw.slice(0, 200)}”`; conv = { id, k: conv?.id === id ? conv.k : 'day', step: 0 };
  if (UNSAFE.test(t)) return stepOut();
  const small = r => chatScreen(id, you, r[1], `<div class="two"><button class="btn main" type="button" data-do="topics" data-who="${id}">Talk about something</button><button class="btn" type="button" data-do="justsit">Can we just sit?</button></div>`);
  for (const r of SMALL.slice(0, 2)) if (r[0].test(t)) return small(r);
  if (/\b(how('s| is| are) (you|it|things|life)|how (do|have) you|what'?s up|how was your)\b/.test(t) && !/\b(feel about|like)\b/.test(t)) return about(id, 'day', you);
  const f = findFeeling(t), k = findTopic(t); if (f && !(k && k !== 'good' && f === 'happy')) return chatScreen(id, you, anyOf(FEELING[f].slice(1)), `<div class="two"><button class="btn main" type="button" data-do="${f === 'happy' ? 'jnew' : 'justsit'}">${f === 'happy' ? 'Write it in My Journal' : 'Can we just sit?'}</button><button class="btn" type="button" data-do="calmer">Make it calmer</button></div>${guideOf(id) || alone() ? '' : row('hand', `Ask ${esc(buddy().name)} for help`, 'today')}${other(id)}`);
  const isSmall = SMALL.slice(2).find(r => r[0].test(t)); if (isSmall && (!k || t.split(' ').length <= 3)) return small(isSmall); if (k) return about(id, k, you);
  const L = Object.keys(TOPICS).filter(x => !st.chat.avoid.includes(x)), pick4 = [...new Set([anyOf(LOVES[id].filter(x => L.includes(x)).concat('day')), ...L.sort(() => Math.random() - .5)])].slice(0, 4);
  chatScreen(id, you, MANNERS[id][2], `<div class="topics">${pick4.map(x => topicTile(id, x)).join('')}</div>${other(id)}`);
}
// Somebody may be unsafe. No characters, no story: just plain words and real people to contact.
function stepOut() {
  conv = null; open('Let’s stop the game for a moment', `<p class="lead">What you typed sounds serious. You matter much more than this game does.</p><p><b>Please tell a person you trust, now if you can.</b> A parent, a relative, a teacher, a friend. You could just show them this screen.</p>
    <p>If you’re thinking about hurting yourself, people are there day and night, for free, in the United States:</p><div class="two"><a class="btn main" href="tel:988">Call 988</a><a class="btn main" href="sms:988">Text 988</a></div><p>If someone is hurting you, it isn’t your fault. Childhelp can talk it through with you:</p><a class="btn" href="tel:18004224453">Call 1-800-422-4453</a><p>If anyone is in danger right now:</p><a class="btn" href="tel:911">Call 911</a>
    <p class="soft">This game doesn’t save or send what you typed. That also means nobody knows unless you tell them.</p>`, 'Go back'); at('stepout');
}

/* ---------- Telling your helper how today feels ---------- */
let backTo = null;
ACTIONS['h-today'] = () => { const job = doing; askClose(); today(job); }; ACTIONS.today = b => { askWho = b?.dataset?.who || buddy().id; today(null); };
const comeBack = () => { const job = backTo; onClose = () => { if (job) setTimeout(() => work(job)); }; };
function today(job) { backTo = job; open('How is today?', `<p>Tell ${esc(aide().name)} as much or as little as you like. It isn’t saved anywhere.</p><div class="feels">${Object.entries(TODAY).map(([k, T]) => `<button class="btn" type="button" data-do="feel" data-k="${k}">${T[0]}</button>`).join('')}</div>`, job ? 'Back to what I was doing' : 'Never mind'); at('today'); comeBack(); }
ACTIONS.feel = b => {
  const k = b.dataset.k, T = TODAY[k], line = T[1 + Object.keys(STYLES).indexOf(aide().style)], B = (t, act, main) => `<button class="btn ${main ? 'main' : ''}" type="button" data-do="${act}">${t}</button>`, sit = '<button class="btn" type="button" data-do="justsit" data-who="' + aide().id + '">Sit with me</button>';
  const more = { over: B('Make it calmer', 'calmer', 1) + B('Go somewhere quiet', 'break') + sit, alone: B('Come with me', 'withme', 1) + sit, company: B('Come with me', 'withme', 1) + sit, explain: B('Show me around', 'tour', 1) + B('How the game works', 'how'), talk: `<div class="folk">${Object.keys(PEOPLE).map(x => `<button type="button" data-do="startfor" data-who="${x}"><span aria-hidden="true">${person(PEOPLE[x].look)}</span>${PEOPLE[x].name}</button>`).join('')}</div>`, energy: B('Let others do the jobs', 'jobs', 1) + B('Go home and rest', 'inside') + sit, good: B('Write it in My Journal', 'jnew', 1) + B('Go for a walk together', 'withme'), unsure: sit + B('Make it calmer', 'calmer') }[k];
  open(esc(aide().name), `<div class="pic who">${person(aide().look, { happy: 1 })}</div><p class="you">You: “${T[0]}”</p>${bubble(esc(line))}<div class="feels">${more}</div>`, backTo ? 'Back to what I was doing' : 'Thank you'); at('chat'); comeBack();
};
ACTIONS.withme = () => { const a = aide(), n = a.name; st.company = true; st.pal = a.id; save(); close(); toast(`${n} is walking with you.`); };
ACTIONS.startfor = b => { const id = b.dataset.who; st.chat.way = 'help'; save(); topics(id); };

/* ---------- What people remember. The player can see it, change it, or erase it ---------- */
function recall() {
  const c = st.chat, chips = how => `<div class="chips">${Object.keys(TOPICS).map(k => `<button type="button" data-do="remember" data-how="${how}" data-k="${k}" aria-pressed="${c[how].includes(k)}">${topicName(k)}</button>`).join('')}</div>`;
  open('What people remember', `<p>People on the street remember what you like to talk about, and what to leave out. It stays on this phone.</p><details open name="rec"><summary>Things I like (${c.likes.length})</summary>${chips('likes')}</details><details name="rec"><summary>Leave these out (${c.avoid.length})</summary><p class="soft small">Nobody will bring these up.</p>${chips('avoid')}</details><button class="btn" type="button" data-do="forget">Forget all of this</button>`, 'Done'); at('recall');
}
ACTIONS.recall = recall; ACTIONS.remember = b => { const { how, k } = b.dataset, on = b.getAttribute('aria-pressed') === 'true', y = $('.body', sheet).scrollTop; learnAbout(k, on ? null : how); recall(); if (how === 'avoid') sheet.querySelectorAll('details')[1].open = true; $('.body', sheet).scrollTop = y; $(`[data-how=${how}][data-k=${k}]`, sheet)?.focus({ preventScroll: true }); };
ACTIONS.forget = b => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to forget topics, chats and stories'; b.classList.add('danger'); return; } const { way, ask } = st.chat; st.chat = { ...freshChat(), way, ask }; save(); recall(); toast('Forgotten. Everyone still likes you.'); };
