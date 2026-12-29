/* SAVE: remembers progress in the player's own browser. If the browser says
   no (private mode, for example) the game still works, it just forgets. */
(function (OPF) {
  const KEY = 'operation-pillow-fort-save';
  const fresh = () => ({ v: 1, maps: 12, levels: {}, perks: {}, seen: {}, best: {}, ach: {}, stats: {}, forms: {}, intro: false, tut: false, ended: false, diff: 'classic', music: 0.6, sfx: 0.8, amb: 0.5, song: 'auto', pack: 'garage', club: true, voices: true, auto: false, shake: true, lite: false });
  /* version 3 had 8 rooms. Slide its stars and records to where those rooms sit now */
  const regrow = d => ['levels', 'best'].forEach(k => { const o = d[k] || {}, n = {}; Object.keys(o).forEach(i => { n[{ 4: 5, 5: 6, 6: 7, 7: 11 }[i] || i] = o[i]; }); d[k] = n; });
  let data = fresh();
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw && raw.v === 1) { data = Object.assign(fresh(), raw); if (!raw.maps) regrow(data); if (!raw.club) { data.pack = 'garage'; data.club = true; } /* everyone gets to hear the new recordings once */ } } catch (e) { /* start fresh */ }
  OPF.Save = {
    get d() { return data; },
    put() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* playing without saves */ } },
    reset() { const s = data; data = fresh(); data.music = s.music; ['sfx', 'amb', 'song', 'pack', 'voices', 'lite'].forEach(k => { data[k] = s[k]; }); this.put(); },
    level(i) { return data.levels[i] || { stars: 0, moon: false }; },
    open(i) { return i <= this.reach(); },
    /* inventions stay unlocked once you have reached them, even on replays */
    reach() { return Math.min(OPF.LEVELS.length - 1, Math.max(-1, ...Object.keys(data.levels).map(Number)) + 1); },
    earned() { return Object.values(data.levels).reduce((a, l) => a + l.stars + (l.moon ? 1 : 0), 0); },
    spent() { return Object.values(data.perks).reduce((a, n) => a + OPF.PERK_COST.slice(0, n).reduce((x, y) => x + y, 0), 0); },
    free() { return this.earned() - this.spent(); },
    win(i, stars, diff) { const o = this.level(i); data.levels[i] = { stars: Math.max(o.stars, stars), moon: o.moon || diff === 'midnight' }; this.put(); }
  };
})(window.OPF = window.OPF || {});
