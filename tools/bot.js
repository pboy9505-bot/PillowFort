/* Balance tester: a simple robot player tries every level.
   Run with:  node tools/bot.js        (not needed to play the game) */
global.window = {}; const path = require('path'), R = p => require(path.join(__dirname, '../js', p));
['data/towers.js', 'data/enemies.js', 'data/levels.js', 'game/engine.js'].forEach(R);
const OPF = window.OPF;
function play(li, diff, o = {}) {
  const g = new OPF.Game(li, { diff, perks: o.perks, endless: o.endless });
  const cover = (c, r, R) => { let n = 0; g.routes.forEach(rt => { for (let d = 0.5; d < rt.len; d += 0.25) { const p = rt.at(d); if (Math.hypot(p.x - c - 0.5, p.y - r - 0.5) <= R) n++; } }); return n; };
  const spots = {}; const best = type => { const R = OPF.TOWERS[type].levels[0].range; let b = null, bs = -1e9; for (let r = 0; r < OPF.ROWS; r++) for (let c = 0; c < OPF.COLS; c++) if (g.canBuild(c, r)) { let s = type === 'bank' ? -cover(c, r, 1.5) - (c + r) * 0.001 : type === 'lamp' || type === 'can' ? g.towers.filter(t => Math.hypot(t.c - c, t.r - r) <= R).length : cover(c, r, R); if (s > bs) { bs = s; b = [c, r]; } } return b; };
  const plan = o.plan || ['sock', 'sock', 'mallow', 'bank', 'corn', 'goo', 'mallow', 'tickle', 'snow', 'lamp', 'boom', 'plane', 'bubble', 'tickle', 'corn', 'duck', 'mallow', 'boom', 'plane', 'tickle', 'boom', 'mallow'].filter(k => g.unlocked(k)).filter(k => !o.only || o.only.includes(k));
  let i = 0, dt = 1 / 30, log = [], think = 0, tn = false;
  const cap = o.endless ? 7200 : 3000;
  while (!g.over && g.t < cap) {
    if (!o.idle && (think -= dt) <= 0) {
      think = o.lazy || 0.5;
      const ups = g.towers.filter(t => !t.branch).sort((a, b) => a.lv - b.lv || b.dealt - a.dealt), low = ups[0];
      const want = plan[i % plan.length];
      if ((o.max ? g.towers.length < o.max : g.towers.length < 3 + g.wave * 0.8 || !low)) { if (g.gears >= OPF.TOWERS[want].levels[0].cost) { const b = best(want); if (b) g.build(want, ...b); i++; } }
      else if (o.noUp) { /* never upgrades */ }
      else if (low && (tn = !tn) && g.towers.length > 2) { const t = g.towers.slice().sort((a, b) => b.dealt - a.dealt)[0], k = ['power', 'speed'].sort((a, b) => t.tune[a] - t.tune[b])[0], c = g.tuneCost(t, k); if (c && c <= g.gears) g.tuneUp(t, k); }
      else if (low) { const br = (low.id % 2) ? 'A' : 'B'; const c = g.upCost(low, br); if (c <= g.gears) g.upgrade(low, br); }
      if (!o.noHelp) { const lead = g.enemies.slice().sort((a, b) => g.togo(a) - g.togo(b))[0]; if (lead) { const tg = g.togo(lead); if (tg < 7) g.use('pillow', lead.x, lead.y); if (tg < 4) g.use('dog'); if (g.enemies.length > 8) g.use('cocoa'); } }
    }
    if (!g.enemies.length && g.canCall()) { log.push(g.pillows); g.callWave(); }
    g.update(dt); g.events.length = 0;
  }
  return { res: g.over || 'timeout', pillows: g.pillows, wave: g.wave, stars: g.stars(), t: Math.round(g.t), gears: g.gears, towers: g.towers.length, log: log.join(','), dealt: g.towers.reduce((m, t) => (m[t.type] = (m[t.type] || 0) + Math.round(t.dealt), m), {}) };
}
if (require.main === module) {
  for (const d of ['cozy', 'classic', 'midnight']) for (let l = 0; l < OPF.LEVELS.length; l++) { const r = play(l, d); console.log(d.padEnd(9), l + 1, r.res, 'pillows', r.pillows, 'wave', r.wave, r.t + 's', 'left', r.gears, 'n', r.towers, '|', r.log, JSON.stringify(r.dealt)); }
  for (let l = 0; l < OPF.LEVELS.length; l++) { const r = play(l, 'classic', { lazy: 8, noHelp: true }); console.log('slow player', l + 1, r.res, r.pillows, 'wave', r.wave); }
  for (let l = 0; l < OPF.LEVELS.length; l++) { const r = play(l, 'classic', { max: 3, noUp: true }); console.log('3 gadgets, no upgrades', l + 1, r.res, r.pillows, 'wave', r.wave); }
  for (let l = 0; l < OPF.LEVELS.length; l++) { const r = play(l, 'cozy', { idle: true }); console.log('no towers', l + 1, r.res, 'wave', r.wave); }
  const e = play(2, 'classic', { endless: true }); console.log('sleepover kitchen reached wave', e.wave, e.res);
}
module.exports = { play, OPF };
