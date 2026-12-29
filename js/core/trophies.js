/* TROPHIES: watches the game, counts things, and hands out achievements.
   The list itself is in js/data/achievements.js. */
(function (OPF) {
  const S = OPF.Save, LIST = OPF.ACHIEVEMENTS, queue = []; let busy = false, dirty = 0;
  const now = a => a.stat ? S.d.stats[a.stat] || 0 : a.best ? S.d.stats['best_' + a.best] || 0 : a.count ? a.count(S.d) : null;
  function award(a) { if (S.d.ach[a.id]) return; S.d.ach[a.id] = Date.now(); S.put(); queue.push(a); if (!busy) pop(); }
  /* one pop-up at a time */
  function pop() {
    const a = queue.shift(), el = document.getElementById('toast'); if (!a) { busy = false; el.hidden = true; el.innerHTML = ''; return; } busy = true;
    el.innerHTML = `<div class="toast"><span class="medal ${a.tier}"><img src="assets/pics/${a.pic}.webp" alt=""></span><div><small>Trophy earned!</small><b>${a.name}</b>${a.text}</div></div>`; el.hidden = false; OPF.Audio.play('award'); setTimeout(pop, 3600);
  }
  const T = OPF.Trophies = {
    now, got: a => !!S.d.ach[a.id], total: LIST.length, count: () => LIST.filter(a => S.d.ach[a.id]).length,
    add(k, n) { S.d.stats[k] = (S.d.stats[k] || 0) + (n || 1); dirty++; T.look(k); if (dirty > 60) T.save(); }, save() { if (dirty) { dirty = 0; S.put(); } },
    best(k, n) { k = 'best_' + k; if (n > (S.d.stats[k] || 0)) { S.d.stats[k] = n; dirty++; T.look(); } },
    look(k) { for (const a of LIST) if (!S.d.ach[a.id] && (!k || a.stat === k)) { const n = now(a); if (n !== null ? n >= a.goal : a.on === 'any' && a.check(S.d)) award(a); } },
    /* facts about the room being played right now */
    facts(G) { return { towers: G.towers, diff: G.diffKey, pillows: G.pillows, max: G.maxPillows, used: G.used || {}, built: G.built || 0, helped: !!G.helped }; },
    test(on, G) { const r = T.facts(G); for (const a of LIST) if (a.on === on && !S.d.ach[a.id] && a.check(r)) award(a); },
    on(e, G) {
      switch (e.k) {
        case 'ko': T.add('ko'); if (e.e.type === 'raccoon') T.add('coon'); if (e.e.type === 'medic' || e.e.type === 'windup') T.add(e.e.type); if (e.e.D.boss && e.e.last === 'tickle') T.add('bossTickle'); if (e.e.D.boss && e.e.last === 'beam') T.add('bossBeam'); break;
        case 'plop': T.add('yoink'); break; case 'gumhit': T.add('gum'); break; case 'yohit': T.add('yoyo'); break; case 'jet': T.best('soda', e.n || 0); break;
        case 'early': T.add('early'); break; case 'spook': T.add('dog'); break; case 'bump': T.add('duck'); break; case 'trap': T.add('bubble'); break; case 'ice': T.add('ice'); break; case 'kernel': T.add('corn'); break; case 'coins': T.add('pig', e.v); break; case 'zip': T.add('plane'); break;
        case 'dog': case 'cocoa': G.helped = true; break; case 'flump': G.helped = true; T.best('flump', e.n || 0); break;
        case 'build': G.built = (G.built || 0) + 1; G.used = G.used || {}; G.towers.forEach(t => { G.used[t.type] = 1; }); T.test('build', G); break;
        case 'upgrade': G.towers.forEach(t => { if (t.branch && !t.counted) { t.counted = 1; S.d.forms[t.type + t.branch] = 1; T.add('forms'); } }); T.test('build', G); break;
        case 'win': if (!G.endless) T.test('win', G); T.save(); break; case 'lose': if (!G.endless) T.add('lost'); T.save(); break; case 'clear': T.save(); break; case 'wave': G.towers.forEach(t => { if (t.type === 'can') T.best('line', G.links.filter(l => l[0] === t).length); }); break;
      }
    }
  };
})(window.OPF = window.OPF || {});
