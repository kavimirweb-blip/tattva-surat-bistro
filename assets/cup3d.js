/* Real-time 3D cup: pick any coffee on the menu, drag to turn it. Built with three.js, all geometry made in code. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const V2 = (x, y) => new THREE.Vector2(x, y);
const lathe = (pts, mat, seg = 72) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => V2(p[0], p[1])), seg), mat);

function art(base, leaf) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const rg = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  rg.addColorStop(0, base); rg.addColorStop(.72, base); rg.addColorStop(1, '#57270e');
  g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() > .5 ? '255,214,160' : '70,28,8'},${Math.random() * .16})`; g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, Math.random() * 3.4, 0, 7); g.fill(); }
  if (leaf) {
    g.strokeStyle = g.fillStyle = '#f5e6c9'; g.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const y = 344 - i * 33, w = 122 - i * 13; g.lineWidth = 15 - i; g.beginPath(); g.moveTo(256 - w, y - 30); g.quadraticCurveTo(256, y + 52, 256 + w, y - 30); g.stroke(); }
    g.lineWidth = 6; g.beginPath(); g.moveTo(256, 400); g.lineTo(256, 108); g.stroke();
    g.beginPath(); g.arc(243, 108, 17, 0, 7); g.arc(269, 108, 17, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function steamTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, 'rgba(255,246,232,.55)'); r.addColorStop(1, 'rgba(255,246,232,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
}

export function mount(host, opt = {}) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  host.appendChild(R.domElement); R.domElement.setAttribute('aria-label', 'Rotating 3D drink. Drag to turn.');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
  const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .72;
  const key = new THREE.DirectionalLight(0xffdcae, 2.2); key.position.set(-4, 6, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff9a55, 2.4); rim.position.set(5, 3, -4); scene.add(rim);

  const brass = new THREE.MeshStandardMaterial({ color: 0xc99545, metalness: 1, roughness: .3 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe9bd68, metalness: 1, roughness: .22 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .03, transparent: true, opacity: .2, clearcoat: 1, envMapIntensity: 2.4, side: THREE.DoubleSide, depthWrite: false });
  const ice = new THREE.MeshPhysicalMaterial({ color: 0xf0fbff, roughness: .08, transparent: true, opacity: .42, envMapIntensity: 2.6, clearcoat: 1 });
  const whip = new THREE.MeshStandardMaterial({ color: 0xf7ecd8, roughness: .68 });
  const choc = new THREE.MeshStandardMaterial({ color: 0x2b1007, roughness: .25 });
  const terra = new THREE.MeshPhysicalMaterial({ color: 0xa34d34, roughness: .28, clearcoat: .8 });
  const ivory = new THREE.MeshPhysicalMaterial({ color: 0xf1e6d2, roughness: .25, clearcoat: .8 });
  const beanMat = new THREE.MeshStandardMaterial({ color: 0x3a1a0b, roughness: .33 });

  const stage = new THREE.Group(); scene.add(stage);
  const tray = lathe([[0, 0], [2.05, 0], [2.12, .03], [2.2, .13], [2.15, .15], [2.04, .08], [0, .08]], brass, 96); stage.add(tray);
  [1.35, 1.9].forEach(r => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 8, 140), gold); t.rotation.x = Math.PI / 2; t.position.y = .085; stage.add(t); });

  const beans = new THREE.Group(); scene.add(beans);
  const bg = new THREE.SphereGeometry(.13, 24, 18);
  { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i) * 1.3, y = p.getY(i) * .66, z = p.getZ(i) * .95; if (y > 0) y -= .05 * Math.exp(-Math.pow((z - .02 * Math.sin(x * 24)) / .016, 2)); p.setXYZ(i, x, y, z); } bg.computeVertexNormals(); }
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(bg, beanMat); const a = i / 16 * Math.PI * 2; m.userData = { a, r: 2.45 + (i % 3) * .22, y: .35 + ((i * 7) % 11) * .26, s: .55 + (i % 4) * .15 }; m.scale.setScalar(m.userData.s); beans.add(m); }

  const stex = steamTex(), steam = [];
  for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: stex, transparent: true, depthWrite: false, opacity: 0 })); s.userData.p = i / 26; scene.add(s); steam.push(s); }

  let drink = null, def = null, born = 0, hot = false;
  function build(c) {
    const g = new THREE.Group(); g.position.y = .09; const liquids = [];
    hot = !c.cold;
    if (c.kind === 'glass') {
      const H = 2.9, rb = .66, rt = .88, rad = y => rb + (rt - rb) * (y / H);
      const outer = lathe([[0, 0], [rb - .05, 0], [rb, .05], [rt, H], [rt - .025, H + .025], [rt - .05, H], [rb - .05, .17], [0, .17]], glass, 96);
      { const p = outer.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > rb - .02 && y > .08 && y < H - .15) { const a = Math.atan2(z, x); const k = 1 + .028 * (Math.abs(Math.sin(a * 14)) - .6) / r; p.setXYZ(i, x * k, y, z * k); } } outer.geometry.computeVertexNormals(); }
      outer.renderOrder = 3;
      const base = lathe([[0, 0], [rb - .03, 0], [rb - .03, .16], [0, .16]], glass); g.add(base);
      let y = .175;
      const total = c.layers.reduce((s, l) => s + l[1], 0);
      c.layers.forEach((l, i) => {
        const h = l[1] * H, y1 = y + h;
        const m = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(l[0]), roughness: .18, clearcoat: .7 });
        const prev = c.layers[i - 1], pts = [[0, y], [rad(y) - .065, y], [rad(y1) - .065, y1], [0, y1]];
        const mesh = lathe(pts, m, 72);
        if (prev) { // soft blend between layers
          const geo = new THREE.CylinderGeometry(rad(y + .14) - .06, rad(y - .14) - .06, .28, 72, 12, true);
          const a = new THREE.Color(prev[0]), b = new THREE.Color(l[0]), col = [], p = geo.attributes.position;
          for (let k = 0; k < p.count; k++) { const yy = p.getY(k), n = Math.sin(Math.atan2(p.getZ(k), p.getX(k)) * 5) * .035; const t = THREE.MathUtils.smoothstep(yy + n, -.12, .12); const cc = a.clone().lerp(b, t); col.push(cc.r, cc.g, cc.b); }
          geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
          const band = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .18, clearcoat: .7 })); band.position.y = y; band.scale.set(1.002, 1, 1.002); liquids.push(band); g.add(band);
        }
        liquids.push(mesh); g.add(mesh); y = y1;
      });
      for (let i = 0; i < (c.ice || 0); i++) { const s = .4; const geo = new THREE.BoxGeometry(s, s, s, 6, 6, 6); const p = geo.attributes.position, v = new THREE.Vector3(); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const inner = v.clone().clampScalar(-s * .32, s * .32); v.sub(inner).setLength(s * .18).add(inner); p.setXYZ(k, v.x, v.y, v.z); } geo.computeVertexNormals(); const m = new THREE.Mesh(geo, ice); const a = i * 2.4; m.position.set(Math.cos(a) * .34, y + .02 + (i % 3) * .1, Math.sin(a) * .34); m.rotation.set(i, i * 1.7, i * .6); m.userData.ice = i; g.add(m); }
      if (c.whip) {
        class Swirl extends THREE.Curve { getPoint(t, o = new THREE.Vector3()) { const a = t * Math.PI * 7, r = .68 * Math.pow(1 - t, .85); return o.set(Math.cos(a) * r, y + .08 + t * .82, Math.sin(a) * r); } }
        const geo = new THREE.TubeGeometry(new Swirl(), 320, .18, 20, false); const p = geo.attributes.position, curve = new Swirl(), v = new THREE.Vector3(), q = new THREE.Vector3();
        for (let i = 0; i <= 320; i++) { curve.getPointAt(i / 320, q); const k = Math.pow(1 - i / 320, .45) + .06; for (let j = 0; j <= 20; j++) { const n = i * 21 + j; v.fromBufferAttribute(p, n).sub(q).multiplyScalar(k * (1 + .12 * Math.sin(j * 1.9))).add(q); p.setXYZ(n, v.x, v.y, v.z); } }
        geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, whip));
        const dz = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * Math.PI * 9, r = .62 * (1 - t) + .07; dz.push(new THREE.Vector3(Math.cos(a) * (r + .1), y + .22 + t * .74 + .09 * Math.sin(a * 2.3), Math.sin(a) * (r + .1))); }
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(dz), 300, .024, 8), choc));
      }
      g.add(outer);
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 3.5, 20), gold); straw.position.set(.3, 2.25, .05); straw.rotation.z = -.17; g.add(straw);
    } else {
      const demi = c.kind === 'demi', mat = c.id === 'cappuccino' ? ivory : terra;
      const sc = demi ? [[0, 0], [.46, 0], [.52, .04], [.5, .1], [.62, .3], [.69, .7], [.73, 1.12], [.7, 1.15], [.665, 1.12], [.63, .7], [.56, .32], [0, .24]] : [[0, 0], [.56, 0], [.62, .04], [.6, .1], [.82, .28], [1.02, .65], [1.12, 1.12], [1.15, 1.33], [1.12, 1.36], [1.08, 1.33], [1.05, 1.12], [.95, .68], [.73, .33], [0, .25]];
      const saucer = lathe([[0, 0], [.74, 0], [.82, .03], [1.5, .19], [1.57, .2], [1.55, .235], [1.46, .235], [.86, .1], [.7, .09], [0, .09]], mat, 96); g.add(saucer);
      const cup = lathe(sc, mat, 96); cup.position.y = .09; g.add(cup);
      const lipR = demi ? .7 : 1.12, lipY = demi ? 1.245 : 1.455;
      const lip = new THREE.Mesh(new THREE.TorusGeometry(lipR, .018, 10, 120), gold); lip.rotation.x = Math.PI / 2; lip.position.y = lipY; g.add(lip);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(demi ? .32 : .42, demi ? .07 : .09, 16, 48, Math.PI * 1.12), mat); handle.rotation.z = -Math.PI * .56; handle.position.set(demi ? .68 : 1.04, .09 + (demi ? .64 : .76), 0); g.add(handle);
      const top = (demi ? .96 : 1.24), r = demi ? .652 : 1.062;
      const surf = new THREE.Mesh(new THREE.CircleGeometry(r, 96), new THREE.MeshStandardMaterial({ map: art(c.crema, c.art), roughness: .34 })); surf.rotation.x = -Math.PI / 2; surf.rotation.z = -.35; surf.position.y = top + .09; g.add(surf);
      if (demi) g.scale.setScalar(1.18); else g.scale.setScalar(1.1);
    }
    g.userData.tall = c.kind === 'glass';
    return g;
  }
  function show(c) {
    if (drink) { stage.remove(drink); drink.traverse(o => { o.geometry && o.geometry.dispose(); }); }
    def = c; drink = build(c); stage.add(drink); born = performance.now(); if (!running) frame(performance.now());
  }

  let rot = -.5, vel = .004, drag = null, tilt = 0, tx = 0, lookY = 1.4, dist = 11;
  const el = R.domElement;
  el.addEventListener('pointerdown', e => { drag = e.clientX; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); tx = ((e.clientY - b.top) / b.height - .5); if (drag !== null) { vel = (e.clientX - drag) * .006; rot += vel; drag = e.clientX; } });
  const up = () => { drag = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const ro = new ResizeObserver(size); ro.observe(host); size();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let running = false, visible = true, raf = 0, dead = false;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !running) frame(performance.now()); }); io.observe(host);

  function frame(now) {
    if (dead) return; running = visible && !still; const t = now / 1000, age = Math.min(1, (now - born) / 900), e = 1 - Math.pow(1 - age, 3);
    if (drag === null) { vel += (.0035 - vel) * .03; if (!still) rot += vel; }
    tilt += (tx - tilt) * .05;
    stage.rotation.y = rot;
    if (drink) {
      const tall = drink.userData.tall;
      drink.position.y = .09 + (1 - e) * 1.6; drink.rotation.y = (1 - e) * 2.4;
      drink.traverse(o => { if (o.userData.ice !== undefined) o.position.y += Math.sin(t * 1.8 + o.userData.ice * 2) * .0009; });
      const wantY = tall ? 1.72 : .82, wantD = tall ? 11.4 : 8.6; lookY += (wantY - lookY) * .07; dist += (wantD - dist) * .07;
    }
    const k = Math.max(1, .92 / cam.aspect);
    cam.position.set(0, lookY + dist * (.34 + tilt * .16) , dist * k * .96); cam.lookAt(0, lookY, 0);
    beans.children.forEach((m, i) => { const u = m.userData, a = u.a + t * .13; m.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 1.1 + i) * .14 + (1 - e) * (i % 2 ? 1 : -.4), Math.sin(a) * u.r); m.rotation.set(t * .5 + i, t * .35 + i * 2, i); });
    steam.forEach((s, i) => { const p = (s.userData.p + t * .11) % 1; const top = def && def.kind === 'demi' ? 1.55 : 1.8; s.position.set(Math.sin(p * 7 + i) * .22 * p, top + p * 1.9, Math.cos(p * 5 + i * 2) * .18 * p); const sc = .35 + p * .95; s.scale.set(sc, sc * 1.35, 1); s.material.opacity = hot ? Math.sin(p * Math.PI) * .2 * e : 0; });
    R.render(scene, cam);
    if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  }
  return { show, destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); R.dispose(); R.domElement.remove(); } };
}
