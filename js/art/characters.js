/* CHARACTERS: the gang, the kids, the dog. Feet are at (0,0), up is negative.
   Every burglar is drawn from one shared body so the gang looks like a gang. */
(function (OPF) {
  const D = OPF.D, { P, E, R, L, limb, star, INK } = D, T = Math.PI * 2;

  function eyes(g, x, y, s, dazed, mood) {
    if (dazed) { [-1, 1].forEach(k => { E(g, x + k * 7 * s, y, 5.5 * s, 5.5 * s, '#fff', INK, 1.6); g.beginPath(); for (let a = 0; a < 11; a += 0.5) g.lineTo(x + k * 7 * s + Math.cos(a) * a * 0.42 * s, y + Math.sin(a) * a * 0.42 * s); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke(); }); return; }
    [-1, 1].forEach(k => { E(g, x + k * 6.5 * s, y, 5 * s, 5.6 * s, '#fff'); E(g, x + k * 6.5 * s + 1.8 * s, y + 0.6, 2.5 * s, 3 * s, INK); E(g, x + k * 6.5 * s + 2.6 * s, y - 0.8, 0.9 * s, 0.9 * s, '#fff'); });
    if (mood === 'mean') { L(g, [x - 12 * s, y - 8 * s, x - 3 * s, y - 5 * s], INK, 2.6); L(g, [x + 12 * s, y - 8 * s, x + 3 * s, y - 5 * s], INK, 2.6); }
  }
  function feet(g, p, o) {
    const w = o.fw || 12, sw = Math.sin(p * T) * (o.step || 10), l1 = Math.max(0, Math.cos(p * T)) * 6, l2 = Math.max(0, -Math.cos(p * T)) * 6;
    [[-w * 0.55 - sw, l2], [w * 0.55 + sw, l1]].forEach(([x, l], i) => { limb(g, [i ? w * 0.4 : -w * 0.4, -(o.leg || 20), x, -8 - l], o.pants || '#3b4a7a', 8); P(g, `M${x - 7},${-1 - l} Q${x - 8},${-11 - l} ${x},${-10 - l} Q${x + 13},${-9 - l} ${x + 12},${-1 - l}Z`, o.shoe || '#4a3350', INK, 2.6); });
  }
  function stripes(g, d, base, stripe, y0, y1, gap) { P(g, d, base); g.save(); g.clip(new Path2D(d)); for (let y = y0; y < y1; y += gap) L(g, [-60, y + 3, 0, y + 6, 60, y + 3], stripe, gap * 0.42); g.fillStyle = 'rgba(40,20,80,.14)'; g.beginPath(); g.ellipse(-26, (y0 + y1) / 2, 18, 50, 0, 0, 7); g.fill(); g.restore(); P(g, d, null, INK, 3.2); }
  function face(g, x, y, o, dazed) {
    const s = o.hs || 1, sk = o.skin || '#f4c199';
    E(g, x, y, 19 * s, 17.5 * s, sk, INK, 3.2);
    g.save(); g.beginPath(); g.ellipse(x, y, 17.5 * s, 16 * s, 0, 0, 7); g.clip(); E(g, x + 3, y + 12 * s, 15 * s, 8 * s, 'rgba(60,40,80,.20)'); g.restore();
    if (o.mask !== false) { P(g, `M${x - 18 * s},${y - 7 * s} Q${x},${y - 11 * s} ${x + 19 * s},${y - 7 * s} L${x + 18.5 * s},${y + 4 * s} Q${x + 8 * s},${y + 6 * s} ${x + 2 * s},${y + 1 * s} Q${x - 6 * s},${y + 6 * s} ${x - 18 * s},${y + 3 * s}Z`, o.maskC || '#2f2a4d'); }
    eyes(g, x + 3 * s, y - 2.5 * s, s, dazed, o.mood);
    E(g, x + 13 * s, y + 4 * s, 7 * s, 5.4 * s, o.nose || '#e79a7c', INK, 2.4); E(g, x + 14.5 * s, y + 2.3 * s, 2 * s, 1.3 * s, 'rgba(255,255,255,.7)');
    if (dazed) P(g, `M${x - 2 * s},${y + 11 * s} q3,-4 6,0 q3,4 6,0`, null, INK, 2.4); else if (o.grin) P(g, `M${x - 1 * s},${y + 9 * s} Q${x + 7 * s},${y + 13 * s} ${x + 12 * s},${y + 10 * s} L${x + 9 * s},${y + 14 * s} Q${x + 3 * s},${y + 15 * s} ${x - 1 * s},${y + 9 * s}Z`, '#fff', INK, 2); else L(g, [x + 2 * s, y + 11.5 * s, x + 9 * s, y + 10.5 * s], INK, 2.6);
  }
  function beanie(g, x, y, c, c2, s) { s = s || 1; P(g, `M${x - 20 * s},${y} Q${x - 20 * s},${y - 24 * s} ${x},${y - 24 * s} Q${x + 20 * s},${y - 24 * s} ${x + 20 * s},${y}Z`, c, INK, 3); R(g, x - 22 * s, y - 5 * s, 44 * s, 10 * s, 5 * s, c2, INK, 2.8); for (let i = -2; i < 3; i++) L(g, [x + i * 8 * s, y - 2 * s, x + i * 8 * s, y + 2 * s], 'rgba(42,33,69,.35)', 2); E(g, x, y - 26 * s, 6 * s, 6 * s, c2, INK, 2.6); }
  function sack(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); P(g, 'M-4,-20 Q-22,-10 -19,6 Q-16,18 0,17 Q17,17 18,4 Q19,-10 4,-20Z', '#b98d5c', INK, 3); P(g, 'M-8,-24 Q0,-18 8,-24 L5,-18 L-5,-18Z', '#b98d5c', INK, 2.6); L(g, [-5, -19, 5, -19], '#e5484d', 3); P(g, 'M-13,2 Q-10,12 0,12', null, 'rgba(255,255,255,.3)', 3); g.restore(); }
  /* the shared burglar */
  function crook(g, p, o, dz) {
    const bob = Math.abs(Math.sin(p * T)) * 3, y = -bob, w = o.w || 17, h = o.h || 30, top = -20 - h;
    if (o.sack !== false) sack(g, -w - 6, -30 + y, o.sackS || 0.85);
    limb(g, dz ? [w * 0.3, top + 12 + y, w + 10, top - 4 + y] : [w * 0.3, top + 13 + y, w + 5, top + 16 + y + Math.sin(p * T) * 2, w + 13, top + 6 + y], o.sleeve || o.a, 8);
    E(g, w + (dz ? 11 : 14), top + (dz ? -7 : 4) + y, 5.5, 5.5, o.glove || '#5a4a86', INK, 2.4);
    feet(g, p, o);
    const d = `M${-w * 0.72},${top} Q${-w * 1.25},${top + h * 0.6} ${-w},${-15} Q0,${-9} ${w},${-15} Q${w * 1.25},${top + h * 0.6} ${w * 0.72},${top}Z`;
    g.save(); g.translate(0, y); if (o.b) stripes(g, d, o.a, o.b, top + 4, -10, 9); else { P(g, d, o.a, INK, 3.2); }
    if (o.over) o.over(g, w, h, top);
    limb(g, dz ? [-w * 0.5, top + 12, -w - 10, top - 4] : [-w * 0.35, top + 13, w * 0.35, top + 20 - Math.sin(p * T) * 2, w + 3, top + 13], o.sleeve || o.a, 8);
    E(g, dz ? -w - 11 : w + 5, top + (dz ? -7 : 11), 5.5, 5.5, o.glove || '#5a4a86', INK, 2.4);
    const hy = top - 9; face(g, 2, hy, o, dz); if (o.hat) o.hat(g, 1, hy - 8 * (o.hs || 1)); g.restore();
  }
  const raccoon = (g, p, dz) => {
    const y = -Math.abs(Math.sin(p * T)) * 5; g.save(); g.translate(0, y);
    P(g, 'M-14,-16 Q-36,-16 -38,-34 Q-28,-42 -22,-28 Q-18,-22 -10,-20Z', '#8d8aa8', INK, 3); L(g, [-34, -26, -27, -31], '#3d3859', 4.5); L(g, [-27, -19, -21, -26], '#3d3859', 4.5);
    [[-8, 1], [9, -1]].forEach(([x, k]) => limb(g, [x, -12, x + Math.sin(p * T) * 7 * k, -3 - y], '#3d3859', 6));
    E(g, 0, -19, 17, 13, '#9b98b6', INK, 3); E(g, 4, -14, 9, 6, '#c9c6dc');
    P(g, 'M2,-44 L4,-56 L13,-48Z', '#8d8aa8', INK, 2.8); P(g, 'M20,-48 L29,-55 L29,-42Z', '#8d8aa8', INK, 2.8);
    E(g, 15, -35, 17, 14, '#b5b2cc', INK, 3); P(g, 'M0,-38 Q8,-45 15,-38 Q23,-45 31,-37 Q28,-28 19,-32 L12,-32 Q4,-28 0,-38Z', '#3d3859'); eyes(g, 15, -36, 0.85, dz); E(g, 25, -29, 4, 3, INK); P(g, 'M15,-26 Q20,-22 25,-26', null, INK, 2); g.restore();
  };
  const topHat = (g, x, y, c, band) => { P(g, `M${x - 14},${y} L${x - 17},${y - 34} Q${x},${y - 40} ${x + 17},${y - 34} L${x + 14},${y}Z`, c, INK, 3); P(g, `M${x - 15},${y - 6} L${x - 15.6},${y - 14} Q${x},${y - 9} ${x + 15.6},${y - 14} L${x + 15},${y - 6} Q${x},${y - 1} ${x - 15},${y - 6}Z`, band); E(g, x, y, 25, 5.5, c, INK, 3); };
  const stache = (g, x, y, s, c) => P(g, `M${x},${y} Q${x - 8 * s},${y - 7 * s} ${x - 17 * s},${y + 1 * s} Q${x - 24 * s},${y + 5 * s} ${x - 24 * s},${y - 4 * s} Q${x - 28 * s},${y + 10 * s} ${x - 12 * s},${y + 8 * s} Q${x - 4 * s},${y + 7 * s} ${x},${y + 4 * s} Q${x + 4 * s},${y + 7 * s} ${x + 12 * s},${y + 8 * s} Q${x + 28 * s},${y + 10 * s} ${x + 24 * s},${y - 4 * s} Q${x + 24 * s},${y + 5 * s} ${x + 17 * s},${y + 1 * s} Q${x + 8 * s},${y - 7 * s} ${x},${y}Z`, c, INK, 2.2);

  const C = OPF.Crooks = {
    tip: (g, p, z) => crook(g, p, { a: '#f3eee0', b: '#3d4a80', hat: (g, x, y) => beanie(g, x, y, '#3d4a80', '#56689f') }, z),
    scoot: (g, p, z) => {
      const y = -9; L(g, [-20, -7, 24, -7], INK, 9); L(g, [-20, -7, 24, -7], '#e5484d', 4.5); limb(g, [24, -8, 17, -48], '#cfd6e6', 4); limb(g, [10, -50, 24, -47], '#2a9d9a', 5);
      [-19, 25].forEach(x => { E(g, x, -5, 7, 7, '#3b3558', INK, 2.6); E(g, x + Math.cos(p * T) * 3, -5 + Math.sin(p * T) * 3, 1.8, 1.8, '#fff'); });
      g.save(); g.translate(-5, y); g.rotate(0.08); crook(g, 0.1, { a: '#ffd35c', b: '#ef7f3a', w: 14, h: 24, sack: false, step: 4, pants: '#4b6a5a', hat: (g, x, y) => { P(g, `M${x - 20},${y + 3} Q${x - 21},${y - 21} ${x},${y - 21} Q${x + 21},${y - 21} ${x + 20},${y + 3}Z`, '#2a9d9a', INK, 3); P(g, `M${x - 6},${y - 20} L${x - 5},${y + 1} M${x + 8},${y - 19} L${x + 9},${y + 1}`, null, 'rgba(255,255,255,.55)', 3); L(g, [x + 14, y + 2, x + 27, y + 4], INK, 6); } }, z);
      const s = Math.sin(p * T) * 3; P(g, `M-16,-38 Q-30,${-44 + s} -42,${-36 - s} L-38,${-30 - s} Q-28,${-36 + s} -14,-32Z`, '#e5484d', INK, 2.4); g.restore();
    },
    gus: (g, p, z) => crook(g, p, {
      a: '#6b7fb0', w: 25, h: 36, fw: 22, step: 7, hs: 1.05, sackS: 1, pants: '#54486e', grin: 1, hat: (g, x, y) => { P(g, `M${x - 23},${y + 2} Q${x - 24},${y - 18} ${x - 6},${y - 22} Q${x + 26},${y - 24} ${x + 23},${y + 2}Z`, '#a8553c', INK, 3); P(g, `M${x - 14},${y - 12} Q${x},${y - 20} ${x + 14},${y - 13}`, null, 'rgba(255,255,255,.4)', 3); E(g, x, y - 21, 4, 3, '#e8b04b', INK, 2); },
      over: (g, w, h, t) => { R(g, -w - 3, t + 5, w * 2 + 6, h - 1, 11, '#c65b43', INK, 3.4); L(g, [-w + 4, t + 11, w - 6, t + 11], 'rgba(255,255,255,.35)', 4); [[-10, 15], [10, 15], [0, 25], [-16, 30], [16, 30]].forEach(([x, q]) => { E(g, x, t + q, 2.6, 2.6, '#8c3527'); }); L(g, [-w + 5, t + 4, -w + 9, t + h], '#e8d9b8', 5); L(g, [w - 9, t + h, w - 5, t + 4], '#e8d9b8', 5); }
    }, z),
    rain: (g, p, z) => crook(g, p, {
      a: '#ffcf3f', w: 20, h: 33, shoe: '#e5484d', pants: '#ffcf3f', glove: '#ffcf3f', hat: (g, x, y) => { P(g, `M${x - 17},${y + 2} Q${x - 16},${y - 22} ${x + 1},${y - 22} Q${x + 18},${y - 22} ${x + 18},${y + 2}Z`, '#ffcf3f', INK, 3); P(g, `M${x - 30},${y + 8} Q${x - 14},${y - 4} ${x + 2},${y - 3} Q${x + 18},${y - 4} ${x + 27},${y + 4} Q${x},${y + 6} ${x - 30},${y + 8}Z`, '#f2b41f', INK, 3); },
      over: (g, w, h, t) => { L(g, [2, t + 6, 3, -14], '#d9961a', 2.6); [10, 20].forEach(q => E(g, 7, t + q, 2.4, 2.4, '#fff', INK, 1.6)); P(g, `M${-w + 4},${t + 10} Q${-w - 1},${t + 22} ${-w + 3},${t + 30}`, null, 'rgba(255,255,255,.65)', 3.4); }
    }, z),
    plant: (g, p, z) => {
      if (z) { crook(g, p, { a: '#5e8f4e', w: 16, h: 28, sack: false, hat: (g, x, y) => leafHat(g, x, y) }, z); return; }
      feet(g, p, { fw: 14, leg: 12 }); const b = -Math.abs(Math.sin(p * T)) * 3; g.save(); g.translate(0, b);
      const lf = (x, y, r, s, c) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); P(g, 'M0,0 Q-15,-22 0,-46 Q15,-22 0,0Z', c, INK, 2.8); L(g, [0, -4, 0, -34], 'rgba(255,255,255,.28)', 2.4); g.restore(); };
      const s = Math.sin(p * T) * 0.05; lf(-9, -44, -0.95 + s, 0.95, '#3f7f4c'); lf(10, -44, 0.95 + s, 0.95, '#3f7f4c'); lf(-5, -46, -0.42 - s, 1.12, '#58a05c'); lf(7, -46, 0.45 - s, 1.1, '#58a05c'); lf(1, -46, s, 1.18, '#74bd68');
      E(g, 3, -50, 15, 11, '#2f2a4d'); eyes(g, 4, -51, 1, false);
      P(g, 'M-22,-42 L-16,-12 Q0,-7 16,-12 L22,-42Z', '#d9744a', INK, 3.2); R(g, -26, -47, 52, 11, 4, '#ea8a5b', INK, 3); P(g, 'M-15,-32 L-11,-16', null, 'rgba(255,255,255,.4)', 4); g.restore();
    },
    balloon: (g, p, z) => {
      const y = -20 + Math.sin(p * T) * 4; g.save(); g.translate(0, y);
      const B = [[-15, -92, '#e5484d'], [15, -94, '#4aa8e0'], [0, -108, '#ffc94a']]; B.forEach(([x, q]) => L(g, [x, q + 17, 2, -52], INK, 1.8));
      if (!z) B.forEach(([x, q, c]) => { E(g, x, q, 15, 18, c, INK, 3); P(g, `M${x - 3},${q + 21} L${x},${q + 17} L${x + 3},${q + 21}Z`, c, INK, 2); E(g, x - 5, q - 7, 3.4, 5, 'rgba(255,255,255,.65)', null, 0, 0.4); });
      limb(g, [-6, -20, -10 + Math.sin(p * T) * 3, -4], '#6d5aa8', 7); limb(g, [6, -20, 9 - Math.sin(p * T) * 3, -3], '#6d5aa8', 7);
      crookTop(g, { a: '#b28be0', b: '#6d5aa8' }, z); g.restore();
    },
    coach: (g, p, z) => crook(g, p, {
      a: '#e5484d', w: 19, h: 32, sack: false, pants: '#e5484d', shoe: '#fff', glove: '#f4c199', hat: (g, x, y) => { P(g, `M${x - 20},${y + 1} Q${x - 20},${y - 19} ${x},${y - 19} Q${x + 20},${y - 19} ${x + 20},${y + 1}Z`, '#fff', INK, 3); P(g, `M${x + 8},${y - 2} Q${x + 28},${y - 5} ${x + 34},${y + 4} Q${x + 20},${y + 5} ${x + 8},${y + 4}Z`, '#2a9d9a', INK, 3); D.star(g, x + 2, y - 9, 6, '#e5484d'); },
      over: (g, w, h, t) => { L(g, [-w + 5, t + 6, -w + 3, -16], '#fff', 3.4); L(g, [-3, t + 2, 7, t + 17, 11, t + 2], '#ffc94a', 2.6); E(g, 8, t + 18, 5, 4, '#cfd6e6', INK, 2.2); }
    }, z),
    coat: (g, p, z) => {
      const b = Math.sin(p * T) * 2.5; feet(g, p, { fw: 14, step: 6, leg: 14, shoe: '#3d3859', pants: '#3d3859' }); g.save(); g.rotate(b * 0.012);
      P(g, 'M-14,-80 Q-28,-46 -25,-10 Q0,-3 25,-10 Q28,-46 14,-80Z', '#b98d5c', INK, 3.4); L(g, [2, -74, 3, -9], '#8a6337', 2.6); P(g, 'M-14,-80 L-3,-62 L2,-76 L8,-62 L15,-80Z', '#d3a872', INK, 2.8); R(g, -26, -42, 52, 8, 2, '#8a6337', INK, 2.4); R(g, -3, -44, 11, 12, 2, '#ffc94a', INK, 2.2);
      [-60, -26].forEach(q => E(g, 9, q, 2.4, 2.4, INK)); E(g, 4, -53, 6, 4.5, '#2f2a4d'); E(g, 2, -53, 1.8, 2.3, '#fff'); E(g, 7, -53, 1.8, 2.3, '#fff'); E(g, 3, -21, 6, 4.5, '#2f2a4d'); E(g, 1, -21, 1.8, 2.3, '#fff'); E(g, 6, -21, 1.8, 2.3, '#fff');
      limb(g, [-19, -66, -26, -44], '#b98d5c', 9); limb(g, [18, -66, 28, -50], '#b98d5c', 9); E(g, 30, -47, 5, 5, '#3d3859', INK, 2.2);
      P(g, 'M-10,-101 L-10,-112 L0,-106Z', '#8d8aa8', INK, 2.4); P(g, 'M12,-106 L22,-111 L21,-99Z', '#8d8aa8', INK, 2.4); E(g, 5, -92, 17, 14, '#b5b2cc', INK, 3); P(g, 'M-10,-95 Q-2,-102 5,-95 Q13,-102 21,-94 Q18,-85 9,-89 L2,-89 Q-6,-85 -10,-95Z', '#3d3859'); eyes(g, 5, -93, 0.85, z); E(g, 15, -86, 4, 3, INK);
      P(g, 'M-14,-103 Q-12,-121 5,-121 Q22,-121 23,-103Z', '#7a5a86', INK, 3); E(g, 5, -103, 25, 5, '#7a5a86', INK, 3); L(g, [-11, -107, 21, -107], '#ffc94a', 3.4); g.restore();
    },
    raccoon,
    bossGus: (g, p, z) => crook(g, p, { a: '#f3eee0', b: '#c65b43', w: 40, h: 50, fw: 32, step: 9, hs: 1.35, sackS: 1.5, mood: 'mean', grin: 1, pants: '#54486e', hat: (g, x, y) => beanie(g, x, y, '#c65b43', '#e8836b', 1.3), over: (g, w, h, t) => { P(g, `M-14,${t + 6} L20,${t + 6} L16,${t + 30} Q4,${t + 38} -10,${t + 30}Z`, '#fff8e8', INK, 2.8); E(g, 4, t + 20, 5, 5, '#e5484d'); E(g, -4, t + 27, 3, 3, '#ffc94a'); } }, z),
    bossWheels: (g, p, z) => {
      [-34, 32].forEach(x => { E(g, x - 3, -20, 15, 15, '#3b3558', INK, 3); });
      g.save(); g.translate(-6, -16 - Math.abs(Math.sin(p * T * 2)) * 2); crookTop(g, { a: '#2a9d9a', b: '#1d6f7a', hs: 1.15, mood: 'mean', grin: 1, hat: (g, x, y) => { P(g, `M${x - 22},${y + 4} Q${x - 24},${y - 24} ${x},${y - 24} Q${x + 24},${y - 24} ${x + 22},${y + 4}Z`, '#8a5a2b', INK, 3); R(g, x - 16, y - 13, 17, 13, 6, '#bfe9f2', INK, 3); R(g, x + 3, y - 13, 17, 13, 6, '#bfe9f2', INK, 3); } }, z); const s = Math.sin(p * T) * 4; P(g, `M-13,-42 Q-34,${-52 + s} -52,${-42 - s} L-48,${-34 - s} Q-32,${-42 + s} -10,-35Z`, '#fff8e8', INK, 2.6); g.restore();
      P(g, 'M-50,-18 Q-52,-36 -34,-34 L-20,-34 Q-16,-26 4,-27 L16,-38 Q42,-38 54,-24 Q58,-12 48,-10 L-44,-10 Q-50,-10 -50,-18Z', '#e5484d', INK, 3.4); P(g, 'M22,-32 Q40,-32 48,-23', null, 'rgba(255,255,255,.6)', 4); E(g, -34, -22, 9, 9, '#fff', INK, 2.4); g.fillStyle = INK; g.font = '800 13px Grandstander,sans-serif'; g.textAlign = 'center'; g.fillText('7', -34, -17.5); E(g, 51, -19, 5, 5, '#fff3b0', INK, 2.4);
      [-28, 34].forEach(x => { E(g, x, -11, 14, 14, '#3b3558', INK, 3.4); E(g, x, -11, 6, 6, '#cfd6e6', INK, 2); L(g, [x, -11, x + Math.cos(p * T * 2) * 5, -11 + Math.sin(p * T * 2) * 5], INK, 2); });
    },
    bossChef: (g, p, z) => crook(g, p, { a: '#fff', w: 30, h: 46, fw: 24, hs: 1.25, sack: false, sleeve: '#fff', glove: '#f4c199', pants: '#5b5678', mood: 'mean', hat: (g, x, y) => { P(g, `M${x - 20},${y} L${x - 22},${y - 18} Q${x - 42},${y - 26} ${x - 30},${y - 42} Q${x - 20},${y - 56} ${x - 6},${y - 48} Q${x + 8},${y - 62} ${x + 20},${y - 46} Q${x + 40},${y - 42} ${x + 32},${y - 25} Q${x + 28},${y - 18} ${x + 22},${y - 18} L${x + 21},${y}Z`, '#fff', INK, 3.2); L(g, [x - 21, y - 9, x + 21, y - 9], '#e5484d', 5); P(g, `M${x - 10},${y - 24} L${x - 8},${y - 36} M${x + 10},${y - 24} L${x + 9},${y - 38}`, null, 'rgba(90,80,130,.35)', 3); stache(g, x + 14, y + 20, 0.8, '#6b3f2a'); }, over: (g, w, h, t) => { P(g, `M${-w + 7},${t + 16} L${w - 5},${t + 16} L${w - 2},-13 Q0,-6 ${-w + 2},-13Z`, '#ffc9d2', INK, 2.8); P(g, `M-8,${t} L4,${t + 8} L16,${t} L16,${t + 12} L4,${t + 8} L-8,${t + 12}Z`, '#e5484d', INK, 2.6); E(g, -10, -26, 4, 4, '#8a5a2b'); E(g, 9, -22, 3, 3, '#8a5a2b'); } }, z),
    bossMagic: (g, p, z) => {
      const s = Math.sin(p * T) * 5; P(g, `M-14,-66 Q-40,-40 ${-44 + s},-6 Q-20,${-14 - s} 0,-6 Q24,-12 ${36 + s},-8 Q32,-44 14,-66Z`, '#5b3a9e', INK, 3.4); P(g, `M-12,-62 Q-30,-38 ${-32 + s},-13 Q-10,-18 0,-10 Q18,-16 ${26 + s},-13 Q24,-42 12,-62Z`, '#e5484d');
      crook(g, p, { a: '#2f2a4d', w: 19, h: 42, hs: 1.12, sack: false, pants: '#2f2a4d', glove: '#fff', mood: 'mean', grin: 1, mask: false, skin: '#f7d2b4', hat: (g, x, y) => { stache(g, x + 14, y + 19, 0.7, '#8a5a3b'); topHat(g, x, y - 3, '#2f2a4d', '#ffc94a'); }, over: (g, w, h, t) => { P(g, `M-4,${t} L4,${t + 26} L14,${t}Z`, '#fff', INK, 2.4); P(g, `M-2,${t + 2} L5,${t + 6} L12,${t + 2} L12,${t + 11} L5,${t + 7} L-2,${t + 11}Z`, '#ffc94a', INK, 2.2); } }, z);
      limb(g, [30, -52, 44, -74], '#2f2a4d', 3.5); star(g, 46, -80, 9, '#ffe27a', INK, 2.4, p * T);
    },
    bossMort: (g, p, z) => {
      const b = Math.sin(p * T) * 2.5, w = p * T;
      [[-34, 1], [32, -1], [0, 1]].forEach(([x, k], i) => { const f = Math.sin(w + i * 2) * 8; limb(g, [x * 0.7, -30, x + f * 0.4 + k * 6, -16, x + f, -4], '#8f9bb8', 9); E(g, x + f, -3, 13, 6, '#5a5f80', INK, 3); });
      g.save(); g.translate(0, b);
      const cl = (x, y, a, fl) => { limb(g, [x * 0.55, -52, x, y + 16, x + fl * 16, y], '#8f9bb8', 8); g.save(); g.translate(x + fl * 18, y - 3); g.rotate(a); P(g, 'M-3,0 Q-15,-9 -9,-22 Q-7,-13 -1,-9Z', '#ffc94a', INK, 2.8); P(g, 'M3,0 Q15,-9 9,-22 Q7,-13 1,-9Z', '#ffc94a', INK, 2.8); E(g, 0, -1, 5, 5, '#e5484d', INK, 2.4); g.restore(); };
      cl(-52, -84 + b * 2, -0.4 + b * 0.06, -0.2);
      g.save(); g.translate(0, -50); g.scale(1.05, 1.05); OPF.mortTop(g, z); g.restore();
      P(g, 'M-48,-74 Q-50,-24 -26,-22 L28,-22 Q50,-24 48,-74 Q0,-62 -48,-74Z', D.grad(g, -48, -70, 48, -20, '#4fb3b0', '#2a7f8c'), INK, 3.6); P(g, 'M-40,-64 Q-41,-38 -28,-31', null, 'rgba(255,255,255,.45)', 5);
      R(g, -20, -56, 44, 24, 6, '#fff8e8', INK, 3); g.fillStyle = INK; g.font = '800 10px Grandstander,sans-serif'; g.textAlign = 'center'; g.fillText('GRAB', 2, -45); g.fillText('3000', 2, -35); [-36, 36].forEach(x => { E(g, x, -44, 5, 5, z ? '#8f9bb8' : '#ff6b6b', INK, 2.2); });
      cl(54, -72 - b * 2, 0.5 - b * 0.06, 0.2); g.restore();
    }
  };
  function leafHat(g, x, y) { [-0.7, 0, 0.7].forEach((r, i) => { g.save(); g.translate(x, y - 2); g.rotate(r); P(g, 'M0,0 Q-9,-16 0,-32 Q9,-16 0,0Z', i % 2 ? '#74bd68' : '#58a05c', INK, 2.6); g.restore(); }); }
  /* upper half only, for riders */
  function crookTop(g, o, z) {
    const w = 15, t = -46, d = 'M-11,-46 Q-19,-30 -15,-16 Q0,-10 15,-16 Q19,-30 11,-46Z';
    limb(g, z ? [6, -36, 24, -52] : [6, -36, 20, -36], o.a, 7.5); E(g, z ? 25 : 23, z ? -55 : -37, 5, 5, '#5a4a86', INK, 2.2);
    if (o.b) stripes(g, d, o.a, o.b, t + 4, -10, 9); else P(g, d, o.a, INK, 3.2); if (o.over) o.over(g, w, 30, t);
    limb(g, z ? [-6, -36, -22, -52] : [-6, -36, 4, -29, 15, -32], o.a, 7.5); E(g, z ? -23 : 18, z ? -55 : -33, 5, 5, '#5a4a86', INK, 2.2);
    face(g, 2, -55, o, z); (o.hat || ((g, x, y) => beanie(g, x, y, '#6d5aa8', '#8f78cf')))(g, 1, -63);
  }

  OPF.mortTop = (g, z) => crookTop(g, { a: '#5a2f6b', hs: 1.12, mood: 'mean', grin: 1, mask: false, skin: '#f0c9a8', nose: '#e58b74', hat: (g, x, y) => { stache(g, x + 14, y + 20, 0.95, '#c9c3d9'); topHat(g, x, y - 3, '#5a2f6b', '#e5484d'); E(g, x + 9.5, y + 6, 7.5, 7.5, null, '#ffc94a', 2.8); }, over: g => { P(g, 'M-6,-50 L5,-28 L15,-50Z', '#fff', INK, 2.4); P(g, 'M0,-50 L5,-46 L11,-50 L11,-41 L5,-45 L0,-41Z', '#e5484d', INK, 2); } }, z);

  /* ---------- the good guys ---------- */
  OPF.Heroes = {
    june(g, t, o) {
      o = o || {}; const b = Math.sin(t * 2.4) * 1.5, sk = '#9a6240';
      [[-8, -20], [8, -20]].forEach(([x]) => { limb(g, [x, -22, x, -8], '#4aa8e0', 10); P(g, `M${x - 9},-1 Q${x - 10},-12 ${x},-12 Q${x + 14},-11 ${x + 13},-1Z`, '#ff9fb0', INK, 2.8); });
      g.save(); g.translate(0, b); P(g, 'M-15,-52 Q-23,-34 -19,-17 Q0,-11 19,-17 Q23,-34 15,-52Z', '#4aa8e0', INK, 3.2); [[-8, -40], [7, -30], [-6, -24], [9, -44]].forEach(([x, y]) => star(g, x, y, 4, '#fff3b0')); P(g, 'M-20,-26 L20,-26 L21,-18 Q0,-12 -21,-18Z', '#b98d5c', INK, 2.8); R(g, -13, -31, 5, 12, 2, '#cfd6e6', INK, 2); R(g, 5, -32, 5, 13, 2, '#e5484d', INK, 2);
      if (o.point) { limb(g, [12, -44, 30, -56], '#4aa8e0', 8); E(g, 33, -58, 5.5, 5.5, sk, INK, 2.4); } else { limb(g, [12, -44, 23, -32], '#4aa8e0', 8); E(g, 24, -29, 5.5, 5.5, sk, INK, 2.4); }
      limb(g, [-12, -44, -24, o.point ? -34 : -32], '#4aa8e0', 8); E(g, -25, -30, 5.5, 5.5, sk, INK, 2.4);
      const hair = '#3a2230'; E(g, -22, -84, 15, 15, hair, INK, 3); E(g, 22, -84, 15, 15, hair, INK, 3); E(g, 0, -80, 24, 22, hair, INK, 3); E(g, 0, -71, 20, 18, sk, INK, 3); P(g, 'M-20,-74 Q-16,-90 0,-88 Q16,-90 20,-74 Q10,-84 0,-81 Q-10,-84 -20,-74Z', hair);
      E(g, -12, -63, 4.5, 3, 'rgba(230,100,90,.5)'); E(g, 12, -63, 4.5, 3, 'rgba(230,100,90,.5)');
      const bl = (t % 3.4) < 0.12; [-8, 8].forEach(x => bl ? L(g, [x - 3, -70, x + 3, -70], INK, 2.6) : (E(g, x, -70, 3.6, 4.6, INK), E(g, x + 1.2, -72, 1.4, 1.4, '#fff')));
      P(g, o.talk && Math.sin(t * 18) > 0 ? 'M-5,-62 Q0,-54 5,-62Z' : 'M-6,-62 Q0,-56 6,-62', o.talk ? '#7a2f3a' : null, INK, 2.6);
      L(g, [-21, -86, 21, -86], '#8a5a2b', 5); [-9, 9].forEach(x => { E(g, x, -88, 9, 8, '#bfe9f2', INK, 3); E(g, x - 2.5, -90.5, 2.6, 2, '#fff'); }); [-22, 22].forEach(x => E(g, x * 0.98, -74, 0.1, 0.1)); g.restore();
    },
    theo(g, t, o) {
      o = o || {}; const b = Math.abs(Math.sin(t * 3.2)) * 3, sk = '#9a6240';
      P(g, `M-12,${-44 - b} Q-30,-20 -26,-4 Q0,-10 26,-4 Q30,-20 12,${-44 - b}Z`, '#e5484d', INK, 3); [[-19, -14], [18, -12], [-13, -26]].forEach(([x, y]) => E(g, x, y, 2.6, 2.6, '#fff'));
      [-7, 7].forEach(x => { limb(g, [x, -18, x, -7], '#7fc46b', 9); P(g, `M${x - 8},-1 Q${x - 9},-10 ${x},-10 Q${x + 11},-10 ${x + 10},-1Z`, '#7fc46b', INK, 2.6); });
      g.save(); g.translate(0, -b); P(g, 'M-12,-42 Q-19,-26 -15,-14 Q0,-9 15,-14 Q19,-26 12,-42Z', '#7fc46b', INK, 3); E(g, 0, -25, 8, 9, '#c9ecb4'); limb(g, [-10, -35, -20, o.cheer ? -52 : -26], '#7fc46b', 7); limb(g, [10, -35, 20, o.cheer ? -52 : -28], '#7fc46b', 7); E(g, 21, o.cheer ? -55 : -26, 5, 5, sk, INK, 2.2); E(g, -21, o.cheer ? -55 : -24, 5, 5, sk, INK, 2.2);
      if (!o.cheer) { E(g, 25, -31, 7, 7, '#d9a05b', INK, 2.4); E(g, 23, -33, 1.4, 1.4, '#5a3420'); E(g, 27, -29, 1.4, 1.4, '#5a3420'); }
      E(g, 0, -58, 18, 16, sk, INK, 3); E(g, -11, -51, 4, 2.7, 'rgba(230,100,90,.5)'); E(g, 11, -51, 4, 2.7, 'rgba(230,100,90,.5)'); [-7, 7].forEach(x => { E(g, x, -57, 3.4, 4.4, INK); E(g, x + 1.1, -59, 1.3, 1.3, '#fff'); }); P(g, 'M-6,-50 Q0,-42 6,-50Z', '#7a2f3a', INK, 2.4); R(g, -2.5, -50.5, 3, 3, 0.5, '#fff');
      P(g, 'M-20,-63 Q-20,-86 0,-86 Q20,-86 20,-63Z', '#c3cbe0', INK, 3); L(g, [-23, -63, 23, -63], INK, 7); L(g, [-23, -63, 23, -63], '#dfe5f2', 3.4); [[-9, -72], [0, -74], [9, -72], [-4, -80], [5, -80]].forEach(([x, y]) => E(g, x, y, 1.9, 1.9, '#5a5f80')); g.restore();
    },
    dog(g, t, o) {
      o = o || {}; const run = o.run, p = run ? t * 3 : 0, y = run ? -Math.abs(Math.sin(p * T)) * 7 : 0, c = '#e0a458', c2 = '#fff3df'; g.save(); g.translate(0, y);
      const w = Math.sin(t * 12) * 7; L(g, [-20, -28, -32, -40 + w], INK, 12); L(g, [-20, -28, -32, -40 + w], c, 7); E(g, -33, -41 + w, 4, 4, c2);
      [[-15, 1], [-8, -1], [10, -1], [16, 1]].forEach(([x, k]) => limb(g, [x, -16, x + (run ? Math.sin(p * T) * 11 * k : 0), -3 - y * 0.6], c2, 7));
      E(g, 0, -23, 24, 13, c, INK, 3); E(g, 6, -17, 13, 6, c2); L(g, [15, -36, 11, -24], '#2a9d9a', 6); E(g, 14, -23, 4, 4, '#ffc94a', INK, 2);
      E(g, 24, -44, 16, 14, c, INK, 3); E(g, 34, -38, 10, 7.5, c2, INK, 2.6); E(g, 42, -42, 4, 3.2, INK); P(g, 'M14,-52 Q4,-62 6,-42 Q9,-34 16,-42Z', '#a8683a', INK, 2.8); E(g, 27, -47, 2.8, 3.6, INK); E(g, 28, -48.5, 1.1, 1.1, '#fff'); P(g, 'M31,-33 Q36,-29 40,-34', null, INK, 2.2); if (run) P(g, 'M33,-31 Q34,-20 39,-23 Q41,-28 38,-32Z', '#ff8a9a', INK, 2.2);
      P(g, 'M10,-54 Q12,-72 27,-71 Q41,-69 38,-54Z', '#e5484d', INK, 2.8); L(g, [8, -54, 40, -54], INK, 6); L(g, [8, -54, 40, -54], '#ffc94a', 2.6); g.restore();
    },
    grandpa(g, t) {
      const b = Math.sin(t * 1.6) * 2; P(g, 'M-46,-8 L-50,-92 Q-48,-112 -20,-110 Q6,-110 8,-92 L10,-46 L56,-40 Q64,-38 62,-26 L60,-8Z', '#a8553c', INK, 4); P(g, 'M-38,-92 Q-36,-100 -20,-100', null, 'rgba(255,255,255,.3)', 5); R(g, -40, -8, 12, 8, 2, '#6b3f2a', INK, 3); R(g, 40, -8, 12, 8, 2, '#6b3f2a', INK, 3);
      P(g, `M-30,-46 Q-28,${-72 - b} -6,${-70 - b} Q14,-68 20,-48 L64,-46 Q72,-40 66,-32 L-28,-32Z`, '#5e8f4e', INK, 3.4); P(g, `M-14,-32 L-10,${-50 - b * 0.5} Q30,-54 68,-48 L72,-30Z`, '#ffc94a', INK, 3); [[4, -42], [22, -44], [42, -42], [56, -38]].forEach(([x, y]) => R(g, x - 4, y - 4, 8, 8, 1, '#e5484d'));
      E(g, 72, -44, 8, 13, '#8a5a2b', INK, 3); E(g, -16, -82, 20, 18, '#a87048', INK, 3.2); E(g, -34, -78, 7, 9, '#fff', INK, 2.6); P(g, 'M-34,-88 Q-24,-104 -8,-100', null, '#fff', 5); L(g, [-14, -84, -7, -82], INK, 2.6); E(g, -10, -84, 7, 6, null, INK, 2.4); E(g, 4, -78, 6, 5, '#b9784e', INK, 2.4); P(g, 'M-12,-74 Q0,-82 10,-72 Q0,-68 -12,-74Z', '#fff', INK, 2.4); E(g, 0, -67, 3 + b * 0.6, 3 + b * 0.8, '#5a2430');
      g.fillStyle = '#fff'; g.font = '800 20px Grandstander,sans-serif'; [0, 1, 2].forEach(i => { const q = (t * 0.45 + i / 3) % 1; g.globalAlpha = Math.sin(q * Math.PI); g.font = `800 ${14 + q * 16}px Grandstander,sans-serif`; g.fillText('z', 14 + q * 34 + Math.sin(q * 9) * 5, -86 - q * 50); }); g.globalAlpha = 1;
    }
  };
  /* portraits for dialogue boxes: draws the head zoomed in */
  OPF.portrait = function (g, who, t, size, talk) {
    g.save(); g.scale(size / 100, size / 100); const H = OPF.Heroes; g.translate(50, 100);
    if (who === 'june') { g.scale(1.35, 1.35); g.translate(0, 38); H.june(g, t, { talk }); }
    else if (who === 'theo') { g.scale(1.5, 1.5); g.translate(0, 26); H.theo(g, t, {}); }
    else if (who === 'dog') { g.scale(1.4, 1.4); g.translate(-20, 8); H.dog(g, t, {}); }
    else if (who === 'grandpa') { g.scale(1.25, 1.25); g.translate(12, 42); H.grandpa(g, t); }
    else if (who === 'mort') { g.scale(1.1, 1.1); g.translate(-2, 72); C.bossMort(g, talk ? Math.sin(t * 6) * 0.04 : 0, false); }
    else { const k = { bossGus: [0.95, 26], bossChef: [0.95, 26], bossMagic: [1, 34], bossWheels: [1.1, 14] }[who] || [1.2, 12]; g.scale(k[0], k[0]); g.translate(-3, k[1]); C[who](g, talk ? Math.sin(t * 6) * 0.05 : 0, false); }
    g.restore();
  };
})(window.OPF = window.OPF || {});
