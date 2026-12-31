'use strict';
/* Workers: anyone can do any job, one person can do several, and they can take turns.
   st.jobs[k].who is still me, emp or none. st.jobs[k].by says which worker, when it's emp. */
const CREW = ['odell', 'wren', 'roz', 'teo'], TURNS = { off: 'Off', day: 'Every day', week: 'Every week' };
Object.assign(APP.icons, { swap: 'M4 8h13M13.500 4.500L17 8l-3.500 3.500M20 16H7M10.500 12.500L7 16l3.500 3.500' });
const freshCrew = () => ({ turn: 'off', team: [...CREW], tell: 'on', at: 0 });
const cleanCrew = o => ({ turn: typeof o?.turn === 'string' && Object.hasOwn(TURNS, o.turn) ? o.turn : 'off', team: Array.isArray(o?.team) ? CREW.filter(id => o.team.includes(id)) : [...CREW], tell: o?.tell === 'off' ? 'off' : 'on', at: Number.isInteger(o?.at) && Math.abs(o.at) < 1e6 ? o.at : 0 });
const byOk = (v, k) => CREW.includes(v) ? v : JOBS[k].who;
const workerOf = k => byOk(st.jobs[k].by, k), handed = () => Object.keys(JOBS).filter(k => st.jobs[k].who === 'emp'), jobsOf = id => handed().filter(k => workerOf(k) === id), jobNames = L => listOf(L.map(k => JOBS[k].name));
const ownPlace = id => Object.keys(JOBS).find(k => JOBS[k].who === id);
const stationOf = id => jobsOf(id)[0] || ownPlace(id);
// Who looks after a place: whoever has the job, or else whoever is there
const hostOf = id => !JOBS[id] ? PLACES[id].who : st.jobs[id].who === 'emp' ? workerOf(id) : stationOf(JOBS[id].who) === id ? JOBS[id].who : CREW.find(w => stationOf(w) === id) || JOBS[id].who;
const isThere = id => !JOBS[id] || stationOf(hostOf(id)) === id;
const whereNow = id => { const w = PEOPLE[hostOf(id)].name; return isThere(id) ? `${w} is out for a walk.` : `${w} is at the ${JOBS[stationOf(hostOf(id))].name.toLowerCase()} just now.`; };

/* ---------- On the street ---------- */
let crewKey = null, crewAt = {};
function routineOf(id) {
  if (!CREW.includes(id)) return ROUTINE[id];
  const key = CREW.map(stationOf).join();
  if (key !== crewKey) {
    const was = crewAt; crewKey = key; crewAt = {};
    CREW.forEach((w, i) => { const k = stationOf(w), base = ROUTINE[JOBS[k].who], own = JOBS[k].who === w, by = own ? 0 : [44, -44, 62, -62][i]; crewAt[w] = { k, inside: base.inside, spots: own ? base.spots : base.spots.map(([x, y]) => nearest(x + by, y + 14)) }; });
    for (const w of CREW) { const b = town?.people?.[w]; if (!b || !was[w] || was[w].k === crewAt[w].k) continue; b.i = 0; b.wait = 0; if (b.inn) [b.x, b.y] = [PLACES[crewAt[w].k].spot[0], PLACES[crewAt[w].k].spot[1] - 14]; }
  }
  return crewAt[id];
}
const NEWSPOT = {
  odell: 'I’m at the {at} today. New view, same slow pace.',
  wren: 'I wrote the steps for the {at} on a new card. Cards work anywhere.',
  roz: 'They’ve got me at the {at} today. I asked for a stool, and I got a stool.',
  teo: 'The {at} today! I count things here, too. Twice.'
};
const newSpot = id => { const k = CREW.includes(id) && stationOf(id); if (!k || k === ownPlace(id) || said[id + 'job'] === k) return ''; said[id + 'job'] = k; return NEWSPOT[id].replace('{at}', JOBS[k].name.toLowerCase()); };
const worksAt = id => CREW.includes(id) && jobsOf(id).length ? `<br>Working at: ${jobNames(jobsOf(id))}` : '';

