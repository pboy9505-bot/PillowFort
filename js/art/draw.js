/* DRAWING KIT: small helpers every piece of artwork uses. All art in the game
   is drawn by code, so there are no image files to lose. */
(function (OPF) {
  const INK = '#2a2145', cache = new Map();
  const D = OPF.D = {
    INK,
    P(g, d, fill, stroke, w) { let p = cache.get(d); if (!p) { p = new Path2D(d); if (cache.size < 3000) cache.set(d, p); } if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } },
    E(g, x, y, rx, ry, fill, stroke, w, rot) { g.beginPath(); g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry === undefined ? rx : ry), rot || 0, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.stroke(); } },
    R(g, x, y, w, h, r, fill, stroke, lw) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.lineJoin = 'round'; g.stroke(); } },
    L(g, pts, c, w) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); },
    /* an outlined limb: thick ink line with a thinner colored line on top */
    limb(g, pts, c, w) { D.L(g, pts, INK, w + 5); D.L(g, pts, c, w); },
    star(g, x, y, r, fill, stroke, w, rot) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5 + (rot || 0), q = i % 2 ? r * 0.48 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.lineJoin = 'round'; g.stroke(); } },
    shadow(g, x, y, rx, ry, a) { g.fillStyle = 'rgba(28,18,58,' + (a || 0.28) + ')'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); },
    glow(g, x, y, r, rgb, a) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); },
    grad(g, x0, y0, x1, y1, ...c) { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; },
    rng(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; },
    gear(g, x, y, r, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; for (const [k, q] of [[-0.3, 0.76], [-0.17, 1], [0.17, 1], [0.3, 0.76]]) g.lineTo(Math.cos(a + k) * r * q, Math.sin(a + k) * r * q); } g.closePath(); g.fillStyle = '#ffc94a'; g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.17; g.lineJoin = 'round'; g.stroke(); D.E(g, 0, 0, r * 0.3, r * 0.3, '#8a5a2b', INK, r * 0.14); g.restore(); },
    pillow(g, x, y, s, c, rot, trim) { g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s); D.P(g, 'M-20,-11 Q0,-17 20,-11 Q25,-14 25,-8 Q20,0 25,8 Q25,14 20,11 Q0,17 -20,11 Q-25,14 -25,8 Q-20,0 -25,-8 Q-25,-14 -20,-11Z', c, INK, 3); D.P(g, 'M-15,-7 Q0,-11 14,-7', null, 'rgba(255,255,255,.65)', 3); if (trim) { D.E(g, -7, 2, 2.4, 2.4, trim); D.E(g, 7, 2, 2.4, 2.4, trim); D.E(g, 0, 6, 2.4, 2.4, trim); } g.restore(); }
  };
})(window.OPF = window.OPF || {});
