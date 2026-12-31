// The street you walk around in, drawn with Phaser. Screens and buttons are ordinary web page parts in game.js.
const CELL = 20, GW = W / CELL, GH = H / CELL;
const TREES = [[70, 520, 0], [350, 540, 1], [330, 760, 0], [40, 760, 1], [50, 960, 0], [330, 985, 1], [560, 60, 0], [860, 60, 1], [860, 300, 0], [845, 1560, 1], [860, 500, 0], [555, 700, 1], [560, 990, 0], [40, 1430, 1], [570, 1470, 1], [850, 1420, 0], [560, 1840, 0], [860, 1660, 1], [850, 1880, 0], [340, 1900, 1], [50, 1900, 0], [600, 1580, 0], [740, 1530, 0], [60, 2090, 1], [330, 2070, 0], [560, 1960, 1], [860, 2350, 0], [50, 2360, 0], [560, 2370, 1], [336, 2500, 0], [860, 2760, 1], [40, 2640, 0], [560, 2830, 1], [340, 2860, 0], [700, 2860, 0], [90, 3010, 1], [300, 2990, 0], [200, 3130, 0], [60, 3250, 1], [330, 3280, 1], [150, 3370, 0], [850, 3380, 0]];
const LAMPS = [[382, 330], [518, 640], [382, 1000], [518, 1230], [382, 1560], [518, 1700], [382, 1950], [518, 2180], [382, 2440], [518, 2620], [382, 2790], [518, 2950], [382, 3130], [518, 3385], [518, 3540], [380, 3700]];
const BLOCKS = [[22, 110, 332, 330], [30, 0, 170, 110], [112, 560, 156, 246], [56, 1040, 268, 252], [56, 1510, 268, 252], [664, 1676, 132, 40], [576, 1988, 268, 252], [92, 2196, 116, 40], [250, 2192, 84, 44], [576, 1040, 268, 252], [586, 540, 248, 262], [746, 832, 136, 136], [622, 1418, 76, 20], [592, 88, 244, 150], [710, 318, 112, 44], [530, 406, 164, 36], [82, 2460, 196, 140], [566, 2580, 280, 74], [52, 2726, 78, 36], [546, 3000, 308, 252], [36, 3440, 340, 144], [674, 3540, 154, 44], [660, 3704, 196, 92], [0, 3812, 386, 160], [514, 3812, 386, 160], [0, 3850, 900, 120], ...TREES.map(t => [t[0] - 14, t[1] - 16, 28, 20]), ...LAMPS.map(l => [l[0] - 10, l[1] - 12, 20, 14])];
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
  teo: { spots: [[640, 1340], [470, 1420]], inside: 1 }, june: { spots: [[498, 476], [792, 474], [470, 400], [500, 330]], inside: 0 }, marisol: { spots: [[260, 1810], [420, 1740]], inside: 1 }, kofi: { spots: [[480, 1500], [430, 1640], [600, 1760]], inside: 1 }, bea: { spots: [[430, 1360], [470, 1560], [460, 980]], inside: 1 }, ellis: { spots: [[596, 1780], [600, 1700], [480, 2760], [700, 1580], [470, 3720]], inside: 0 }, hollis: { spots: [[640, 2300], [450, 2200], [470, 1900]], inside: 1 }, sol: { spots: [[640, 3310], [450, 3200], [470, 2960], [450, 3560]], inside: 1 }, amara: { spots: [[560, 1420], [470, 1100], [470, 600]], inside: 1 }, dez: { spots: [[430, 1900], [470, 2060], [450, 2560]], inside: 1 }, nell: { spots: [[430, 700], [430, 1080], [430, 1640], [470, 2380], [430, 3060]], inside: 0 }, helper: { spots: [[650, 860], [600, 850]], inside: 0 }, family: { spots: [[520, 860], [450, 900], [440, 760]], inside: 0 }, second: { spots: [[460, 600], [650, 450], [440, 1000]], inside: 0 }
};
const EVENING = { teo: [470, 480], roz: [560, 462], wren: [420, 470] };
const raster = (s, w, h, k) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); ok(c); }; i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace(/viewBox="0 0 (\S+) (\S+)"/, `$& width="${w * k}" height="${h * k}"`)); });
const calm = () => st.set.motion !== 'full' || matchMedia('(prefers-reduced-motion:reduce)').matches, still = () => st.set.motion === 'still';
let game = null, town = null, townReady = null, DPR = 1;