/* ---------- Taking turns ---------- */
const dayNo = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const turnNo = () => st.crew.turn === 'week' ? Math.floor((dayNo() - 3) / 7) : dayNo(); // weeks start on Sunday
const canTurn = () => st.crew.team.length > 1 && handed().some(k => st.crew.team.includes(workerOf(k)));
// Who has each job after n more turns. Each person moves on to the job after theirs, and takes all of that person's jobs.
function afterTurns(n) { const T = st.crew.team, L = T.length, out = {}; for (const k of handed()) { const i = T.indexOf(workerOf(k)); out[k] = i < 0 || L < 2 ? workerOf(k) : T[((i - n) % L + L) % L]; } return out; }
function moveOn(n = 1) { const was = JSON.stringify(afterTurns(0)), next = afterTurns(n); for (const k in next) st.jobs[k].by = next[k]; return JSON.stringify(next) !== was; }
let crewLine = '';
function crewWords() { const L = CREW.filter(id => jobsOf(id).length); return L.length === 1 ? `${PEOPLE[L[0]].name} is at the ${listOf(jobsOf(L[0]).map(k => JOBS[k].name.toLowerCase()))} ${st.crew.turn === 'week' ? 'this week' : 'today'}.` : `${st.crew.turn === 'week' ? 'This week’s' : 'Today’s'} jobs. ${L.map(id => `${PEOPLE[id].name}: ${listOf(jobsOf(id).map(k => JOBS[k].name.toLowerCase()))}`).join('. ')}.`; }
function crewDue() { const C = st.crew; if (C.turn === 'off') return; const n = turnNo(), gone = n - C.at; if (!gone) return; C.at = n; if (gone > 0 && moveOn(gone) && C.tell === 'on') crewLine = crewWords(); }
const crewTell = () => { if (!crewLine || sheet.open || $('#ask').open || feed.open) return; toast(crewLine); crewLine = ''; };

/* ---------- Who does each job ---------- */
const JOBICO = { farm: 'leaf', mill: 'gear', bakery: 'bowl', market: 'coin' };
const whoHas = k => ({ me: 'Me', none: 'Paused' })[st.jobs[k].who] || PEOPLE[workerOf(k)].name;
ACTIONS.jobs = () => {
  const busy = CREW.filter(id => jobsOf(id).length);
  open('Who does each job', `<p>Tap a job to choose who does it. You can change it whenever you like.</p>${Object.entries(JOBS).map(([k, j]) => row(JOBICO[k], `${j.name}<br><small>${j.makes === 'coins' ? count('loaf') + ' to sell' : count(j.makes) + ' stored'}</small>`, `jobpick" data-k="${k}`, whoHas(k))).join('')}
    ${busy.length ? `<p>${busy.map(id => `<b>${PEOPLE[id].name}:</b> ${jobNames(jobsOf(id))}.`).join(' ')}</p>` : ''}
    <p class="soft small">Each job someone else does takes 2 coins from that batch when it sells, whoever does it. If a job is paused or yours, goods wait safely before it.</p>
    ${row('swap', 'Taking turns', 'turns', TURNS[st.crew.turn])}${row('people', 'Swap two people', 'crewswap')}${row('star', 'Work priorities', 'priorities', priorityNow())}`, 'Done'); at('jobs');
};
const backToJobs = f => { onClose = null; ACTIONS.jobs(); if (f) $(f, sheet)?.focus({ preventScroll: true }); };
const jobsAfter = () => { onClose = () => setTimeout(() => ACTIONS.jobs(), 0); };
const faceOf = (id, act, on, small = '') => `<button type="button" data-do="${act}" data-who="${id}" aria-pressed="${on}">${person(PEOPLE[id].look, { happy: 1 })}<b>${PEOPLE[id].name}</b><small>${small || '&nbsp;'}</small></button>`;
ACTIONS.jobpick = b => {
  const k = b.dataset.k; if (!Object.hasOwn(JOBS, k)) return; const j = st.jobs[k], one = (v, t, s) => `<button class="choice" type="button" data-do="jobset" data-k="${k}" data-who="${v}" aria-pressed="${j.who === v}"><b>${t}</b><span>${s}</span></button>`; onClose = null;
  open(`Who does the ${JOBS[k].name.toLowerCase()}?`, `${j.known ? `<p>Anyone can do any job, and one person can do several. The work takes the same time, whoever does it.</p><div class="folk four5">${CREW.map(id => faceOf(id, `jobset" data-k="${k}`, j.who === 'emp' && workerOf(k) === id, jobNames(jobsOf(id)))).join('')}</div>` : '<p>Do this once to show everyone how you like it. Doing it with help counts. Then you can hand it to anyone.</p>'}${one('me', 'Me', 'It waits until you feel like it.')}${one('none', 'Paused', 'Nobody does it for now. Nothing spoils.')}`, 'Go back'); at('jobpick'); jobsAfter();
};
ACTIONS.jobset = b => {
  const { k, who } = b.dataset; if (!Object.hasOwn(JOBS, k)) return; const j = st.jobs[k], w = CREW.includes(who); if (!w && !['me', 'none'].includes(who)) return; if (w && !j.known) return;
  j.who = w ? 'emp' : who; if (w) j.by = who; live = 0; save(); backToJobs(`[data-k=${k}]`); toast(w ? `${PEOPLE[who].name} has the ${JOBS[k].name.toLowerCase()} now.` : who === 'me' ? `The ${JOBS[k].name.toLowerCase()} is yours.` : `The ${JOBS[k].name.toLowerCase()} is paused.`);
};
let swap5 = '';
ACTIONS.crewswap = () => { onClose = null; swap5 = ''; drawSwap(); };
function drawSwap() { open('Swap two people', `<p aria-live="polite">${swap5 ? `${PEOPLE[swap5].name} and who else?` : 'Tap two people. They take over each other’s jobs.'}</p><div class="folk four5">${CREW.map(id => faceOf(id, 'crewtwo', swap5 === id, jobNames(jobsOf(id)) || 'No job')).join('')}</div>${handed().length ? '' : '<p class="soft">Nobody has a job yet. Hand one over first.</p>'}`, 'Go back'); at('crewswap'); jobsAfter(); }
ACTIONS.crewtwo = b => {
  const id = b.dataset.who; if (!CREW.includes(id)) return; onClose = null; if (!swap5 || swap5 === id) { swap5 = swap5 ? '' : id; drawSwap(); $(`[data-who=${id}]`, sheet)?.focus({ preventScroll: true }); return; }
  const a = swap5, A = jobsOf(a), B = jobsOf(id); swap5 = ''; if (!A.length && !B.length) { drawSwap(); toast('Neither of them has a job right now.'); return; }
  A.forEach(k => { st.jobs[k].by = id; }); B.forEach(k => { st.jobs[k].by = a; }); save(); backToJobs('[data-do=crewswap]'); toast(`${PEOPLE[a].name} and ${PEOPLE[id].name} have swapped.`);
};

