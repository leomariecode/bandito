/* Bandito · trophées en 3D (WebGL, three.js).
   Source : ce fichier. Le site charge la version empaquetée js/trophees3d.js, générée par :
     npx esbuild src/trophees3d.js --bundle --format=esm --minify --outfile=js/trophees3d.js
   API (exposée sur window.Trophy3D et en export) :
     celebrate({ kind: 'medal'|'cup', tier, icon, title, name, desc, label }) → Promise résolue à la fermeture
     snapshot({ tier, icon, locked }, size) → dataURL PNG d'une médaille (pour la galerie)
     viewer(container, { kind, tier, icon, name }) → médaille qu'on fait tourner au doigt ; renvoie dispose() */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, LatheGeometry, Vector2, Vector3, MeshStandardMaterial,
  MeshPhysicalMaterial, CircleGeometry, PlaneGeometry, TorusGeometry, BoxGeometry, CanvasTexture,
  SRGBColorSpace, ACESFilmicToneMapping, PMREMGenerator, DirectionalLight, PointLight, AmbientLight, MeshBasicMaterial,
  AdditiveBlending, DoubleSide, InstancedMesh, Object3D, Color, Points, BufferGeometry, Float32BufferAttribute,
  PointsMaterial, Euler, MathUtils,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const TIERS = {
  bronze: { metal: 0xc77b3c, face: ['#f2b27a', '#a35a24'], label: 'Bronze' },
  argent: { metal: 0xd9dde3, face: ['#ffffff', '#9aa3ad'], label: 'Argent' },
  or: { metal: 0xf2c14e, face: ['#fff1b8', '#c98a12'], label: 'Or' },
  platine: { metal: 0xbfe6ff, face: ['#f2fbff', '#6fb2d9'], label: 'Platine' },
};
const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => Math.min(innerWidth, innerHeight) < 600;

