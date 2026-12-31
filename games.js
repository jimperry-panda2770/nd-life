// More games for the lawn at the Play park: basketball, frisbee, soccer and pickleball, all found under Play a game.
// They use the same asking, ending and photos as the rest of the Play park (park.js). There's never a score, a timer or a way to lose.
Object.assign(APP.icons, { hoop: 'M4 5h16v8H4zM8.500 13h7l-1 6h-5zM12 13v6', disc: 'M3 12c0-3 4-5 9-5s9 2 9 5-4 4-9 4-9-1-9-4M7 11q5-2.500 10 0', goal: 'M3 19V6h18v13M3 11h18M3 15h18M9 6v13M15 6v13', paddle: 'M9 3a6 6 0 0 1 6 6c0 4-2.500 6-5 6s-7-2-7-6a6 6 0 0 1 6-6M11 15l3.500 6M19 13.500a2 2 0 1 0 0 4a2 2 0 0 0 0-4' });
const HOOPS = { low: 'Low', high: 'High' };
const GAMES = { // title, picture, how it feels
  hoop: ['Basketball', 'hoop', 'Take turns shooting. There’s no score.'], disc: ['Frisbee', 'disc', 'A soft disc, back and forth.'],
  soccer: ['Soccer', 'goal', 'Pass it, or shoot at a small goal.'], pickle: ['Pickleball', 'paddle', 'Tap a light ball over a low net.']
};
const ALLGAMES = { ...GAMES, catch: ['Play catch', 'ball', 'Gentle. There’s no score.'], kick: ['Kick a ball', 'ball', 'Gentle. There’s no score.'] };
Object.assign(PLAYS, {
  hoop: ['basketball', 'Would you like to play basketball with me', 'play basketball', 'played basketball'], disc: ['frisbee', 'Would you like to throw a frisbee with me', 'throw a frisbee', 'threw a frisbee'],
  soccer: ['soccer', 'Would you like to play soccer with me', 'play soccer', 'played soccer'], pickle: ['pickleball', 'Would you like to play pickleball with me', 'play pickleball', 'played pickleball']
});
const isGame = k => typeof k === 'string' && Object.hasOwn(GAMES, k), PLAYING = { hoop: 'Playing basketball', disc: 'Playing frisbee', soccer: 'Playing soccer', pickle: 'Playing pickleball', catch: 'Playing ball', kick: 'Playing ball' };

/* ---------- Choosing a game, at the park or from a friend's page ---------- */
function gameList() { onClose = null; open('Play a game', `<p>All of these are for fun. Nobody keeps score, and a ball that gets away always comes back.</p>${Object.entries(ALLGAMES).map(([k, g]) => row(g[1], g[0], `playask" data-k="${k}`)).join('')}`, 'Back to the park'); at('play5'); onClose = () => setTimeout(playPark); }
ACTIONS.gamelist = gameList;
ACTIONS.gamesthem = b => { const id = b.dataset.who; if (!FOLK.includes(id)) return; open('Play a game', `<p>What would you like to ask ${PEOPLE[id].name}?</p>${Object.entries(ALLGAMES).map(([k, g]) => `<button class="choice" type="button" data-do="playthem" data-who="${id}" data-k="${k}"><b>${g[0]}</b><small>${g[2]}</small></button>`).join('')}`, 'Back'); at('together'); onClose = () => setTimeout(() => ACTIONS.together({ dataset: { who: id } })); };

