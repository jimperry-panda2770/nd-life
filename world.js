// The street you walk around in, drawn with Phaser. Screens and buttons are ordinary web page parts in game.js.
const CELL = 20, GW = W / CELL, GH = H / CELL;
const TREES = [[70, 520, 0], [350, 540, 1], [330, 760, 0], [40, 760, 1], [50, 960, 0], [330, 985, 1], [560, 60, 0], [860, 60, 1], [860, 300, 0], [560, 500, 1], [860, 500, 0], [555, 700, 1], [560, 990, 0], [40, 1430, 1], [330, 1470, 0], [570, 1470, 1], [850, 1420, 0], [130, 1520, 0], [740, 1530, 0]];
const LAMPS = [[382, 330], [518, 640], [382, 1000], [518, 1230]];
const BLOCKS = [[22, 110, 332, 330], [30, 0, 170, 110], [112, 560, 156, 246], [56, 1040, 268, 252], [576, 1040, 268, 252], [586, 540, 248, 262], [746, 832, 136, 136], [592, 88, 244, 150], [694, 318, 112, 44], [572, 380, 116, 36], ...TREES.map(t => [t[0] - 14, t[1] - 16, 28, 20]), ...LAMPS.map(l => [l[0] - 10, l[1] - 12, 20, 14])];
const BLOCKED = new Uint8Array(GW * GH);
for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const cx = x * CELL + 10, cy = y * CELL + 10; if (x < 1 || y < 1 || x > GW - 2 || y > GH - 2 || BLOCKS.some(b => cx > b[0] - 8 && cx < b[0] + b[2] + 8 && cy > b[1] - 4 && cy < b[1] + b[3] + 8)) BLOCKED[y * GW + x] = 1; }
const free = (x, y) => { const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL); return cx >= 0 && cy >= 0 && cx < GW && cy < GH && !BLOCKED[cy * GW + cx]; };
const clear = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6); for (let i = 1; i < n; i++) if (!free(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
function nearest(x, y) { if (free(x, y)) return [x, y]; for (let r = 1; r < 30; r++) { let best = null, bd = 1e9; for (let i = -r; i <= r; i++) for (const [dx, dy] of [[i, -r], [i, r], [-r, i], [r, i]]) { const px = Math.floor(x / CELL + dx) * CELL + 10, py = Math.floor(y / CELL + dy) * CELL + 10, d = Math.hypot(px - x, py - y); if (d < bd && free(px, py)) { bd = d; best = [px, py]; } } if (best) return best; } return [450, 860]; }
function route(from, to) { // a short, direct walk around whatever is in the way
  const a = nearest(...from), b = nearest(...to); if (clear(a, b)) return [b];
  const at = p => Math.floor(p[1] / CELL) * GW + Math.floor(p[0] / CELL), S = at(a), T = at(b), cost = new Float32Array(GW * GH).fill(1e9), prev = new Int32Array(GW * GH).fill(-1), heap = [[0, S]]; cost[S] = 0;
  const h = i => Math.hypot(i % GW - T % GW, Math.floor(i / GW) - Math.floor(T / GW));
  while (heap.length) {
    let m = 0; for (let i = 1; i < heap.length; i++) if (heap[i][0] < heap[m][0]) m = i; const c = heap.splice(m, 1)[0][1]; if (c === T) break; const x = c % GW, y = Math.floor(c / GW);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const n = ny * GW + nx; if (BLOCKED[n] || (dx && dy && (BLOCKED[y * GW + nx] || BLOCKED[ny * GW + x]))) continue; const k = cost[c] + (dx && dy ? 1.414 : 1); if (k < cost[n]) { cost[n] = k; prev[n] = c; heap.push([k + h(n), n]); } }
  }
  if (prev[T] < 0) return []; const cells = []; for (let i = T; i >= 0 && i !== S; i = prev[i]) cells.unshift([i % GW * CELL + 10, Math.floor(i / GW) * CELL + 10]); cells[cells.length - 1] = b;
  const out = []; let cur = a, i = 0; while (i < cells.length) { let j = cells.length - 1; while (j > i && !clear(cur, cells[j])) j--; out.push(cur = cells[j]); i = j + 1; } return out;
}
// Where each person likes to be: spots they visit, and whether they go indoors at their own door.
const ROUTINE = {
  odell: { spots: [[250, 470], [365, 300], [430, 560]], inside: 0 }, wren: { spots: [[250, 850], [420, 760], [420, 960]], inside: 1 }, roz: { spots: [[250, 1340], [430, 1220]], inside: 1 },
  teo: { spots: [[640, 1340], [470, 1420]], inside: 1 }, june: { spots: [[660, 440], [740, 430], [850, 400], [470, 420]], inside: 0 }, helper: { spots: [[650, 860], [600, 850]], inside: 0 }
};
const raster = (s, w, h, k) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); ok(c); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace(/viewBox="0 0 (\S+) (\S+)"/, `$& width="${w * k}" height="${h * k}"`)); });
const calm = () => st.set.motion !== 'full' || matchMedia('(prefers-reduced-motion:reduce)').matches, still = () => st.set.motion === 'still';
let game = null, town = null, townReady = null, DPR = 1;

