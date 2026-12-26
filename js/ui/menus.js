/* MENUS: title, room map, workbench, notebook, settings, story player. */
(function (OPF) {
  const $ = s => document.querySelector(s), S = OPF.Save, A = OPF.Audio, menus = $('#menus'), modal = $('#modal'), talk = $('#talk');
  const img = (n, alt) => `<img src="${OPF.icon(n)}" alt="${alt || ''}">`;
  const UI = OPF.UI = { scene: 'title', $, img };
  /* wire up every element that has data-do="name" */
  function wire(root, acts) { root.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', ev => { A.init(); A.play('click'); acts[b.dataset.do](b, ev); })); }
  UI.wire = wire;
  UI.modal = (html, acts, wide) => { modal.innerHTML = `<div class="box ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; modal.hidden = false; wire(modal, acts || {}); const f = modal.querySelector('.btn'); if (f) f.focus({ preventScroll: true }); };
  UI.closeModal = () => { modal.hidden = true; modal.innerHTML = ''; };
  const page = (html, acts) => { menus.innerHTML = html; menus.hidden = false; $('#game').hidden = true; wire(menus, acts); };

  UI.title = () => {
    UI.scene = 'title'; UI.closeModal(); A.music('menu'); const started = S.d.intro;
    page(`<div class="title"><h1 class="logo"><small>OPERATION</small><span>PILLOW</span>FORT</h1><div class="foot"><button class="btn big" data-do="go">${started ? 'Continue' : 'Play'}</button><div class="row mid"><button class="btn alt" data-do="book">Notebook</button><button class="btn alt" data-do="cups">Trophies</button><button class="btn alt" data-do="set">Settings</button></div></div><div class="ver">v${OPF.VERSION}</div></div>`,
      { go: () => started ? UI.map() : UI.story('intro', () => { S.d.intro = true; S.put(); UI.map(); if (!S.level(0).stars) OPF.Play.start(0, S.d.diff); }), book: () => UI.book('tower'), cups: UI.trophies, set: UI.settings });
  };

  UI.map = () => {
    UI.scene = null; A.music('menu'); const total = OPF.LEVELS.length * 4;
    page(`<div class="sheet"><div class="top"><button class="btn alt" data-do="home">Back</button><h1>The Defense Plan</h1><span class="tally">${img('star', 'Stars')}${S.earned()} / ${total}</span><button class="btn teal" data-do="bench">Workbench${S.free() ? ` (${S.free()})` : ''}</button><button class="btn alt" data-do="cups">Trophies</button><button class="btn alt" data-do="book">Notebook</button></div><div class="rooms">${OPF.LEVELS.map((L, i) => { const l = S.level(i), open = S.open(i); return `<button class="room" data-do="room" data-i="${i}" ${open ? '' : 'disabled'}><img class="pic" src="${OPF.roomPic(i)}" alt="">${open ? '' : `<img class="key" src="${OPF.icon('lock')}" alt="Locked">`}<h2>${i + 1}. ${L.name}</h2><div class="row">${open ? [1, 2, 3].map(k => img(l.stars >= k ? 'star' : 'starOff', l.stars >= k ? 'Star' : 'No star')).join('') + img(l.moon ? 'moon' : 'moonOff', l.moon ? 'Moon badge' : 'No moon badge') + `<span class="best">${S.d.best[i] ? 'Sleepover: wave ' + S.d.best[i] : L.waves.length + ' waves'}</span>` : 'Win the room before it to unlock'}</div></button>`; }).join('')}</div></div>`,
      { home: UI.title, bench: UI.bench, cups: UI.trophies, book: () => UI.book('tower'), room: b => UI.room(+b.dataset.i) });
  };

  UI.room = i => {
    const L = OPF.LEVELS[i], won = S.level(i).stars > 0, cast = [...new Set(L.waves.join(' ').split(' ').map(w => w.split('*')[0]))];
    const draw = () => UI.modal(`<button class="x" data-do="x" aria-label="Close">&times;</button><h2>${L.name}</h2><p class="soft">${L.waves.length} waves. Keep at least 90% of your pillows for 3 stars.</p><div class="diffs">${Object.entries(OPF.DIFFS).map(([k, d]) => `<button data-do="diff" data-k="${k}" class="${S.d.diff === k ? 'on' : ''}" aria-pressed="${S.d.diff === k}">${d.name}<small>${d.text}</small></button>`).join('')}</div><p><b>Spotted nearby:</b></p><div class="row" style="margin-top:4px;gap:2px">${cast.map(c => `<img src="${OPF.crookPic(c)}" alt="${OPF.ENEMIES[c].name}" style="width:52px;height:52px;object-fit:contain${S.d.seen[c] ? '' : ';filter:brightness(0) opacity(.4)'}">`).join('')}</div><div class="row"><button class="btn big" data-do="go">Defend!</button>${won ? '<button class="btn alt" data-do="end">Sleepover mode</button>' : ''}</div>${won ? '<p class="soft">Sleepover mode never ends. See how many waves you can last.</p>' : ''}`,
      { x: UI.closeModal, diff: b => { S.d.diff = b.dataset.k; S.put(); draw(); }, go: () => { UI.closeModal(); OPF.Play.start(i, S.d.diff); }, end: () => { UI.closeModal(); OPF.Play.start(i, S.d.diff, true); } }); draw(); modal.querySelector('.big').focus();
  };

  UI.trophies = () => {
    const T = OPF.Trophies, L = OPF.ACHIEVEMENTS, order = L.slice().sort((a, b) => (T.got(b) ? 1 : 0) - (T.got(a) ? 1 : 0));
    UI.modal(`<button class="x" data-do="x" aria-label="Close">&times;</button><h2>Trophy Shelf</h2><p><b>${T.count()} of ${T.total}</b> earned</p><div class="bar"><i style="width:${T.count() / T.total * 100}%"></i></div><div class="cups">${order.map(a => { const got = T.got(a), hide = a.secret && !got, n = T.now(a); return `<div class="cup ${got ? '' : 'dim'}"><span class="medal ${got ? a.tier : 'none'}">${hide ? '<b>?</b>' : `<img src="assets/pics/${a.pic}.webp" alt="">`}</span><div><b>${hide ? 'Secret trophy' : a.name}</b>${hide ? 'Keep playing to find out.' : a.text}${!got && !hide && n !== null && a.goal > 1 ? `<div class="bar small"><i style="width:${Math.min(100, n / a.goal * 100)}%"></i></div><small>${Math.min(n, a.goal).toLocaleString()} / ${a.goal.toLocaleString()}</small>` : ''}</div></div>`; }).join('')}</div>`, { x: UI.closeModal }, true);
  };

  UI.bench = () => {
    const free = S.free();
    UI.modal(`<button class="x" data-do="x" aria-label="Close">&times;</button><h2>The Workbench</h2><p class="soft">Spend stars on upgrades that last forever. You can take them all back any time.</p><p class="tally">${img('star', 'Stars')}${free} to spend</p>${Object.entries(OPF.PERKS).map(([k, p]) => { const n = S.d.perks[k] || 0, c = OPF.PERK_COST[n]; return `<div class="perk">${img(p.icon)}<div><b>${p.name}<span class="dots" aria-label="Level ${n} of 3">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></b>${p.text}${n < 3 ? '' : ' (maxed out)'}</div>${n < 3 ? `<button class="btn" data-do="buy" data-k="${k}" ${c > free ? 'disabled' : ''} aria-label="Buy ${p.name} for ${c} stars">${c}${img('star')}</button>` : ''}</div>`; }).join('')}<div class="row"><button class="btn alt" data-do="undo" ${S.spent() ? '' : 'disabled'}>Take back all stars</button></div>`,
      { x: () => { UI.closeModal(); UI.map(); }, buy: b => { const k = b.dataset.k; S.d.perks[k] = (S.d.perks[k] || 0) + 1; S.put(); A.play('upgrade'); UI.bench(); }, undo: () => { S.d.perks = {}; S.put(); UI.bench(); } });
  };

  UI.book = (tab, back) => {
    const reach = S.reach(), T = OPF.TOWERS, En = OPF.ENEMIES;
    const tw = OPF.TOWER_ORDER.map(k => { const t = T[k], o = t.unlock <= reach; return `<div class="note ${o ? '' : 'dark'}"><img src="${OPF.towerPic(k, 3)}" alt=""><div><b>${o ? t.name : '???'}</b>${o ? `${t.blurb}<em>Good at: ${t.good}</em><em>Watch out: ${t.weak}</em>` : `Unlocks in ${OPF.LEVELS[t.unlock].name}.`}</div></div>`; }).join('');
    const en = OPF.ENEMY_ORDER.map(k => { const e = En[k], o = S.d.seen[k]; return `<div class="note ${o ? '' : 'dark'}"><img src="${OPF.crookPic(k)}" alt=""><div><b>${o ? e.name : '???'}</b>${o ? `${e.note}<em>Steals ${e.steals} pillow${e.steals > 1 ? 's' : ''}</em>` : 'You have not met this one yet.'}</div></div>`; }).join('');
    const how = `<div class="note"><div><b>The goal</b>Burglars walk the path to your pillow fort. Fluster them with inventions until they run home. If they steal every pillow, the fort falls.</div></div><div class="note"><div><b>Building</b>Tap an invention, then a glowing square. You can also drag it there. Corners are great spots because burglars stay in reach longer.</div></div><div class="note"><div><b>Upgrading</b>Tap an invention you built. Upgrade it to level 3, then pick one of two final forms. You can also raise Power, Speed and Reach three notches each, any time.</div></div><div class="note"><div><b>Who to aim at</b>First, Last, Strongest or Closest. Try Strongest on a Tickle Bot when a boss shows up.</div></div><div class="note"><div><b>Helpers</b>Pillow Drop, Biscuit and Cocoa Break are free but need time to recharge. Save them for trouble.</div></div><div class="note"><div><b>Calling early</b>Start the next wave before the last one is gone for bonus gears.</div></div><div class="note"><div><b>Keyboard</b>1 to 8 pick an invention. Space starts a wave. Q, W, E use helpers. F changes speed. P pauses.</div></div><div class="note"><div><b>Need a refresher?</b><button class="btn teal" data-do="tut" style="margin-top:6px;font-size:15px">Play the tutorial again</button></div></div>`;
    UI.modal(`<button class="x" data-do="x" aria-label="Close">&times;</button><h2>June's Notebook</h2><div class="tabs"><button class="btn ${tab === 'how' ? 'on' : ''}" data-do="tab" data-k="how">How to play</button><button class="btn ${tab === 'tower' ? 'on' : ''}" data-do="tab" data-k="tower">Inventions</button><button class="btn ${tab === 'crook' ? 'on' : ''}" data-do="tab" data-k="crook">Burglars</button></div><div class="notes">${{ tower: tw, crook: en, how }[tab]}</div>`,
      { x: () => back ? back() : UI.closeModal(), tab: b => UI.book(b.dataset.k, back), tut: () => { UI.closeModal(); S.d.tut = false; OPF.Play.start(0, 'cozy'); } }, true);
  };

  UI.settings = back => {
    const d = S.d, inGame = typeof back === 'function', sw = (k, t) => `<div class="set"><span>${t}</span><button class="sw" role="switch" aria-checked="${!!d[k]}" aria-label="${t}" data-do="sw" data-k="${k}"></button></div>`;
    UI.modal(`<button class="x" data-do="x" aria-label="Close">&times;</button><h2>Settings</h2><label class="set"><span>Music</span><input type="range" min="0" max="1" step="0.05" value="${d.music}" data-v="music"></label><label class="set"><span>Sounds</span><input type="range" min="0" max="1" step="0.05" value="${d.sfx}" data-v="sfx"></label>${sw('auto', 'Start waves automatically')}${sw('shake', 'Screen shake')}${inGame ? '' : sw('lite', 'Simple graphics (older devices)')}${inGame ? '' : '<div class="row"><button class="btn alt" data-do="intro">Watch the story</button><button class="btn red" data-do="wipe">Erase progress</button></div>'}<p class="soft">Operation: Pillow Fort v${OPF.VERSION}. Progress is saved in this browser.</p>`,
      { x: () => inGame ? back() : UI.closeModal(), sw: b => { d[b.dataset.k] = !d[b.dataset.k]; S.put(); b.setAttribute('aria-checked', d[b.dataset.k]); if (b.dataset.k === 'lite') setTimeout(() => location.reload(), 250); }, intro: () => { UI.closeModal(); UI.story('intro', () => S.d.ended ? UI.story('ending', UI.title) : UI.title()); }, wipe: () => UI.modal('<h2>Erase everything?</h2><p>All stars, trophies, unlocked rooms and upgrades will be gone for good.</p><div class="row"><button class="btn alt" data-do="no">Keep my progress</button><button class="btn red" data-do="yes">Erase it</button></div>', { no: () => UI.settings(), yes: () => { S.reset(); UI.title(); } }) });
    modal.querySelectorAll('[data-v]').forEach(i => i.addEventListener('input', () => { d[i.dataset.v] = +i.value; A.init(); A.vol(); S.put(); if (i.dataset.v === 'sfx') A.play('click'); }));
  };

  /* full screen comic panels */
  UI.story = (key, done) => {
    const P = OPF.STORY[key]; let i = 0; A.music('menu');
    const show = () => { const p = P[i]; UI.scene = p.scene; page(`<div class="story"><div class="cap" role="status">${p.text}<div class="row"><button class="btn alt" data-do="skip">Skip</button><span class="soft">${i + 1} of ${P.length}</span><button class="btn" data-do="next">${i < P.length - 1 ? 'Next' : 'Onward!'}</button></div></div></div>`, { skip: done, next: () => { A.play('page'); if (++i < P.length) show(); else done(); } }); menus.querySelector('[data-do=next]').focus({ preventScroll: true }); }; show();
  };

  /* little talking heads. lines = [[who, text], ...] */
  const NAMES = { june: 'June', theo: 'Theo', dog: 'Biscuit', grandpa: 'Grandpa Walt', mort: 'Mortimer Fumblewick' };
  UI.talk = (lines, done) => { let i = 0; if (!lines.length) return done && done(); const step = () => { if (i >= lines.length) { UI.hush(); return done && done(); } UI.say(lines[i][0], lines[i][1], { tap: true }); i++; A.play('talk'); }; talk.onclick = () => { A.init(); step(); }; UI.talkNext = step; step(); };
  UI.say = (who, text, o) => { o = o || {}; const good = NAMES[who] && who !== 'mort'; talk.className = (o.tap ? '' : 'quiet ') + (o.up ? 'up' : ''); talk.innerHTML = `<div class="say ${good ? '' : 'flip'}"><canvas width="184" height="184"></canvas><div><b>${NAMES[who] || OPF.ENEMIES[who].name}</b>${text}${o.tap ? '<u>Tap to continue</u>' : ''}${o.skip ? '<button class="skip" data-do="skip">Skip tutorial</button>' : ''}</div></div>`; talk.hidden = false; UI.face = { who, g: talk.querySelector('canvas').getContext('2d'), t: 0 }; if (o.skip) wire(talk, { skip: o.skip }); };
  UI.hush = () => { talk.hidden = true; talk.onclick = null; talk.innerHTML = ''; UI.face = UI.talkNext = null; };
  UI.drawFace = dt => { const f = UI.face; if (!f) return; f.t += dt; f.g.clearRect(0, 0, 184, 184); OPF.portrait(f.g, f.who, f.t, 184, f.t < 1.6); };
})(window.OPF = window.OPF || {});
