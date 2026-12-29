/* 3D MODELING KIT. Every 3D thing in the game is built from simple shapes here,
   like sculpting with clay. One floor tile = 1 unit. Up is +y. Models face +z.
   Each shape carries its color plus how shiny (rough), metallic and glowing it is. */
(function (OPF) {
  const T = window.THREE; if (!T) return;
  const V = (x, y, z) => new T.Vector3(x, y, z), Q = new T.Quaternion(), EU = new T.Euler(), UP = V(0, 1, 0);
  const cols = {}, col = c => cols[c] || (cols[c] = new T.Color(c));
  class Kit {
    constructor() { this.g = []; this.m = new T.Matrix4(); this.st = []; }
    /* everything added inside "at" is moved, turned and scaled together */
    at(x, y, z, o, f) { o = o || {}; this.st.push(this.m); const s = o.s || 1; this.m = this.m.clone().multiply(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), Array.isArray(s) ? V(...s) : V(s, s, s))); f(this); this.m = this.st.pop(); return this; }
    add(geo, c, o) {
      o = o || {}; const n = geo.attributes.position.count, g = new T.BufferGeometry(); g.setAttribute('position', geo.attributes.position); g.setAttribute('normal', geo.attributes.normal);
      if (geo.index) g.setIndex(geo.index); else { const ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new T.BufferAttribute(ix, 1)); }
      if (o.rx || o.ry || o.rz || o.x || o.y || o.z || o.q || o.s) { const s = o.s || [1, 1, 1]; g.applyMatrix4(new T.Matrix4().compose(V(o.x || 0, o.y || 0, o.z || 0), o.q || Q.setFromEuler(EU.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), V(...s))); }
      g.applyMatrix4(this.m);
      const C = new Float32Array(n * 3), F = new Float32Array(n * 3), k = typeof c === 'function' ? null : col(c), P = geo.attributes.position; for (let i = 0; i < n; i++) { const q = k || col(c(P.getX(i), P.getY(i), P.getZ(i))); C[i * 3] = q.r; C[i * 3 + 1] = q.g; C[i * 3 + 2] = q.b; F[i * 3] = o.rough === undefined ? 0.62 : o.rough; F[i * 3 + 1] = o.metal || 0; F[i * 3 + 2] = o.glow || 0; }
      g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('fx', new T.BufferAttribute(F, 3)); this.g.push(g); return this;
    }
    ball(x, y, z, rx, ry, rz, c, o) { const big = Math.max(rx, ry, rz); return this.add(new T.SphereGeometry(1, big > 0.12 ? 22 : 12, big > 0.12 ? 16 : 9), c, Object.assign({ x, y, z, s: [rx, ry, rz] }, o)); }
    dome(x, y, z, r, ry, c, o) { return this.add(new T.SphereGeometry(1, 22, 9, 0, Math.PI * 2, 0, Math.PI / 2), c, Object.assign({ x, y, z, s: [r, ry, r] }, o)); }
    box(x, y, z, w, h, d, r, c, o) { return this.add(new T.RoundedBoxGeometry(w, h, d, r > 0.03 ? 3 : 1, Math.min(r, w / 2, h / 2, d / 2)), c, Object.assign({ x, y, z }, o)); }
    cyl(x, y, z, a, b, h, c, o) { return this.add(new T.CylinderGeometry(b, a, h, (o && o.n) || 20), c, Object.assign({ x, y, z }, o)); }
    tor(x, y, z, R, r, c, o) { return this.add(new T.TorusGeometry(R, r, 8, (o && o.n) || 24, (o && o.arc) || Math.PI * 2), c, Object.assign({ x, y, z }, o)); }
    /* limb between two points */
    cap(x0, y0, z0, x1, y1, z1, r, c, o) { const d = V(x1 - x0, y1 - y0, z1 - z0), l = d.length() || 0.001; return this.add(new T.CapsuleGeometry(r, l, 4, 10), c, Object.assign({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2, q: new T.Quaternion().setFromUnitVectors(UP, d.normalize()) }, o)); }
    rod(x0, y0, z0, x1, y1, z1, r, c, o) { const d = V(x1 - x0, y1 - y0, z1 - z0), l = d.length() || 0.001; return this.add(new T.CylinderGeometry((o && o.r2) || r, r, l, 10), c, Object.assign({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2, q: new T.Quaternion().setFromUnitVectors(UP, d.normalize()) }, o)); }
    /* spun shape, like clay on a wheel: [radius, height] from bottom to top */
    spin(x, y, z, pts, c, o) { return this.add(new T.LatheGeometry(pts.map(p => new T.Vector2(Math.max(0.0001, p[0]), p[1])), (o && o.n) || 24), c, Object.assign({ x, y, z }, o)); }
    /* the same, smoothed and cut into colored bands (striped shirts) */
    bands(x, y, z, pts, cs, n, o) { const cv = new T.CatmullRomCurve3(pts.map(p => V(p[0], p[1], 0))), all = cv.getSpacedPoints(n * 2); for (let i = 0; i < n; i++) this.spin(x, y, z, [0, 1, 2].map(k => [all[i * 2 + k].x, all[i * 2 + k].y]), cs[i % cs.length], o); return this; }
    vase(x, y, z, pts, c, o) { const cv = new T.CatmullRomCurve3(pts.map(p => V(p[0], p[1], 0))); return this.spin(x, y, z, cv.getSpacedPoints(14).map(p => [p.x, p.y]), c, o); }
    tube(pts, r, c, o) { return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p))), (o && o.n) || 16, r, 8), c, o); }
    /* flat shape with thickness and soft edges */
    slab(pts, d, c, o) { const s = pts.getPoints ? pts : new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))), b = (o && o.b) || 0.012; return this.add(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 10 }), c, o); }
    star(x, y, z, r, d, c, o) { const p = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; p.push([Math.cos(a) * q, Math.sin(a) * q]); } return this.slab(p, d, c, Object.assign({ x, y, z, b: r * 0.09 }, o)); }
    pillow(x, y, z, s, c, o) { const g = new T.SphereGeometry(1, 24, 12), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), d = P.getZ(i), k = Math.pow(Math.pow(Math.abs(a), 4) + Math.pow(Math.abs(d), 4) + 1e-9, -0.25) * Math.hypot(a, d), pinch = 1 - 0.1 * (1 - Math.pow(Math.abs(Math.sin(Math.atan2(d, a) * 2)), 2)); P.setXYZ(i, a * k * 0.34 * pinch, b * 0.13, d * k * 0.25 * pinch); } g.computeVertexNormals(); return this.add(g, c, Object.assign({ x, y, z, s: [s, s, s], rough: 0.85 }, o)); }
    done() { const g = T.mergeGeometries(this.g); this.g = []; return g; }
  }

  /* the one shared material: soft toy plastic with a cool rim light */
  function toy(o) {
    const m = new T.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 1, metalness: 0 }, o)); m.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fx; varying vec3 vFx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFx = fx;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFx;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFx.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFx.y;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vFx.z;').replace('#include <opaque_fragment>', 'float rim = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.0); outgoingLight += (diffuseColor.rgb * 0.8 + 0.06) * rim * vec3(0.5, 0.6, 0.95) * 0.55;\n#include <opaque_fragment>');
    }; return m;
  }
  /* a crowd of the same model drawn in one go, so phones can cope */
  class Herd {
    constructor(scene, mat) { this.scene = scene; this.mat = mat; this.kinds = new Map(); this.M = new T.Matrix4(); this.R = new T.Matrix4(); this.L = new T.Matrix4(); this.c = new T.Color(); this.sc = V(1, 1, 1); this.ps = V(0, 0, 0); }
    begin() { this.kinds.forEach(k => { k.n = 0; }); }
    grow(k, cap) { k.meshes.forEach(m => { this.scene.remove(m); m.dispose(); }); k.cap = cap; k.meshes = k.model.parts.map(p => { const m = new T.InstancedMesh(p.geo, p.mat || this.mat, cap); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = !p.mat && !k.model.noShadow; m.receiveShadow = !p.mat; m.setColorAt(0, this.c.setRGB(1, 1, 1)); m.renderOrder = p.mat ? 5 : 0; this.scene.add(m); return m; }); }
    put(key, make, x, y, z, yaw, s, st, tint) {
      let k = this.kinds.get(key); if (!k) { k = { model: make(), n: 0, cap: 0, meshes: [] }; this.kinds.set(key, k); this.grow(k, 4); }
      if (k.n >= k.cap) { const old = k.meshes.map(m => [m.instanceMatrix.array.slice(), m.instanceColor.array.slice()]); this.grow(k, k.cap * 2); k.meshes.forEach((m, i) => { m.instanceMatrix.array.set(old[i][0]); m.instanceColor.array.set(old[i][1]); }); }
      const sv = Array.isArray(s) ? this.sc.set(...s) : this.sc.set(s, s, s); if (st.tilt) EU.set(st.tilt[0], yaw, st.tilt[1], 'YXZ'); else EU.set(0, yaw, 0, 'YXZ'); this.R.compose(this.ps.set(x, y, z), Q.setFromEuler(EU), sv); this.c.setRGB(...(tint || [1, 1, 1]));
      k.model.parts.forEach((p, i) => { const a = k.model.anim ? k.model.anim(p.n, st) || {} : {}; EU.set(a.rx || 0, a.ry || 0, a.rz || 0, 'YXZ'); const q = a.s === undefined ? 1 : a.s; this.L.compose(this.ps.set(p.p[0] + (a.x || 0), p.p[1] + (a.y || 0), p.p[2] + (a.z || 0)), Q.setFromEuler(EU), Array.isArray(q) ? this.sc.set(q[0], q[1], q[2]) : this.sc.set(q, q, q)); this.M.multiplyMatrices(this.R, this.L); k.meshes[i].setMatrixAt(k.n, this.M); k.meshes[i].setColorAt(k.n, this.c); }); k.n++;
    }
    end() { this.kinds.forEach(k => k.meshes.forEach(m => { m.count = k.n; m.visible = k.n > 0; if (k.n) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } })); }
    clear() { this.kinds.forEach(k => k.meshes.forEach(m => { this.scene.remove(m); m.geometry.dispose(); m.dispose(); })); this.kinds.clear(); }
  }
  /* a model from named parts: { name: [x, y, z, kit => ...] } where x,y,z is the joint */
  const model = (parts, anim, o) => Object.assign({ parts: Object.entries(parts).map(([n, [x, y, z, f, mat]]) => { const k = new Kit(); f(k); return { n, geo: k.done(), p: [x, y, z], mat }; }), anim }, o);
  OPF.K3 = { T, V, Kit, Herd, model, toy, mat: toy() };
})(window.OPF = window.OPF || {});