class Town extends Phaser.Scene {
  constructor() { super('town'); }
  create() {
    town = this; this.people = {}; this.pinPics = []; this.glow = []; this.tint = this.grow = this.fade = null; this.roam = false; this.z = 0; const P = OUT[st.set.theme];
    this.add.image(0, 0, 'ground').setOrigin(0).setDisplaySize(W, 1442).setDepth(-10); this.add.image(0, 1440, 'ground-2').setOrigin(0).setDisplaySize(W, H2 - 1438).setDepth(-9); this.add.image(0, H2, 'ground-3').setOrigin(0).setDisplaySize(W, H - H2).setDepth(-8);
    const put = (key, x, y, w, h, depth) => this.add.image(x, y, key).setOrigin(0).setDisplaySize(w, h).setDepth(depth);
    put('shed', 40, 6, 150, 116, 110); put('mill', 60, 530, 260, 290, 800); this.sails = this.add.image(190, 612, 'sails').setDisplaySize(190, 190).setDepth(801);
    put('bakery', 40, 1020, 300, 280, 1290); put('market', 560, 1020, 300, 280, 1290); put('home', 565, 526, 290, 280, 798); put('cafe', 40, 1490, 300, 280, 1760); put('picnic', 655, 1636, 150, 90, 1716); put('bank', 560, 1968, 300, 280, 2238); put('center', 530, 2980, 340, 280, 3250); put('board', 85, 2108, 130, 130, 2234); put('atm', 242, 2108, 100, 130, 2234);
    put('bench', 706, 300, 120, 70, 356); this.swings = put('swing', 520, 296, 184, 150, 438); for (const [x, y] of DOORSTEPS) put('ramp', x - 65, y - 6, 130, 56, 2); this.aid = this.add.image(0, 0, 'me-aid').setOrigin(.5, .945).setDisplaySize(72, 117).setVisible(false); LAMPS.forEach(l => put('lamp', l[0] - 25, l[1] - 114, 50, 120, l[1]));
    TREES.forEach(t => put('tree' + t[2], t[0] - 55, t[1] - 128, 110, 140, t[1]));
    this.trims = []; this.posts = []; trimStreet(this); this.flagTag = this.add.text(0, 0, '', this.type(16)).setOrigin(.5).setDepth(4197).setPadding(7, 3, 7, 3).setResolution(DPR * 1.3).setVisible(false);
    this.plots = Array.from({ length: 6 }, (_, i) => put('plot-empty', 46 + (i % 3) * 96, 166 + Math.floor(i / 3) * 124, 88, 112, 1));
    this.beds = [[760, 846], [816, 846], [760, 902], [816, 902]].map(p => put('bed-empty-', p[0], p[1], 52, 52, 1));
    const D = { mat: [682, 800, 2], lantern: [598, 770, 815], planter: [768, 772, 816], birdbath: [560, 850, 902], owl: [640, 900, 952], lights: [650, 606, 799], flag: [530, 780, 838], bell: [776, 676, 799] };
    this.decor = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, put('decor-' + k, v[0], v[1], k === 'lights' ? 120 : 56, k === 'lights' ? 90 : 56, v[2])]));
    this.labels = Object.entries({ farm: [190, 452], mill: [190, 548], bakery: [190, 1000], market: [710, 1000], home: [710, 520], park: [665, 74], cafe: [190, 1472], bank: [710, 1948], play: [700, 2408], center: [700, 2958], beach: [640, 3436] }).map(([k, p]) => this.add.text(p[0], p[1], PLACES[k].name, this.type(21)).setOrigin(.5).setDepth(4200).setPadding(10, 5, 10, 5).setResolution(DPR * 1.3));
    for (const id of [...Object.keys(PEOPLE), ...myGuides()]) this.join(id);
    animalsOut(this); this.me = this.body('me', ...nearest(...st.pos)); this.me.speed = 155;
    this.dot = this.add.ellipse(0, 0, 34, 18, 0xffffff, .75).setDepth(0).setVisible(false);
    this.you = this.add.text(0, 0, st.name || 'You', this.type(19)).setOrigin(.5).setDepth(4201).setPadding(8, 4, 8, 4).setResolution(DPR * 1.3); this.fitView(); this.look(this.me.x, this.me.y); this.pinUp(); this.night(); this.dress(); this.style(); this.lit(partNow(), true);
  }
  night() { // a soft color over the street, with lamps, windows and fireflies shining on top
    this.tint = this.add.rectangle(-1500, -1500, W + 3000, H + 3000, 0xffffff).setOrigin(0).setDepth(4000).setBlendMode(Phaser.BlendModes.MULTIPLY); this.glow = [];
    const g = (x, y, s, a) => { const i = this.add.image(x, y, 'glow').setDisplaySize(s, s).setDepth(4001).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD); i.full = a; this.glow.push(i); return i; };
    LAMPS.forEach(l => { g(l[0], l[1] - 88, 260, .5); g(l[0], l[1] - 88, 70, .8); }); for (const w of [[108, 1229], [272, 1229], [628, 1229], [792, 1229], [636, 729], [784, 729], [190, 695], [108, 1699], [272, 1699], [628, 2177], [792, 2177], [292, 2170], [598, 3189], [802, 3189]]) g(w[0], w[1], 100, .42);
    parkOut(this, g); beachOut(this, g); this.flies = Array.from({ length: 9 }, (_, i) => { const f = g(610 + (i * 71) % 230, 250 + (i * 47) % 190, 20, .9); f.home = [f.x, f.y, i]; return f; });
  }
  lit(part, quick) {
    if (!this.tint) return; const to = { morning: [255, 240, 222], afternoon: [255, 255, 255], evening: [248, 204, 190], night: [112, 122, 190] }[part], on = { morning: 0, afternoon: 0, evening: .7, night: 1 }[part], from = this.shade || to, was = this.shine ?? on;
    const set = k => { this.shade = to.map((v, i) => from[i] + (v - from[i]) * k); this.shine = was + (on - was) * k; this.tint.setFillStyle(Phaser.Display.Color.GetColor(...this.shade.map(Math.round)), 1).setVisible(part !== 'afternoon' || k < 1); this.glow.forEach(i => i.setAlpha(i.full * this.shine).setVisible(this.shine > 0 && !i.off5)); };
    this.fade?.stop(); if (quick || still()) return set(1); this.fade = this.tweens.addCounter({ from: 0, to: 1, duration: 1800, onUpdate: t => set(t.getValue()), onComplete: () => set(1) });
  }
  type(size) { const cs = getComputedStyle(document.documentElement), on = getComputedStyle($('#nav')); return { fontFamily: cs.getPropertyValue('--font').trim() + ', sans-serif', fontStyle: '600', fontSize: size * ({ normal: 1, large: 1.12, xl: 1.24, xxl: 1.36 }[st.set.text]) + 'px', color: on.color, backgroundColor: on.backgroundColor }; }
  style() { [...this.labels, ...Object.values(this.people).map(p => p.tag)].forEach((l, i) => l.setStyle(this.type(i < this.labels.length ? 21 : 17))); this.you.setStyle(this.type(19)).setText(st.name || 'You'); this.flagTag.setStyle(this.type(16)); this.zoomed(); this.sails.setAngle(0); }
  swingAs(stay) { this.swings.setTexture(stay ? 'swing-space' : 'swing').setDisplaySize(184, 150); }
  park(at) { const on = at && st.look.aid !== 'none' && !!st.look.aid; this.aid.setVisible(!!on); if (on) this.aid.setTexture('me-aid').setDisplaySize(72, 117).setPosition(...at).setDepth(at[1]); } // what waits beside the seat
  body(key, x, y) { const b = { key, x, y, path: [], speed: 105, step: 0, face: 'front', pose: 0, wait: 0 }; b.pic = this.add.image(x, y, key + '-front0').setOrigin(.5, .945).setDisplaySize(72, 117); return b; }
  join(id) { const r = routineOf(id), b = this.body(id, ...r.spots[0]); b.id = id; b.i = 0; b.wait = 8000 + Math.random() * 16000; b.inn = !!r.inside; b.tag = this.add.text(0, 0, person4(id).name, this.type(17)).setOrigin(.5).setDepth(4199).setPadding(7, 3, 7, 3).setResolution(DPR * 1.3); if (b.inn) { [b.x, b.y] = PLACES[id2place(id)].spot; b.y -= 14; } this.people[id] = b; }
  // Four steps: the whole street, far, normal and close. Pinching can stop anywhere between.
  steps() { const w = innerWidth, h = innerHeight, whole = Math.min(w / W, (h - 200) / H), normal = Math.max(whole, w / W, Math.min(w / 400, h / 660)); return [whole, Math.max(whole * 1.25, normal * .66), normal, normal * 1.4]; }
  fitView() { const c = this.cameras.main; c.setSize(innerWidth * DPR, innerHeight * DPR); this.zoomTo(this.steps()[st.set.zoom], true); }
  get whole() { return this.z <= this.steps()[0] * 1.08; }
  zoomTo(z, quick) { const S = this.steps(), to = Math.min(S[3], Math.max(S[0], z)); this.grow?.stop(); if (quick || calm() || st.set.cam !== 'smooth' || !this.z) return this.setZ(to); this.grow = this.tweens.addCounter({ from: this.z, to, duration: 320, ease: 'Sine.easeInOut', onUpdate: t => this.setZ(t.getValue()) }); }
  setZ(z) { const c = this.cameras.main, mid = [c.scrollX + c.width / 2, c.scrollY + c.height / 2]; this.z = z; c.setZoom(z * DPR); this.look(...(this.roam ? mid : [this.me?.x ?? mid[0], (this.me?.y ?? mid[1]) - 30])); this.zoomed(); }
  zoomed() { if (!this.z) return; const k = Math.min(1.7, Math.max(.85, this.steps()[2] / this.z)), far = this.z < this.steps()[2] * .8; this.labels.forEach(l => l.setScale(k)); for (const id in this.people) this.people[id].tag.setScale(Math.min(1.5, k)); this.you.setScale(k); this.pinSize(); this.far = far; zoomState(); }
  pinUp() { this.pinPics.forEach(i => i.destroy()); this.pinPics = st.pins.filter(p => !p.done).map(p => { const i = this.add.image(p.x, p.y, 'pin-' + p.c).setOrigin(.5, .93).setDepth(4198); i.pin = p; return i; }); this.pinSize(); }
  pinSize() { const k = Math.min(1.7, Math.max(.9, this.z ? this.steps()[2] / this.z : 1)); this.pinPics?.forEach(i => i.setDisplaySize(44 * k, 58 * k)); }
  bound(x, y) { const c = this.cameras.main, w = c.width / c.zoom, h = c.height / c.zoom, low = 55 * DPR / c.zoom, fit = (v, half, max) => half * 2 >= max ? max / 2 : Math.min(max - half, Math.max(half, v)); return [fit(x, w / 2, W), h >= H ? H / 2 + (h >= H + low ? low / 2 : 0) : fit(y, h / 2, H)]; }
  look(x, y) { const c = this.cameras.main, [bx, by] = this.bound(x, y); c.scrollX = bx - c.width / 2; c.scrollY = by - c.height / 2; }
  drag(dx, dy) { const c = this.cameras.main; this.roam = true; this.look(c.scrollX + c.width / 2 - dx / this.z, c.scrollY + c.height / 2 - dy / this.z); }
  dress() { // show the farm, garden and front step as they are now
    this.plots.forEach((p, i) => p.setTexture(st.plots[i].b ? 'plot-blight' : 'plot-' + stage(st.plots[i], growMs()) + (st.plots[i].k && stage(st.plots[i], growMs()) === 'ripe' ? '-' + st.plots[i].k : '')).setDisplaySize(88, 112)); this.beds.forEach((p, i) => { const s = stage(st.beds[i], growMs()); p.setTexture(s === 'ripe' ? 'bed-ripe-' + st.beds[i].k : `bed-${s === 'dug' ? 'empty' : s}-`).setDisplaySize(52, 52); });
    for (const k in this.decor) this.decor[k].setVisible(!!st.out[k]);
  }
  walk(b, to, then) { b.path = route([b.x, b.y], to); b.then = then || null; if (!b.path.length && then) { b.then = null; then(); } }
  go(x, y, then) { const t = nearest(x, y); stand(); this.roam = false; this.walk(this.me, t, then); let L = 0, p = [this.me.x, this.me.y]; for (const q of this.me.path) { L += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } this.me.speed = Math.min(480, Math.max(155, L / 3)) * (riding() ? BIKESPEED : 1); this.dot.setPosition(...t).setVisible(true); }
  jump(x, y) { stand(); this.roam = false; this.me.speed = 155; Object.assign(this.me, { x, y, path: [], then: null }); st.pos = [x, y]; const h = this.people[st.pal]; if (walksWith(st.pal) && h) { h.inn = false; [h.x, h.y] = nearest(x + 50, y + 16); h.path = []; } this.dot.setVisible(false); this.place(this.me, 0); this.look(x, y - 30); }
  meet(id) { const b = this.people[id]; b.path = []; b.wait = 30000; const side = this.me.x < b.x ? -52 : 52; this.go(b.x + side, b.y + 6, () => { b.face = 'front'; talk(id); }); }
  place(b, dt) {
    let vx = 0, vy = 0; if (b.path.length) { const t = b.path[0], dx = t[0] - b.x, dy = t[1] - b.y, d = Math.hypot(dx, dy), m = b.speed * dt / 1000; if (d <= m || d < 1) { [b.x, b.y] = t; b.path.shift(); if (!b.path.length) { const f = b.then; b.then = null; f?.(); } } else { vx = dx / d; vy = dy / d; b.x += vx * m; b.y += vy * m; } }
    const moving = vx || vy || b.push; b.push = 0; if (moving) { b.step += dt; if (Math.abs(vy) > .5) b.face = vy < 0 ? 'back' : 'front'; else if (vx) b.face = 'front'; } else b.step = 0;
    const bike = b === this.me && !b.sit && riding() && this.textures.exists('me-ride1'), f = b.sit ? b.stay ? 'front0' : 'frontS' : bike ? 'ride' + (moving && !still() ? Math.floor(b.step / 190) % 2 : 0) : b.face + (moving && !still() ? [1, 0, 2, 0][Math.floor(b.step / 150) % 4] : 0); if (b.tex !== f) { b.tex = f; b.pic.setTexture(b.key + '-' + f).setDisplaySize(...(bike ? [135, 135] : [72, 117])); }
    b.pic.setPosition(b.x, b.y + (b.lift || 0)).setDepth(b.y + (b.sit && (!b.stay || b.swing) ? 400 : 0)); if (vx) b.pic.setFlipX(vx < -.2); return moving;
  }
  update(t, dt) {
    dt = Math.min(dt, 60); const me = this.me, v = keysNow();
    if (v[0] || v[1]) { if (me.sit) stand(); this.roam = false; me.speed = 175 * (riding() ? BIKESPEED : 1); me.path = []; me.then = null; this.dot.setVisible(false); const m = me.speed * dt / 1000, nx = me.x + v[0] * m, ny = me.y + v[1] * m; if (free(nx, me.y)) me.x = nx; if (free(me.x, ny)) me.y = ny; me.push = 1; me.face = v[1] < -.5 ? 'back' : 'front'; if (v[0]) me.pic.setFlipX(v[0] < -.2); }
    animalsMove(this, t); this.place(me, dt); if (!me.path.length) this.dot.setVisible(false); st.pos = [Math.round(me.x), Math.round(me.y)];
    if (me.swing && !still()) { me.lift = Math.sin(t / 700) * -6 - 6; me.pic.setAngle(Math.sin(t / 700) * (calm() ? 3 : 7)); } else me.pic.setAngle(0);
    for (const id in this.people) {
      if (id === swinger) { const b = this.people[id]; if (b.swing && !still()) { b.lift = Math.sin(t / 700 + .8) * -6 - (b.stay ? 0 : 6); b.pic.setAngle(Math.sin(t / 700 + .8) * (calm() ? 3 : 7)); } else b.pic.setAngle(0); this.place(b, dt); b.pic.setAlpha(isGuide(id) && ghostly() && !outlined ? .5 : 1).setVisible(true); b.tag.setVisible(!this.whole).setPosition(b.x, b.y - 124); continue; }
      const b = this.people[id], r = routineOf(id), quiet = st.set.people === 'few' || shown === 'night'; if (isGuide(id) && alone()) { b.inn = true; b.path = []; b.then = null; b.pic.setVisible(false); b.tag.setVisible(false); continue; } if (id === 'helper' && b.inn) { b.inn = false; [b.x, b.y] = nearest(me.x + 50, me.y + 16); } if (GUIDES.includes(id)) { const on = around(id) && (st.set.people !== 'none' || walksWith(id)); if (on && b.inn) { b.inn = false; [b.x, b.y] = walksWith(id) ? nearest(me.x + 50, me.y + 16) : nearest(...r.spots[b.i]); } else if (!on) { b.inn = true; b.path = []; b.then = null; b.pic.setVisible(false); b.tag.setVisible(false); continue; } } else if (st.set.people === 'none' && id !== 'helper') { b.inn = true; b.path = []; b.then = null; }
      if (walksWith(id)) { if (Math.hypot(b.x - me.x, b.y - me.y) > 95 && (!b.path.length || Math.hypot(b.path.at(-1)[0] - me.x, b.path.at(-1)[1] - me.y) > 110)) { b.speed = Math.max(165, me.speed + 15); this.walk(b, [me.x + (b.x < me.x ? -56 : 56), me.y + 12]); } }
      else if (!b.path.length && (b.wait -= dt) < 0) {
        b.speed = 90; b.wait = 26000 + Math.random() * 26000;
        if (quiet) { if (r.inside && !b.inn) this.walk(b, PLACES[id2place(id)].spot, () => { b.inn = true; }); }
        else if (r.inside && !b.inn && Math.random() < .6) this.walk(b, PLACES[id2place(id)].spot, () => { b.inn = true; b.wait = 45000; });
        else { b.inn = false; b.i = (b.i + 1) % r.spots.length; this.walk(b, shown === 'evening' && EVENING[id] && b.i % 2 ? EVENING[id] : r.spots[b.i]); }
      }
      this.place(b, dt); if (isGuide(id)) { const pale = ghostly(); b.pic.setAlpha(pale && !outlined ? .5 : 1); if (pale && b.y >= me.y) b.pic.setDepth(me.y - 1); } b.pic.setVisible(!b.inn); b.tag.setVisible(!b.inn && !this.whole).setPosition(b.x, b.y - 124);
    }
    if (this.shine > 0 && !calm() && st.set.effects === 'on') for (const f of this.flies) { const [x, y, i] = f.home; f.setPosition(x + Math.sin(t / 1900 + i) * 22, y + Math.cos(t / 1500 + i * 2) * 14); f.setAlpha(this.shine * (.45 + .45 * Math.sin(t / 900 + i * 1.7))); }
    if (!still() && st.set.effects === 'on') this.sails.angle += dt * (calm() ? .006 : .015);
    this.you.setVisible(this.far).setPosition(me.x, me.y - 138); if ((this.check = (this.check || 0) + dt) > 200) { this.check = 0; nearby(this.near()); flagLabel(this); }
    if (this.roam) return; const c = this.cameras.main, k = still() || st.set.cam !== 'smooth' ? 1 : Math.min(1, dt * .006), [bx, by] = this.bound(me.x, me.y - 30 + (me.sit && this.z ? restTall / 2 / this.z : 0)), tx = bx - c.width / 2, ty = by - c.height / 2; if (st.set.cam === 'page' && Math.abs(tx - c.scrollX) < c.width / c.zoom * .32 && Math.abs(ty - c.scrollY) < c.height / c.zoom * .26) return; c.scrollX += (tx - c.scrollX) * k; c.scrollY += (ty - c.scrollY) * k;
  }
  tap(px, py) {
    const p = this.cameras.main.getWorldPoint(px * DPR, py * DPR), x = p.x, y = p.y, inn = (r) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3];
    if (placing) return placeAt(x, y); if (this.me.sit) { stand(); return; }
    const pin = this.pinPics.find(i => Math.abs(x - i.x) < i.displayWidth * .6 && y > i.y - i.displayHeight && y < i.y + 8); if (pin && !this.whole) return pinCard(pin.pin); if (pin) { this.jump(...nearest(pin.pin.x, pin.pin.y + 14)); setZoom(2); return; }
    if (this.whole) { const place = Object.entries(PLACE_AT).find(([, r]) => inn(r)), to = place ? PLACES[place[0]].spot : nearest(x, y); this.jump(...to); setZoom(2); return; }
    for (const id in this.people) { const b = this.people[id]; if (!b.inn && !(ghostly() && isGuide(id)) && Math.abs(x - b.x) < 34 && y > b.y - 118 && y < b.y + 10) return this.meet(id); }
    const fl = flagHit(this, x, y); if (fl) return this.go(fl.mid5[0], fl.mid5[1] + 126, () => openFlag(fl));
    if (parkTap(this, x, y) || beachTap(this, x, y)) return;
    const pet = animalAt(this, x, y); if (pet) return this.go(...ANIMALS[pet].by, () => sayHi(pet)); if (shelfAt(x, y)) return this.go(...SHELFSPOT, () => ACTIONS.pantry());
    if (inn([706, 296, 120, 74])) return this.go(766, 384, () => sit('bench')); if (inn([524, 296, 176, 150])) return this.go(612, 460, () => sit('swing')); if (inn([655, 1630, 150, 96])) return this.go(730, 1744, () => sit('picnic')); if (inn([242, 2100, 100, 140])) return this.go(...ATMSPOT, () => ACTIONS.atm()); if (inn([85, 2100, 130, 140])) return this.go(...BOARDSPOT, () => ACTIONS.board()); if (inn([746, 832, 136, 136])) return this.go(730, 900, garden);
    for (const [k, r] of Object.entries(PLACE_AT)) if (inn(r)) return this.go(...PLACES[k].spot, () => visit(k));
    this.go(x, y);
  }
  near() { // what's within reach, for people walking with the joystick or keys
    const m = this.me; if (m.sit || m.path.length || this.whole || placing) return null; const d = p => Math.hypot(p[0] - m.x, p[1] - m.y); let best = null, bd = 74; for (const p of st.pins) if (!p.done && d([p.x, p.y]) < 34) return { say: 'Read your pin', full: 'Read your pin: ' + p.text, run: () => pinCard(p) };
    for (const id in this.people) { const b = this.people[id]; if (walksWith(id) || (ghostly() && isGuide(id))) continue; if (!b.inn && d([b.x, b.y]) < bd) { bd = d([b.x, b.y]); best = { say: `Talk to ${b.tag.text}`, run: () => talk(id) }; } }
    for (const [s, p, run, full] of [['Open the farm plots', PLACES.farm.spot, () => visit('farm')], ['Go inside', PLACES.mill.spot, () => visit('mill'), 'Go into the small mill'], ['Go inside', PLACES.bakery.spot, () => visit('bakery'), 'Go into the bakery'], ['Go inside', PLACES.market.spot, () => visit('market'), 'Go into the small market'], ['Your front step', PLACES.home.spot, home], ['Your garden', [730, 900], () => ACTIONS.garden()], ['Go inside', PLACES.cafe.spot, () => visit('cafe'), 'Go into the corner café'], ['Go inside', PLACES.bank.spot, () => visit('bank'), 'Go into the small bank'], ['Go inside', PLACES.center.spot, () => visit('center'), 'Go into the community center'], ['Use the ATM', ATMSPOT, () => ACTIONS.atm()], ['Notice board', BOARDSPOT, () => ACTIONS.board(), 'Read the notice board'], ['Sit at the table', [730, 1744], () => sit('picnic')], ['Sit on the bench', [766, 384], () => sit('bench')], ['Use the swing', [612, 460], () => sit('swing')], ...animalSpots(), ...postSpots(), ...parkSpots(), ...beachSpots()]) if (d(p) < bd) { bd = d(p); best = { say: s, full, run }; } return best;
  }
}
// Where each front door meets the ground. Every one has a ramp.
const DOORSTEPS = [[190, 802], [190, 1288], [710, 1288], [710, 798], [190, 1758], [710, 2236], [700, 3248]];
const ATMSPOT = [292, 2282], BOARDSPOT = [150, 2282];
const PLACE_AT = { farm: [22, 6, 332, 430], mill: [70, 520, 240, 290], bakery: [40, 1020, 300, 275], market: [560, 1020, 300, 275], home: [565, 526, 290, 280], park: [596, 60, 244, 180], cafe: [40, 1490, 300, 275], bank: [560, 1968, 300, 275], play: [530, 2420, 340, 440], center: [530, 2980, 340, 275], beach: [0, 3660, 900, 300] };
const id2place = id => CREW.includes(id) ? stationOf(id) : ({ kofi: 'cafe', bea: 'cafe', dez: 'cafe', amara: 'market' })[id] || Object.keys(PLACES).find(k => PLACES[k].who === id);

