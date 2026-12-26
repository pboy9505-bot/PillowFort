/* SAVE: remembers progress in the player's own browser. If the browser says
   no (private mode, for example) the game still works, it just forgets. */
(function (OPF) {
  const KEY = 'operation-pillow-fort-save';
  const fresh = () => ({ v: 1, levels: {}, perks: {}, seen: {}, best: {}, ach: {}, stats: {}, forms: {}, intro: false, tut: false, ended: false, diff: 'classic', music: 0.6, sfx: 0.8, amb: 0.5, song: 'auto', pack: 'toy', voices: true, auto: false, shake: true, lite: false });
  let data = fresh();
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw && raw.v === 1) data = Object.assign(fresh(), raw); } catch (e) { /* start fresh */ }
  OPF.Save = {
    get d() { return data; },
    put() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* playing without saves */ } },
    reset() { const s = data; data = fresh(); data.music = s.music; ['sfx', 'amb', 'song', 'pack', 'voices', 'lite'].forEach(k => { data[k] = s[k]; }); this.put(); },
    level(i) { return data.levels[i] || { stars: 0, moon: false }; },
    open(i) { return i === 0 || !!data.levels[i - 1]; },
    /* inventions stay unlocked once you have reached them, even on replays */
    reach() { let n = 0; while (n < OPF.LEVELS.length - 1 && data.levels[n]) n++; return n; },
    earned() { return Object.values(data.levels).reduce((a, l) => a + l.stars + (l.moon ? 1 : 0), 0); },
    spent() { return Object.values(data.perks).reduce((a, n) => a + OPF.PERK_COST.slice(0, n).reduce((x, y) => x + y, 0), 0); },
    free() { return this.earned() - this.spent(); },
    win(i, stars, diff) { const o = this.level(i); data.levels[i] = { stars: Math.max(o.stars, stars), moon: o.moon || diff === 'midnight' }; this.put(); }
  };
})(window.OPF = window.OPF || {});
