/* RENDERER: draws the game on screen. It only reads the rules, never changes them.
   On an upright phone the whole room is turned on its side (columns become rows)
   so the board fills the screen, while everybody still stands the right way up. */
(function (OPF) {
  const D = OPF.D, { P, E, R, L, star, INK } = D, S = OPF.CELL, TOP = 46;
  class View {
    constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.parts = []; this.fly = []; this.say = []; this.shake = 0; this.t = 0; this.sp = new Map(); this.fortHit = 0; this.rings = []; }
    set(game) { this.game = game; this.parts = []; this.fly = []; this.say = []; this.rings = []; this.floor = null; this.ghost = null; this.sel = null; this.shownK = 1; }
    /* floor tiles to picture units */
    m(x, y) { return this.tall ? { x: y * S, y: x * S + TOP } : { x: x * S, y: y * S + TOP }; }
    unm(px, py) { const x = px / S, y = (py - TOP) / S; return this.tall ? { x: y, y: x } : { x, y }; }
    resize(w, h) {
      const tall = h > w * 1.02, W = (tall ? OPF.ROWS : OPF.COLS) * S, H = (tall ? OPF.COLS : OPF.ROWS) * S + TOP, k = Math.min(w / W, h / H), dpr = Math.min(window.devicePixelRatio || 1, 2);
      const kk = Math.min(k * dpr, 1.7), same = this.k === kk && this.tall === tall; this.tall = tall; this.W = W; this.H = H; this.k = kk; this.css = k;
      if (!same) { this.cv.width = Math.round(W * kk); this.cv.height = Math.round(H * kk); this.floor = null; this.sp.clear(); this.parts = []; this.fly = []; this.rings = []; }
      this.cv.style.width = Math.round(W * k) + 'px'; this.cv.style.height = Math.round(H * k) + 'px';
    }
    fromEvent(ev) { const b = this.cv.getBoundingClientRect(); return this.unm((ev.clientX - b.left) / b.width * this.W, (ev.clientY - b.top) / b.height * this.H); }
    /* where a floor tile sits on the page, for the tutorial spotlight */
    cellRect(c, r) { const b = this.cv.getBoundingClientRect(), a = this.m(c, r), k = b.width / this.W; return { left: b.left + a.x * k, top: b.top + a.y * k, width: S * k, height: S * k }; }

    paint() {
      const f = this.floor = document.createElement('canvas'); f.width = this.cv.width; f.height = this.cv.height; const g = f.getContext('2d'), L0 = this.game.level; g.scale(this.k, this.k);
      const rs = L0.paths.map(p => p.map(([c, r]) => { const q = this.m(c + 0.5, r + 0.5); return { x: q.x, y: q.y - TOP }; }));
      /* the strip of wall along the top */
      const wall = { yard: ['#2b3478', '#4b56a6'], garage: ['#5b6088', '#6d739c'], kitchen: ['#f0b96a', '#f7ca85'], living: ['#7a4a6e', '#8f5a80'], attic: ['#46305e', '#573d72'] }[{ basement: 'garage', backyard: 'yard', shop: 'kitchen', upstairs: 'attic', pond: 'yard', gym: 'garage', street: 'yard', station: 'garage', library: 'living', candy: 'kitchen', carnival: 'yard', clock: 'attic', museum: 'living' }[L0.theme] || L0.theme]; g.fillStyle = wall[0]; g.fillRect(0, 0, this.W, TOP); for (let x = 0; x < this.W; x += 45) L(g, [x, 0, x, TOP], wall[1], L0.theme === 'attic' ? 18 : 9);
      if (L0.theme === 'yard') { const r = D.rng(3); g.fillStyle = wall[0]; g.fillRect(0, 0, this.W, TOP); for (let x = -20; x < this.W + 40; x += 34) P(g, `M${x - 26},50 L${x},${4 + (r() * 16 | 0)} L${x + 26},50Z`, '#38458f'); for (let x = 4; x < this.W; x += 30) { P(g, `M${x},50 L${x},22 L${x + 11},13 L${x + 22},22 L${x + 22},50Z`, '#8fa3d6', INK, 2.6); P(g, `M${x - 1},23 L${x + 11},12 L${x + 23},23 Q${x + 11},17 ${x - 1},23Z`, '#fff'); } }
      g.save(); g.translate(0, TOP); g.beginPath(); g.rect(0, 0, this.W, this.H - TOP); g.clip(); OPF.paintFloor(g, L0.theme, this.W, this.H - TOP, rs); g.restore();
      /* anything that never moves can be painted once, but furniture must sort with people, so it becomes sprites */
      this.props = L0.props.map(([type, c, r, s]) => { const q = this.m(c + s / 2, r + s / 2); return { type, x: q.x, y: q.y + s * S / 2 - 12, live: OPF.LIVEPROPS[type], big: s > 1 }; });
      const F = this.m(L0.fort[0] + 0.5, L0.fort[1] + 0.5); const w = this.W; this.fort = { x: Math.min(w - 84, F.x + (this.tall ? 0 : 26)), y: F.y + 40 };
    }
    sprite(key, w, h, ox, oy, s, draw) {
      let c = this.sp.get(key); if (!c) { const q = this.k * s; c = document.createElement('canvas'); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext('2d'); g.scale(q, q); g.translate(ox, oy); draw(g); this.sp.set(key, c); }
      this.g.drawImage(c, -ox * s, -oy * s, w * s, h * s);
    }
    crook(type, x, y, frame, dazed, left, sc) {
      const boss = OPF.ENEMIES[type].boss, s = boss ? (boss > 1 ? 1.06 : 0.92) : 0.8, g = this.g; g.save(); g.translate(x, y); g.scale((left ? -1 : 1) * (sc || 1), sc || 1); const f = ((frame % 1) + 1) % 1 * 10 | 0;
      if (boss) this.sprite(type + f + dazed, 250, 210, 125, 198, s, q => OPF.Crooks[type](q, f / 10, dazed)); else this.sprite(type + f + dazed, 150, 172, 75, 162, s, q => OPF.Crooks[type](q, f / 10, dazed)); g.restore();
    }

    /* ---------- reactions to things that happen ---------- */
    puff(x, y, n, kind, o) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (o.v || 90) * (0.4 + Math.random() * 0.8); if (this.parts.length > 260) this.parts.shift(); this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8 - (o.up || 0), gr: o.gr === undefined ? 160 : o.gr, t: 0, T: (o.T || 0.6) * (0.7 + Math.random() * 0.6), kind, c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c, s: (o.s || 5) * (0.7 + Math.random() * 0.6), r: Math.random() * 6, vr: (Math.random() - 0.5) * 9 }); } }
    text(x, y, s, c, big) { this.say.push({ x, y, s, c, t: 0, T: big ? 1.4 : 0.9, big }); }
    on(e) {
      const q = e.x === undefined ? null : this.m(e.x, e.y);
      switch (e.k) {
        case 'bonk': this.puff(q.x, q.y - 40, 4, e.stink ? 'dot' : 'star', { c: e.stink ? ['#b6d65a', '#8fae48'] : ['#ffe27a', '#fff'], s: 6, T: 0.4 }); break;
        case 'splat': this.puff(q.x, q.y - 12, 14, 'dot', { c: ['#fff', '#ffe3ea', '#ffd0dc'], s: 8, v: 130, up: 60 }); this.rings.push({ x: q.x, y: q.y, r: e.r * S, t: 0, T: 0.35, c: '255,255,255' }); break;
        case 'flump': for (let i = 0; i < 9; i++) this.parts.push({ x: q.x + (Math.random() - 0.5) * 120, y: q.y + (Math.random() - 0.5) * 70, vx: (Math.random() - 0.5) * 90, vy: -130 * Math.random(), gr: 330, t: 0, T: 0.9, kind: 'pillow', c: ['#8fd0f0', '#ffd35c', '#ff9fc4', '#b8a0ff', '#fff'][i % 5], s: 0.8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 8 }); this.puff(q.x, q.y - 20, 22, 'feather', { c: '#fff', s: 9, v: 170, up: 60, gr: 40, T: 1.3 }); this.shake = 0.3; break;
        case 'splotch': this.puff(q.x, q.y, 7, 'dot', { c: '#8fe05f', s: 5, up: 60 }); break;
        case 'pop': case 'trap': this.puff(q.x, q.y - 32, 7, 'bub', { c: '#dff6ff', s: 5, gr: -60, v: 60 }); break;
        case 'tickle': this.puff(q.x, q.y - 44, 2, 'feather', { c: '#ffb6d2', s: 6, up: 40, gr: 30, T: 0.8 }); if (Math.random() < 0.18) this.text(q.x + 16, q.y - 66, 'hee hee', '#ff9fc4'); break;
        case 'beat': this.rings.push({ x: q.x, y: q.y, r: e.r * S, t: 0, T: 0.42, c: '255,226,122' }); break;
        case 'drop': this.rings.push({ x: q.x, y: q.y, r: e.r * S, t: 0, T: 0.6, c: '255,107,154', w: 14 }); this.shake = 0.18; break;
        case 'bump': this.puff(q.x, q.y - 22, 3, 'star', { c: '#ffd84a', s: 7, T: 0.4 }); break;
        case 'duckout': this.puff(q.x, q.y - 10, 5, 'feather', { c: '#ffd84a', s: 6, gr: 40 }); break;
        case 'spook': this.text(q.x, q.y - 60, 'WOOF!', '#ffe27a'); break;
        case 'dog': this.shake = 0.15; break;
        case 'build': this.puff(q.x, q.y + 14, 10, 'dot', { c: ['#e8d0a4', '#cfa06a'], s: 7, gr: 0, T: 0.5 }); break;
        case 'upgrade': this.puff(q.x, q.y - 20, 14, 'star', { c: ['#ffe27a', '#fff', '#8fe0ff'], s: 8, v: 150, up: 40 }); break;
        case 'sell': this.text(q.x, q.y - 20, '+' + e.v, '#ffe27a'); this.puff(q.x, q.y, 8, 'dot', { c: '#cfa06a', s: 7, gr: 0 }); break;
        case 'heal': this.puff(q.x, q.y - 34, 10, 'dot', { c: ['#ffb0c8', '#fff', '#ff7fa4'], s: 8, gr: -50, v: 70, T: 0.7 }); break;
        case 'poof': this.puff(q.x, q.y - 34, 16, 'dot', { c: ['#c9b0ff', '#fff', '#8f6bff'], s: 11, gr: -40, v: 90, T: 0.7 }); break;
        case 'jam': this.puff(q.x, q.y - 10, 8, 'dot', { c: '#f0dcb4', s: 7 }); break;
        case 'phase': { const p = this.m(e.e.x, e.e.y); this.puff(p.x, p.y - 60, 20, 'star', { c: ['#8fe0ff', '#fff'], s: 9, v: 200 }); this.shake = 0.35; this.text(p.x, p.y - 150, 'More helpers!', '#fff', true); break; }
        case 'leak': this.fortHit = 0.5; this.shake = 0.28; this.text(this.fort ? this.fort.x : q.x, (this.fort ? this.fort.y : q.y) - 120, '-' + e.n, '#ff8a8f', true); this.puff(q.x, q.y - 20, 8, 'feather', { c: '#fff', s: 8, gr: 40, T: 1 }); break;
        case 'ko': {
          const en = e.e; this.puff(q.x, q.y - 34, 7, 'star', { c: ['#ffe27a', '#fff'], s: 7, v: 120 }); this.text(q.x, q.y - 62, '+' + e.v, '#ffe27a');
          if (en.D.split) { this.puff(q.x, q.y - 40, 14, 'dot', { c: ['#b98d5c', '#d3a872'], s: 9 }); break; }
          const talk = en.D.boss || Math.random() < 0.2 && this.fly.filter(f => f.say).length < 3; this.fly.push({ type: en.type, path: en.path, d: en.d, t: 0, T: en.D.boss ? 2.6 : 1.5, say: talk ? OPF.YELPS[Math.random() * OPF.YELPS.length | 0] : null }); if (this.fly.length > 24) this.fly.shift(); if (en.D.boss) { this.shake = 0.5; this.puff(q.x, q.y - 60, 40, 'star', { c: ['#ffe27a', '#ff9fc4', '#8fe0ff', '#fff'], s: 11, v: 280 }); } break;
        }
      }
    }

    /* ---------- one picture ---------- */
    draw(dt, run) {
      const g = this.g, G = this.game; if (!G || !this.k) return; if (!this.floor) this.paint(); this.t += dt; const t = this.t, sim = this.simDt = run ? dt * run : 0;
      g.setTransform(this.k, 0, 0, this.k, 0, 0); if (this.shake > 0) { this.shake -= dt; if (OPF.Save.d.shake) g.translate(Math.sin(t * 70) * this.shake * 14, Math.cos(t * 57) * this.shake * 11); }
      g.drawImage(this.floor, 0, 0, this.W, this.H);
      /* puddles */
      for (const p of G.puddles) { const q = this.m(p.x, p.y), k = Math.min(1, p.t * 6, (p.dur - p.t) * 2), r = p.r * S * k, c = p.fizz ? ['#ff8ad0', '#ffc2e8', '#d94fa6'] : p.glue ? ['#efe6cc', '#fffaf0', '#c9ba8f'] : ['#7fd64f', '#b9f08f', '#4fa833']; g.globalAlpha = 0.86; const n = 9; g.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * 6.283, w = r * (0.86 + 0.14 * Math.sin((i % n) * 2.4 + p.id)); const X = q.x + Math.cos(a) * w, Y = q.y + 8 + Math.sin(a) * w * 0.62; if (!i) g.moveTo(X, Y); else { const am = (i - 0.5) / n * 6.283; g.quadraticCurveTo(q.x + Math.cos(am) * r * 1.1, q.y + 8 + Math.sin(am) * r * 0.68, X, Y); } } g.fillStyle = c[0]; g.fill(); g.strokeStyle = c[2]; g.lineWidth = 3; g.stroke(); E(g, q.x - r * 0.3, q.y + 2 - r * 0.12, r * 0.26, r * 0.1, c[1]); for (let i = 0; i < (p.fizz ? 5 : 2); i++) { const z = (t * (p.fizz ? 1.7 : 0.7) + i * 0.37 + p.id * 0.13) % 1; E(g, q.x + Math.sin(i * 5 + p.id) * r * 0.6, q.y + 8 + Math.cos(i * 3 + p.id) * r * 0.3 - (p.fizz ? z * 16 : 0), z * 6, z * 5, null, c[1], 2); } g.globalAlpha = 1; }
      this.overlays(g, G, t);
      for (const r of this.rings) { r.t += dt; const k = r.t / r.T; if (k < 1) { g.beginPath(); g.ellipse(r.x, r.y, r.r * k, r.r * k, 0, 0, 7); g.strokeStyle = `rgba(${r.c},${(1 - k) * 0.8})`; g.lineWidth = (r.w || 8) * (1 - k) + 2; g.stroke(); } } this.rings = this.rings.filter(r => r.t < r.T);

      /* everybody who stands on the floor, back to front */
      const Q = []; for (const p of this.props) Q.push([p.y, () => this.prop(p, t)]);
      for (const w of G.towers) { const q = this.m(w.x, w.y); Q.push([q.y + 24, () => this.tower(w, q, t)]); }
      for (const e of G.enemies) { const q = this.m(e.x, e.y); Q.push([q.y + 14, () => this.enemy(e, q, t)]); }
      for (const k of G.ducks) { const q = this.m(k.x, k.y), left = this.tall ? k.dy < 0 || k.dx < 0 : k.dx < 0; Q.push([q.y + 10, () => { D.shadow(g, q.x, q.y + 12, k.big ? 26 : 15, k.big ? 9 : 6); g.save(); g.translate(q.x, q.y + 12); g.scale(left ? -1 : 1, 1); OPF.Bits.duck(g, 0, 0, k.big ? 1.65 : 0.9, t, k.big); g.restore(); }]); }
      for (const k of G.dogs) if (k.x !== undefined) { const q = this.m(k.x, k.y); Q.push([q.y + 14, () => { D.shadow(g, q.x, q.y + 16, 30, 9); g.save(); g.translate(q.x, q.y + 16); g.scale((this.tall ? k.dy : k.dx) < 0 ? -1.05 : 1.05, 1.05); OPF.Heroes.dog(g, t, { run: true }); g.restore(); }]); }
      this.shownK += (G.pillows / G.maxPillows - this.shownK) * Math.min(1, dt * 5); if (this.fortHit > 0) this.fortHit -= dt; Q.push([this.fort.y, () => { g.save(); g.translate(this.fort.x, this.fort.y); g.scale(0.98, 0.98); OPF.drawFort(g, this.shownK, t, Math.max(0, this.fortHit)); g.restore(); }]);
      for (const f of this.fly) { f.t += sim || dt * 0.0001; f.d -= sim * (OPF.ENEMIES[f.type].boss ? 1.1 : 2.6); const p = G.routes[f.path].at(Math.max(0, f.d)), q = this.m(p.x, p.y), k = f.t / f.T; Q.push([q.y + 14, () => { g.globalAlpha = Math.max(0, Math.min(1, (1 - k) * 2.4)); const dx = this.tall ? p.dy : p.dx; this.crook(f.type, q.x, q.y + 16 - Math.abs(Math.sin(f.t * 13)) * 9, f.t * 3, true, dx >= 0); g.globalAlpha = 1; if (f.say) f.at = [q.x, q.y - (OPF.ENEMIES[f.type].boss ? 150 : 80), 1 - k]; }]); }
      Q.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
      /* tickle arms reach over people */
      for (const w of G.towers) if (w.type === 'tickle' && w.jam <= 0) for (const e of w.targets) if (!e.gone) { const a = this.m(w.x, w.y), b = this.m(e.x, e.y); OPF.feather(g, a.x + (b.x > a.x ? 14 : -14), a.y - 16, b.x + Math.sin(t * 24) * 6, b.y - 24 + Math.cos(t * 19) * 5, w.branch === 'B'); }
      this.shots(g, G, t); this.particles(g, dt); this.fly.forEach(f => { if (f.at) this.bubble(g, f.at[0], f.at[1], f.say, Math.min(1, f.at[2] * 3)); }); this.fly = this.fly.filter(f => f.t < f.T);
      if (G.level.theme === 'yard') { const r = D.rng(12); g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 46; i++) { const z = 0.6 + r(), x = (r() * this.W + Math.sin(t + i) * 20 + t * 14) % this.W, y = (r() * this.H + t * 52 * z) % this.H; g.beginPath(); g.arc(x, y, 1.6 + z * 1.4, 0, 7); g.fill(); } }
      if (G.cocoaT > 0) { g.fillStyle = `rgba(255,170,90,${0.1 + 0.04 * Math.sin(t * 5)})`; g.fillRect(0, 0, this.W, this.H); }
      if (this.aim) this.aimer(g, t); if (this.ghost) this.ghosted(g, G, t);
    }
    prop(p, t) { const g = this.g; g.save(); g.translate(p.x, p.y); if (p.live) OPF.Props[p.type](g, t); else this.sprite('prop' + p.type, 210, 200, 105, 175, 1, q => OPF.Props[p.type](q)); g.restore(); }
    tower(w, q, t) {
      const g = this.g, tx = w.tx === undefined ? null : this.m(w.tx, w.ty); if (tx) { const a = Math.atan2(tx.y - 20 - q.y, tx.x - q.x); let d = a - (w.va === undefined ? -0.4 : w.va); while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; w.va = (w.va === undefined ? -0.4 : w.va) + d * 0.25; }
      g.save(); g.translate(q.x, q.y + 2); g.scale(1.06, 1.06); OPF.Inventions[w.type](g, { lv: w.lv, branch: w.branch, aim: w.va === undefined ? -0.4 : w.va, kick: w.kick, targets: w.targets }, t + w.id);
      if (w.jam > 0) { if (w.jamK !== 'claw') { P(g, 'M-28,-14 Q-32,-40 -8,-42 Q10,-50 24,-34 Q34,-14 24,-6 Q22,8 12,-2 Q4,14 -6,0 Q-18,10 -28,-14Z', '#f0dcb4', INK, 3); E(g, -8, -30, 6, 3, '#fff'); } else { g.save(); g.translate(0, -56 + Math.sin(t * 9) * 3); P(g, 'M-4,0 Q-34,10 -26,46 Q-20,22 -2,16Z', '#ffc94a', INK, 3); P(g, 'M4,0 Q34,10 26,46 Q20,22 2,16Z', '#ffc94a', INK, 3); E(g, 0, 4, 9, 9, '#e5484d', INK, 3); g.restore(); } }
      if (!this.placing && !this.aim && this.sel !== w && this.game.canUp(w)) P(g, 'M22,-66 L38,-48 L29,-48 L29,-34 L15,-34 L15,-48 L6,-48Z', '#4fe06a', INK, 3); if (this.game.cocoaT > 0) { R(g, 18, -52, 13, 13, 3, '#e5484d', INK, 2.4); E(g, 24.5, -52, 6.5, 2.4, '#7a4a2a', INK, 1.8); P(g, 'M24,-57 q4,-5 0,-10', null, 'rgba(255,255,255,.8)', 2.4); } g.restore();
    }
    enemy(e, q, t) {
      const g = this.g, boss = e.D.boss, dx = this.tall ? e.dy : e.dx, dy = this.tall ? e.dx : e.dy; if (dx < -0.1) e.left = true; else if (dx > 0.1) e.left = false; e.an = (e.an || e.wob) + (e.sp || 0) * 1.25 * (this.simDt || 0);
      const held = e.hold > 0, y = q.y + 16 - (held ? 14 + Math.sin(t * 4 + e.wob) * 4 : 0), hh = boss ? (boss > 1 ? 172 : 136) : e.D.fly ? 118 : e.type === 'coat' ? 100 : e.type === 'raccoon' ? 48 : 82; D.shadow(g, q.x, q.y + 16, boss ? 40 : 21, boss ? 13 : 8);
      if (e.vanish > 0) g.globalAlpha = 0.35; else if (e.D.hide && e.seen > 0) { D.glow(g, q.x, q.y - 20, 46, '255,230,130', 0.45); }
      if (e.dash > 0) for (let i = 1; i < 4; i++) L(g, [q.x - dx * (40 + i * 16), q.y - 10 - i * 9, q.x - dx * (62 + i * 22), q.y - 10 - i * 9], 'rgba(255,255,255,.8)', 4);
      const sq = e.hurt > 0 ? 1.07 : 1; this.crook(e.type, q.x, y, held || e.stop ? 0.1 : e.an * 2.2, e.stun > 0 || held, e.left, sq); g.globalAlpha = 1;
      if (e.D.hide && e.seen > 0) { E(g, q.x + 20, y - hh + 8, 9, 9, '#ffe27a', INK, 2.4); g.fillStyle = INK; g.font = '800 14px Grandstander,sans-serif'; g.textAlign = 'center'; g.fillText('!', q.x + 20, y - hh + 13); }
      if (held) { const r = (boss ? 74 : 44) + Math.sin(t * 6) * 1.5; E(g, q.x, y - hh * 0.46, r, r, 'rgba(190,235,255,.30)', 'rgba(255,255,255,.95)', 3); g.beginPath(); g.arc(q.x, y - hh * 0.46, r - 8, 3.5, 4.5); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); }
      if (e.shield > 0) E(g, q.x, y - hh * 0.5, 90, 96, `rgba(120,220,255,${0.2 + 0.1 * Math.sin(t * 10)})`, '#bff0ff', 5);
      if (e.slow > 0.05 && !e.D.boss) { E(g, q.x - 7, q.y + 15, 9, 4, '#8fe05f', '#4fa833', 2); E(g, q.x + 9, q.y + 15, 7, 3.4, '#8fe05f', '#4fa833', 2); }
      if (e.dotT > 0) for (let i = 0; i < 3; i++) { const z = (t * 1.1 + i / 3) % 1; E(g, q.x - 14 + i * 14, y - hh * 0.6 - z * 24, 6 + z * 6, 5 + z * 5, `rgba(170,205,80,${0.6 * (1 - z)})`); }
      if (e.stun > 0) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; star(g, q.x + Math.cos(a) * 22, y - hh - 2 + Math.sin(a) * 6, 5.5, '#ffe27a', INK, 1.6); }
      if (e.hyped && !boss) { L(g, [q.x - 22, y - 30, q.x - 30, y - 34], '#ff6b6b', 4); L(g, [q.x + 22, y - 30, q.x + 30, y - 34], '#ff6b6b', 4); P(g, `M${(q.x | 0) - 5},${(y - hh - 4) | 0} l5,-8 l5,8`, null, '#ff6b6b', 4); }
      if (e.hp < e.max && !boss) { const w = 44, k = e.hp / e.max; R(g, q.x - w / 2 - 2, y - hh - 6, w + 4, 9, 4.5, INK); R(g, q.x - w / 2, y - hh - 4, Math.max(4, w * k), 5, 2.5, k > 0.5 ? '#7fe06a' : k > 0.25 ? '#ffd35c' : '#ff7a6b'); }
    }
    shots(g, G, t) {
      /* the newer gadgets, drawn simply: strings, beams, jets and yo-yos */
      const line = (x0, y0, x1, y1, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }, dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.strokeStyle = '#2b2540'; g.lineWidth = 2; g.stroke(); };
      for (const [a, b] of G.links) { const p = this.m(a.x, a.y), q = this.m(b.x, b.y); line(p.x, p.y - 40, q.x, q.y - 26, 'rgba(255,255,255,.7)', 2); }
      for (const y of G.yoyos) { const p = this.m(y.src.x, y.src.y), q = this.m(y.x, y.y); line(p.x, p.y - 30, q.x, q.y - 14, '#fff', 2); dot(q.x, q.y - 14, 12, '#ea3842'); }
      for (const w of G.towers) { const p = this.m(w.x, w.y); if (w.type === 'beam' && w.jam <= 0) w.targets.forEach(e => { if (e.gone) return; const q = this.m(e.x, e.y); line(p.x, p.y - 28, q.x, q.y - 18, 'rgba(255,220,90,.75)', 5 + 9 * (w.ramp[e.id] || 0)); }); if (w.type === 'fizz' && w.jetT > 0) w.jets.forEach(j => { const q = this.m(w.x + Math.cos(j.a) * j.len, w.y + Math.sin(j.a) * j.len); line(p.x, p.y - 22, q.x, q.y - 14, 'rgba(240,180,110,.75)', 26); line(p.x, p.y - 22, q.x, q.y - 14, 'rgba(255,248,230,.8)', 10); }); }
      for (const e of G.enemies) if (e.drag > 0 && e.yankBy) { const p = this.m(e.yankBy.x, e.yankBy.y), q = this.m(e.x, e.y); line(p.x, p.y - 26, q.x, q.y - 22, '#ff5a8a', 4); dot(q.x, q.y - 22, 9, '#ea3842'); }
      for (const p of G.shots) {
        if (p.kind === 'gum' && !p.T) { const q = this.m(p.x, p.y); dot(q.x, q.y - 14, 6, ['#ff5a5a', '#ffd84a', '#5fe07a', '#5fc8ff', '#ff8fd0', '#fff'][p.i % 6]); continue; } if (p.kind === 'yank') { const a = this.m(p.src.x, p.src.y), q = this.m(p.x, p.y); line(a.x, a.y - 26, q.x, q.y - 14, '#ff5a8a', 4); dot(q.x, q.y - 14, 9, '#ea3842'); continue; }
        if (p.kind === 'pillows') { const q = this.m(p.tx, p.ty), k = p.t / p.T; E(g, q.x, q.y, p.r * S * k, p.r * S * k, 'rgba(40,20,70,.22)'); for (let i = 0; i < 9; i++) D.pillow(g, q.x + Math.cos(i * 2.4) * (i * 9), q.y + Math.sin(i * 2.4) * (i * 6) - (1 - k) * (520 + i * 46), 1.15, ['#8fd0f0', '#ffd35c', '#ff9fc4', '#b8a0ff', '#fff'][i % 5], t * 5 + i, '#fff'); continue; }
        const q = this.m(p.x, p.y);
        if (p.T) { /* arcs: the shadow slides on the floor while the thing flies above it */ const a = this.m(p.sx, p.sy), b = this.m(p.tx, p.ty), k = Math.min(1, p.t / p.T), h = Math.sin(k * Math.PI) * (p.kind === 'mallow' ? 120 : 64), x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k; D.shadow(g, x, y + 6, 10, 5, 0.2);
          if (p.kind === 'mallow') OPF.Bits.mallow(g, x, y - h, p.big ? 2 : 1.05, t * 9); else if (p.kind === 'goo') { E(g, x, y - h, 11, 9, p.fizz ? '#ff8ad0' : p.glue ? '#efe6cc' : '#7fd64f', INK, 2.6); E(g, x - 3, y - h - 3, 3, 2, '#fff'); } else if (p.kind === 'snowball') E(g, x, y - h, 11, 11, '#fff', INK, 2.6); else if (p.kind === 'dough' || p.kind === 'yarn' || ['pillow', 'ticket', 'book', 'gum', 'pie', 'cog', 'tag'].includes(p.kind) || p.kind === 'ball' || p.kind === 'plunger') E(g, x, y - h, 15, 12, '#f0dcb4', INK, 3); else { D.gear(g, x, y - h, 15, t * 8); } continue; }
        if (p.kind === 'kernel') { E(g, q.x, q.y, 6, 6, '#fff6d8', INK, 2); continue; } if (p.kind === 'plane' || p.kind === 'dragon') { g.save(); g.translate(q.x, q.y); g.rotate(p.a || 0); P(g, 'M20,0 L-14,-12 L-7,0 L-14,12Z', p.kind === 'plane' ? '#fff' : '#ff6b6b', INK, 2.6); g.restore(); continue; } if (p.kind === 'sock') OPF.Bits.sock(g, q.x, q.y, 0.95, t * 14, p.stink ? '#9fbf4a' : '#fff'); else { const r = 14 + Math.sin(t * 9) * 1.5; E(g, q.x, q.y, r, r, 'rgba(200,240,255,.5)', '#fff', 2.6); E(g, q.x - 5, q.y - 5, 3.4, 2.4, '#fff'); }
      }
    }
    particles(g, dt) {
      for (const p of this.parts) { p.t += dt; p.vy += p.gr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; const k = 1 - p.t / p.T; if (k <= 0) continue; g.globalAlpha = Math.min(1, k * 2);
        if (p.kind === 'star') star(g, p.x, p.y, p.s, p.c, INK, 1.4, p.r); else if (p.kind === 'feather') { g.save(); g.translate(p.x, p.y); g.rotate(p.r); E(g, 0, 0, p.s * 0.4, p.s, p.c, INK, 1.2); g.restore(); } else if (p.kind === 'pillow') D.pillow(g, p.x, p.y, p.s, p.c, p.r); else if (p.kind === 'bub') E(g, p.x, p.y, p.s, p.s, 'rgba(220,245,255,.4)', '#fff', 1.8); else E(g, p.x, p.y, p.s * k, p.s * k, p.c); }
      g.globalAlpha = 1; this.parts = this.parts.filter(p => p.t < p.T); g.textAlign = 'center';
      for (const s of this.say) { s.t += dt; const k = s.t / s.T; if (k >= 1) continue; g.globalAlpha = Math.min(1, (1 - k) * 2.5); const z = s.big ? 34 : 21; g.font = `800 ${z}px Grandstander,sans-serif`; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = INK; const y = s.y - k * 34; g.strokeText(s.s, s.x, y); g.fillStyle = s.c; g.fillText(s.s, s.x, y); } g.globalAlpha = 1; this.say = this.say.filter(s => s.t < s.T);
    }
    bubble(g, x, y, s, a) { if (!s) return; g.globalAlpha = a; g.font = '700 18px Grandstander,sans-serif'; g.textAlign = 'center'; const w = g.measureText(s).width + 24; x = Math.max(w / 2 + 6, Math.min(this.W - w / 2 - 6, x)); y = Math.max(36, y); R(g, x - w / 2, y - 28, w, 32, 13, '#fff', INK, 3); P(g, `M${(x - 6) | 0},${(y + 2) | 0} L${x | 0},${(y + 14) | 0} L${(x + 8) | 0},${(y + 2) | 0}`, '#fff', INK, 3); R(g, x - 8, y - 4, 18, 6, 0, '#fff'); g.fillStyle = INK; g.fillText(s, x, y - 6); g.globalAlpha = 1; }
    ring(g, x, y, r, ok, t) { E(g, x, y, r, r, ok ? 'rgba(255,240,170,.17)' : 'rgba(255,90,100,.16)'); g.save(); g.setLineDash([15, 11]); g.lineDashOffset = -t * 24; E(g, x, y, r, r, null, ok ? '#fff6cf' : '#ff8a8f', 4); g.restore(); }
    overlays(g, G, t) {
      if (this.placing) { for (let r = 0; r < OPF.ROWS; r++) for (let c = 0; c < OPF.COLS; c++) if (G.canBuild(c, r)) { const q = this.m(c, r), only = this.only; if (only && (only[0] !== c || only[1] !== r)) continue; const p = 0.5 + 0.5 * Math.sin(t * 4 + c + r); R(g, q.x + 9, q.y + 9, S - 18, S - 18, 14, `rgba(255,248,200,${(only ? 0.4 : 0.15) + p * 0.1})`, `rgba(255,255,255,${only ? 0.95 : 0.55})`, only ? 5 : 2.6); } }
      if (this.sel && G.towers.includes(this.sel)) { const q = this.m(this.sel.x, this.sel.y); this.ring(g, q.x, q.y, G.range(this.sel) * S, true, t); R(g, q.x - 41, q.y - 41, 82, 82, 16, null, '#ffe27a', 4); }
      if (!G.wave && !G.enemies.length) G.routes.forEach(rt => { for (let i = 0; i < 5; i++) { const d = (t * 1.6 + i * 1.1) % 5.5, p = rt.at(d + 0.4), q = this.m(p.x, p.y), a = this.tall ? Math.atan2(p.dx, p.dy) : Math.atan2(p.dy, p.dx); g.save(); g.translate(q.x, q.y); g.rotate(a); g.globalAlpha = Math.sin(d / 5.5 * 3.14) * 0.95; P(g, 'M-9,-15 L9,0 L-9,15', null, INK, 13); P(g, 'M-9,-15 L9,0 L-9,15', null, '#ffe27a', 7); g.restore(); g.globalAlpha = 1; } });
    }
    ghosted(g, G, t) { const h = this.ghost, c = Math.floor(h.x), r = Math.floor(h.y), ok = G.canBuild(c, r) && (!this.only || (this.only[0] === c && this.only[1] === r)); if (c < 0 || r < 0 || c >= OPF.COLS || r >= OPF.ROWS) return; const q = this.m(c + 0.5, r + 0.5); this.ring(g, q.x, q.y, OPF.TOWERS[h.type].levels[0].range * (1 + 0.04 * G.pk('scope')) * S, ok, t); g.globalAlpha = ok ? 0.85 : 0.4; g.save(); g.translate(q.x, q.y + 2); g.scale(1.06, 1.06); OPF.Inventions[h.type](g, { lv: 1, aim: -0.4, kick: 0, targets: [] }, t); g.restore(); g.globalAlpha = 1; }
    aimer(g, t) { const q = this.m(this.aim.x, this.aim.y), r = OPF.ABILITIES.pillow.r * S; this.ring(g, q.x, q.y, r, true, t); D.pillow(g, q.x, q.y - 8 + Math.sin(t * 6) * 5, 1.4, '#8fd0f0', 0.1, '#fff'); }
  }
  OPF.View = View;
})(window.OPF = window.OPF || {});