async function figure(set, key, look) {
  const jobs = []; for (const back of [false, true]) for (const step of [0, 1, 2]) jobs.push([key + (back ? '-back' : '-front') + step, person(look, { back, step })]); jobs.push([key + '-frontS', person(look, { sit: true, moved: true })]); if (key === 'me') jobs.push(['me-aid', svg(80, 130, aidArt(look))]);
  const bike = key === 'me' && st.bike && { ...st.bike }; if (bike) for (const s of [0, 1]) set['me-ride' + s] = await raster(rideArt(look, bike, s), 150, 150, 2); // a copy, since it can be returned while this is drawing
  await Promise.all(jobs.map(async ([k, s]) => { const c = await raster(s, 80, 130, 2); set[k] = isGuide(key) && ghostly() && st.set.hc ? outline(c) : c; }));
}
async function pictures() {
  const P = OUT[st.set.theme], set = {}, add = async (k, s, w, h, r = 2) => { set[k] = await raster(s, w, h, r); };
  await add('ground', ground(P, 0, 1442), W, 1442, 1.7); await add('ground-2', ground(P, 1440, H2 - 1438), W, H2 - 1438, 1.7); await add('ground-3', ground(P, H2, H - H2), W, H - H2, 1.7); await beachPics(add); await parkPics(add); for (const [k, w, h] of [['shed', 150, 116], ['mill', 260, 290], ['bakery', 300, 280], ['market', 300, 280], ['home', 290, 280], ['bench', 120, 70], ['swing', 184, 150], ['ramp', 130, 56], ['cafe', 300, 280], ['picnic', 150, 90], ['bank', 300, 280], ['center', 340, 280], ['atm', 100, 130], ['board', 130, 130], ['lamp', 50, 120], ['sails', 200, 200]]) await add(k, BUILD[k](P), w, h);
  await add('swing-space', BUILD.swing(P, true), 184, 150); await add('glow', svg(100, 100, '<defs><radialGradient id="g"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".35" stop-color="#ffcf70" stop-opacity=".55"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#g)"/>'), 100, 100, 2); for (const k in PINC) await add('pin-' + k, pinArt(k), 44, 58, 3); await add('tree0', tree(P, 0), 110, 140); await add('tree1', tree(P, 1), 110, 140);
  for (const s of ['empty', 'dug', 'seeded', 'growing', 'ripe']) await add('plot-' + s, plot(s), 90, 110); for (const k in PLANT) await add('plot-ripe-' + k, plot('ripe', k), 90, 110); await add('plot-blight', blighted(), 90, 110); for (const s of ['empty', 'seeded', 'growing']) await add(`bed-${s}-`, bed(s), 100, 100, 1.5); for (const k in CROPS) await add('bed-ripe-' + k, bed('ripe', k), 100, 100, 1.5);
  for (const k in DECOR) await add('decor-' + k, decor(k, st.flag), 100, 100, 1.5); await streetPics(add); await animalPics(add);
  await figure(set, 'me', st.look); await Promise.all(myGuides().map(g => figure(set, g, guideOf(g).look))); await Promise.all(Object.keys(PEOPLE).map(id => figure(set, id, PEOPLE[id].look))); return set;
}
const load = set => { for (const k in set) { if (game.textures.exists(k)) game.textures.remove(k); game.textures.addCanvas(k, set[k]); } };
async function startTown() {
  DPR = Math.min(2, devicePixelRatio || 1); const set = await pictures(); await document.fonts.ready;
  await new Promise(ok => { game = new Phaser.Game({ type: Phaser.AUTO, parent: 'world', width: innerWidth * DPR, height: innerHeight * DPR, backgroundColor: OUT[st.set.theme].grass, scale: { mode: Phaser.Scale.NONE }, banner: false, audio: { noAudio: true }, input: { mouse: false, touch: false, keyboard: false, gamepad: false }, callbacks: { postBoot: g => { load(set); g.scene.add('town', Town, true); ok(); } } }); });
  const fit = () => { game.scale.resize(innerWidth * DPR, innerHeight * DPR); game.canvas.style.cssText = 'width:100%;height:100%;display:block'; town?.cameras && town.fitView(); }; fit(); addEventListener('resize', fit);
  // One finger: tap to walk, or drag to look around. Two fingers or a mouse wheel: zoom.
  const c = game.canvas, on = new Map(); let start = null, moved = false, gap = 0, held = 0; const spread = () => { const [a, b] = [...on.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  c.addEventListener('pointerdown', e => { on.set(e.pointerId, [e.clientX, e.clientY]); try { c.setPointerCapture(e.pointerId); } catch { /* already gone */ } if (on.size === 1) { start = [e.clientX, e.clientY]; moved = false; clearTimeout(held); held = setTimeout(() => { if (on.size !== 1 || moved || placing || !town?.me || town.me.sit) return; moved = true; const p = town.cameras.main.getWorldPoint(start[0] * DPR, start[1] * DPR); if (p.x > 0 && p.y > 0 && p.x < W && p.y < H) pinNew(p.x, p.y); }, 650); } else { moved = true; gap = spread(); } });
  c.addEventListener('pointermove', e => { const p = on.get(e.pointerId); if (!p || !town?.me) return; const q = [e.clientX, e.clientY]; if (on.size === 1) { if (!moved && Math.hypot(q[0] - start[0], q[1] - start[1]) < 14) return; if (!town.me.sit && !town.whole) town.drag(q[0] - p[0], q[1] - p[1]); moved = true; on.set(e.pointerId, q); } else { on.set(e.pointerId, q); const g = spread(); if (gap > 0) { town.grow?.stop(); town.zoomTo(town.z * g / gap, true); } gap = g; } });
  const up = e => { clearTimeout(held); if (!on.delete(e.pointerId)) return; if (!moved && e.type === 'pointerup' && !on.size) { sfx('tap'); town.tap(e.clientX, e.clientY); } gap = on.size > 1 ? spread() : 0; if (!on.size && town && moved) keepZoom(); }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  c.addEventListener('wheel', e => { e.preventDefault(); town?.zoomTo(town.z * Math.exp(-e.deltaY * .0015), true); keepZoom(); }, { passive: false });
}
let painting = Promise.resolve(); // redraw after a change of colors, clothes or front step
const repaint = only => painting = painting.then(async () => { if (!town) return; const set = {}; if (only === 'me') await figure(set, 'me', st.look); else if (guideOf(only)) await figure(set, only, guideOf(only).look); else if (only === 'street') await streetPics(async (k, s, w, h) => { set[k] = await raster(s, w, h, 2); }); else if (only === 'flag') set['decor-flag'] = await raster(decor('flag', st.flag), 100, 100, 1.5); else Object.assign(set, await pictures());
  if (only === 'street') { town.trims.forEach(i => i.destroy()); town.trims = []; town.posts.forEach(i => i.destroy()); town.posts = []; load(set); trimStreet(town); }
  else if (only) { const wasP = town.me, b = only === 'me' ? wasP : town.people[only]; if (only !== 'flag') { if (!b) return; b.pic.setVisible(false); load(set); b.tex = null; b.pic.setTexture(b.key + '-front0').setVisible(true); if (b.tag) b.tag.setText(nameOf(only)); } else { const f = town.decor.flag; load(set); f.setTexture('decor-flag'); } }
  else { game.scene.stop('town'); load(set); game.scene.start('town'); } }).catch(e => console.error(e));
const rest = on => { if (!game?.loop) return; if (on) game.loop.sleep(); else if (!document.hidden) game.loop.wake(); };

/* ---------- Zoom ---------- */
const nearestStep = () => { const S = town.steps(); return S.reduce((b, z, i) => Math.abs(Math.log(z / town.z)) < Math.abs(Math.log(S[b] / town.z)) ? i : b, 0); };
function setZoom(i) { if (!town) return; st.set.zoom = Math.min(3, Math.max(0, i)); town.zoomTo(town.steps()[st.set.zoom]); save(); }
function keepZoom() { const i = nearestStep(); if (i !== st.set.zoom) { st.set.zoom = i; save(); } zoomState(); }
function zoomState() { if (!town?.z) return; const S = town.steps(); $('#zin').disabled = town.z >= S[3] * .99; $('#zout').disabled = town.z <= S[0] * 1.01; $('#tip').hidden = !town.whole || !!town.me?.sit; }
/* ---------- Keys and the optional joystick ---------- */
const keys = new Set(); let stick = [0, 0], usedKeys = false;
const ARROW = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', e => { if (ARROW[e.key] && !sheet.open && !$('#ask').open && !e.target.closest('input,textarea,select')) { keys.add(e.key); usedKeys = true; e.preventDefault(); } }); addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => keys.clear());
function keysNow() { let x = stick[0], y = stick[1]; for (const k of keys) { x += ARROW[k][0]; y += ARROW[k][1]; } const d = Math.hypot(x, y); return d > 1 ? [x / d, y / d] : [x, y]; }