// ---------- Textures dessinées au canvas ----------
function faceCanvas(tier, icon, locked) {
  const S = 512, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const [hi, lo] = locked ? ['#d7d2cc', '#7d7670'] : TIERS[tier].face;
  const grad = g.createRadialGradient(S * 0.38, S * 0.32, S * 0.05, S / 2, S / 2, S / 2);
  grad.addColorStop(0, hi); grad.addColorStop(1, lo);
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  // anneau gravé + petites étoiles
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 10;
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.43, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 4;
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.41, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, r = S * 0.465;
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.beginPath(); g.arc(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r, 6, 0, Math.PI * 2); g.fill();
  }
  // icône
  g.save();
  g.translate(S / 2, S / 2 + 8);
  g.font = `${S * 0.4}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
  if (locked) { g.filter = 'grayscale(1) brightness(.65)'; }
  g.fillText(locked ? '🔒' : icon, 0, 0);
  g.restore();
  return c;
}
function backCanvas(tier) {
  const S = 512, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const [hi, lo] = TIERS[tier].face;
  const grad = g.createRadialGradient(S * 0.62, S * 0.32, S * 0.05, S / 2, S / 2, S / 2);
  grad.addColorStop(0, hi); grad.addColorStop(1, lo);
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  g.fillStyle = 'rgba(0,0,0,.32)';
  g.font = 'bold 74px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('BANDITO', S / 2, S / 2 - 30);
  g.font = 'italic 40px Georgia, serif';
  g.fillText('¡Olé!', S / 2, S / 2 + 45);
  return c;
}
function ribbonCanvas() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#c8202f'; g.fillRect(0, 0, 64, 256);
  g.fillStyle = '#f5c518'; g.fillRect(16, 0, 32, 256); // rojo y gualda
  return c;
}
function raysCanvas() {
  const S = 512, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.translate(S / 2, S / 2);
  for (let i = 0; i < 18; i++) {
    g.rotate(Math.PI * 2 / 18);
    const grad = g.createLinearGradient(0, 0, 0, -S / 2);
    grad.addColorStop(0, 'rgba(255,236,170,.9)'); grad.addColorStop(1, 'rgba(255,236,170,0)');
    g.fillStyle = grad;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-22, -S / 2); g.lineTo(22, -S / 2); g.closePath(); g.fill();
  }
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, S / 2);
  glow.addColorStop(0, 'rgba(255,248,220,.95)'); glow.addColorStop(.25, 'rgba(255,220,140,.35)'); glow.addColorStop(1, 'rgba(255,200,100,0)');
  g.fillStyle = glow; g.fillRect(-S / 2, -S / 2, S, S);
  return c;
}
function sparkCanvas() {
  const S = 64, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(.3, 'rgba(255,240,190,.8)'); grad.addColorStop(1, 'rgba(255,220,120,0)');
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  return c;
}
function tex(canvas) { const t = new CanvasTexture(canvas); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; }

// ---------- Objets 3D ----------
function buildMedal(tier, icon, locked, withRibbon) {
  const T = TIERS[tier] || TIERS.or;
  const g = new Group();
  const metal = new MeshPhysicalMaterial({
    color: locked ? 0x8f8a85 : T.metal, metalness: 1, roughness: locked ? 0.55 : 0.22, clearcoat: 0.6, clearcoatRoughness: 0.25,
  });
  // Pièce : profil tourné (bord en relief), axe Y puis couché face à la caméra.
  const prof = [[0, 0.07], [0.78, 0.07], [0.82, 0.11], [0.95, 0.12], [1, 0.08], [1, -0.08], [0.95, -0.12], [0.82, -0.11], [0.78, -0.07], [0, -0.07]]
    .map(([x, y]) => new Vector2(x, y));
  const coin = new Mesh(new LatheGeometry(prof, 96), metal);
  coin.rotation.x = Math.PI / 2;
  g.add(coin);
  const faceTex = tex(faceCanvas(tier, icon, locked));
  const faceMat = new MeshStandardMaterial({ map: faceTex, bumpMap: faceTex, bumpScale: 3, metalness: locked ? 0.3 : 0.75, roughness: 0.32 });
  const front = new Mesh(new CircleGeometry(0.79, 96), faceMat);
  front.position.z = 0.072;
  g.add(front);
  const backTex = tex(backCanvas(TIERS[tier] ? tier : 'or'));
  const back = new Mesh(new CircleGeometry(0.79, 96), new MeshStandardMaterial({ map: backTex, bumpMap: backTex, bumpScale: 2, metalness: 0.75, roughness: 0.35 }));
  back.position.z = -0.072; back.rotation.y = Math.PI;
  g.add(back);
  if (withRibbon) {
    const rib = tex(ribbonCanvas());
    const rm = new MeshStandardMaterial({ map: rib, roughness: 0.6, side: DoubleSide });
    [-1, 1].forEach(s => {
      const r = new Mesh(new PlaneGeometry(0.42, 1.5), rm);
      r.position.set(s * 0.3, 1.45, -0.05);
      r.rotation.z = s * 0.38;
      r.rotation.y = s * 0.12;
      g.add(r);
    });
    const ring = new Mesh(new TorusGeometry(0.14, 0.035, 12, 32), metal);
    ring.position.set(0, 1.07, 0);
    g.add(ring);
  }
  return g;
}
function buildCup(tier) {
  const T = TIERS[tier] || TIERS.or;
  const mat = new MeshPhysicalMaterial({ color: T.metal, metalness: 1, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.15 });
  const g = new Group();
  const prof = [
    [0, -1.25], [0.72, -1.25], [0.72, -1.05], [0.5, -1.0], [0.46, -0.95], [0.2, -0.85], [0.12, -0.55], [0.12, -0.3],
    [0.25, -0.2], [0.55, 0.0], [0.78, 0.35], [0.9, 0.8], [0.93, 1.05], [0.86, 1.05], [0.82, 0.82], [0.7, 0.42], [0.5, 0.15], [0, 0.08],
  ].map(([x, y]) => new Vector2(x, y));
  g.add(new Mesh(new LatheGeometry(prof, 96), mat));
  [-1, 1].forEach(s => {
    const h = new Mesh(new TorusGeometry(0.33, 0.06, 16, 48, Math.PI * 1.25), mat);
    h.position.set(s * 0.92, 0.55, 0);
    h.rotation.z = s > 0 ? -Math.PI * 0.62 : Math.PI * 0.62 + Math.PI * 0.75;
    if (s < 0) h.rotation.y = Math.PI;
    g.add(h);
  });
  const plinth = new Mesh(new BoxGeometry(1.7, 0.35, 1.0), new MeshStandardMaterial({ color: 0x3a2418, roughness: 0.5, metalness: 0.1 }));
  plinth.position.y = -1.43;
  g.add(plinth);
  const plate = new Mesh(new BoxGeometry(0.9, 0.18, 0.02), mat);
  plate.position.set(0, -1.43, 0.51);
  g.add(plate);
  return g;
}

function makeRenderer(canvas, w, h, alpha) {
  const r = new WebGLRenderer({ canvas, antialias: true, alpha, preserveDrawingBuffer: false });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  r.setSize(w, h, false);
  r.toneMapping = ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.outputColorSpace = SRGBColorSpace;
  return r;
}
function lightScene(scene, renderer) {
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
  const rim = new DirectionalLight(0xffc27a, 1.6); rim.position.set(-4, 1, -3); scene.add(rim);
  scene.add(new AmbientLight(0xffffff, 0.25));
}
function disposeAll(obj) {
  obj.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    (Array.isArray(m) ? m : m ? [m] : []).forEach(mm => { ['map', 'bumpMap'].forEach(k => mm[k] && mm[k].dispose()); mm.dispose(); });
  });
}

// ---------- Confettis 3D ----------
function makeConfetti(n) {
  const geo = new PlaneGeometry(0.07, 0.13);
  const mat = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.4, metalness: 0.3 });
  const mesh = new InstancedMesh(geo, mat, n);
  const cols = [0xc8202f, 0xf5c518, 0x2e9a66, 0xffffff, 0x5aa9e6, 0xec7654].map(c => new Color(c));
  const parts = [];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 5;
    parts.push({
      p: new Vector3((Math.random() - 0.5) * 0.6, -1.2 + Math.random() * 0.4, (Math.random() - 0.5) * 0.6),
      v: new Vector3(Math.cos(a) * sp * 0.45, 5.5 + Math.random() * 4.5, Math.sin(a) * sp * 0.35),
      r: new Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      w: new Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14),
      delay: Math.random() * 0.35,
    });
    mesh.setColorAt(i, cols[i % cols.length]);
  }
  const dummy = new Object3D();
  function step(t, dt) {
    for (let i = 0; i < n; i++) {
      const q = parts[i];
      if (t < q.delay) { dummy.scale.setScalar(0); }
      else {
        q.v.y -= 9.8 * dt * 0.55;
        q.v.multiplyScalar(1 - 1.4 * dt);
        q.v.y = Math.max(q.v.y, -1.6 - (i % 5) * 0.12); // chute « feuille »
        q.p.addScaledVector(q.v, dt);
        q.p.x += Math.sin(t * 3 + i) * 0.004;
        q.r.x += q.w.x * dt; q.r.y += q.w.y * dt; q.r.z += q.w.z * dt;
        dummy.scale.setScalar(1);
      }
      dummy.position.copy(q.p); dummy.rotation.copy(q.r); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, step };
}
function makeSparkles(n) {
  const pos = [];
  const seeds = [];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, r = 1.25 + Math.random() * 1.1;
    pos.push(Math.cos(a) * r, Math.sin(a) * r * 0.95, (Math.random() - 0.5) * 1.2);
    seeds.push(Math.random() * 10);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const mat = new PointsMaterial({ size: 0.22, map: tex(sparkCanvas()), transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0 });
  const pts = new Points(geo, mat);
  return { pts, step(t) { mat.opacity = Math.min(1, Math.max(0, (t - 0.7) * 2)) * (0.65 + 0.35 * Math.sin(t * 6)); pts.rotation.z = t * 0.15; } };
}

// ---------- Glisser pour faire tourner ----------
function dragSpin(el, target) {
  const st = { vy: 0, vx: 0, drag: false, lx: 0, ly: 0, user: false };
  el.addEventListener('pointerdown', e => { st.drag = true; st.user = true; st.lx = e.clientX; st.ly = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!st.drag) return;
    st.vy = (e.clientX - st.lx) * 0.012; st.vx = (e.clientY - st.ly) * 0.008;
    target.rotation.y += st.vy; target.rotation.x = MathUtils.clamp(target.rotation.x + st.vx, -0.7, 0.7);
    st.lx = e.clientX; st.ly = e.clientY;
  });
  const up = () => { st.drag = false; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  return st;
}

// ---------- La fête ----------
let busy = Promise.resolve();
export function celebrate(o) {
  busy = busy.then(() => run(o)).catch(() => {});
  return busy;
}
function run(o) {
  return new Promise(resolve => {
    const tier = TIERS[o.tier] ? o.tier : 'or';
    const wrap = document.createElement('div');
    wrap.className = 'trophy3d';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', `${o.title || 'Succès débloqué'} : ${o.name || ''}`);
    wrap.innerHTML = `<canvas></canvas>
      <div class="t3-text"><p class="t3-kicker">${o.title || '¡Logro desbloqueado!'}</p>
        <p class="t3-name">${o.name || ''}</p><p class="t3-desc">${o.desc || ''}</p>
        <p class="t3-tier t3-${tier}">${o.label || TIERS[tier].label}</p>
        <button class="btn primary t3-ok">¡Genial!</button><p class="t3-hint">Fais tourner le trophée du doigt</p></div>`;
    document.body.appendChild(wrap);
    const canvas = wrap.querySelector('canvas');
    let w = innerWidth, h = innerHeight;
    let renderer;
    try { renderer = makeRenderer(canvas, w, h, true); } catch (e) { wrap.remove(); resolve(); return; }
    const scene = new Scene();
    const cam = new PerspectiveCamera(35, w / h, 0.1, 100);
    const portrait = h > w;
    cam.position.set(0, portrait ? -1.1 : -0.9, portrait ? 11.5 : 9.2);
    lightScene(scene, renderer);
    const shine = new PointLight(0xfff2c0, 0, 8); scene.add(shine);

    const hero = new Group();
    const obj = o.kind === 'cup' ? buildCup(tier) : buildMedal(tier, o.icon || '★', false, true);
    if (o.kind !== 'cup') { obj.position.y = -0.35; obj.scale.setScalar(0.85); }
    else { obj.position.y = 0.05; obj.scale.setScalar(0.72); }
    hero.add(obj);
    scene.add(hero);
    const lift = portrait ? 1.1 : 0.75;
    hero.position.y = lift;

    const rays = new Mesh(new PlaneGeometry(6.5, 6.5), new MeshBasicMaterial({ map: tex(raysCanvas()), transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0 }));
    rays.position.set(0, lift, -1.5);
    scene.add(rays);
    const conf = makeConfetti(reduce ? 0 : small() ? 110 : 190);
    conf.mesh.position.y = lift;
    scene.add(conf.mesh);
    const sp = makeSparkles(small() ? 26 : 40);
    sp.pts.position.y = lift;
    scene.add(sp.pts);

    const spin = dragSpin(canvas, hero);
    let t0 = performance.now(), last = t0, raf = 0, closed = false;
    const ease = x => 1 - Math.pow(1 - x, 3);
    function frame(now) {
      const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Entrée : arrive du fond en tournoyant, rebond puis balancement.
      const k = Math.min(1, t / 1.1);
      const z = reduce ? 0 : -14 * (1 - ease(k));
      const over = t < 1.1 ? 1 : 1 + 0.12 * Math.exp(-(t - 1.1) * 5) * Math.sin((t - 1.1) * 18);
      hero.position.z = z;
      hero.scale.setScalar((reduce ? 1 : 0.4 + 0.6 * ease(k)) * over);
      if (!spin.user) {
        hero.rotation.y = reduce ? Math.sin(t * 0.8) * 0.4 : (1 - ease(k)) * Math.PI * 6 + Math.sin(t * 0.9) * 0.45;
        hero.rotation.x = Math.sin(t * 0.7) * 0.08;
      } else if (!spin.drag) {
        hero.rotation.y += spin.vy; spin.vy *= 0.95;
        hero.rotation.x *= 0.96;
      }
      hero.position.y = lift + Math.sin(t * 1.6) * 0.06;
      rays.material.opacity = Math.min(0.5, Math.max(0, (t - 0.5) * 0.8));
      rays.rotation.z = t * 0.12;
      rays.scale.setScalar(1 + Math.sin(t * 1.3) * 0.04);
      // Reflet qui balaie le métal.
      const s = (t - 1.0) / 0.9;
      shine.intensity = s > 0 && s < 1 ? 30 * Math.sin(s * Math.PI) : 0;
      shine.position.set(-3 + 6 * Math.min(1, Math.max(0, s)), lift + 1.2, 2.2);
      conf.step(t, dt);
      sp.step(t);
      renderer.render(scene, cam);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    requestAnimationFrame(() => wrap.classList.add('in'));
    function onResize() {
      w = innerWidth; h = innerHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    addEventListener('resize', onResize);
    function close() {
      if (closed) return;
      closed = true;
      wrap.classList.add('out');
      removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey, true);
      setTimeout(() => {
        cancelAnimationFrame(raf);
        disposeAll(scene);
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
        wrap.remove();
        resolve();
      }, 380);
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } }
    document.addEventListener('keydown', onKey, true);
    wrap.querySelector('.t3-ok').addEventListener('click', close);
    wrap.querySelector('.t3-ok').focus({ preventScroll: true });
    setTimeout(close, o.kind === 'cup' ? 9000 : 7500);
  });
}

// ---------- Médailles figées pour la galerie ----------
let snapR = null, snapScene = null, snapCam = null;
const cache = new Map();
export function snapshot(o, size) {
  size = size || 256;
  const key = `${o.tier}|${o.icon}|${o.locked ? 1 : 0}|${size}`;
  if (cache.has(key)) return cache.get(key);
  if (!snapR) {
    const c = document.createElement('canvas');
    snapR = new WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
    snapR.toneMapping = ACESFilmicToneMapping;
    snapR.outputColorSpace = SRGBColorSpace;
    snapScene = new Scene();
    lightScene(snapScene, snapR);
    snapCam = new PerspectiveCamera(30, 1, 0.1, 50);
    snapCam.position.set(0, 0, 4.6);
  }
  snapR.setPixelRatio(1);
  snapR.setSize(size, size, false);
  const m = buildMedal(TIERS[o.tier] ? o.tier : 'or', o.icon, o.locked, false);
  m.rotation.set(0.12, -0.38, 0);
  snapScene.add(m);
  snapR.render(snapScene, snapCam);
  const url = snapR.domElement.toDataURL('image/png');
  snapScene.remove(m);
  disposeAll(m);
  cache.set(key, url);
  return url;
}

// ---------- Visionneuse interactive ----------
export function viewer(container, o) {
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const size = () => [container.clientWidth || 300, container.clientHeight || 300];
  let [w, h] = size();
  const r = makeRenderer(canvas, w, h, true);
  const scene = new Scene();
  lightScene(scene, r);
  const cam = new PerspectiveCamera(32, w / h, 0.1, 50);
  cam.position.set(0, 0, o.kind === 'cup' ? 7.5 : 5.2);
  const hero = new Group();
  const tier = TIERS[o.tier] ? o.tier : 'or';
  hero.add(o.kind === 'cup' ? buildCup(tier) : buildMedal(tier, o.icon, !!o.locked, false));
  scene.add(hero);
  const sp = makeSparkles(o.locked ? 0 : 24);
  scene.add(sp.pts);
  const spin = dragSpin(canvas, hero);
  let raf = 0, t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;
    if (!spin.drag) {
      if (spin.user) { hero.rotation.y += spin.vy; spin.vy *= 0.96; if (Math.abs(spin.vy) < 0.002) spin.user = false; }
      else hero.rotation.y += reduce ? 0 : 0.012;
      hero.rotation.x *= 0.95;
    }
    hero.position.y = Math.sin(t * 1.5) * 0.05;
    sp.step(t + 1);
    r.render(scene, cam);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  const ro = new ResizeObserver(() => { [w, h] = size(); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); });
  ro.observe(container);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); disposeAll(scene); r.dispose(); r.forceContextLoss && r.forceContextLoss(); canvas.remove(); };
}

window.Trophy3D = { celebrate, snapshot, viewer, TIERS };
