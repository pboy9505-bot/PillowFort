/* SOUND: every noise and the music are made live by the browser, so there are
   no sound files. Browsers only allow sound after the first tap. */
(function (OPF) {
  let ac, sfx, mus, noiseBuf, timer, step = 0, nextT = 0, track = 'menu'; const last = {};
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); } catch (e) { return; }
    const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination); sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(comp); mus.connect(comp);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    vol(); nextT = ac.currentTime + 0.1; timer = setInterval(tick, 60);
  }
  function vol() { if (!ac) return; sfx.gain.value = OPF.Save.d.sfx * 0.7; mus.gain.value = OPF.Save.d.music * 0.32; }
  function tone(f0, f1, dur, type, v, at, out) { const t = (at || ac.currentTime), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(out || sfx); o.start(t); o.stop(t + dur + 0.02); }
  function noise(dur, freq, q, v, at, out, type) { const t = at || ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(out || sfx); s.start(t, Math.random() * 0.5); s.stop(t + dur); }
  const now = () => ac.currentTime, R = () => 0.93 + Math.random() * 0.14;
  const seq = (ns, gap, type, v, d) => ns.forEach((n, i) => tone(N(n), N(n), d || 0.2, type || 'triangle', v || 0.3, now() + i * gap));
  const FX = {
    click: () => tone(620, 880, 0.07, 'triangle', 0.25), no: () => { tone(220, 160, 0.14, 'square', 0.1); },
    sling: () => { noise(0.09, 1500 * R(), 1.5, 0.22); tone(420 * R(), 180, 0.09, 'triangle', 0.13); }, bonk: () => tone(300 * R(), 130, 0.09, 'sine', 0.25),
    thump: () => { tone(150 * R(), 60, 0.16, 'sine', 0.4); }, splat: () => { noise(0.2, 600 * R(), 0.8, 0.35); tone(190, 70, 0.14, 'sine', 0.22); },
    squirt: () => { noise(0.16, 2400, 3, 0.12); tone(300 * R(), 620, 0.14, 'sine', 0.12); }, splotch: () => { tone(240 * R(), 90, 0.15, 'sine', 0.22); noise(0.12, 420, 2, 0.2); },
    blow: () => [0, 0.05, 0.1].forEach((a, i) => tone(500 + i * 190, 760 + i * 190, 0.09, 'sine', 0.13, now() + a)), trap: () => tone(360 * R(), 820, 0.16, 'sine', 0.2), pop: () => tone(900 * R(), 1500, 0.05, 'sine', 0.2),
    tickle: () => { const f = 620 * R(); [0, 0.07, 0.14].forEach((a, i) => tone(f * (1 + i * 0.12), f * (1.15 + i * 0.12), 0.055, 'triangle', 0.09, now() + a)); },
    beat: () => { tone(130, 48, 0.17, 'sine', 0.42); noise(0.04, 6000, 1, 0.06, now() + 0.09); }, drop: () => { tone(190, 34, 0.42, 'sine', 0.65); noise(0.24, 300, 1, 0.24); },
    quack: () => { [0, 0.11].forEach(a => { tone(520 * R(), 330, 0.09, 'sawtooth', 0.09, now() + a); }); }, bump: () => { tone(700 * R(), 380, 0.07, 'square', 0.06); }, dog: () => [0, 0.17, 0.42].forEach(a => { tone(400, 190, 0.1, 'sawtooth', 0.2, now() + a); noise(0.08, 900, 1, 0.2, now() + a); }),
    cocoa: () => seq([72, 76, 79, 84], 0.07, 'sine', 0.24), flump: () => { noise(0.45, 260, 0.6, 0.65, 0, 0, 'lowpass'); tone(120, 45, 0.32, 'sine', 0.5); },
    ko: () => { tone(500 * R(), 1100, 0.13, 'triangle', 0.17); tone(1318, 1318, 0.09, 'sine', 0.12, now() + 0.09); }, leak: () => { tone(330, 150, 0.32, 'sawtooth', 0.18); tone(247, 110, 0.36, 'square', 0.08, now() + 0.1); },
    build: () => { [0, 0.09].forEach(a => { noise(0.05, 1700, 3, 0.3, now() + a); tone(230, 170, 0.06, 'square', 0.1, now() + a); }); tone(660, 990, 0.12, 'triangle', 0.2, now() + 0.19); }, upgrade: () => seq([67, 72, 76, 79], 0.065, 'triangle', 0.28), sell: () => { seq([84, 79], 0.07, 'sine', 0.24); noise(0.08, 5000, 2, 0.1); },
    wave: () => { seq([57, 60, 64], 0.1, 'square', 0.1, 0.16); tone(110, 110, 0.4, 'triangle', 0.35); }, clear: () => seq([72, 76, 79], 0.08, 'triangle', 0.24), boss: () => { seq([45, 46, 45, 42], 0.2, 'sawtooth', 0.17, 0.3); tone(55, 45, 0.9, 'triangle', 0.5); }, dash: () => { tone(110, 420, 0.5, 'sawtooth', 0.14); }, poof: () => { noise(0.3, 1900, 0.7, 0.3); tone(900, 300, 0.25, 'sine', 0.15); }, phase: () => { tone(90, 700, 0.5, 'square', 0.12); noise(0.4, 800, 1, 0.25); }, jam: () => { tone(260, 80, 0.25, 'square', 0.13); noise(0.16, 500, 1, 0.3); }, spook: () => tone(620 * R(), 1250, 0.13, 'triangle', 0.13),
    award: () => { seq([72, 76, 79, 84, 88], 0.08, 'triangle', 0.3, 0.3); seq([84, 88, 91], 0.08, 'sine', 0.14, 0.4); },
    star: i => { tone(N(76 + i * 4), N(76 + i * 4), 0.35, 'triangle', 0.32); tone(N(88 + i * 4), N(88 + i * 4), 0.3, 'sine', 0.16); }, win: () => seq([60, 64, 67, 72, 67, 72, 76, 79], 0.12, 'triangle', 0.32, 0.32), lose: () => seq([64, 62, 60, 55], 0.22, 'triangle', 0.3, 0.42), page: () => noise(0.14, 3200, 0.8, 0.15), talk: () => tone(420 * R(), 460 * R(), 0.045, 'triangle', 0.09)
  };
  /* original tunes: bass line, melody and chord hits on a 32 step loop.
     0 means rest. The sneaky one plays during battle. */
  const T = {
    menu: { bpm: 92, bass: [48, 0, 0, 0, 55, 0, 0, 0, 45, 0, 0, 0, 52, 0, 0, 0, 41, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0, 50, 0, 47, 0], mel: [[76, 0, 0, 79, 0, 0, 84, 0, 83, 0, 79, 0, 76, 0, 0, 0, 77, 0, 0, 81, 0, 0, 84, 0, 83, 0, 79, 0, 74, 0, 0, 0], [72, 0, 76, 0, 79, 0, 0, 76, 0, 0, 72, 0, 71, 0, 72, 0, 69, 0, 72, 0, 77, 0, 0, 76, 0, 0, 74, 0, 71, 0, 0, 0]], hat: 0, type: 'sine' },
    battle: { bpm: 126, bass: [45, 0, 0, 45, 0, 0, 48, 0, 50, 0, 0, 51, 0, 0, 52, 0, 45, 0, 0, 45, 0, 0, 43, 0, 41, 0, 0, 40, 0, 0, 44, 0], mel: [[0, 0, 69, 0, 72, 0, 0, 71, 0, 0, 0, 0, 76, 0, 75, 0, 0, 0, 69, 0, 72, 0, 0, 74, 0, 72, 0, 71, 0, 0, 0, 0], [81, 0, 0, 80, 0, 0, 79, 0, 78, 0, 77, 0, 76, 0, 0, 0, 0, 0, 72, 0, 74, 0, 75, 0, 76, 0, 0, 0, 68, 0, 0, 0], [0, 0, 0, 0, 69, 71, 72, 0, 0, 0, 0, 0, 72, 74, 76, 0, 0, 0, 0, 0, 77, 76, 74, 0, 71, 0, 68, 0, 69, 0, 0, 0], [0]], hat: 1, type: 'triangle' },
    boss: { bpm: 144, bass: [45, 0, 45, 0, 46, 0, 45, 0, 45, 0, 45, 0, 48, 0, 46, 0, 45, 0, 45, 0, 46, 0, 45, 0, 51, 0, 50, 0, 48, 0, 46, 0], mel: [[69, 0, 0, 70, 0, 0, 69, 0, 0, 0, 72, 0, 70, 0, 69, 0, 69, 0, 0, 70, 0, 0, 69, 0, 75, 0, 74, 0, 72, 0, 70, 0], [81, 0, 80, 0, 81, 0, 0, 0, 76, 0, 75, 0, 76, 0, 0, 0, 81, 0, 82, 0, 81, 0, 79, 0, 78, 0, 77, 0, 76, 0, 0, 0]], hat: 1, type: 'triangle' }
  };
  function tick() {
    if (!ac || ac.state !== 'running') return; if (nextT < ac.currentTime - 0.3) nextT = ac.currentTime + 0.05;
    while (nextT < ac.currentTime + 0.18) { const k = T[track], s = step % 32, bar = Math.floor(step / 32) % k.mel.length, m = k.mel[bar][s], b = k.bass[s]; if (OPF.Save.d.music > 0) { if (b) { tone(N(b), N(b), 0.24, 'triangle', 0.75, nextT, mus); tone(N(b + 12), N(b + 12), 0.1, 'sine', 0.2, nextT, mus); } if (m) { tone(N(m), N(m), 0.26, k.type, 0.4, nextT, mus); tone(N(m + 12), N(m + 12), 0.12, 'sine', 0.12, nextT, mus); } if (k.hat) { if (s % 4 === 2) noise(0.04, 7000, 1, 0.16, nextT, mus); if (s % 8 === 4) noise(0.09, 1800, 0.8, 0.2, nextT, mus); } } nextT += 60 / k.bpm / 4 * (step % 2 ? 0.86 : 1.14); step++; }
  }
  OPF.Audio = {
    init, vol, music(n) { if (track !== n) { track = n; step = 0; } },
    play(k, a) { if (!ac || ac.state !== 'running' || !FX[k] || OPF.Save.d.sfx <= 0) return; const t = ac.currentTime; if (last[k] && t - last[k] < 0.05) return; last[k] = t; FX[k](a); },
    hush(on) { if (ac) on ? ac.suspend() : ac.resume(); }
  };
})(window.OPF = window.OPF || {});