class Town extends Phaser.Scene {
  constructor() { super('town'); }
  create() {
    town = this; this.people = {}; this.marks = []; const P = OUT[st.set.theme];
    this.add.image(0, 0, 'ground').setOrigin(0).setDisplaySize(W, H).setDepth(-10);
    const put = (key, x, y, w, h, depth) => this.add.image(x, y, key).setOrigin(0).setDisplaySize(w, h).setDepth(depth);
    put('shed', 40, 6, 150, 116, 110); put('mill', 60, 530, 260, 290, 800); this.sails = this.add.image(190, 612, 'sails').setDisplaySize(190, 190).setDepth(801);
    put('bakery', 40, 1020, 300, 280, 1290); put('market', 560, 1020, 300, 280, 1290); put('home', 565, 526, 290, 280, 798);
    put('bench', 690, 300, 120, 70, 356); put('swing', 560, 270, 140, 150, 412); LAMPS.forEach(l => put('lamp', l[0] - 25, l[1] - 114, 50, 120, l[1]));
    TREES.forEach(t => put('tree' + t[2], t[0] - 55, t[1] - 128, 110, 140, t[1]));
    this.plots = Array.from({ length: 6 }, (_, i) => put('plot-empty', 46 + (i % 3) * 96, 166 + Math.floor(i / 3) * 124, 88, 112, 1));
    this.beds = [[760, 846], [816, 846], [760, 902], [816, 902]].map(p => put('bed-empty-', p[0], p[1], 52, 52, 1));
    const D = { mat: [682, 800, 2], lantern: [640, 770, 815], planter: [736, 772, 816], birdbath: [560, 850, 902], owl: [640, 900, 952], lights: [650, 606, 799], flag: [530, 780, 838], bell: [776, 676, 799] };
    this.decor = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, put('decor-' + k, v[0], v[1], k === 'lights' ? 120 : 56, k === 'lights' ? 90 : 56, v[2])]));
    this.labels = Object.entries({ farm: [190, 452], mill: [190, 548], bakery: [190, 1000], market: [710, 1000], home: [710, 520], park: [714, 74] }).map(([k, p]) => this.add.text(p[0], p[1], PLACES[k].name, this.type(21)).setOrigin(.5).setDepth(2000).setPadding(10, 5, 10, 5).setResolution(DPR * 1.3));
    for (const id of ['june', 'odell', 'wren', 'roz', 'teo', 'helper']) this.join(id);
    this.me = this.body('me', ...st.pos); this.me.speed = 155;
    this.dot = this.add.ellipse(0, 0, 34, 18, 0xffffff, .75).setDepth(0).setVisible(false);
    this.cameras.main.setBounds(0, 0, W, H); this.fitView(); this.cameras.main.centerOn(this.me.x, this.me.y); this.dress(); this.style();
  }
  type(size) { const cs = getComputedStyle(document.documentElement); return { fontFamily: cs.getPropertyValue('--font').trim() + ', sans-serif', fontStyle: '600', fontSize: size * ({ normal: 1, large: 1.12, xl: 1.24, xxl: 1.36 }[st.set.text]) + 'px', color: cs.getPropertyValue('--ink').trim(), backgroundColor: cs.getPropertyValue('--deep').trim() }; }
  style() { [...this.labels, ...Object.values(this.people).map(p => p.tag)].forEach((l, i) => l.setStyle(this.type(i < this.labels.length ? 21 : 17))); this.sails.setAngle(0); }
  body(key, x, y) { const b = { key, x, y, path: [], speed: 105, step: 0, face: 'front', pose: 0, wait: 0 }; b.pic = this.add.image(x, y, key + '-front0').setOrigin(.5, .945).setDisplaySize(72, 117); return b; }
  join(id) { const r = ROUTINE[id], b = this.body(id, ...r.spots[0]); b.id = id; b.i = 0; b.wait = 8000 + Math.random() * 16000; b.inn = !!r.inside; b.tag = this.add.text(0, 0, id === 'helper' ? st.helper.name : PEOPLE[id].name, this.type(17)).setOrigin(.5).setDepth(1999).setPadding(7, 3, 7, 3).setResolution(DPR * 1.3); if (b.inn) { [b.x, b.y] = PLACES[Object.keys(PLACES).find(k => PLACES[k].who === id)].spot; b.y -= 14; } this.people[id] = b; }
  fitView() { const c = this.cameras.main, w = innerWidth, h = innerHeight; c.setSize(w * DPR, h * DPR); c.setZoom(Math.max(w / W, h / H, Math.min(w / 400, h / 660)) * DPR); }
  dress() { // show the farm, garden and front step as they are now
    this.plots.forEach((p, i) => p.setTexture('plot-' + stage(st.plots[i], GROW)).setDisplaySize(88, 112)); this.beds.forEach((p, i) => { const s = stage(st.beds[i], GROW); p.setTexture(s === 'ripe' ? 'bed-ripe-' + st.beds[i].k : `bed-${s === 'dug' ? 'empty' : s}-`).setDisplaySize(52, 52); });
    for (const k in this.decor) this.decor[k].setVisible(!!st.out[k]);
  }
  walk(b, to, then) { b.path = route([b.x, b.y], to); b.then = then || null; if (!b.path.length && then) { b.then = null; then(); } }
  go(x, y, then) { const t = nearest(x, y); stand(); this.me.aim = null; this.walk(this.me, t, then); this.dot.setPosition(...t).setVisible(true); }
  jump(x, y) { stand(); Object.assign(this.me, { x, y, path: [], then: null }); st.pos = [x, y]; const h = this.people.helper; if (st.company) { [h.x, h.y] = nearest(x + 50, y + 16); h.path = []; } this.dot.setVisible(false); this.place(this.me, 0); this.cameras.main.centerOn(x, y); }
  meet(id) { const b = this.people[id]; b.path = []; b.wait = 30000; const side = this.me.x < b.x ? -52 : 52; this.go(b.x + side, b.y + 6, () => { b.face = 'front'; talk(id); }); }
  place(b, dt) {
    let vx = 0, vy = 0; if (b.path.length) { const t = b.path[0], dx = t[0] - b.x, dy = t[1] - b.y, d = Math.hypot(dx, dy), m = b.speed * dt / 1000; if (d <= m || d < 1) { [b.x, b.y] = t; b.path.shift(); if (!b.path.length) { const f = b.then; b.then = null; f?.(); } } else { vx = dx / d; vy = dy / d; b.x += vx * m; b.y += vy * m; } }
    const moving = vx || vy || b.push; b.push = 0; if (moving) { b.step += dt; if (Math.abs(vy) > .5) b.face = vy < 0 ? 'back' : 'front'; else if (vx) b.face = 'front'; } else b.step = 0;
    const f = b.sit ? 'frontS' : b.face + (moving && !still() ? [1, 0, 2, 0][Math.floor(b.step / 150) % 4] : 0); if (b.tex !== f) { b.tex = f; b.pic.setTexture(b.key + '-' + f).setDisplaySize(72, 117); }
    b.pic.setPosition(b.x, b.y + (b.lift || 0)).setDepth(b.y + (b.sit ? 400 : 0)); if (vx) b.pic.setFlipX(vx < -.2); return moving;
  }
  update(t, dt) {
    dt = Math.min(dt, 60); const me = this.me, v = keysNow();
    if (v[0] || v[1]) { if (me.sit) stand(); me.path = []; me.then = null; this.dot.setVisible(false); const m = me.speed * dt / 1000, nx = me.x + v[0] * m, ny = me.y + v[1] * m; if (free(nx, me.y)) me.x = nx; if (free(me.x, ny)) me.y = ny; me.push = 1; me.face = v[1] < -.5 ? 'back' : 'front'; if (v[0]) me.pic.setFlipX(v[0] < -.2); }
    this.place(me, dt); if (!me.path.length) this.dot.setVisible(false); st.pos = [Math.round(me.x), Math.round(me.y)];
    if (me.swing && !still()) { me.lift = Math.sin(t / 700) * -6 - 6; me.pic.setAngle(Math.sin(t / 700) * (calm() ? 3 : 7)); } else me.pic.setAngle(0);
    for (const id in this.people) {
      const b = this.people[id], r = ROUTINE[id], quiet = st.set.people === 'few';
      if (id === 'helper' && st.company) { if (Math.hypot(b.x - me.x, b.y - me.y) > 95 && (!b.path.length || Math.hypot(b.path.at(-1)[0] - me.x, b.path.at(-1)[1] - me.y) > 110)) { b.speed = 165; this.walk(b, [me.x + (b.x < me.x ? -56 : 56), me.y + 12]); } }
      else if (!b.path.length && (b.wait -= dt) < 0) {
        b.speed = 90; b.wait = 26000 + Math.random() * 26000;
        if (quiet) { if (r.inside && !b.inn) this.walk(b, PLACES[id2place(id)].spot, () => { b.inn = true; }); }
        else if (r.inside && !b.inn && Math.random() < .6) this.walk(b, PLACES[id2place(id)].spot, () => { b.inn = true; b.wait = 45000; });
        else { b.inn = false; b.i = (b.i + 1) % r.spots.length; this.walk(b, r.spots[b.i]); }
      }
      this.place(b, dt); b.pic.setVisible(!b.inn); b.tag.setVisible(!b.inn).setPosition(b.x, b.y - 124);
    }
    if (!still()) this.sails.angle += dt * (calm() ? .006 : .015);
    const c = this.cameras.main, k = still() ? 1 : Math.min(1, dt * .006), tx = me.x - c.width / 2, ty = me.y - 30 - c.height / 2; c.scrollX += (tx - c.scrollX) * k; c.scrollY += (ty - c.scrollY) * k;
  }
  tap(px, py) {
    const p = this.cameras.main.getWorldPoint(px * DPR, py * DPR), x = p.x, y = p.y, inn = (r) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3];
    if (this.me.sit) { stand(); return; }
    for (const id in this.people) { const b = this.people[id]; if (!b.inn && Math.abs(x - b.x) < 34 && y > b.y - 118 && y < b.y + 10) return this.meet(id); }
    if (inn([690, 296, 120, 74])) return this.go(750, 380, () => sit('bench')); if (inn([560, 268, 140, 150])) return this.go(630, 432, () => sit('swing')); if (inn([746, 832, 136, 136])) return this.go(730, 900, garden);
    for (const [k, r] of Object.entries({ farm: [22, 6, 332, 430], mill: [70, 520, 240, 290], bakery: [40, 1020, 300, 275], market: [560, 1020, 300, 275], home: [565, 526, 290, 280], park: [596, 60, 244, 180] })) if (inn(r)) return this.go(...PLACES[k].spot, () => visit(k));
    this.go(x, y);
  }
}
const id2place = id => Object.keys(PLACES).find(k => PLACES[k].who === id);

