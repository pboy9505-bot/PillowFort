/* ENGINE: the rules of the game. No drawing and no buttons in here, so the
   rules can be tested on their own (see tools/bot.js).
   All positions are in floor tiles. */
(function (OPF) {
  const hyp = Math.hypot;
  let uid = 1; const TICK = { tick: true }, PIERCE = { pierce: true };

  class Route {
    constructor(pts) {
      this.pts = pts.map(p => ({ x: p[0] + 0.5, y: p[1] + 0.5 }));
      this.seg = []; this.len = 0;
      for (let i = 1; i < this.pts.length; i++) {
        const a = this.pts[i - 1], b = this.pts[i], l = hyp(b.x - a.x, b.y - a.y);
        this.seg.push({ a, b, l, s: this.len, dx: (b.x - a.x) / l, dy: (b.y - a.y) / l });
        this.len += l;
      }
    }
    at(d) {
      const S = this.seg; let s = S[0];
      for (let i = 0; i < S.length; i++) { s = S[i]; if (d <= s.s + s.l) break; }
      const k = Math.min(d - s.s, s.l);
      return { x: s.a.x + s.dx * k, y: s.a.y + s.dy * k, dx: s.dx, dy: s.dy };
    }
    /* distance along the route closest to a point, or null if out of reach */
    near(x, y, r) {
      let best = null, bd = r;
      for (let d = 0.5; d < this.len; d += 0.25) { const p = this.at(d), q = hyp(p.x - x, p.y - y); if (q < bd) { bd = q; best = d; } }
      return best;
    }
  }

  OPF.parseWave = function (str) {
    return str.split(' ').map(s => {
      const m = /^(\w+)\*(\d+)@([\d.]+)(?:\+([\d.]+))?(?:~(\d))?$/.exec(s);
      if (!m) throw new Error('Bad wave text: ' + s);
      return { type: m[1], n: +m[2], gap: +m[3], delay: +(m[4] || 0), path: m[5] === undefined ? -1 : +m[5] };
    });
  };

  class Game {
    constructor(li, o) {
      o = o || {};
      this.li = li; this.level = OPF.LEVELS[li]; [OPF.COLS, OPF.ROWS] = this.level.size;
      this.diffKey = o.diff || 'classic'; this.diff = OPF.DIFFS[this.diffKey];
      this.endless = !!o.endless; this.perks = o.perks || {};
      const pk = k => this.perks[k] || 0; this.pk = pk;
      this.pillows = this.maxPillows = this.diff.pillows + pk('fluff') * 2;
      this.gears = Math.round(this.level.gears * this.diff.gears) + pk('piggy') * 25;
      this.routes = this.level.paths.map(p => new Route(p));
      this.waves = this.level.waves.map(OPF.parseWave);
      this.wave = 0; this.spawns = []; this.t = 0; this.over = null;
      this.enemies = []; this.towers = []; this.shots = []; this.puddles = []; this.ducks = []; this.dogs = [];
      this.waveLeft = {}; this.events = []; this.cocoaT = 0; this.kos = 0;
      this.cd = { pillow: 0, dog: 0, cocoa: 0 };
      this.unlock = o.unlock === undefined ? li : o.unlock;
      this.grid = this.makeGrid();
    }
    emit(k, d) { if (this.events.length < 400) this.events.push(Object.assign({ k }, d)); }

    makeGrid() {
      const g = []; for (let r = 0; r < OPF.ROWS; r++) g.push(new Array(OPF.COLS).fill(0));
      const set = (c, r, v) => { if (g[r] && c >= 0 && c < OPF.COLS) g[r][c] = v; };
      this.level.paths.forEach(p => { for (let i = 1; i < p.length; i++) { let [c, r] = p[i - 1]; const [c2, r2] = p[i]; set(c, r, 1); while (c !== c2 || r !== r2) { c += Math.sign(c2 - c); r += Math.sign(r2 - r); set(c, r, 1); } } });
      this.level.props.forEach(([, c, r, s]) => { for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) set(c + i, r + j, 2); });
      const [fc, fr] = this.level.fort; [[0, 0], [1, 0], [0, -1], [1, -1]].forEach(([a, b]) => { if (g[fr + b] && g[fr + b][fc + a] === 0) set(fc + a, fr + b, 2); });
      return g;
    }
    canBuild(c, r) { return !!this.grid[r] && this.grid[r][c] === 0 && !this.towerAt(c, r); }
    towerAt(c, r) { return this.towers.find(t => t.c === c && t.r === r); }

    /* ---------- building ---------- */
    unlocked(type) { return OPF.TOWERS[type].unlock <= this.unlock; }
    stats(t) { const d = OPF.TOWERS[t.type]; return t.branch ? d[t.branch] : d.levels[t.lv - 1]; }
    dials(t) { return OPF.TOWERS[t.type].dials || Object.keys(OPF.TUNES); }
    tuned(t, k) { return 1 + OPF.TUNES[k].step * t.tune[k]; }
    tuneCost(t, k) { if (!this.dials(t).includes(k)) return null; const n = t.tune[k], p = OPF.TUNES[k].price; if (n >= p.length) return null; return Math.round(OPF.TOWERS[t.type].levels[0].cost * p[n] * (1 - 0.05 * this.pk('bargain'))); }
    tuneUp(t, k) { const c = this.tuneCost(t, k); if (c === null || this.gears < c) return false; this.gears -= c; t.spent += c; t.tune[k]++; this.emit('upgrade', { x: t.x, y: t.y }); return true; }
    range(t) { return this.stats(t).range * (1 + 0.04 * this.pk('scope')) * this.tuned(t, 'reach'); }
    upCost(t, br) {
      const d = OPF.TOWERS[t.type]; if (t.branch) return null;
      const s = t.lv < 3 ? d.levels[t.lv] : d[br]; if (!s) return null;
      return Math.round(s.cost * (1 - 0.05 * this.pk('bargain')));
    }
    build(type, c, r) {
      const cost = OPF.TOWERS[type].levels[0].cost;
      if (this.over || !this.unlocked(type) || this.gears < cost || !this.canBuild(c, r)) return null;
      this.gears -= cost;
      const t = { id: uid++, type, c, r, x: c + 0.5, y: r + 0.5, lv: 1, branch: null, tune: { power: 0, speed: 0, reach: 0 }, cool: 0.2, mode: type === 'plane' ? 'strong' : 'first', spent: cost, aim: 0, kick: 0, jam: 0, ramp: {}, targets: [], beat: 0, dealt: 0 };
      this.towers.push(t); this.emit('build', { x: t.x, y: t.y }); return t;
    }
    upgrade(t, br) {
      const c = this.upCost(t, br); if (c === null || this.gears < c) return false;
      this.gears -= c; t.spent += c;
      if (t.lv < 3) t.lv++; else { t.branch = br; t.lv = 4; }
      this.emit('upgrade', { x: t.x, y: t.y }); return true;
    }
    /* the cheapest thing you could improve on this invention right now */
    cheapest(t) { const c = [this.upCost(t, 'A'), this.upCost(t, 'B')].concat(Object.keys(OPF.TUNES).map(k => this.tuneCost(t, k))).filter(v => v !== null); return c.length ? Math.min(...c) : null; }
    /* a real level-up or final form is affordable */
    canUp(t) { const c = [this.upCost(t, 'A'), this.upCost(t, 'B')].filter(v => v !== null); return c.length > 0 && Math.min(...c) <= this.gears; }
    sellValue(t) { return Math.floor(t.spent * OPF.SELL); }
    sell(t) { this.gears += this.sellValue(t); this.towers.splice(this.towers.indexOf(t), 1); this.emit('sell', { x: t.x, y: t.y, v: this.sellValue(t) }); }

    /* ---------- waves ---------- */
    get total() { return this.waves.length; }
    waveDef(n) {
      if (n <= this.waves.length && !this.endless) return this.waves[n - 1];
      if (n < this.waves.length) return this.waves[n - 1];
      if (!this.endless) return null;
      /* Sleepover (endless) waves are made from this level's own cast */
      this.gen = this.gen || {}; if (this.gen[n]) return this.gen[n];
      const cast = [...new Set(this.waves.flat().map(g => g.type))].filter(k => !OPF.ENEMIES[k].boss);
      const boss = this.waves.flat().map(g => g.type).filter(k => OPF.ENEMIES[k].boss);
      const out = []; let seed = n * 7 + this.li * 3;
      const pick = () => cast[(seed = (seed * 13 + 5) % 997) % cast.length];
      const k = 2 + (n % 2);
      for (let i = 0; i < k; i++) { const type = pick(), w = OPF.ENEMIES[type].nerve; const cnt = Math.max(2, Math.min(26, Math.round((700 + n * 60) / k / w))); out.push({ type, n: cnt, gap: Math.max(0.3, 9 / cnt), delay: i * 3, path: -1 }); }
      if (n % 5 === 0 && boss.length) out.push({ type: boss[(n / 5) % boss.length], n: 1, gap: 1, delay: 4, path: -1 });
      return this.gen[n] = out;
    }
    canCall() { return !this.over && !this.spawns.length && (this.endless || this.wave < this.total); }
    callWave() {
      if (!this.canCall()) return false;
      const early = this.enemies.length > 0;
      if (early) { const b = 10 + this.wave; this.gears += b; this.emit('early', { v: b }); }
      this.wave++; const n = this.wave; let cnt = 0;
      this.waveDef(n).forEach((g, gi) => { for (let i = 0; i < g.n; i++) { this.spawns.push({ t: this.t + 0.4 + g.delay + i * g.gap, type: g.type, path: g.path < 0 ? (i + gi) % this.routes.length : g.path, wave: n }); cnt++; } });
      this.spawns.sort((a, b) => a.t - b.t); this.waveLeft[n] = cnt;
      this.emit('wave', { n }); return true;
    }
    hpMul(wave) {
      const L = this.level, base = L.hp * this.diff.hp; let m = base * (1 + L.grow * (wave - 1));
      if (wave > this.total) m *= Math.pow(1.13, wave - this.total);
      return m;
    }
    spawn(type, path, d, wave, extra) {
      const D = OPF.ENEMIES[type]; const hp = D.nerve * (D.boss ? this.level.hp * this.diff.hp * (wave > this.total ? Math.pow(1.13, wave - this.total) : 1) : this.hpMul(wave));
      const e = Object.assign({ id: uid++, type, D, hp, max: hp, path, d, x: 0, y: 0, dx: 1, dy: 0, wave, hold: 0, holdV: 1, stun: 0, root: 0, slowV: 0, slowT: 0, slow: 0, vulnT: 0, vulnV: 1, dotT: 0, dotV: 0, seen: 0, dashT: D.dash || 0, dash: 0, thr: D.throwT || 0, warpT: D.warp || 0, vanish: 0, shield: 0, wrap: D.wrap || 0, burrowT: D.burrow ? 2 + uid % 3 : 0, ice: 0, chill: 0, phase: 0, hurt: 0, off: (uid % 5 - 2) * 0.05, wob: uid * 1.7 % 6, rooted: {} }, extra);
      this.place(e); this.enemies.push(e); return e;
    }
    place(e) { const p = this.routes[e.path].at(e.d); e.dx = p.dx; e.dy = p.dy; e.x = p.x - p.dy * e.off; e.y = p.y + p.dx * e.off; }
    push(e, amt) { if (e.shield > 0) return; e.d = Math.max(0.2, e.d - amt * (e.D.boss ? 0.25 : 1)); this.place(e); }

    /* ---------- fluster ---------- */
    hurt(e, amt, src, o) {
      if (e.gone || e.shield > 0) return;
      if (e.vulnT > 0) amt *= e.vulnV;
      if (e.hold > 0) amt *= e.holdV;
      if (e.D.pad && !(o && o.pierce)) amt = Math.max(amt * 0.3, amt - e.D.pad);
      if (e.wrap > 0) { const k = o && o.tick ? 0.04 : 1; e.wrap -= k; if (k === 1 || Math.random() < 0.1) this.emit('pop', { x: e.x, y: e.y }); return; }
      amt = Math.min(amt, e.hp); e.hp -= amt; e.hurt = 0.12; if (src) { src.dealt += amt; e.last = src.type; } else e.last = null;
      if (e.hp <= 0.001) this.ko(e);
    }
    /* enough snow and they freeze solid for a moment */
    chill(e, s) { e.chill++; if (e.chill >= s.chill * (e.D.boss ? 3 : 1)) { e.chill = 0; e.ice = e.stun = s.ice * (e.D.boss ? 0.45 : 1); if (s.crack) { e.vulnT = e.ice; e.vulnV = s.crack; } this.emit('ice', { x: e.x, y: e.y }); } }
    ko(e) {
      e.gone = true; this.kos++;
      let g = e.D.gears; if (e.goldT > 0) g = Math.round(g * (1 + e.goldV));
      if (this.endless && e.wave > this.total) g = Math.max(1, Math.round(g * 0.6));
      this.gears += g;
      this.emit('ko', { e, x: e.x, y: e.y, v: g });
      if (e.D.split) { const [t, n] = e.D.split; this.waveLeft[e.wave] += n; for (let i = 0; i < n; i++) this.spawn(t, e.path, Math.max(0.1, e.d - 0.35 + i * 0.35), e.wave); }
      this.left(e);
    }
    left(e) {
      if (--this.waveLeft[e.wave] === 0) {
        const b = 18 + e.wave * 3; this.gears += b; this.emit('clear', { n: e.wave, v: b });
        this.towers.filter(t => t.type === 'bank').slice(0, 3).forEach(t => { const v = Math.round(this.stats(t).pay * this.tuned(t, 'power')); this.gears += v; t.dealt += v; t.kick = 1; this.emit('coins', { x: t.x, y: t.y, v }); });
        if (!this.endless && e.wave === this.total && this.pillows > 0) this.pendingWin = true;
      }
    }
    stars() { const f = this.pillows / this.maxPillows; return f >= 0.9 ? 3 : f >= 0.5 ? 2 : 1; }

    /* ---------- helpers ---------- */
    abilityOn(k) { return OPF.ABILITIES[k].unlock <= this.unlock; }
    use(k, x, y) {
      if (this.over || !this.abilityOn(k) || this.cd[k] > 0) return false;
      const A = OPF.ABILITIES[k];
      if (k === 'pillow') {
        const dmg = 55 * this.level.hp * (1 + 0.09 * Math.max(0, this.wave - 1)) * (1 + this.li * 0.25);
        this.shots.push({ kind: 'pillows', x, y, tx: x, ty: y, t: 0, T: 0.55, dmg, r: A.r });
      } else if (k === 'dog') {
        this.routes.forEach((rt, i) => this.dogs.push({ path: i, d: rt.len - 0.2, hit: {} }));
        this.emit('dog', {});
      } else { this.cocoaT = A.dur; this.emit('cocoa', {}); }
      this.cd[k] = A.cd * (1 - 0.1 * this.pk('treats')); return true;
    }

    /* ---------- one tick ---------- */
    update(dt) {
      if (this.over) return;
      this.t += dt;
      for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt);
      this.cocoaT = Math.max(0, this.cocoaT - dt);
      while (this.spawns.length && this.spawns[0].t <= this.t) { const s = this.spawns.shift(); const e = this.spawn(s.type, s.path, 0, s.wave); if (e.D.boss) this.emit('boss', { e }); }
      this.tickPuddles(dt); this.tickBuffs(); this.tickEnemies(dt); this.tickTowers(dt); this.tickShots(dt); this.tickWalkers(dt);
      this.enemies = this.enemies.filter(e => !e.gone);
      if (this.pillows <= 0) { this.pillows = 0; this.over = 'lose'; this.emit('lose', {}); }
      else if (this.pendingWin) { this.over = 'win'; this.emit('win', {}); }
    }
    tickPuddles(dt) {
      for (const e of this.enemies) e.slow = e.slowT > 0 ? e.slowV : 0;
      for (const p of this.puddles) {
        p.t += dt;
        for (const e of this.enemies) if (!e.D.fly && !e.D.dry && !e.gone && hyp(e.x - p.x, e.y - p.y) < p.r + 0.1) {
          e.slow = Math.max(e.slow, p.slow * (e.D.boss ? 0.6 : 1));
          if (p.root && !e.rooted[p.id] && !e.D.boss) { e.rooted[p.id] = 1; e.root = p.root; }
          this.hurt(e, p.dps * dt, p.src, TICK);
        }
      }
      this.puddles = this.puddles.filter(p => p.t < p.dur);
    }
    tickBuffs() {
      for (const t of this.towers) { t.bd = 0; t.br = 0; }
      for (const L of this.towers) if (L.type === 'bank' && this.stats(L).gold) { const R = this.range(L), v = this.stats(L).gold; for (const e of this.enemies) if (hyp(e.x - L.x, e.y - L.y) <= R) { e.goldT = 0.5; e.goldV = v; } } else if (L.type === 'lamp' && L.jam <= 0) {
        const s = this.stats(L), R = this.range(L);
        for (const t of this.towers) if (t !== L && hyp(t.x - L.x, t.y - L.y) <= R) { t.bd = Math.max(t.bd, s.buffD * this.tuned(L, 'power')); t.br = Math.max(t.br, s.buffR * this.tuned(L, 'speed')); }
        for (const e of this.enemies) if (hyp(e.x - L.x, e.y - L.y) <= R) { e.seen = 0.5; if (s.slow) e.slow = Math.max(e.slow, s.slow); if (s.gold) { e.goldT = 0.5; e.goldV = s.gold; } }
      }
    }
    tickEnemies(dt) {
      const coaches = this.enemies.filter(e => e.D.cheer);
      for (const e of this.enemies) {
        if (e.gone) continue;
        const D = e.D;
        ['hold', 'stun', 'root', 'slowT', 'vulnT', 'dotT', 'seen', 'vanish', 'shield', 'hurt', 'goldT', 'dash', 'ice'].forEach(k => { if (e[k] > 0) e[k] -= dt; });
        if (e.dotT > 0) { this.hurt(e, e.dotV * dt, e.dotS, TICK); if (e.gone) continue; }
        let sp = D.speed * (1 - Math.min(0.75, e.slow));
        e.hyped = coaches.some(c => c !== e && hyp(c.x - e.x, c.y - e.y) < 1.7);
        if (e.hyped && !D.boss) sp *= 1.4;
        if (D.rev) sp *= 1 + (D.rev - 1) * (1 - e.hp / e.max);
        if (D.heal && !(e.hold > 0 || e.stun > 0 || e.root > 0)) { e.healT = (e.healT === undefined ? D.heal : e.healT) - dt; if (e.healT <= 0) { e.healT = D.heal; let any = 0; for (const o of this.enemies) if (o !== e && !o.gone && !o.D.heal && o.hp < o.max && hyp(o.x - e.x, o.y - e.y) < 1.8) { o.hp = Math.min(o.max, o.hp + o.max * (o.D.boss ? 0.015 : 0.14)); any = 1; } if (any) this.emit('heal', { x: e.x, y: e.y }); } }
        if (D.dash) { e.dashT -= dt; if (e.dashT <= 0) { e.dashT = D.dash; e.dash = 1.2; this.emit('dash', { x: e.x, y: e.y }); } if (e.dash > 0) sp *= 2.8; }
        if (D.throwT) {
          e.thr -= dt;
          if (e.thr <= 0) {
            e.thr = D.throwT; const near = this.towers.filter(t => t.jam <= 0 && hyp(t.x - e.x, t.y - e.y) < 3.4);
            if (near.length) { const t = near[(this.t * 97 | 0) % near.length]; this.shots.push({ kind: D.throwK, x: e.x, y: e.y - 0.4, sx: e.x, sy: e.y - 0.4, tx: t.x, ty: t.y, t: 0, T: 0.6, tower: t }); }
          }
        }
        if (D.warp) { e.warpT -= dt; if (e.warpT <= 0) { e.warpT = D.warp; this.emit('poof', { x: e.x, y: e.y }); e.d = Math.min(this.routes[e.path].len - 1.5 > e.d ? this.routes[e.path].len - 1.5 : e.d, e.d + 1.2); e.vanish = D.hideAfter; this.place(e); this.emit('poof', { x: e.x, y: e.y }); } }
        if (D.burrow) { e.burrowT -= dt; if (e.burrowT <= 0 && e.d < this.routes[e.path].len - 3) { e.burrowT = D.burrow + 1.8; e.vanish = 1.8; this.emit('dig', { x: e.x, y: e.y }); } }
        if (D.phases && e.phase < D.phases.length && e.hp / e.max < D.phases[e.phase]) {
          e.phase++; e.shield = 3; this.emit('phase', { e });
          for (let i = 0; i < 6; i++) { this.waveLeft[e.wave]++; this.spawn(i % 2 ? 'raccoon' : 'scoot', e.path, Math.max(0.1, e.d - 0.4 - i * 0.35), e.wave); }
        }
        e.stop = e.hold > 0 || e.stun > 0 || e.root > 0 || e.shield > 0;
        if (!e.stop) e.d += sp * dt; e.sp = e.stop ? 0 : sp;
        this.place(e);
        if (e.d >= this.routes[e.path].len) {
          e.gone = true; const n = Math.min(this.pillows, D.steals); this.pillows -= n; this.emit('leak', { x: e.x, y: e.y, n }); this.left(e);
        }
      }
    }
    visible(e, t, R) {
      if (e.vanish > 0) return false;
      if (!e.D.hide || e.seen > 0) return true;
      return hyp(e.x - t.x, e.y - t.y) < R * 0.55; /* up close, anyone can tell */
    }
    inRange(t, R) { return this.enemies.filter(e => !e.gone && hyp(e.x - t.x, e.y - t.y) <= R + 0.15 && this.visible(e, t, R)); }
    togo(e) { return this.routes[e.path].len - e.d; }
    pick(t, list) {
      const m = t.mode, f = m === 'last' ? e => -this.togo(e) : m === 'strong' ? e => -e.hp : m === 'near' ? e => hyp(e.x - t.x, e.y - t.y) : e => this.togo(e);
      return list.sort((a, b) => f(a) - f(b));
    }
    tickTowers(dt) {
      const boost = 1 + 0.05 * this.pk('stuffing');
      for (const t of this.towers) {
        if (t.kick > 0) t.kick = Math.max(0, t.kick - dt * 4);
        if (t.jam > 0) { t.jam -= dt; t.targets = []; continue; }
        const s = this.stats(t), R = this.range(t); if (t.type === 'lamp' || t.type === 'bank') continue;
        const D = s.dmg * boost * (1 + t.bd) * this.tuned(t, 'power'), hurry = (1 + t.br) * this.tuned(t, 'speed') * (this.cocoaT > 0 ? 1.6 : 1);
        if (t.type === 'tickle') {
          const L = this.pick(t, this.inRange(t, R)); const keep = [];
          const cur = t.targets.filter(e => L.includes(e)); for (const e of cur.concat(L)) if (!keep.includes(e) && keep.length < (s.multi || 1)) keep.push(e);
          const ramp = {};
          for (const e of keep) { const q = Math.min(1, (t.ramp[e.id] || 0) + dt / 3 * hurry); ramp[e.id] = q; this.hurt(e, D * hurry * (1 + (s.ramp - 1) * q) * dt, t, { pierce: true, tick: true }); }
          t.ramp = ramp; t.targets = keep.filter(e => !e.gone); if (keep[0]) { t.tx = keep[0].x; t.ty = keep[0].y; }
          if (keep.length && (t.cool -= dt) <= 0) { t.cool = 0.5; this.emit('tickle', { x: keep[0].x, y: keep[0].y }); }
          continue;
        }
        t.cool -= dt * hurry; if (t.cool > 0) continue;
        let L;
        if (t.type === 'duck') {
          let best = null; this.routes.forEach((rt, i) => { const d = rt.near(t.x, t.y, R); if (d !== null && this.enemies.some(e => e.path === i && !e.D.fly && e.d < d + 0.6 && e.d > d - s.reach)) { if (!best || Math.random() < 0.5) best = { i, d }; } });
          if (!best) continue;
          for (let i = 0; i < (s.multi || 1); i++) this.ducks.push({ path: best.i, d: best.d + 0.35 * i, end: Math.max(0.2, best.d - s.reach), bumps: s.bumps, dmg: D, big: s.big, knock: s.knock, hit: {}, src: t, x: t.x, y: t.y, born: 0, fx: t.x, fy: t.y });
          t.cool = 1 / s.rate; t.kick = 1; this.emit('quack', { x: t.x, y: t.y }); continue;
        }
        L = this.inRange(t, R);
        if (t.type === 'bubble') L = L.filter(e => e.hold <= 0 && !(e.bubCd > this.t));
        if (t.type === 'goo') L = L.filter(e => !e.D.fly && !e.D.dry);
        if (!L.length) continue;
        L = this.pick(t, L); const e = L[0]; t.tx = e.x; t.ty = e.y; t.kick = 1; t.cool = 1 / s.rate;
        if (t.type === 'boom') {
          t.beat++; const drop = s.knock && t.beat % 4 === 0; this.emit(drop ? 'drop' : 'beat', { x: t.x, y: t.y, r: R });
          for (const q of L) { this.hurt(q, D * (drop ? 1.6 : 1), t, s); if (!q.gone) { if (s.slow) { q.slowV = s.slow * (q.D.boss ? 0.6 : 1); q.slowT = s.slowT; } if (drop) this.push(q, s.knock); } }
        } else if (t.type === 'sock') {
          this.shots.push({ kind: 'sock', x: t.x, y: t.y - 0.3, e, sp: 9, dmg: D, s, src: t, stink: !!s.stink }); this.emit('sling', { x: t.x, y: t.y });
        } else if (t.type === 'mallow') {
          const n = s.multi || 1;
          for (let i = 0; i < n; i++) {
            const q = L[Math.min(i, L.length - 1)], T = 0.7 + i * 0.1, lead = this.routes[q.path].at(Math.min(this.routes[q.path].len, q.d + (q.sp || 0) * T * 0.9));
            const j = i && L.length <= i ? 0.35 : 0; this.shots.push({ kind: 'mallow', sx: t.x, sy: t.y - 0.4, x: t.x, y: t.y, tx: lead.x + (i === 1 ? j : -j), ty: lead.y, t: 0, T, dmg: D, r: s.splash, s, src: t, big: !!s.slow });
          }
          this.emit('thump', { x: t.x, y: t.y });
        } else if (t.type === 'goo') {
          const T = 0.5, lead = this.routes[e.path].at(Math.min(this.routes[e.path].len, e.d + (e.sp || 0) * T + 0.25));
          this.shots.push({ kind: 'goo', sx: t.x, sy: t.y - 0.5, x: t.x, y: t.y, tx: lead.x, ty: lead.y, t: 0, T, dmg: D, s, src: t, fizz: t.branch === 'B', glue: t.branch === 'A' }); this.emit('squirt', { x: t.x, y: t.y });
        } else if (t.type === 'snow') {
          const T = 0.38, lead = this.routes[e.path].at(Math.min(this.routes[e.path].len, e.d + (e.sp || 0) * T)); this.shots.push({ kind: 'snowball', sx: t.x, sy: t.y - 0.4, x: t.x, y: t.y, tx: lead.x, ty: lead.y, t: 0, T, dmg: D, r: s.splash, s, src: t, big: s.splash > 1 }); this.emit('snow', { x: t.x, y: t.y });
        } else if (t.type === 'plane') {
          for (const q of L.slice(0, s.multi || 1)) this.shots.push({ kind: s.blast ? 'dragon' : 'plane', x: t.x, y: t.y - 0.4, e: q, sp: 7.5, dmg: D, s, src: t }); this.emit('swoosh', { x: t.x, y: t.y });
        } else if (t.type === 'corn') {
          for (let i = 0; i < s.burst; i++) this.shots.push({ kind: 'kernel', x: t.x, y: t.y - 0.4, e: L[i % L.length], sp: 6 + (i * 37 % 10) * 0.35, dmg: D, s, src: t, caramel: !!s.slow, i }); this.emit('corn', { x: t.x, y: t.y });
        } else if (t.type === 'bubble') {
          for (const q of L.slice(0, s.multi || 1)) this.shots.push({ kind: 'bubble', x: t.x, y: t.y - 0.3, e: q, sp: 5, dmg: D, s, src: t });
          this.emit('blow', { x: t.x, y: t.y });
        }
      }
    }
    tickShots(dt) {
      for (const p of this.shots) {
        if (p.T) { /* lobbed things follow an arc to a spot on the floor */
          p.t += dt; const k = Math.min(1, p.t / p.T);
          if (p.sx !== undefined) { p.x = p.sx + (p.tx - p.sx) * k; p.y = p.sy + (p.ty - p.sy) * k; }
          if (k < 1) continue; p.done = true;
          if (p.kind === 'goo') { this.puddles.push({ id: uid++, x: p.tx, y: p.ty, r: p.s.pud, slow: p.s.slow, dps: p.dmg, dur: p.s.dur, root: p.s.root, t: 0, src: p.src, fizz: p.fizz, glue: p.glue }); this.emit('splotch', { x: p.tx, y: p.ty }); }
          else if (p.tower) { if (this.towers.includes(p.tower)) { p.tower.jam = 3.5; p.tower.jamK = p.kind; this.emit('jam', { x: p.tx, y: p.ty }); } }
          else {
            let hits = 0;
            for (const e of this.enemies) if (!e.gone && hyp(e.x - p.tx, e.y - p.ty) < p.r + 0.15) {
              hits++;
              this.hurt(e, p.dmg, p.src); if (e.gone) continue;
              if (p.s && p.s.slow) { e.slowV = p.s.slow * (e.D.boss ? 0.6 : 1); e.slowT = p.s.slowT; }
              if (p.s && p.s.chill && e.wrap <= 0) this.chill(e, p.s);
              if (p.kind === 'pillows') e.stun = e.D.boss ? 0.6 : 1.4;
            }
            this.emit(p.kind === 'pillows' ? 'flump' : p.kind === 'snowball' ? 'puff' : 'splat', { x: p.tx, y: p.ty, r: p.r, n: hits });
          }
        } else { /* homing things chase one burglar */
          const e = p.e; if (e.gone || (p.kind === 'bubble' && e.hold > 0)) { p.done = true; if (p.kind === 'bubble') this.emit('pop', { x: p.x, y: p.y }); continue; }
          const dx = e.x - p.x, dy = e.y - 0.35 - p.y, l = hyp(dx, dy), m = p.sp * dt; p.a = Math.atan2(dy, dx);
          if (l > m + 0.12) { p.x += dx / l * m; p.y += dy / l * m; continue; }
          p.done = true;
          if (p.kind === 'sock') {
            if (p.s.stink) { e.dotT = p.s.stinkT; e.dotV = p.s.stink; e.dotS = p.src; e.vulnT = p.s.stinkT; e.vulnV = p.s.vuln; }
            this.emit('bonk', { x: e.x, y: e.y, stink: p.stink }); this.hurt(e, p.dmg, p.src);
          } else if (p.kind === 'kernel') { this.hurt(e, p.dmg, p.src); if (p.s.slow && !e.gone) { e.slowV = p.s.slow * (e.D.boss ? 0.6 : 1); e.slowT = p.s.slowT; } this.emit('kernel', { x: e.x, y: e.y });
          } else if (p.kind === 'plane' || p.kind === 'dragon') { this.emit('zip', { x: e.x, y: e.y, r: p.s.blast }); if (p.s.blast) { for (const q of this.enemies) if (!q.gone && hyp(q.x - e.x, q.y - e.y) < p.s.blast) this.hurt(q, q === e ? p.dmg : p.dmg * 0.6, p.src, PIERCE); } else this.hurt(e, p.dmg, p.src, PIERCE);
          } else {
            const h = p.s.hold * (e.D.boss ? 0.3 : 1); e.hold = h; e.holdV = p.s.vuln || 1; e.bubCd = this.t + h + 1.6; this.emit('trap', { x: e.x, y: e.y }); this.hurt(e, p.dmg, p.src);
          }
        }
      }
      this.shots = this.shots.filter(p => !p.done);
    }
    tickWalkers(dt) {
      for (const k of this.ducks) {
        k.born += dt; k.d -= (k.big ? 1 : 1.3) * dt; const p = this.routes[k.path].at(Math.max(0, k.d)), q = Math.min(1, k.born / 0.35);
        k.x = k.fx + (p.x - k.fx) * q; k.y = k.fy + (p.y - k.fy) * q; k.dx = -p.dx; k.dy = -p.dy;
        for (const e of this.enemies) if (k.bumps > 0 && !e.gone && !e.D.fly && !k.hit[e.id] && hyp(e.x - k.x, e.y - k.y) < (k.big ? 0.65 : 0.45)) { k.hit[e.id] = 1; k.bumps--; this.emit('bump', { x: e.x, y: e.y }); this.hurt(e, k.dmg, k.src); if (k.knock && !e.gone) this.push(e, k.knock); }
        if (k.bumps <= 0 || k.d <= k.end) { k.done = true; this.emit('duckout', { x: k.x, y: k.y }); }
      }
      this.ducks = this.ducks.filter(k => !k.done);
      for (const g of this.dogs) {
        g.d -= 4.6 * dt; const p = this.routes[g.path].at(Math.max(0, g.d)); g.x = p.x; g.y = p.y; g.dx = -p.dx; g.dy = -p.dy;
        for (const e of this.enemies) if (!e.gone && !g.hit[e.id] && hyp(e.x - g.x, e.y - g.y) < 0.6) { g.hit[e.id] = 1; this.push(e, 2.6); e.stun = Math.max(e.stun, 0.5); this.hurt(e, 20 * this.hpMul(this.wave), null, { pierce: true }); this.emit('spook', { x: e.x, y: e.y }); }
        if (g.d <= 0) g.done = true;
      }
      this.dogs = this.dogs.filter(g => !g.done);
    }
  }
  OPF.Game = Game; OPF.Route = Route;
})(window.OPF = window.OPF || {});
