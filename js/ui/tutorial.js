/* TUTORIAL: June walks new players through their first room, one step at a time.
   Each step can point at something, freeze the game, and wait for one action. */
(function (OPF) {
  const UI = OPF.UI, $ = UI.$, spot = $('#spot'); let P, i, step;
  const cell = (c, r) => () => P.view.cellRect(c, r), spotCell = () => P.view.cellRect(...P.G.level.tut), node = s => () => { const e = $(s); return e && e.getBoundingClientRect(); };
  const STEPS = [
    { say: 'Welcome to the Bureau, new agent! I am Agent Zipper. Burglars sneak in over here and follow the path.', at: cell(0, 2), tap: true, hold: true },
    { say: 'They are after our secret pillow fort. Every burglar who gets there steals pillows.', at: () => { const f = P.G.level.fort, a = P.view.cellRect(f[0], f[1] - 1), b = P.view.cellRect(f[0], f[1]); return { left: Math.min(a.left, b.left) - 6, top: Math.min(a.top, b.top) - 6, width: Math.max(a.left, b.left) + a.width - Math.min(a.left, b.left) + 12, height: Math.max(a.top, b.top) + a.height - Math.min(a.top, b.top) + 12 }; }, tap: true, hold: true },
    { say: 'This counts our pillows. If it hits zero, the fort falls!', at: node('#hud-pillows'), tap: true, hold: true },
    { say: 'Gears pay for gadgets. We start with a few.', at: node('#hud-gears'), tap: true, hold: true },
    { say: 'Let\'s build one. Tap the Sock Slinger. It is mostly a leaf blower.', at: node('[data-t=sock]'), wait: 'choose', ok: { card: d => d === 'sock' }, hold: true },
    { say: 'Now tap the glowing square. Corners are the best spots, because burglars walk past twice.', at: spotCell, only: OPF.LEVELS[0].tut, wait: 'build', ok: { place: d => d[0] === OPF.LEVELS[0].tut[0] && d[1] === OPF.LEVELS[0].tut[1], card: d => d === 'sock' }, hold: true, redo: 4 },
    { say: 'Perfect! Now tap Start to let the first wave in.', at: node('#b-go'), wait: 'wave', ok: { wave: () => true } },
    { say: 'Look at it go! Burglars never get hurt. They just get so flustered that they run home.', wait: 'ev:ko', ok: {} },
    { say: 'Every burglar we fluster drops gears. Keep it up!', wait: 'ev:clear', ok: {} },
    { say: 'Wave cleared! We have enough gears to improve that Slinger. Tap it.', at: spotCell, wait: 'select', ok: { select: () => true } },
    { say: 'Tap Upgrade to make it stronger and faster.', at: node('.up'), wait: 'up', ok: { up: () => true } },
    { say: 'Power, Speed and Reach can be raised separately, any time. Mix them to suit the spot!', at: node('.tunes'), tap: true, hold: true },
    { say: 'Two more things. This button speeds the game up when things are quiet. You can also pinch or scroll to zoom in on the map.', at: node('#b-speed'), tap: true, hold: true, enter: () => { const x = $('#info .x'); step = null; if (x) x.click(); } },
    { say: 'The next wave is bigger. Start it when you are ready!', at: node('#b-go'), wait: 'wave', ok: { wave: () => true, card: () => true, place: () => true, select: () => true, up: () => true, close: () => true, sell: () => false } },
    { say: 'Keep defending. Build more if you have the gears!', wait: 'crowd', ok: { card: () => true, place: () => true, select: () => true, up: () => true, close: () => true } },
    { say: 'It\'s getting crowded! Tap Pillow Drop.', at: node('[data-a=pillow]'), wait: 'aim', ok: { help: d => d === 'pillow' }, hold: true, enter: () => { step = null; const x = $('#info .x'); if (x) x.click(); } },
    { say: 'Now tap the burglars to drop pillows on them.', at: () => { const e = P.G.enemies.slice().sort((a, b) => P.G.togo(a) - P.G.togo(b))[1] || P.G.enemies[0]; const c = P.view.cellRect((e ? e.x : 3.5) - 0.9, (e ? e.y : 3.5) - 0.9), k = 1.8; return { left: P.view.tall ? c.left : c.left, top: c.top, width: c.width * k, height: c.height * k }; }, wait: 'help', ok: { help: () => false }, hold: true },
    { say: 'FLUMP! Helpers are free, but they need time to recharge. That\'s everything. Try a Marshmallow Toaster for crowds. Goggles on, agent!', tap: true, hold: true }
  ];
  const T = OPF.Tutorial = {
    on: false, hold: false,
    begin(play) { P = play; i = -1; T.on = true; T.next(); },
    next(to) {
      i = to === undefined ? i + 1 : to; if (i >= STEPS.length) return T.finish(); const s = STEPS[i]; if (s.enter) s.enter(); step = s; T.hold = !!s.hold; P.view.only = s.only || null; T.place();
      const r = s.at && s.at(), up = r && r.top + r.height / 2 > innerHeight * 0.5;
      UI.say('june', s.say, { tap: s.tap, up, skip: s.tap ? null : T.finish }); const talk = $('#talk'); if (s.tap) { talk.onclick = () => { OPF.Audio.init(); OPF.Audio.play('talk'); T.next(); }; UI.talkNext = () => T.next(); talk.style.background = 'none'; } else { talk.onclick = null; UI.talkNext = null; }
      OPF.Audio.play('talk');
    },
    place() { if (!T.on || !step) return; const r = step.at && step.at(); if (!r || !r.width) { spot.hidden = true; return; } spot.hidden = false; spot.style.left = r.left - 6 + 'px'; spot.style.top = r.top - 6 + 'px'; spot.style.width = r.width + 12 + 'px'; spot.style.height = r.height + 12 + 'px'; },
    allows(what, d) { if (!step) return true; if (!step.ok) return false; const f = step.ok[what]; return !!f && f(d); },
    did(what, d) { if (!T.on || !step) return; if (step.wait === what) return T.next(); },
    tick() {
      if (!step) return; if (step.wait === 'crowd') { const near = P.G.enemies.filter(e => e.d > 4); if (near.length >= 3) T.next(); else if (P.G.wave >= 2 && !P.G.enemies.length && !P.G.spawns.length) T.finish(); }
    },
    frame() { if (!T.on) return; if (step && step.redo !== undefined && !OPF.Play.peek().build) { T.next(step.redo); return; } T.place(); },
    finish() { OPF.Save.d.tut = true; OPF.Save.put(); T.end(); },
    end() { if (!T.on) return; T.on = false; T.hold = false; step = null; spot.hidden = true; if (P) P.view.only = null; UI.hush(); $('#talk').style.background = ''; }
  };
})(window.OPF = window.OPF || {});