async function figure(set, key, look) {
  const jobs = []; for (const back of [false, true]) for (const step of [0, 1, 2]) jobs.push([key + (back ? '-back' : '-front') + step, person(look, { back, step })]); jobs.push([key + '-frontS', person(look, { sit: true })]);
  for (const [k, s] of jobs) set[k] = await raster(s, 80, 130, 2);
}
async function pictures() {
  const P = OUT[st.set.theme], set = {}, add = async (k, s, w, h, r = 2) => { set[k] = await raster(s, w, h, r); };
  await add('ground', ground(P), W, H, 1.7); for (const [k, w, h] of [['shed', 150, 116], ['mill', 260, 290], ['bakery', 300, 280], ['market', 300, 280], ['home', 290, 280], ['bench', 120, 70], ['swing', 140, 150], ['lamp', 50, 120], ['sails', 200, 200]]) await add(k, BUILD[k](P), w, h);
  await add('tree0', tree(P, 0), 110, 140); await add('tree1', tree(P, 1), 110, 140);
  for (const s of ['empty', 'dug', 'seeded', 'growing', 'ripe']) await add('plot-' + s, plot(s), 90, 110); for (const s of ['empty', 'seeded', 'growing']) await add(`bed-${s}-`, bed(s), 100, 100, 1.5); for (const k in CROPS) await add('bed-ripe-' + k, bed('ripe', k), 100, 100, 1.5);
  for (const k in DECOR) await add('decor-' + k, decor(k, st.flag), 100, 100, 1.5);
  await figure(set, 'me', st.look); await figure(set, 'helper', st.helper.look); for (const id in PEOPLE) await figure(set, id, PEOPLE[id].look); return set;
}
const load = set => { for (const k in set) { if (game.textures.exists(k)) game.textures.remove(k); game.textures.addCanvas(k, set[k]); } };
async function startTown() {
  DPR = Math.min(2, devicePixelRatio || 1); const set = await pictures(); await document.fonts.ready;
  await new Promise(ok => { game = new Phaser.Game({ type: Phaser.AUTO, parent: 'world', width: innerWidth * DPR, height: innerHeight * DPR, backgroundColor: OUT[st.set.theme].grass, scale: { mode: Phaser.Scale.NONE }, banner: false, audio: { noAudio: true }, input: { mouse: false, touch: false, keyboard: false, gamepad: false }, callbacks: { postBoot: g => { load(set); g.scene.add('town', Town, true); ok(); } } }); });
  const fit = () => { game.scale.resize(innerWidth * DPR, innerHeight * DPR); game.canvas.style.cssText = 'width:100%;height:100%;display:block'; town?.cameras && town.fitView(); }; fit(); addEventListener('resize', fit);
  const c = game.canvas; let down = null; c.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; }); c.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 24) { sfx('tap'); town.tap(e.clientX, e.clientY); } down = null; });
}
let painting = Promise.resolve(); // redraw after a change of colors, clothes or front step
const repaint = only => painting = painting.then(async () => { if (!town) return; const set = {}; if (only === 'me') await figure(set, 'me', st.look); else if (only === 'helper') await figure(set, 'helper', st.helper.look); else if (only === 'flag') set['decor-flag'] = await raster(decor('flag', st.flag), 100, 100, 1.5); else Object.assign(set, await pictures());
  if (only) { const wasP = town.me, b = only === 'helper' ? town.people.helper : wasP; if (only !== 'flag') { b.pic.setVisible(false); load(set); b.tex = null; b.pic.setTexture(b.key + '-front0').setVisible(true); if (b.tag) b.tag.setText(st.helper.name); } else { const f = town.decor.flag; load(set); f.setTexture('decor-flag'); } }
  else { game.scene.stop('town'); load(set); game.scene.start('town'); } }).catch(e => console.error(e));
const rest = on => { if (!game?.loop) return; if (on) game.loop.sleep(); else if (!document.hidden) game.loop.wake(); };

/* ---------- Keys and the optional joystick ---------- */
const keys = new Set(); let stick = [0, 0];
const ARROW = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', e => { if (ARROW[e.key] && !sheet.open && !$('#ask').open && !e.target.closest('input,textarea,select')) { keys.add(e.key); e.preventDefault(); } }); addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => keys.clear());
function keysNow() { let x = stick[0], y = stick[1]; for (const k of keys) { x += ARROW[k][0]; y += ARROW[k][1]; } const d = Math.hypot(x, y); return d > 1 ? [x / d, y / d] : [x, y]; }
