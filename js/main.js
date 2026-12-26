/* START HERE: loads the font, then runs the loop that draws everything. */
(function (OPF) {
  const cv = document.getElementById('scene'), g = cv.getContext('2d'); let t = 0, prev = 0;
  function size() { const d = Math.min(window.devicePixelRatio || 1, 1.6); cv.width = innerWidth * d; cv.height = innerHeight * d; if (OPF.GL && !OPF.Play.on) OPF.GL.size(innerWidth, innerHeight, 1.75); OPF.Play.fit(); }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', () => setTimeout(size, 250)); if (window.ResizeObserver) new ResizeObserver(() => OPF.Play.fit()).observe(document.getElementById('stage'));
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000 || 0); prev = now; t += dt;
    if (OPF.Play.on) { OPF.Play.tick(dt); OPF.Tutorial.frame(); } else if (OPF.UI.scene && OPF.GL) { const S = OPF.Stage3, c = OPF.GL.cv; if (c.parentNode !== document.body) { document.body.prepend(c); c.style.width = c.style.height = ''; OPF.GL.size(innerWidth, innerHeight, 1.75); } S.set(OPF.UI.scene); if (OPF.GL.watch(dt)) OPF.GL.size(innerWidth, innerHeight, 1.75); S.draw(innerWidth, innerHeight, t); } else if (OPF.UI.scene) { const W = cv.width, H = cv.height; OPF.drawScene(g, OPF.UI.scene, W, H, t); }
    OPF.UI.drawFace(dt); requestAnimationFrame(frame);
  }
  const go = () => { size(); OPF.UI.title(); requestAnimationFrame(frame); setTimeout(OPF.Trophies.look, 900); };
  const font = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('800 20px Grandstander'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve(); font.then(go, go);
})(window.OPF = window.OPF || {});