/* ---------- The taking turns screen ---------- */
function turnDate(n) { const d = new Date(), wk = st.crew.turn === 'week'; if (!n) return wk ? 'This week' : st.crew.turn === 'day' ? 'Today' : 'Now'; if (n === 1 && !wk) return 'Tomorrow'; d.setDate(d.getDate() + (wk ? 7 * n - d.getDay() : n)); return (wk ? 'From ' : '') + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); }
ACTIONS.turns = () => {
  const C = st.crew, on = C.turn !== 'off', few = C.team.length < 2; onClose = null;
  const why = !handed().length ? 'Nobody has a job yet. Hand one over first, and the plan will show here.' : few ? 'Pick two or more people, so there’s someone to swap with.' : !canTurn() ? 'Nobody taking turns has a job right now.' : '';
  open('Taking turns', `<p>People move on to the next job in the list, then the first one starts again. Jobs set to Me or Paused never move.</p>${pick('crewturn', TURNS, C.turn, 'When they move on')}<fieldset class="seg team5"><legend>Who takes turns</legend>${CREW.map(id => `<label class="check"><input type="checkbox" name="crewteam" value="${id}" ${C.team.includes(id) ? 'checked' : ''}><span>${PEOPLE[id].name}</span></label>`).join('')}</fieldset>
    <h3>${on ? 'What’s coming' : 'Right now'}</h3>${why ? `<p class="soft">${why}</p>` : ''}${handed().length ? (on && !why ? [0, 1, 2, 3] : [0]).map(n => { const A = afterTurns(n); return `<div class="turn5"><b>${turnDate(n)}</b><ul class="plain">${Object.keys(A).map(k => `<li><span>${JOBS[k].name}</span> <span>${PEOPLE[A[k]].name}</span></li>`).join('')}</ul></div>`; }).join('') : ''}
    ${why ? '' : '<button class="btn" type="button" data-do="crewnow">Move everyone now</button>'}${on ? pick('crewtell', { on: 'On', off: 'Off' }, C.tell, 'Tell me when they’ve moved') : ''}<p class="soft small">${st.crew.team.length > handed().length && !why ? 'There are more people than jobs, so someone has time off each turn. ' : ''}It goes by the date on your phone. Nothing is lost if you’re away.</p>`, 'Go back'); at('turns'); jobsAfter();
};
ACTIONS.crewnow = () => { if (!canTurn()) return; moveOn(); save(); keepSpot(ACTIONS.turns); $('[data-do=crewnow]', sheet)?.focus({ preventScroll: true }); toast('Everyone has moved on to the next job.'); };
// True when the change was one of ours
function crewChange(n, el) {
  if (!n?.startsWith('crew')) return false; const C = st.crew, v = el.value;
  if (n === 'crewturn' && Object.hasOwn(TURNS, v)) { C.turn = v; C.at = turnNo(); crewLine = ''; } if (n === 'crewtell') C.tell = v === 'off' ? 'off' : 'on'; if (n === 'crewteam') C.team = CREW.filter(id => id === v ? el.checked : C.team.includes(id));
  save(); keepSpot(ACTIONS.turns); $(`[name=${n}][value=${v}]`, sheet)?.focus({ preventScroll: true }); return true;
}
