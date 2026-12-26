/* INVENTIONS ARTWORK. Center of the floor tile is (0,0).
   t = { lv, branch, aim (radians), kick 0..1, targets }, time = seconds */
(function (OPF) {
  const D = OPF.D, { P, E, R, L, limb, star, INK } = D;
  const trim = t => t.lv >= 4 ? (t.branch === 'A' ? '#ff6b9a' : '#8f6bff') : ['#b98d5c', '#b98d5c', '#cfd6e6', '#ffc94a'][t.lv];
  function base(g, t) {
    D.shadow(g, 3, 27, 36, 14);
    P(g, 'M-30,2 L30,2 L33,28 Q0,37 -33,28Z', '#a87a48', INK, 3.2); E(g, 0, 2, 30, 10, '#cfa06a', INK, 3.2);
    P(g, 'M-31.5,14 Q0,23 31.5,14 L32,21 Q0,30 -32.4,21Z', trim(t), INK, 2.2);
    if (t.lv >= 4) star(g, 0, 23, 8.5, '#fff', INK, 2.2); else for (let i = 0; i < t.lv; i++) star(g, (i - (t.lv - 1) / 2) * 13, 23, 5.2, '#fff', INK, 1.6);
  }
  const flip = (g, a, f) => { g.save(); g.rotate(a); if (Math.cos(a) < 0) g.scale(1, -1); f(); g.restore(); };
  const sock = (g, x, y, s, r, c) => { g.save(); g.translate(x, y); g.rotate(r || 0); g.scale(s, s); E(g, 0, 0, 10, 8.5, c || '#fff', INK, 2.6); P(g, 'M-3,-8 Q5,-2 2,8', null, INK, 1.8); L(g, [-7, -4, -5, 5], c === '#9fbf4a' ? '#6d8a2a' : '#e5484d', 3); g.restore(); };
  const mallow = (g, x, y, s, r) => { g.save(); g.translate(x, y); g.rotate(r || 0); g.scale(s, s); R(g, -10, -8.5, 20, 17, 6.5, '#fff', INK, 2.6); E(g, 0, -4, 6.5, 2.2, '#ffe3ea'); L(g, [-5, 3, 4, 4], '#f3cfd8', 2.4); g.restore(); };
  const duck = (g, x, y, s, p, big) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(p * 7) * 0.13); const f = Math.sin(p * 14) * 4; E(g, -4 + f, 0, 6, 3, '#ef7f3a', INK, 2); E(g, 5 - f, 0, 6, 3, '#ef7f3a', INK, 2);
    P(g, 'M-19,-16 Q-26,-26 -22,-28 Q-12,-24 0,-22 Q18,-20 15,-8 Q10,0 -3,-1 Q-16,-2 -19,-16Z', '#ffd84a', INK, 2.8); P(g, 'M-12,-15 Q-4,-20 4,-14 Q0,-7 -8,-9Z', '#f2b41f', INK, 2); E(g, 10, -30, 11, 10, '#ffd84a', INK, 2.8); P(g, 'M19,-32 Q29,-31 27,-27 Q22,-24 17,-26Z', '#ef7f3a', INK, 2.2); E(g, 12, -32, 2.6, 3.2, INK); E(g, 13, -33.4, 1, 1, '#fff');
    if (big) { L(g, [6, -38, 15, -35], INK, 3); [-18, -10, -2].forEach(q => P(g, `M${q - 3},-23 l4,-9 l4,9Z`, '#7fc46b', INK, 2)); } g.save(); g.translate(-10, -14); g.rotate(Math.PI / 4); g.scale(Math.cos(p * 8), 1); E(g, -5, 0, 4, 4, '#cfd6e6', INK, 2); E(g, 5, 0, 4, 4, '#cfd6e6', INK, 2); g.restore(); g.restore();
  };
  OPF.Bits = { sock, mallow, duck };

  OPF.Inventions = {
    sock(g, t, time) {
      base(g, t); if (t.lv >= 2) { sock(g, -21, -2, 0.75, 0.4, '#bfe9f2'); sock(g, 21, 0, 0.7, -0.5, '#ffd9e0'); }
      const stink = t.branch === 'B', gat = t.branch === 'A'; E(g, 0, -8, 15, 11, '#56689f', INK, 3);
      flip(g, 0, () => { }); g.save(); g.translate(0, -20); flip(g, t.aim, () => {
        const k = t.kick * 7; g.translate(-k, 0);
        if (gat) { [-9, 9, 0].forEach((y, i) => { R(g, -10, y - 6, 44, 12, 4, ['#e8836b', '#e8836b', '#e5484d'][i], INK, 2.8); E(g, 34, y, 3.5, 6, '#3b2a4a', INK, 2.4); }); R(g, -18, -15, 18, 30, 7, '#ffc94a', INK, 3); g.save(); g.translate(-9, 0); g.rotate(time * (t.kick > 0 ? 12 : 1)); L(g, [-6, 0, 6, 0], INK, 3); L(g, [0, -6, 0, 6], INK, 3); g.restore(); }
        else { const c = stink ? '#8fae48' : t.lv >= 3 ? '#e5484d' : t.lv === 2 ? '#e8836b' : '#d3a872'; P(g, 'M-20,-10 L30,-13 L30,13 L-20,10 Q-26,0 -20,-10Z', c, INK, 3.2); R(g, 24, -15, 9, 30, 3, stink ? '#c9dd7a' : '#fff8e8', INK, 2.8); R(g, -6, -12, 9, 24, 1, '#cfd6e6', INK, 2.2); L(g, [-15, -5, 18, -8], 'rgba(255,255,255,.45)', 3.4); if (t.kick < 0.5) sock(g, 32, 0, 0.85, 0.3, stink ? '#9fbf4a' : '#fff'); }
      }); g.restore();
      if (stink) for (let i = 0; i < 3; i++) { const q = (time * 0.5 + i / 3) % 1; g.globalAlpha = Math.sin(q * 3.14) * 0.8; P(g, `M${-12 + i * 12},${-34 - q * 18} q5,-5 0,-10 q-5,-5 0,-10`, null, '#9fbf4a', 3); g.globalAlpha = 1; }
    },
    mallow(g, t, time) {
      base(g, t); const s = Math.cos(t.aim) < 0 ? -1 : 1, jumbo = t.branch === 'B', storm = t.branch === 'A'; g.save(); g.scale(s, 1);
      [-19, 17].forEach(x => { E(g, x, 0, 9, 9, '#e5484d', INK, 3); E(g, x, 0, 3, 3, '#fff'); });
      const pot = (x, y, k, r, c) => { g.save(); g.translate(x, y + t.kick * 5); g.rotate(r); g.scale(k, k * (1 - t.kick * 0.14)); P(g, 'M-18,-20 L-16,10 Q0,18 16,10 L18,-20Z', c, INK, 3.2); L(g, [-11, -13, -10, 5], 'rgba(255,255,255,.5)', 4); E(g, 0, -20, 18, 6.5, '#4a4468', INK, 3.2); R(g, 15, -10, 13, 7, 3, '#4a4468', INK, 2.6); if (t.kick < 0.6) { mallow(g, -5, -24, 0.7, 0.3); mallow(g, 7, -25, 0.75, -0.2); mallow(g, 0, -29, 0.7, 0.1); } g.restore(); };
      const c = t.lv >= 3 ? '#4aa8e0' : t.lv === 2 ? '#6fbf9f' : '#8f9bb8'; if (storm) { pot(-15, -8, 0.72, -0.1, '#ff9fb0'); pot(15, -8, 0.72, 0.35, '#8a5a2b'); pot(1, -14, 0.85, 0.18, '#ffc94a'); } else if (jumbo) { pot(0, -12, 1.25, 0.14, '#8f6bff'); if (t.kick < 0.5) mallow(g, 4, -46, 1.7, 0.1); } else pot(0, -10, 1, 0.2, c); g.restore();
    },
    goo(g, t, time) {
      base(g, t); const fizz = t.branch === 'B', glue = t.branch === 'A', c = fizz ? '#ff8ad0' : glue ? '#f2ead2' : '#7fd64f', c2 = fizz ? '#d94fa6' : glue ? '#cdbf94' : '#4fa833';
      P(g, 'M-20,-34 L-17,0 Q0,7 17,0 L20,-34Z', 'rgba(215,240,250,.95)', INK, 3.2); const l = -22 - t.lv * 1.5 + Math.sin(time * 2.4) * 1.6; P(g, `M-18.5,${l} Q-9,${l - 5 + t.kick * 6} 0,${l} Q9,${l + 5} 18.5,${l} L16,-1 Q0,5 -16,-1Z`.replace(/(\.\d)\d+/g, '$1'), c);
      for (let i = 0; i < 4; i++) { const q = (time * 0.6 + i * 0.27) % 1; E(g, -10 + i * 7, -3 - q * 18, 2.3, 2.3, 'rgba(255,255,255,.75)'); } L(g, [-14, -30, -12, -7], 'rgba(255,255,255,.75)', 3.4); P(g, 'M-20,-34 L-17,0 Q0,7 17,0 L20,-34', null, INK, 3.2);
      R(g, -23, -42, 46, 10, 4, t.lv >= 3 ? '#e5484d' : '#5a5f80', INK, 3); g.save(); g.translate(0, -44); const a = Math.cos(t.aim) < 0 ? -1 : 1; g.scale(a * (1 + t.kick * 0.12), 1 - t.kick * 0.2); limb(g, [0, 0, 0, -10, 15, -14], '#cfd6e6', 7); E(g, 18, -14, 5, 6, c, INK, 2.6); P(g, 'M17,-9 Q15,0 18,2 Q22,0 20,-9Z', c, c2, 1.5); g.restore();
    },
    bubble(g, t, time) {
      base(g, t); const s = Math.cos(t.aim) < 0 ? -1 : 1, party = t.branch === 'A', soap = t.branch === 'B'; g.save(); g.scale(s, 1);
      R(g, -24, -24, 17, 26, 5, soap ? '#ffc94a' : '#ff9fb0', INK, 3); R(g, -20, -31, 9, 8, 2, '#fff', INK, 2.6); E(g, -15.5, -11, 5, 5, '#fff'); limb(g, [6, 0, 8, -16], '#5a5f80', 6);
      const rings = party ? [[8, -44, 13], [25, -26, 11], [-6, -28, 10]] : [[9, -29, soap ? 19 : 16]]; rings.forEach(([x, y, r], i) => { g.save(); g.translate(x, y); g.rotate(time * (2 + t.kick * 14) + i); for (let k = 0; k < 6; k++) { g.rotate(Math.PI / 3); E(g, r - 1, 0, 4, 4, ['#4aa8e0', '#8f6bff', '#2a9d9a'][i % 3], INK, 2); } g.restore(); E(g, x, y, r - 2, r - 2, 'rgba(190,235,250,.55)', INK, 3); P(g, `M${x - r * 0.45},${y - r * 0.2} Q${x - r * 0.3},${y - r * 0.6} ${x + r * 0.1},${y - r * 0.6}`, null, '#fff', 3); }); g.restore();
      for (let i = 0; i < 3; i++) { const q = (time * 0.35 + i / 3) % 1; E(g, s * (14 + Math.sin(q * 8 + i) * 7), -42 - q * 26, 3 + i, 3 + i, 'rgba(220,245,255,' + 0.5 * (1 - q) + ')', `rgba(255,255,255,${1 - q})`, 1.6); }
    },
    tickle(g, t, time) {
      base(g, t); const b = t.targets && t.targets.length ? Math.sin(time * 22) * 1.6 : Math.sin(time * 2) * 1; g.save(); g.translate(b, 0); const c = t.branch === 'A' ? '#ff9fb0' : t.branch === 'B' ? '#8f6bff' : t.lv >= 3 ? '#e5484d' : t.lv === 2 ? '#4aa8e0' : '#6fbf9f';
      if (!t.targets || !t.targets.length) feather(g, 20, -18, 34 + Math.sin(time * 2) * 3, -40, t.branch === 'B');
      R(g, -19, -32, 38, 34, 9, c, INK, 3.2); L(g, [-13, -25, -13, -6], 'rgba(255,255,255,.5)', 4); R(g, -11, -16, 22, 11, 3, '#fff8e8', INK, 2.2); [-5, 1, 7].forEach((x, i) => L(g, [x - 1, -13, x - 1, -8], ['#e5484d', '#ffc94a', '#2a9d9a'][i], 3));
      P(g, 'M-17,-33 Q-18,-54 0,-54 Q18,-54 17,-33Z', '#dfe5f2', INK, 3.2); const ex = Math.cos(t.aim) * 2.4, ey = Math.sin(t.aim) * 2; [-7, 7].forEach(x => { E(g, x, -43, 5.6, 6, '#fff', INK, 2.2); E(g, x + ex, -43 + ey, 2.7, 3, INK); }); P(g, 'M-5,-35 Q0,-32 5,-35', null, INK, 2.2); L(g, [0, -54, 0, -62], INK, 3); E(g, 0, -64, 4.5, 4.5, (time * 3 | 0) % 2 ? '#ffc94a' : '#ff6b6b', INK, 2.4); g.restore();
    },
    lamp(g, t, time) {
      base(g, t); const disco = t.branch === 'A', gold = t.branch === 'B', p = 0.8 + Math.sin(time * 2.6) * 0.12; D.glow(g, 0, -32, 62, disco ? '255,140,210' : '255,220,120', 0.5 * p); limb(g, [0, 0, 0, -16], '#8a5a2b', 7);
      if (disco) { L(g, [0, -58, 0, -50], INK, 3); E(g, 0, -34, 19, 19, '#cfd6e6', INK, 3.2); g.save(); g.beginPath(); g.arc(0, -34, 17.5, 0, 7); g.clip(); for (let y = -3; y < 4; y++) for (let x = -4; x < 5; x++) { const k = (x * 7 + y * 13 + (time * 5 | 0)) % 5; g.fillStyle = ['#ff8ad0', '#fff', '#9fd8ff', '#c9b0ff', '#ffe27a'][(k + 5) % 5]; g.fillRect(x * 7 + ((time * 9) % 7) - 6, -34 + y * 7 - 3, 5.6, 5.6); } g.restore(); E(g, -7, -42, 4, 3, '#fff'); for (let i = 0; i < 4; i++) { const a = time + i * 1.57; star(g, Math.cos(a) * 30, -34 + Math.sin(a) * 22, 4 + Math.sin(time * 6 + i) * 2, '#fff'); } }
      else if (gold) { P(g, 'M-24,-20 Q0,-6 22,-20 Q36,-28 38,-38 Q26,-36 18,-30 Q0,-40 -18,-30Z', '#ffc94a', INK, 3.2); P(g, 'M-22,-26 Q-38,-34 -32,-20 Q-26,-14 -18,-18', null, INK, 4); P(g, 'M-9,-34 Q0,-46 9,-34Z', '#f2a71f', INK, 3); E(g, 0, -45, 4, 4, '#e5484d', INK, 2.4); L(g, [-12, -27, 6, -26], 'rgba(255,255,255,.7)', 3.4); for (let i = 0; i < 3; i++) { const q = (time * 0.6 + i / 3) % 1; star(g, 38 + Math.sin(q * 6) * 6, -42 - q * 24, 5 * (1 - q) + 1, '#fff3b0', '#e8b04b', 1.4); } }
      else { P(g, 'M7,-56 Q-20,-54 -20,-33 Q-19,-12 6,-12 Q17,-13 21,-22 Q-2,-20 -3,-36 Q-3,-48 7,-56Z', D.grad(g, 0, -56, 0, -12, '#fff6c4', '#ffd35c'), INK, 3.2); E(g, -11, -33, 2.2, 2.8, INK); P(g, 'M-13,-25 Q-9,-21 -6,-24', null, INK, 2.2); if (t.lv >= 2) star(g, 13, -40, 8, '#fff3b0', INK, 2.4, time * 0.6); if (t.lv >= 3) star(g, 25, -56, 6, '#fff3b0', INK, 2.2, -time * 0.6); }
    },
    boom(g, t, time) {
      base(g, t); const drop = t.branch === 'A', lull = t.branch === 'B', k = 1 + t.kick * 0.13; g.save(); g.translate(0, -4); g.scale(k, 2 - k); P(g, 'M-20,-36 Q-20,-50 0,-50 Q20,-50 20,-36', null, INK, 8); P(g, 'M-20,-36 Q-20,-50 0,-50 Q20,-50 20,-36', null, '#cfd6e6', 3.4);
      const c = drop ? '#ff6b9a' : lull ? '#8fa9ff' : t.lv >= 3 ? '#e5484d' : t.lv === 2 ? '#ef9f3a' : '#5a5f80'; R(g, -33, -36, 66, 36, 8, c, INK, 3.4); L(g, [-26, -31, 24, -31], 'rgba(255,255,255,.45)', 3); [-18, 18].forEach(x => { const r = 11.5 + t.kick * 2; E(g, x, -15, r, r, '#2f2a4d', INK, 2.6); E(g, x, -15, r * 0.62, r * 0.62, '#8f9bb8'); E(g, x, -15, r * 0.26, r * 0.26, '#2f2a4d'); }); R(g, -6, -26, 12, 9, 2, '#fff8e8', INK, 2); for (let i = 0; i < 4; i++) L(g, [-4.5 + i * 3, -5, -4.5 + i * 3, -7 - Math.abs(Math.sin(time * 7 + i * 1.7)) * 6], '#ffe27a', 2.2); g.restore();
      if (t.kick > 0) { g.globalAlpha = t.kick; g.fillStyle = '#fff'; g.font = '800 20px Grandstander,sans-serif'; g.fillText(lull ? 'z' : '♪', 24, -46 - (1 - t.kick) * 18); g.fillText(lull ? 'z' : '♫', -36, -48 - (1 - t.kick) * 14); g.globalAlpha = 1; }
    },
    duck(g, t, time) {
      base(g, t); const s = Math.cos(t.aim) < 0 ? -1 : 1, c = t.lv >= 3 ? '#ff9fb0' : t.lv === 2 ? '#8fd0f0' : '#fff'; g.save(); g.scale(s, 1); P(g, 'M-31,-22 Q-29,2 -14,3 L14,3 Q29,2 31,-22Z', c, INK, 3.2); L(g, [-23, -14, -18, -4], 'rgba(255,255,255,.8)', 4); R(g, -34, -27, 68, 8, 4, '#fff', INK, 3); [[-20, -28, 6], [-10, -31, 7], [14, -30, 6], [23, -28, 5]].forEach(([x, y, r]) => E(g, x, y + Math.sin(time * 2 + x) * 1, r, r, '#fff', '#a9cfe8', 2)); if (t.branch === 'B') { duck(g, -16, -24, 0.55, 0); duck(g, 16, -24, 0.55, 0); } if (t.kick < 0.5) duck(g, 1, -24 + Math.sin(time * 2) * 1.5, t.branch === 'A' ? 1.15 : 0.85, 0, t.branch === 'A'); limb(g, [-28, -26, -30, -38, -22, -42], '#cfd6e6', 5); g.restore();
    }
  };
  /* a springy arm that ends in a feather */
  function feather(g, x0, y0, x1, y1, big) {
    const n = 9, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, px = -dy / l, py = dx / l, pts = []; for (let i = 0; i <= n; i++) { const k = i / n, s = (i % 2 ? 1 : -1) * (i && i < n ? 4.5 : 0); pts.push(x0 + dx * k + px * s, y0 + dy * k + py * s); } L(g, pts, INK, 6); L(g, pts, '#cfd6e6', 2.6);
    g.save(); g.translate(x1, y1); g.rotate(Math.atan2(dy, dx) + Math.PI / 2); g.scale(big ? 1.35 : 1, big ? 1.35 : 1); P(g, 'M0,4 Q-12,-6 -8,-20 Q-5,-30 2,-33 Q11,-24 8,-10 Q6,0 0,4Z', big ? '#c9a6ff' : '#ff9fc4', INK, 2.6); L(g, [0, 6, 1, -24], '#fff', 2.2); L(g, [-6, -14, 0, -9], INK, 1.6); L(g, [7, -18, 1, -13], INK, 1.6); g.restore();
  }
  OPF.feather = feather;
})(window.OPF = window.OPF || {});
