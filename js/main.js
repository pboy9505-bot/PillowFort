/* START HERE: loads the font, then runs the loop that draws everything. */
(function (OPF) {
  const cv = document.getElementById('scene'), g = cv.getContext('2d'); let t = 0, prev = 0;
  function size() { const d = Math.min(window.devicePixelRatio || 1, 1.6); cv.width = innerWidth * d; cv.height = innerHeight * d; OPF.Play.fit(); }
  window.addEventListener('resize', size); window.addEventListener('orientationchange', () => setTimeout(size, 250)); if (window.ResizeObserver) new ResizeObserver(() => OPF.Play.fit()).observe(document.getElementById('stage'));
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000 || 0); prev = now; t += dt;
    if (OPF.Play.on) { OPF.Play.tick(dt); OPF.Tutorial.frame(); } else if (OPF.UI.scene) { const W = cv.width, H = cv.height; OPF.drawScene(g, OPF.UI.scene, W, H, t); }
    OPF.UI.drawFace(dt); requestAnimationFrame(frame);
  }
  const go = () => { size(); OPF.UI.title(); requestAnimationFrame(frame); };
  const font = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('800 20px Grandstander'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve(); font.then(go, go);
})(window.OPF = window.OPF || {});
