/* PLAY: connects taps and buttons to the rules while a room is being defended. */
(function (OPF) {
  const UI = OPF.UI, { $, img } = UI, S = OPF.Save, A = OPF.Audio, cv = $('#board'), view = OPF.View3 ? new OPF.View3(cv) : new OPF.View(cv); if (view.is3d) $('#game').classList.add('is3d');
  const el = { cards: $('#cards'), help: $('#helpers'), go: $('#b-go'), info: $('#info'), hint: $('#hint'), ban: $('#banner'), boss: $('#boss'), news: $('#news'), pil: $('#hud-pillows'), gear: $('#hud-gears'), wave: $('#hud-wave'), speed: $('#b-speed'), pause: $('#b-pause') };
  el.pil.querySelector('img').src = OPF.icon('pillow'); el.gear.querySelector('img').src = OPF.icon('gear'); el.pause.querySelector('img').src = OPF.icon('pause');
  const Play = OPF.Play = { view, on: false, paused: false, speed: 1, G: null }; let G, build = null, drag = null, last = {}, acc = 0, autoT = 0, held = false;
  const allow = (what, data) => !OPF.Tutorial.on || OPF.Tutorial.allows(what, data);
  const note = b => { if (OPF.Tutorial.on) b = ''; el.hint.innerHTML = b || ''; el.hint.classList.toggle('on', !!b); };

  Play.start = (i, diff, endless) => {
    G = Play.G = new OPF.Game(i, { diff, endless, perks: S.d.perks, unlock: Math.max(i, S.reach()) }); view.set(G); if (view.is3d) { OPF.Stage3.clear(); $('#stage').prepend(OPF.GL.cv); } if (view.home0) view.home0(); Play.on = true; Play.paused = false; Play.speed = 1; acc = 0; last = {}; build = null; view.placing = false; view.aim = null; view.only = null; held = true; autoT = 0;
    $('#menus').hidden = true; $('#menus').innerHTML = ''; $('#game').hidden = false; UI.scene = null; UI.closeModal(); UI.hush(); el.news.innerHTML = ''; el.boss.className = ''; el.speed.textContent = '1x'; el.speed.className = 'btn sq'; note(''); pick(null); cards(); Play.fit(); A.music('battle', G.level.theme); Play.tick(0);
    const tut = i === 0 && !S.d.tut && !endless, before = endless ? [['theo', 'Sleepover mode! They keep coming until the pillows run out. Can we beat our record?']] : OPF.STORY.levels[i].before;
    UI.talk(before, () => { held = false; if (!endless) { banner('Operation: ' + OPF.STORY.missions[i][0]); A.play('stamp'); } if (tut) OPF.Tutorial.begin(Play); });
  };
  Play.stop = () => { if (view.is3d) view.drop(); Play.on = false; G = Play.G = null; OPF.Tutorial.end(); $('#game').hidden = true; UI.hush(); };
  Play.fit = () => { if (!Play.on) return; const s = $('#stage'), e = view.is3d ? 0 : 8, w = s.clientWidth - e, h = s.clientHeight - e; if (w > 20 && h > 20) view.resize(w, h); };

  function cards() {
    /* everything you own first, then just enough locked ones to finish the row */
    const own = OPF.TOWER_ORDER.filter(k => G.unlocked(k)), soon = OPF.TOWER_ORDER.filter(k => !G.unlocked(k)).sort((x, y) => OPF.TOWERS[x].unlock - OPF.TOWERS[y].unlock), show = own.concat(soon.slice(0, Math.max(6, Math.ceil(own.length / 6) * 6) - own.length)); el.cards.style.setProperty('--rows', Math.ceil(show.length / 6)); Play.dock = show;
    el.cards.innerHTML = show.map((k, i) => { const t = OPF.TOWERS[k], o = G.unlocked(k); return o ? `<button class="tw" data-t="${k}" aria-label="${t.name}, ${t.levels[0].cost} gears"><div class="im" style="background-image:url(${OPF.towerPic(k, 1)})"></div><span>${t.short}</span><b>${img('gear')}${t.levels[0].cost}</b></button>` : `<button class="tw lock" data-l="${k}" aria-label="Locked"><div class="im" style="background-image:url(${OPF.icon('lock')})"></div><span>Room ${t.unlock + 1}</span></button>`; }).join('');
    el.help.innerHTML = Object.entries(OPF.ABILITIES).map(([k, a]) => G.abilityOn(k) ? `<button class="hp" data-a="${k}" aria-label="${a.name}: ${a.text}">${img({ pillow: 'drop', dog: 'dog', cocoa: 'cocoa' }[k])}<i></i><em></em></button>` : `<button class="hp lock" data-al="${k}" aria-label="Locked helper">${img('lock')}</button>`).join('') + '<button class="hp upb" id="b-up" aria-label="Upgrade a gadget"><b>Upgrade</b><small></small></button>';
    $('#b-up').addEventListener('click', () => { A.init(); nextUp(1); });
    el.cards.querySelectorAll('[data-t]').forEach(b => {
      b.addEventListener('pointerdown', ev => { A.init(); if (!allow('card', b.dataset.t)) return; const k = b.dataset.t; if (build === k) { choose(null); return; } choose(k); drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, on: false }; try { b.releasePointerCapture(ev.pointerId); } catch (e) { /* mouse */ } });
      b.addEventListener('click', ev => { if (ev.detail === 0 && allow('card', b.dataset.t)) choose(build === b.dataset.t ? null : b.dataset.t); });
    });
    el.cards.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { const t = OPF.TOWERS[b.dataset.l]; flash(`<b>Locked.</b> Reach ${OPF.LEVELS[t.unlock].name} to build this.`); A.play('no'); }));
    el.help.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { A.init(); helper(b.dataset.a); }));
    el.help.querySelectorAll('[data-al]').forEach(b => b.addEventListener('click', () => { flash(`<b>Locked.</b> This helper joins in room ${OPF.ABILITIES[b.dataset.al].unlock + 1}.`); A.play('no'); }));
  }
  let flashT; function flash(h) { note(h); clearTimeout(flashT); flashT = setTimeout(() => { if (!build && !view.aim) note(''); }, 2600); }

  /* pick a gadget to build */
  function choose(k) {
    clearTimeout(flashT); if (k && G.gears < OPF.TOWERS[k].levels[0].cost) { flash(`<b>${OPF.TOWERS[k].name}</b> needs ${OPF.TOWERS[k].levels[0].cost} gears. ${OPF.TOWERS[k].blurb}`); A.play('no'); k = null; } else if (k) A.play('click');
    build = k; view.placing = !!k; view.ghost = null; view.aim = null; if (k) { pick(null); note(`<b>${OPF.TOWERS[k].name}.</b> ${OPF.TOWERS[k].blurb} Tap a glowing square.`); OPF.Tutorial.did('choose', k); } else if (!flashT || !el.hint.textContent.includes('gears')) note('');
    el.cards.querySelectorAll('.tw').forEach(b => b.classList.toggle('on', b.dataset.t === k && !!k));
  }
  function place(c, r) { if (!allow('place', [c, r])) return false; const t = G.build(build, c, r); if (!t) { A.play('no'); return false; } const k = build; choose(null); OPF.Tutorial.did('build', k); return true; }

  function helper(k) {
    if (!allow('help', k)) return; const a = OPF.ABILITIES[k];
    if (G.cd[k] > 0) { flash(`<b>${a.name}</b> is still recharging.`); return A.play('no'); }
    if (a.target) { const was = view.aim; choose(null); pick(null); if (was) { view.aim = null; note(''); } else { const p = lead(); view.aim = { x: p.x, y: p.y }; note(`<b>${a.name}.</b> ${a.text}`); OPF.Tutorial.did('aim', k); } } else if (G.use(k)) { flash(`<b>${a.name}</b> ${a.text}`); OPF.Tutorial.did('help', k); }
  }
  const lead = () => { const e = G.enemies.slice().sort((a, b) => G.togo(a) - G.togo(b))[0]; return e || G.routes[0].at(4); };

  /* the Upgrade button: jumps to a gadget you can improve, then steps through the rest */
  function nextUp(dir) {
    if (!allow('select')) return; const T = G.towers; if (!T.length) { flash('Build a gadget first, then you can <b>upgrade</b> it here.'); return A.play('no'); }
    let t; if (view.sel && T.includes(view.sel)) t = T[(T.indexOf(view.sel) + dir + T.length) % T.length]; else t = T.filter(q => G.canUp(q))[0] || T.filter(q => G.cheapest(q) !== null).sort((a, b) => G.cheapest(a) - G.cheapest(b))[0] || T[0];
    A.play('click'); choose(null); view.aim = null; pick(t); if (view.show) view.show(t); OPF.Tutorial.did('select');
  }
  /* the panel for a gadget you already built */
  const knows = () => { if (!S.d.knowsUp) { S.d.knowsUp = true; S.put(); note(''); } };
  const MODES = { first: 'First', last: 'Last', strong: 'Strongest', near: 'Closest' };
  function pick(t) { view.sel = t; if (!t) { el.info.hidden = true; el.info.innerHTML = ''; return; } panel(); }
  function statline(s, n, type, t) {
    const q = (o, k, v) => o && o[k] !== undefined ? { [k]: o[k] * G.tuned(t, v) } : {}, tune = o => o && Object.assign({}, o, q(o, 'dmg', 'power'), q(o, 'pay', 'power'), q(o, 'rate', 'speed'), q(o, 'range', 'reach'), q(o, 'buffD', 'power'), q(o, 'buffR', 'speed')); s = tune(s); n = tune(n);
    const f = [], add = (l, a, b, d) => { if (a !== undefined) f.push(`<span>${l} ${(+a).toFixed(d || 0)}${b !== undefined && Math.abs(b - a) > 0.001 ? ` <s>&rarr; ${(+b).toFixed(d || 0)}</s>` : ''}</span>`); }; n = n || {};
    if (type === 'bank') { add('Gears per wave', s.pay, n.pay); return f.join(''); } if (type === 'can') { add('Speed boost %', s.buffR * 100, n.buffR && n.buffR * 100); add('Extra reach %', s.buffG * 100, n.buffG && n.buffG * 100); } else if (type === 'lamp') { add('Power boost %', s.buffD * 100, n.buffD && n.buffD * 100); add('Speed boost %', s.buffR * 100, n.buffR && n.buffR * 100); } else { add('Fluster', s.dmg, n.dmg); add('Speed', s.rate, n.rate, 1); } add('Reach', s.range, n.range, 1); if (s.slow && type === 'goo') add('Slow %', s.slow * 100, n.slow && n.slow * 100); if (s.pull) add('Drags back', s.pull, n.pull, 1); if (s.ramp) add('Heats up to x', s.ramp, n.ramp, 1); if (s.hold) add('Hold', s.hold, n.hold, 1); if (s.bumps) add('Bonks', s.bumps, n.bumps); if (s.burst) add('Kernels', s.burst, n.burst); if (s.chill) add('Hits to freeze', s.chill, n.chill); return f.join('');
  }
  function panel() {
    const t = view.sel, d = OPF.TOWERS[t.type], s = G.stats(t), nx = t.lv < 3 ? d.levels[t.lv] : null, name = t.branch ? d[t.branch].name : d.name; let ups = '';
    const up = (label, text, cost, br) => `<button class="up" data-do="up" data-b="${br || ''}" data-c="${cost}" ${G.gears < cost ? 'disabled' : ''}><b>${label}<span>${img('gear')}${cost}</span></b>${text}</button>`;
    if (nx) ups = up('Upgrade', `To level ${t.lv + 1}`, G.upCost(t)); else if (!t.branch) ups = up(d.A.name, d.A.text, G.upCost(t, 'A'), 'A') + up(d.B.name, d.B.text, G.upCost(t, 'B'), 'B');
    el.info.innerHTML = `<button class="x" data-do="x" aria-label="Close">&times;</button><h3>${name}</h3><small class="acro">${d.code} ${d.full}</small>${G.towers.length > 1 ? `<div class="step"><button data-do="prev" aria-label="Previous gadget">&lsaquo;</button><span>${G.towers.indexOf(t) + 1} of ${G.towers.length}</span><button data-do="nxt" aria-label="Next gadget">&rsaquo;</button></div>` : ''}<div class="blurb soft">${t.branch ? d[t.branch].text : d.blurb}</div><div class="stats">${statline(s, nx, t.type, t)}${t.type === 'lamp' || t.type === 'can' ? '' : `<span class="soft">${t.type === 'bank' ? 'Gears earned' : 'Total fluster'} ${Math.round(t.dealt)}</span>`}</div>${ups ? `<div class="ups">${ups}</div>` : '<b>Fully upgraded!</b>'}<div class="tunes">${G.dials(t).map(k => { const u = OPF.TUNES[k]; const c = G.tuneCost(t, k), n = t.tune[k]; return `<button class="tune" data-do="tune" data-k="${k}" data-c="${c === null ? 1e9 : c}" ${c === null || G.gears < c ? 'disabled' : ''} aria-label="${u.name}, ${u.text}, notch ${n} of 5"><b>${u.name}</b><i>${[0, 1, 2, 3, 4].map(j => `<u class="${j < n ? 'on' : ''}"></u>`).join('')}</i><span>${c === null ? 'Max' : img('gear') + c}</span></button>`; }).join('')}</div><div class="minis">${['lamp', 'boom', 'duck', 'bank', 'corn', 'can'].includes(t.type) ? '' : `<button class="btn alt" data-do="mode">Aim: ${MODES[t.mode]}</button>`}<button class="btn red" data-do="sell">Sell +${G.sellValue(t)}</button></div>`; el.info.hidden = false;
    UI.wire(el.info, { prev: () => nextUp(-1), nxt: () => nextUp(1), x: () => { if (allow('close')) pick(null); }, up: b => { if (!allow('up')) return; if (G.upgrade(t, b.dataset.b || null)) { knows(); panel(); OPF.Tutorial.did('up'); } }, tune: b => { if (!allow('up')) return; if (G.tuneUp(t, b.dataset.k)) { knows(); panel(); } }, mode: () => { const k = Object.keys(MODES); t.mode = k[(k.indexOf(t.mode) + 1) % 4]; panel(); }, sell: () => { if (!allow('sell')) return; G.sell(t); pick(null); } });
  }

  /* ---------- taps on the board ---------- */
  const cell = p => [Math.floor(p.x), Math.floor(p.y)];
  /* one finger: tap to act, drag to slide a zoomed map. two fingers: pinch. wheel: zoom */
  const ptr = new Map(); let pan = null;
  cv.addEventListener('pointerdown', ev => { A.init(); if (!Play.on || held || Play.paused || !modalFree()) return; ev.preventDefault(); ptr.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* fine */ } if (ptr.size === 1) pan = { x: ev.clientX, y: ev.clientY, moved: false }; else { pan = null; } });
  cv.addEventListener('pointermove', ev => {
    const o = ptr.get(ev.pointerId); if (!o || !view.zoomBy) return; const n = { x: ev.clientX, y: ev.clientY };
    if (ptr.size === 2) { const q = [...ptr.entries()].find(([id]) => id !== ev.pointerId)[1], a = Math.hypot(o.x - q.x, o.y - q.y), b = Math.hypot(n.x - q.x, n.y - q.y); if (a > 10) view.zoomBy(b / a, (n.x + q.x) / 2, (n.y + q.y) / 2); view.slide((n.x - o.x) / 2, (n.y - o.y) / 2); }
    else if (pan) { if (!pan.moved && Math.hypot(n.x - pan.x, n.y - pan.y) > 12) pan.moved = true; if (pan.moved && !view.aim) view.slide(n.x - o.x, n.y - o.y); else if (view.aim) view.aim = view.fromEvent(ev); }
    ptr.set(ev.pointerId, n);
  });
  const lift = ev => { if (!ptr.delete(ev.pointerId)) return; const p0 = pan; if (!ptr.size) pan = null; if (ev.type === 'pointerup' && p0 && !ptr.size && (!p0.moved || view.aim) && Play.on && !held && !Play.paused && modalFree()) tap(ev); };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift); cv.addEventListener('wheel', ev => { if (view.zoomBy && Play.on) { ev.preventDefault(); view.zoomBy(Math.exp(-ev.deltaY * 0.0012), ev.clientX, ev.clientY); } }, { passive: false });
  function tap(ev) { const p = view.fromEvent(ev), [c, r] = cell(p); if (build) { if (G.canBuild(c, r)) place(c, r); else { const t = (view.hit && view.hit(ev)) || G.towerAt(c, r); choose(null); if (t && allow('select')) pick(t); } return; } if (view.aim) { view.aim = p; if (G.use('pillow', p.x, p.y)) { view.aim = null; note(''); OPF.Tutorial.did('help', 'pillow'); } return; } const t = (view.hit && view.hit(ev)) || G.towerAt(c, r); if (t) { if (allow('select')) { A.play('click'); pick(t); OPF.Tutorial.did('select'); } } else if (allow('close')) { pick(null); if (G.level.props.some(q => q[0] === 'recliner' && q[1] === c && q[2] === r)) { const n = (S.d.stats.poke || 0) + 1; flash(['<b>Grandpa Walt:</b> Zzzz... five more minutes...', '<b>Grandpa Walt:</b> Mmf. Not the good cheese...', '<b>Grandpa Walt:</b> Zzz... that\'s a fine ficus...'][n % 3]); OPF.Trophies.add('poke'); } } }
  const over = ev => { const b = cv.getBoundingClientRect(); return ev.clientX >= b.left && ev.clientX <= b.right && ev.clientY >= b.top && ev.clientY <= b.bottom; };
  window.addEventListener('pointermove', ev => {
    if (!Play.on) return;
    if (drag && build && !drag.on && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) > 14) drag.on = true;
    if (build && (drag ? drag.on : ev.pointerType === 'mouse') && over(ev)) { const p = view.fromEvent(ev); view.ghost = { type: build, x: p.x, y: p.y }; } else if (build) view.ghost = null; else if (view.aim && ev.pointerType === 'mouse' && over(ev)) view.aim = view.fromEvent(ev);
  });
  window.addEventListener('pointerup', ev => { if (!Play.on) { drag = null; return; } if (drag && drag.on && build && over(ev)) { const [c, r] = cell(view.fromEvent(ev)); if (!place(c, r)) view.ghost = null; } drag = null; });
  window.addEventListener('pointercancel', () => { drag = null; view.ghost = null; });

  /* ---------- buttons ---------- */
  const modalFree = () => $('#modal').hidden;
  function go() { if (!Play.on || held || !allow('wave') || !G.callWave()) return; autoT = 0; OPF.Tutorial.did('wave'); }
  function speed() { if (!allow('speed')) return; Play.speed = Play.speed % 3 + 1; el.speed.textContent = Play.speed + 'x'; el.speed.classList.toggle('fast', Play.speed > 1); A.play('click'); }
  el.go.onclick = () => { A.init(); go(); }; el.speed.onclick = speed; el.pause.onclick = () => { A.play('click'); Play.pause(); };
  Play.pause = () => {
    if (!Play.on || G.over || !modalFree()) return; Play.paused = true; const resume = () => { UI.closeModal(); Play.paused = false; };
    const menu = () => UI.modal(`<h2>Snack break</h2><p>${G.level.name}, ${OPF.DIFFS[G.diffKey].name}. Wave ${G.wave}${G.endless ? '' : ' of ' + G.total}.</p><div class="row"><button class="btn big" data-do="go">Keep playing</button></div><div class="row"><button class="btn alt" data-do="book">Handbook</button><button class="btn alt" data-do="set">Settings</button><button class="btn alt" data-do="re">Restart</button><button class="btn red" data-do="quit">Leave</button></div>`, { go: resume, book: () => UI.book('how', menu), set: () => UI.settings(menu), re: () => { const { li, diffKey, endless } = G; Play.stop(); Play.start(li, diffKey, endless); }, quit: () => { bank(); Play.stop(); UI.map(); UI.closeModal(); } }); menu();
  };
  window.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !$('#modal').hidden) { const x = document.querySelector('#modal .x, #modal [data-do=go]'); if (x) x.click(); return; }
    if (UI.talkNext && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); return UI.talkNext(); }
    if (!Play.on || held || !modalFree() || ev.metaKey || ev.ctrlKey) return; const n = +ev.key; const k = ev.key.toLowerCase();
    const slot = '1234567890-=zxcvbn'.indexOf(k); if (slot >= 0) { const t = Play.dock[slot]; if (t && G.unlocked(t) && allow('card', t)) choose(build === t ? null : t); } else if (k === ' ') { ev.preventDefault(); go(); } else if (k === 'u') nextUp(1); else if (k === 'f') speed(); else if (k === 'p') Play.pause(); else if (k === 'escape') { if (build || view.aim || view.sel) { choose(null); view.aim = null; pick(null); note(''); } else Play.pause(); } else if ('qwe'.includes(k)) { const a = ['pillow', 'dog', 'cocoa']['qwe'.indexOf(k)]; if (G.abilityOn(a)) helper(a); }
  });
  document.addEventListener('visibilitychange', () => { A.hush(document.hidden); if (document.hidden && Play.on && !held) Play.pause(); });

  /* ---------- things that happen ---------- */
  function banner(s) { el.ban.textContent = s; el.ban.classList.remove('on'); void el.ban.offsetWidth; el.ban.classList.add('on'); }
  function meet(type) { if (S.d.seen[type]) return; S.d.seen[type] = 1; S.put(); OPF.Trophies.look(); const e = OPF.ENEMIES[type]; if (type === 'raccoon' || OPF.Tutorial.on) return; el.news.innerHTML = `<div class="news"><img src="${OPF.crookPic(type)}" alt=""><div><b>New: ${e.name}</b>${e.note}</div></div>`; }
  function bank() { if (G.endless) { const w = Math.max(0, G.wave - 1); if (w > (S.d.best[G.li] || 0)) { S.d.best[G.li] = w; S.put(); OPF.Trophies.look(); return true; } } return false; }
  function onEvent(e) {
    view.on(e); OPF.Trophies.on(e, G); if (e.k !== 'win') { const pan = e.x === undefined || !view.is3d || !view.room ? 0 : (view.m(e.x, e.y).x / view.room.W * 2 - 1) * 0.6; if (e.k === 'ko') { e.e.pan = pan; A.play('ko', e.e); } else A.play(e.k, { pan }); } OPF.Tutorial.did('ev:' + e.k, e);
    if (e.k === 'wave') { banner(!G.endless && e.n === G.total ? 'Final wave!' : 'Wave ' + e.n); A.music(!G.endless && e.n === G.total ? 'last' : 'battle'); if (e.n % 3 === 1 && e.n > 1) A.reshuffle(); } else if (e.k === 'boss') { A.music(e.e.D.boss > 1 ? 'final' : 'boss'); banner(e.e.D.name + '!'); } else if (e.k === 'leak') { el.pil.classList.remove('bad'); void el.pil.offsetWidth; el.pil.classList.add('bad'); } else if (e.k === 'clear') { if (!OPF.Tutorial.on && !G.over) flash(`Wave ${e.n} cleared. <b>+${e.v} gears</b>`); autoT = 2.5; } else if (e.k === 'early') flash(`Brave! <b>+${e.v} gears</b> for starting early.`);
    else if (e.k === 'win') setTimeout(win, 2300); else if (e.k === 'lose') setTimeout(lose, 1300);
  }
  function win() {
    if (!Play.on || !G.over || G.ended) return; G.ended = true; const { li, diffKey } = G, st = G.stars(), first = !S.level(li).stars, wasReach = S.reach(); S.win(li, st, diffKey); OPF.Trophies.look(); A.play('win'); const ch = OPF.CHAPTERS.find(c => c.to === li), after = ch && OPF.CHAPTERS[OPF.CHAPTERS.indexOf(ch) + 1], nr = S.reach();
    const newT = nr > wasReach ? OPF.TOWER_ORDER.filter(k => OPF.TOWERS[k].unlock === nr) : [], newA = nr > wasReach ? Object.entries(OPF.ABILITIES).filter(([, a]) => a.unlock === nr) : [], pct = Math.round(G.pillows / G.maxPillows * 100);
    const show = () => {
      UI.modal(`<h2 style="text-align:center">${G.level.short || G.level.name} is safe!</h2><div class="bigstars">${[1, 2, 3].map(k => `<img src="${OPF.icon(st >= k ? 'star' : 'starOff')}" alt="${st >= k ? 'Star' : ''}" class="${st >= k ? 'hit' : ''}" style="animation-delay:${k * 0.35}s">`).join('')}</div><p style="text-align:center">You kept ${G.pillows} of ${G.maxPillows} pillows (${pct}%) and flustered ${G.kos} burglars.${diffKey === 'midnight' ? ' You earned the moon badge!' : ''}</p>${newT.map(k => `<div class="unlock"><img src="${OPF.towerPic(k, 1)}" alt=""><div><b>New gadget: ${OPF.TOWERS[k].name}</b><small class="acro">${OPF.TOWERS[k].code} ${OPF.TOWERS[k].full}</small><span>${OPF.TOWERS[k].blurb}</span></div></div>`).join('')}${newA.map(([k, a]) => `<div class="unlock"><img src="${OPF.icon({ dog: 'dog', cocoa: 'cocoa' }[k])}" alt=""><div><b>New helper: ${a.name}</b><span>${a.text}</span></div></div>`).join('')}<div class="row mid">${ch ? `<button class="btn big" data-do="end">${first ? 'What happens next?' : 'See the ending'}</button>` : '<button class="btn big" data-do="next">Next room</button>'}<button class="btn alt" data-do="map">Rooms</button><button class="btn alt" data-do="re">Replay</button></div>`,
        { next: () => { Play.stop(); UI.closeModal(); UI.map(); UI.room(li + 1); }, map: () => { Play.stop(); UI.closeModal(); UI.map(); }, re: () => { Play.stop(); Play.start(li, diffKey); }, end: () => { Play.stop(); UI.closeModal(); UI.story(ch.end, () => { const seen = S.d[ch.done]; S.d[ch.done] = true; S.put(); if (after) return seen ? UI.map() : UI.story(after.intro, () => { UI.map(); UI.room(after.from); }); UI.map(); UI.modal(`<h2>Thank you for playing!</h2><p>Every toy in Maplewick is home again, and most of them already have a new dent.</p><p>You are now a ${OPF.rank(S.earned())} of the Past-Bedtime Bureau. Every room has a Sleepover mode that never ends, and Midnight difficulty is waiting if you want a moon badge for each room.</p><div class="row"><button class="btn big" data-do="x">Hooray!</button></div>`, { x: UI.closeModal }); }); } });
      for (let k = 0; k < st; k++) setTimeout(() => A.play('star', k), 350 * (k + 1) + 200);
    };
    UI.talk(first ? OPF.STORY.levels[li].after : [], show);
  }
  function lose() {
    if (!Play.on || !G.over || G.ended) return; G.ended = true; const { li, diffKey, endless } = G, rec = bank(), tips = ['Corners are the best spots. Burglars stay in reach longer there.', 'A few upgraded gadgets often beat a lot of small ones.', 'Slime and bubbles buy time. Put strong gadgets beside them.', 'The Feather Drill ignores padding. Aim one at the Strongest burglar.', 'Pillow Drop works best on a tight crowd.', 'Cozy difficulty is always there if you want a gentler night.', 'A Plunger Harpoon near the fort can undo a very bad minute.', 'The Tin Can Radio does the most good in the middle of a cluster.', 'Yo-yos and soda love a long straight line of burglars.'];
    UI.modal(endless ? `<h2>${rec ? 'New record!' : 'What a sleepover!'}</h2><p>You lasted ${Math.max(0, G.wave - 1)} full waves and flustered ${G.kos} burglars. Best: ${S.d.best[li] || 0}.</p><div class="row"><button class="btn big" data-do="re">Go again</button><button class="btn alt" data-do="map">Rooms</button></div>` : `<h2>The fort has fallen!</h2><p>They got every last pillow on wave ${G.wave} of ${G.total}. Good thing pillows are easy to fluff again.</p><p><b>Agent Zipper's tip:</b> ${tips[(G.wave + li + G.kos) % tips.length]}</p><div class="row"><button class="btn big" data-do="re">Try again</button><button class="btn alt" data-do="map">Rooms</button></div>`, { re: () => { Play.stop(); Play.start(li, diffKey, endless); }, map: () => { Play.stop(); UI.closeModal(); UI.map(); } });
  }

  /* ---------- keep the numbers on screen up to date ---------- */
  const setText = (k, node, v) => { if (last[k] !== v) { last[k] = v; node.textContent = v; } };
  function hud() {
    setText('p', el.pil.querySelector('b'), G.pillows); setText('g', el.gear.querySelector('b'), G.gears); setText('w', el.wave.querySelector('b'), G.endless ? 'Wave ' + G.wave : `Wave ${G.wave}/${G.total}`);
    if (last.gg !== G.gears) { last.gg = G.gears; el.cards.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('poor', G.gears < OPF.TOWERS[b.dataset.t].levels[0].cost)); el.info.querySelectorAll('.up, .tune').forEach(b => { b.disabled = G.gears < +b.dataset.c; }); }
    el.help.querySelectorAll('[data-a]').forEach(b => { const k = b.dataset.a, c = Math.ceil(G.cd[k]); if (last['h' + k] !== c) { last['h' + k] = c; b.querySelector('i').style.height = G.cd[k] / (OPF.ABILITIES[k].cd * (1 - 0.1 * G.pk('treats'))) * 100 + '%'; b.querySelector('em').textContent = c || ''; } b.classList.toggle('on', k === 'pillow' && !!view.aim); });
    const ups = G.towers.filter(t => G.canUp(t)).length, ub = $('#b-up'); if (ub && last.ups !== ups + '_' + G.towers.length) { last.ups = ups + '_' + G.towers.length; ub.classList.toggle('ready', ups > 0); ub.querySelector('small').textContent = ups ? ups + ' ready' : G.towers.length ? 'Tap to see' : ''; }
    /* a short nudge each wave until they have upgraded something once */
    if (!S.d.knowsUp && !OPF.Tutorial.on && !build && !view.aim && !view.sel && ups && last.nudge !== G.wave && !el.hint.classList.contains('on')) { last.nudge = G.wave; note('See the <b>green arrow</b>? Tap that gadget to upgrade it.'); setTimeout(() => { if (el.hint.textContent.indexOf('See the green arrow') === 0) note(''); }, 7000); }
    const can = G.canCall(), done = !G.endless && G.wave >= G.total, idle = !G.enemies.length; const st = `${can}${done}${idle}${G.wave}`; if (last.go !== st) { last.go = st; el.go.disabled = !can; el.go.classList.toggle('pulse', can && idle); const n = can ? G.waveDef(G.wave + 1) : null; el.go.querySelector('span').textContent = can ? (G.wave ? (idle ? 'Next wave' : 'Call early') : 'Start!') : done ? 'Last wave!' : 'Here they come'; el.go.querySelector('small').textContent = n ? [...new Set(n.map(x => OPF.ENEMIES[x.type].name))].slice(0, 2).join(', ') + (new Set(n.map(x => x.type)).size > 2 ? ' +' : '') : 'Defend the fort'; }
    const B = G.enemies.filter(e => e.D.boss).sort((a, b) => b.max - a.max)[0]; el.boss.classList.toggle('on', !!B); if (B) { setText('b', el.boss.querySelector('b'), B.D.name); el.boss.querySelector('u').style.width = Math.max(0, B.hp / B.max * 100) + '%'; }
  }
  Play.tick = dt => {
    if (!Play.on) return; const T = OPF.Tutorial, stop = Play.paused || held || T.hold || !!G.over || !modalFree(), n = stop ? 0 : Play.speed;
    if (!stop) { acc += dt * n; let c = 0; while (acc >= 1 / 60 && c++ < 12) { G.update(1 / 60); acc -= 1 / 60; if (G.events.length) { const ev = G.events; G.events = []; for (const e of ev) onEvent(e); } if (G.over) break; } if (c > 12) acc = 0; G.enemies.forEach(e => { if (!e.met) { e.met = 1; meet(e.type); } }); if (S.d.auto && !T.on && G.wave > 0 && G.canCall() && !G.enemies.length && (autoT -= dt) <= 0) go(); T.tick(dt); }
    else if (G.events.length) { const ev = G.events; G.events = []; ev.forEach(onEvent); }
    if (!Play.on) return; if (G.over && !G.ended && (G.overT = (G.overT || 0) + dt) > 4) (G.over === 'win' ? win : lose)(); /* safety net */ if (!Play.on) return; A.heat(G.enemies.length > 0); hud(); view.draw(dt, G.over ? 1 : n);
  };
  OPF.Play.el = el; OPF.Play.peek = () => ({ build, held });
})(window.OPF = window.OPF || {});