/* ---------- Drawing it ---------- */
const hoopBall = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2853f"/><path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}M${x - r * .7} ${y - r * .7}q${r * .7} ${r * .7} 0 ${r * 1.4}M${x + r * .7} ${y - r * .7}q-${r * .7} ${r * .7} 0 ${r * 1.4}" fill="none" stroke="#7a4526" stroke-width="1.800"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#7a4526" stroke-width="2"/>`;
const discArt = (x, y) => `<ellipse cx="${x}" cy="${y + 2}" rx="21" ry="7.500" fill="#3f7fae"/><ellipse cx="${x}" cy="${y - 1}" rx="21" ry="7" fill="#7cc0ee"/><ellipse cx="${x}" cy="${y - 1}" rx="12" ry="3.600" fill="none" stroke="#fff" stroke-width="2"/>`;
const soccerBall = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#4d5a5c" stroke-width="2"/><path d="M${x} ${y - 5}l5 3.600-2 5.800h-6l-2-5.800z" fill="#4d5a5c"/><path d="M${x} ${y - 5}v-7M${x + 5} ${y - 1.4}l6.500-2.500M${x + 3} ${y + 4.4}l4 5.600M${x - 3} ${y + 4.4}l-4 5.600M${x - 5} ${y - 1.4}l-6.500-2.500" stroke="#4d5a5c" stroke-width="1.800"/>`;
const pickleBall = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#f4d94a" stroke="#a88a1c" stroke-width="1.800"/><g fill="#a88a1c"><circle cx="${x - 3.5}" cy="${y - 3}" r="1.500"/><circle cx="${x + 3}" cy="${y - 3.5}" r="1.500"/><circle cx="${x}" cy="${y + 1}" r="1.500"/><circle cx="${x - 4}" cy="${y + 4}" r="1.300"/><circle cx="${x + 4}" cy="${y + 3.5}" r="1.300"/></g>`;
const paddleArt = (x, y, turn, c) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M-3.500-6h7v16q0 4-3.500 4t-3.500-4z" fill="#6d5338"/><rect x="-13" y="-39" width="26" height="34" rx="11" fill="${c}" stroke="#fff8e6" stroke-width="2.500"/></g>`;
const RIM = { low: 118, high: 66 }, rimNow = () => RIM[st.set.hoop] || RIM.low;
const standArt = y => `<path d="M330 ${y - 10}V236" stroke="#6d7a72" stroke-width="9" stroke-linecap="round"/><path d="M306 240h46" stroke="#4d5a5c" stroke-width="11" stroke-linecap="round"/><rect x="312" y="${y - 44}" width="12" height="58" rx="4" fill="#fffaf0" stroke="#5d9fd6" stroke-width="3"/>`;
const netArt = y => `<path d="M262 ${y}l7 30h22l7-30M273 ${y}l5 30M286 ${y}l-4 30M265 ${y + 13}h30" fill="none" stroke="#fffaf0" stroke-width="2.500"/><path d="M258 ${y}h54" stroke="#d9573f" stroke-width="6" stroke-linecap="round"/>`;
const goalArt = `<path d="M272 236V152h76v84" fill="#fff" fill-opacity=".25"/><path d="M272 172h76M272 192h76M272 212h76M291 152v84M310 152v84M329 152v84" stroke="#fffaf0" stroke-width="2"/><path d="M272 238V152h76v86" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const courtNet = '<path d="M180 190v52" stroke="#4d5a5c" stroke-width="6" stroke-linecap="round"/><path d="M172 196l16-6v40l-16 10z" fill="#fffaf0" opacity=".85"/><path d="M172 206l16-6M172 217l16-6M172 228l16-6M177 194v43M183 192v41" stroke="#8a948f" stroke-width="1.500"/><path d="M171 196l18-7" stroke="#d9577a" stroke-width="5" stroke-linecap="round"/>';
const wallArt = '<path d="M262 108h70v132h-70z" fill="#c98d55"/><path d="M270 116h54v104h-54z" fill="#9cc9f0"/><path d="M270 190h54" stroke="#fffaf0" stroke-width="5"/><path d="M266 240v14M328 240v14" stroke="#6d5338" stroke-width="8" stroke-linecap="round"/>';
const coneArt = x => `<path d="M${x - 11} 238l8-30q3-5 6 0l8 30z" fill="#e2853f"/><path d="M${x - 7} 224h14" stroke="#fffaf0" stroke-width="5"/><path d="M${x - 16} 239h32" stroke="#b9622a" stroke-width="5" stroke-linecap="round"/>`;
// What's lying on the grass in a photo of each game
const gameThing = (k, two) => { const x = two ? 180 : 262; return k === 'hoop' ? hoopBall(x, 236, 15) : k === 'disc' ? discArt(x, 238) : k === 'soccer' ? soccerBall(x, 236, 15) : k === 'pickle' ? `${paddleArt(x - 14, 238, 62, '#d9577a')}${pickleBall(x + 34, 242)}` : ballArt5(x, 238, 15); };
// Where the ball is when it's mine, and where it goes. Each way there is a list of places it passes through.
function gamePath() {
  const d = play5, r = rimNow(), mine = { hoop: [92, 186], disc: [110, 188], soccer: [96, 234], pickle: [112, 158] }[d.k], pal = !!d.id;
  if (d.k === 'hoop') return { mine, there: d.miss ? [226, 226] : [280, 224], via: d.miss ? [[190, r - 48], [262, r - 10]] : [[190, r - 52], [280, r - 12], [280, r + 30]], back: pal ? [[172, 186], [226, r - 46], [280, r - 8], [280, 224]] : [] };
  if (d.k === 'disc') return { mine, there: pal ? [246, 188] : [286, 238], via: [[178, 150]], back: [[178, 156]] };
  if (d.k === 'soccer') return d.shot ? { mine, there: [310, 226], via: [], back: [] } : { mine, there: pal ? [186, 234] : [216, 234], via: pal ? [] : [[156, 246]], back: pal ? [] : [[156, 224]] };
  return { mine, there: pal ? [240, 158] : [262, 176], via: [[180, 132]], back: [[180, 134]] };
}
function gameScene() {
  const d = play5, P = OUT[st.set.theme], y = 116, s = 1.1, p = gamePath(), [bx, by] = d.step ? p.there : p.mine, r = rimNow(), side = { hoop: 98, disc: 236, soccer: 152, pickle: 232 }[d.k], me = { hoop: 14, disc: 36, soccer: 20, pickle: 32 }[d.k];
  const pal = d.id ? stand4(person4(d.id).look, side, y, s, { happy: 1 }) : '', ball = d.k === 'hoop' ? hoopBall(bx, by) : d.k === 'disc' ? discArt(bx, by) : d.k === 'soccer' ? soccerBall(bx, by) : pickleBall(bx, by), spot = `<g class="ball5">${ball}</g>`;
  const things = d.k === 'hoop' ? standArt(r) : d.k === 'soccer' ? goalArt + (d.id ? '' : coneArt(156)) : d.k === 'pickle' ? (d.id ? '' : wallArt) + courtNet : d.id ? '' : '<ellipse cx="286" cy="240" rx="42" ry="10" fill="#fffaf0" opacity=".6"/><ellipse cx="286" cy="240" rx="24" ry="5.500" fill="#f5a9c6"/>';
  const front = d.k === 'hoop' ? netArt(r) : d.k === 'pickle' ? paddleArt(110, 196, 18, '#d9577a') + (d.id ? paddleArt(242, 196, -18, '#3f7fae') : '') : '';
  return framed(`${outside4()}<path d="M0 196h360v74H0z" fill="${P.grass}"/><ellipse cx="180" cy="246" rx="178" ry="22" fill="${P.grass2}"/>${things}${stand4(st.look, me, y, s, { happy: 1 })}${pal}${front}${spot}`);
}
// The ball really goes there. Gentle movement fades it in, and still just shows it.
function sendBall(from, via, to, ms = 1000) {
  const g = $('.ball5', sheet); if (!g || still()) return; if (st.set.motion === 'gentle') { g.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 900 }); return; }
  g.animate([from, ...via, to].map(p => ({ transform: `translate(${p[0] - to[0]}px,${p[1] - to[1]}px)` })), { duration: ms, easing: 'linear' });
}

/* ---------- The words ---------- */
const GAMESAID = { // the first thing said, sending it, and getting it back
  hoop: ['The ball is soft and light. Shoot from anywhere you like.', ['In it goes. Swish.', 'It rolls all around the rim, and drops in.', 'Straight through.'], ['The ball bounces back to you, slow and easy.', 'You’ve got it again.', 'Back in your hands.']],
  disc: ['The frisbee is soft foam, and easy to hold.', ['Off it floats.', 'It wobbles, and then it glides.', 'A long, slow one.'], ['It drifts right to you.', 'You’ve got it.', 'It lands softly, close by. That counts.']],
  soccer: ['The ball is light, and the goal is small and close.', ['Off it rolls.', 'A nice, slow one.', 'Right where you meant it. More or less.'], ['It stops right beside you.', 'You’ve got it.', 'It rolls up, and waits.']],
  pickle: ['The paddle is light, and the net is low. The ball can bounce as often as it likes.', ['Tap. Over the net it goes.', 'Up, and gently over.', 'It just clears the net.'], ['Back it comes, nice and high.', 'Bounce, bounce, and it’s yours.', 'It floats back over.']]
};
const HOOPMISS = ['It bounces off the rim. That’s a good sound, though.', 'Nearly. It rolls away over the grass.'], INGOAL = ['Into the net it goes.', 'It rolls over the line, in no hurry at all.', 'In. The net gives a little wave.'], FROMCHAIR = { hoop: 'There’s room to turn all around the hoop.', disc: 'The lawn is firm, and easy to roll on.', soccer: 'Use a hand or your footrest, whichever you like.', pickle: 'There’s plenty of room to turn.' }, NICE5 = ['Nice one.', 'Ooh, I liked that one.', 'This is fun.', 'Good one. Again?'];
function gameWords() {
  const d = play5, n = d.id ? esc(person4(d.id).name) : '', S = GAMESAID[d.k], i = Math.floor(d.n / 2) % 3; if (!d.n) return S[0] + (inChair() ? ' ' + FROMCHAIR[d.k] : '');
  const send = d.k === 'hoop' && d.miss ? HOOPMISS[i % 2] : d.shot ? INGOAL[i] : S[1][i]; if (d.step) return `${send}${d.k === 'hoop' || d.shot ? '' : n ? { disc: ` ${n} catches it.`, soccer: ` ${n} stops it.`, pickle: ` ${n} is ready.` }[d.k] : { disc: ' It lands in the ring.', soccer: ' It goes around the cone.', pickle: ' It taps the soft wall.' }[d.k]}`;
  const again = d.k === 'hoop' && n ? `${n} shoots, and ${d.n % 3 ? 'it goes in' : 'it bounces off. Nobody minds'}. The ball comes back to you.` : d.shot ? n ? `${n} rolls it back to you.` : 'You get the ball from the net.' : d.k === 'disc' && !n ? ['You pick it up, and have a look at the clouds.', 'You go and get it. No rush.', 'It was lying right there, waiting for you.'][i] : S[2][i]; return st.set.pace.steps === 'one' ? `${send} ${again}` : again;
}
function gameButtons() {
  const d = play5, n = d.id ? esc(person4(d.id).name) : '', one = st.set.pace.steps === 'one', b = (t, x = '') => `<button class="btn main big" type="button" data-do="gamenext" ${x}>${t}</button>`;
  if (d.step) return b(d.k === 'hoop' ? n ? `${n}’s turn` : 'Get the ball' : d.shot ? 'Get the ball back' : d.k === 'disc' ? n ? 'Catch it' : 'Go and get it' : d.k === 'soccer' ? 'Stop the ball' : 'Let it come back');
  if (d.k === 'soccer') return b(n ? one ? 'Pass it there and back' : 'Pass it' : 'Go around the cone', 'data-k="pass"') + b('Shoot at the goal', 'data-k="shot"');
  return b(d.k === 'hoop' ? one && n ? 'Take a turn each' : 'Shoot' : d.k === 'disc' ? one ? 'Throw it there and back' : 'Throw it' : one ? 'Tap it there and back' : 'Tap it over');
}
function drawGame(move) {
  const d = play5, n = d.id ? esc(person4(d.id).name) : '', hi = d.hi ? words4(d.id, d.hi) : ''; onClose = null;
  open(GAMES[d.k][0], `${gameScene()}${hi ? bubble(`${n}: ${hi}`) : ''}<p role="status">${gameWords()}</p>${gameButtons()}${d.k === 'hoop' ? pick('hoop5', HOOPS, st.set.hoop, 'Hoop') : ''}${snapPlay()}`, d.did ? 'That was nice' : 'I’m ready to go'); at('play5'); playEnd(); d.hi = '';
  if (move) { const p = gamePath(); d.step ? sendBall(p.mine, p.via, p.there, d.k === 'hoop' || d.k === 'disc' ? 1300 : 1000) : st.set.pace.steps === 'one' ? sendBall(p.mine, [...p.via, p.there, ...p.back], p.mine, 2200) : sendBall(p.there, p.back, p.mine, p.back.length > 2 ? 1900 : 1100); }
}
ACTIONS.gamenext = b => {
  const d = play5; if (!d || !isGame(d.k)) return; const one = st.set.pace.steps === 'one', k = b?.dataset?.k;
  if (!d.step) { d.sent = (d.sent || 0) + 1; d.shot = d.k === 'soccer' && k === 'shot'; d.miss = d.k === 'hoop' && d.sent % 4 === 3; } d.n += one ? 2 : 1; if (!one) d.step = 1 - d.step; d.did = true;
  if (d.id && d.n % 6 === 0) d.hi = NICE5[(d.n / 6 - 1) % NICE5.length];
  if (d.k === 'pickle') { if (st.set.sound && ac) note(out.taps, 210, ac.currentTime, .16, .13); } else sfx('tap'); // a soft, low tap for the paddle
  const was = k; drawGame(true); ($(`[data-do=gamenext]${was ? `[data-k=${was === 'shot' ? 'shot' : 'pass'}]` : ''}`, sheet) || $('[data-do=gamenext]', sheet))?.focus({ preventScroll: true });
};
function gameChange(n, el) { if (n !== 'hoop5') return false; if (Object.hasOwn(HOOPS, el.value)) { st.set.hoop = el.value; save(); sfx('tap'); if (play5?.k === 'hoop') { keepSpot(() => drawGame()); $(`[name=hoop5][value=${el.value}]`, sheet)?.focus({ preventScroll: true }); } } return true; }
