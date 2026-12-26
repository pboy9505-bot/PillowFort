/* PICTURES: the button art, portraits and room cards are photos taken of the
   3D models (see tools/make_pictures.py), so menus load fast on any device. */
(function (OPF) {
  const P = 'assets/pics/', old = OPF.icon, have = { pillow: 1, gear: 1, star: 1, moon: 1, dog: 1, cocoa: 1, drop: 1, lock: 1, bolt: 1, scope: 1, bone: 1, tool: 1, starOff: 1, moonOff: 1 };
  OPF.icon = n => have[n] ? `${P}i_${n}.webp` : old(n);
  OPF.towerPic = (t, lv, br) => `${P}t_${t}${lv || 1}${br || ''}.webp`;
  OPF.crookPic = t => `${P}c_${t}.webp`;
  OPF.roomPic = i => `${P}room${i + 1}.webp`;
  const faces = {}, flat = OPF.portrait;
  OPF.portrait = function (g, who, t, size, talk) { let f = faces[who]; if (!f) { f = faces[who] = new Image(); f.src = `${P}f_${who}.webp`; } if (!f.complete || !f.naturalWidth) { if (f.complete) flat(g, who, t, size, talk); return; } const b = talk ? Math.abs(Math.sin(t * 11)) * 0.045 : Math.sin(t * 2) * 0.008; g.save(); g.translate(size / 2, size); g.rotate(Math.sin(t * 1.7) * 0.018); g.scale(1.04 - b * 0.4, 1.04 + b); g.drawImage(f, -size / 2, -size, size, size); g.restore(); };
})(window.OPF = window.OPF || {});
