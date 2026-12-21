// three.js scenes, loaded lazily by main.ts (only with motion allowed and WebGL available):
// - a fixed starfield behind the whole page; scrolling flies through it
// - a 3D eyeball in the top-left logo that looks at the cursor
// Each scene renders only while it is on screen and the tab is visible.
import * as THREE from 'three';

const LILAC = 0xc3a1e8;
const PLUM = 0x7b337e;
const DPR = Math.min(devicePixelRatio || 1, 1.75);

// pointer in -1..1 across the window, eased each frame
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => {
  pointer.tx = (e.clientX / innerWidth) * 2 - 1;
  pointer.ty = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

type Scene = { visible: boolean; frame: (t: number, dt: number) => void };
const scenes: Scene[] = [];

function makeRenderer(canvas: HTMLCanvasElement) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  r.setPixelRatio(DPR);
  r.setClearColor(0x000000, 0);
  return r;
}

/** Keeps a renderer and camera sized to the canvas' CSS box. */
function fit(r: THREE.WebGLRenderer, cam: THREE.PerspectiveCamera, el: HTMLElement) {
  const resize = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(el);
  resize();
}

/* ---------- page background: starfield ---------- */
function background() {
  const canvas = document.createElement('canvas');
  canvas.className = 'fx-bg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const r = makeRenderer(canvas);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.028);
  const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
  fit(r, cam, canvas);

  // stars spread through a long tunnel the camera flies down while the page scrolls
  const DEPTH = 160;
  const count = innerWidth < 760 ? 900 : 2200;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const a = new THREE.Color(LILAC), b = new THREE.Color(0xffffff), c = new THREE.Color(PLUM);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 70;
    pos[i * 3 + 1] = (Math.random() - 0.3) * 40;
    pos[i * 3 + 2] = -Math.random() * DEPTH;
    const pick = Math.random();
    const k = pick < 0.55 ? a : pick < 0.8 ? b : c;
    col.set([k.r, k.g, k.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(g, new THREE.PointsMaterial({
    size: 0.14, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(stars);

  const s: Scene = {
    visible: true,
    frame(t) {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const p = scrollY / max;
      cam.position.set(pointer.x * 1.6, 1 - pointer.y * 0.8, 8 - p * (DEPTH - 30));
      cam.lookAt(pointer.x * 3, -0.5, cam.position.z - 20);
      stars.rotation.z = t * 0.00002;
      r.render(scene, cam);
    },
  };
  scenes.push(s);
}

/* ---------- logo: a 3D eyeball that looks at the cursor ---------- */
function eyeTexture() {
  const H = 256, W = H * 2;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  // sclera: pale lilac, slightly darker toward the back so the ball reads as round
  const sc = x.createLinearGradient(0, 0, W, 0);
  sc.addColorStop(0, '#5d4a70'); sc.addColorStop(0.3, '#e6dcf0'); sc.addColorStop(0.5, '#f4eefa');
  sc.addColorStop(0.7, '#e6dcf0'); sc.addColorStop(1, '#5d4a70');
  x.fillStyle = sc;
  x.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2;
  // equirectangular: a circle of angular radius r is r/π·H tall and wide when W = 2H
  const iris = (0.55 / Math.PI) * H, pupil = (0.24 / Math.PI) * H;
  const ir = x.createRadialGradient(cx, cy, pupil, cx, cy, iris);
  ir.addColorStop(0, '#f3e8ff'); ir.addColorStop(0.45, '#C3A1E8'); ir.addColorStop(1, '#6b2c70');
  x.fillStyle = ir;
  x.beginPath(); x.arc(cx, cy, iris, 0, Math.PI * 2); x.fill();
  x.strokeStyle = 'rgba(40,10,50,.55)'; x.lineWidth = 1.2;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * pupil * 1.1, cy + Math.sin(a) * pupil * 1.1);
    x.lineTo(cx + Math.cos(a) * iris * 0.95, cy + Math.sin(a) * iris * 0.95);
    x.stroke();
  }
  x.lineWidth = 3; x.strokeStyle = '#2a0f30';
  x.beginPath(); x.arc(cx, cy, iris, 0, Math.PI * 2); x.stroke();
  x.fillStyle = '#000';
  x.beginPath(); x.arc(cx, cy, pupil, 0, Math.PI * 2); x.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function logoEye() {
  const host = document.querySelector<HTMLElement>('.brand');
  if (!host) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'fx-eye';
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);
  host.classList.add('is-3d');

  const r = makeRenderer(canvas);
  r.setPixelRatio(Math.max(2, DPR));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  cam.position.z = 5.2;
  fit(r, cam, canvas);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-2, 3, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(LILAC, 2);
  rim.position.set(3, -2, -1);
  scene.add(rim);

  const look = new THREE.Group();
  scene.add(look);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshStandardMaterial({ map: eyeTexture(), roughness: 0.25, metalness: 0.05 }));
  ball.rotation.y = -Math.PI / 2; // the iris is drawn at u = .5, which faces +x; turn it to the camera
  look.add(ball);
  // glassy cornea for the specular highlight
  look.add(new THREE.Mesh(new THREE.SphereGeometry(1.02, 32, 24),
    new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.08, roughness: 0.05, clearcoat: 1, color: 0xffffff })));

  let blinkAt = performance.now() + 2500; // when the next blink starts
  const s: Scene = {
    visible: true,
    frame(t, dt) {
      // aim at the cursor, measured from the logo itself
      const b = host.getBoundingClientRect();
      const px = ((pointer.tx + 1) / 2) * innerWidth, py = ((pointer.ty + 1) / 2) * innerHeight;
      const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
      const yaw = Math.atan(dx / 500) * 0.5, pitch = Math.atan(dy / 500) * 0.5; // at most ~45°, so the iris stays in view
      look.rotation.y += (yaw - look.rotation.y) * Math.min(1, dt * 0.012);
      look.rotation.x += (pitch - look.rotation.x) * Math.min(1, dt * 0.012);
      // blink every few seconds by squashing the ball
      const phase = (t - blinkAt) / 180; // 0..1 over a 180 ms blink
      if (phase >= 1) blinkAt = t + 2500 + Math.random() * 4000;
      look.scale.y = phase > 0 && phase < 1 ? 1 - Math.sin(phase * Math.PI) * 0.9 : 1;
      r.render(scene, cam);
    },
  };
  scenes.push(s);
}

background();
logoEye();

let last = performance.now();
function loop(now: number) {
  const dt = Math.max(0, Math.min(64, now - last));
  last = now;
  pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 0.004);
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 0.004);
  if (!document.hidden) for (const s of scenes) if (s.visible) s.frame(now, dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
document.documentElement.classList.add('fx-3d');
