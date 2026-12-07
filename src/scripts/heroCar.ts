/**
 * Hero 3D scene: a procedural placeholder of the UM-SEM Shell Eco-marathon prototype.
 *
 * Everything here is generated in code (no model file), so it works today.
 * When the Chassis & Body team exports the real CAD as a .glb, replace `buildCar()`
 * with a GLTFLoader call and keep the rest (lighting, motion, scroll hooks).
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface HeroCarState {
  /** 0 → 1 as the car drives into frame during the intro */
  intro: number;
  /** 0 → 1 as the hero scrolls out of view */
  progress: number;
  /** Current scroll velocity (px/frame), used to speed up wheels and streaks */
  velocity: number;
}

export interface HeroCarAPI {
  state: HeroCarState;
  dispose: () => void;
}

const YELLOW = 0xf1c91a;
const CHARCOAL = '#1d1d1d';
const LIVERY_YELLOW = '#f1c91a';

const BODY_LENGTH = 4.2;
const BODY_RADIUS = 0.62;
const WHEEL_RADIUS = 0.27;

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

/** Teardrop profile: blunt rounded nose, long tapering tail (classic SEM prototype shape). */
function teardropProfile(steps: number): THREE.Vector2[] {
  const f = (t: number) => Math.pow(t, 0.45) * Math.pow(1 - t, 0.85);
  let max = 0;
  for (let i = 0; i <= 400; i++) max = Math.max(max, f(i / 400));

  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = i === 0 || i === steps ? 0 : (BODY_RADIUS * f(t)) / max;
    pts.push(new THREE.Vector2(r, t * BODY_LENGTH));
  }
  return pts;
}

/**
 * Revolve the profile, lay it along the X axis (nose at +X), squash it into a
 * low, narrow shell and flatten the belly. The lathe seam is placed underneath.
 */
function bodyGeometry(steps: number, segments: number): THREE.BufferGeometry {
  const geo = new THREE.LatheGeometry(teardropProfile(steps), segments, Math.PI * 1.5);
  geo.rotateZ(Math.PI / 2);
  geo.translate(BODY_LENGTH / 2, 0, 0);
  geo.scale(1, 0.62, 0.8);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const floor = -0.2;
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) < floor) pos.setY(i, floor);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/* ------------------------------------------------------------------ */
/* Livery texture (drawn on a canvas, mapped onto the lathe UVs)       */
/*   u: 0 belly → 0.25 right side → 0.5 top → 0.75 left side → 1 belly */
/*   v: 0 nose → 1 tail                                                */
/* ------------------------------------------------------------------ */

function drawLivery(canvas: HTMLCanvasElement) {
  const W = canvas.width;
  const H = canvas.height;
  const g = canvas.getContext('2d');
  if (!g) return;

  const X = (u: number) => u * W;
  const Y = (v: number) => (1 - v) * H;
  const vRect = (u0: number, u1: number, v0: number, v1: number, color: string) => {
    g.fillStyle = color;
    g.fillRect(X(u0), Y(v1), X(u1) - X(u0), Y(v0) - Y(v1));
  };

  // Base paint
  g.fillStyle = '#ecebe6';
  g.fillRect(0, 0, W, H);

  // Charcoal belly + top spine
  vRect(0, 0.1, 0, 1, '#2a2a2a');
  vRect(0.9, 1, 0, 1, '#2a2a2a');
  vRect(0.465, 0.535, 0.1, 0.93, CHARCOAL);

  // Yellow nose cap
  vRect(0, 1, 0, 0.075, LIVERY_YELLOW);

  // Side bands with charcoal pinstripes
  const sideBand = (center: number) => {
    vRect(center - 0.055, center + 0.055, 0.14, 0.95, LIVERY_YELLOW);
    vRect(center + 0.055, center + 0.062, 0.14, 0.95, CHARCOAL);
    vRect(center - 0.062, center - 0.055, 0.14, 0.95, CHARCOAL);
  };
  sideBand(0.25);
  sideBand(0.75);

  // Chequered tail
  const sq = 26;
  const y0 = Y(1);
  const y1 = Y(0.9);
  for (let y = y0, row = 0; y < y1; y += sq, row++) {
    for (let x = 0, col = 0; x < W; x += sq, col++) {
      g.fillStyle = (row + col) % 2 === 0 ? '#f4f4f2' : '#111111';
      g.fillRect(x, y, sq, sq);
    }
  }

  // Side lettering, oriented to read nose-forward on each side
  g.fillStyle = CHARCOAL;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 800 86px "Barlow Condensed", Impact, "Arial Narrow", sans-serif';

  const lettering = (u: number, rotation: number) => {
    g.save();
    g.translate(X(u), Y(0.5));
    g.rotate(rotation);
    g.fillText('UM-SEM', 0, 0);
    g.font = 'italic 800 54px "Barlow Condensed", Impact, sans-serif';
    g.fillText('27', rotation > 0 ? 330 : -330, 0);
    g.restore();
    g.font = 'italic 800 86px "Barlow Condensed", Impact, "Arial Narrow", sans-serif';
  };
  lettering(0.25, Math.PI / 2);
  lettering(0.75, -Math.PI / 2);
}

function liveryTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1440;
  drawLivery(canvas);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  // Redraw once the brand font is ready so the lettering matches the site
  document.fonts
    ?.load('italic 800 86px "Barlow Condensed"')
    .then(() => {
      drawLivery(canvas);
      tex.needsUpdate = true;
    })
    .catch(() => {});

  return tex;
}

function shadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  if (g) {
    const grad = g.createRadialGradient(256, 128, 10, 256, 128, 250);
    grad.addColorStop(0, 'rgba(0,0,0,0.75)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.35)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 256);
  }
  return new THREE.CanvasTexture(c);
}

/* ------------------------------------------------------------------ */
/* Car assembly                                                        */
/* ------------------------------------------------------------------ */

function buildWheel(): THREE.Group {
  const wheel = new THREE.Group();

  const tire = new THREE.Mesh(
    new THREE.TorusGeometry(WHEEL_RADIUS - 0.035, 0.035, 14, 56),
    new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: 0.85 })
  );
  wheel.add(tire);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(WHEEL_RADIUS - 0.06, WHEEL_RADIUS - 0.06, 0.018, 40),
    new THREE.MeshStandardMaterial({ color: 0x3a3a3a, metalness: 0.8, roughness: 0.3 })
  );
  rim.rotation.x = Math.PI / 2;
  wheel.add(rim);

  const spokeMat = new THREE.MeshStandardMaterial({ color: YELLOW, metalness: 0.3, roughness: 0.4 });
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(WHEEL_RADIUS * 1.7, 0.03, 0.028), spokeMat);
    spoke.rotation.z = (i * Math.PI) / 3;
    wheel.add(spoke);
  }

  return wheel;
}

function buildCar(renderer: THREE.WebGLRenderer) {
  const car = new THREE.Group();

  // Body shell
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: liveryTexture(renderer),
    roughness: 0.3,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const body = new THREE.Mesh(bodyGeometry(160, 120), bodyMat);
  body.position.y = 0.45;
  car.add(body);

  // Canopy
  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0x0b0e12,
      metalness: 0.4,
      roughness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 1.6,
    })
  );
  canopy.scale.set(0.62, 0.21, 0.29);
  canopy.position.set(0.45, 0.45 + 0.33, 0);
  car.add(canopy);

  // CAD-style wireframe overlay (fades in as you scroll)
  const wireMat = new THREE.LineBasicMaterial({
    color: YELLOW,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const wire = new THREE.LineSegments(new THREE.WireframeGeometry(bodyGeometry(36, 28)), wireMat);
  wire.position.y = 0.45;
  wire.scale.setScalar(1.006);
  car.add(wire);

  // Wheels: two front (inside fairings), one rear
  const wheels: THREE.Group[] = [];
  const placements: [number, number][] = [
    [1.2, 0.36],
    [1.2, -0.36],
    [-1.35, 0],
  ];
  for (const [x, z] of placements) {
    const wh = buildWheel();
    wh.position.set(x, WHEEL_RADIUS, z);
    car.add(wh);
    wheels.push(wh);
  }

  return { car, wheels, wireMat };
}

/* ------------------------------------------------------------------ */
/* Speed streaks                                                       */
/* ------------------------------------------------------------------ */

function buildStreaks(count: number) {
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.012, 0.012),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    count
  );

  const data = Array.from({ length: count }, () => ({
    x: THREE.MathUtils.randFloat(-9, 9),
    y: THREE.MathUtils.randFloat(0.05, 2.4),
    z: THREE.MathUtils.randFloat(-4, 1.8),
    len: THREE.MathUtils.randFloat(0.4, 1.8),
    speed: THREE.MathUtils.randFloat(0.7, 1.4),
  }));

  const white = new THREE.Color(0xffffff);
  const yellow = new THREE.Color(YELLOW);
  data.forEach((_, i) => mesh.setColorAt(i, Math.random() < 0.35 ? yellow : white));

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();

  const update = (dt: number, speed: number) => {
    data.forEach((d, i) => {
      d.x -= d.speed * speed * dt * 1.6;
      if (d.x < -9) d.x = 9 + Math.random() * 2;
      p.set(d.x, d.y, d.z);
      s.set(d.len * (0.6 + Math.min(speed / 10, 1.4)), 1, 1);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  update(0, 0);
  return { mesh, update };
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export function mountHeroCar(
  canvas: HTMLCanvasElement,
  opts: { reduced?: boolean } = {}
): HeroCarAPI {
  const reduced = !!opts.reduced;
  const isMobile = window.matchMedia('(max-width: 760px)').matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  // Lights: neutral key + logo-yellow rim from behind
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 5, 4);
  scene.add(key);
  const rim = new THREE.PointLight(YELLOW, 30, 0, 2);
  rim.position.set(-3, 1.6, -2.4);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1d1d1d, 0.35));

  // Car
  const { car, wheels, wireMat } = buildCar(renderer);
  scene.add(car);

  // Soft contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 2.4),
    new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  car.add(shadow);

  // Speed streaks
  const streaks = buildStreaks(isMobile ? 40 : 80);
  if (!reduced) scene.add(streaks.mesh);

  const state: HeroCarState = { intro: reduced ? 1 : 0, progress: 0, velocity: 0 };

  // Framing: keep the whole car in view at any aspect ratio, sitting in the upper part of the hero
  let width = 1;
  let height = 1;
  let baseDistance = 8;
  const resize = () => {
    const parent = canvas.parentElement;
    width = Math.max(1, parent?.clientWidth ?? window.innerWidth);
    height = Math.max(1, parent?.clientHeight ?? window.innerHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;

    const fitWidth = 5.2;
    const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    baseDistance = Math.max(8, fitWidth / (2 * halfTan * camera.aspect));

    const offset = camera.aspect < 1 ? 0.2 : 0.14;
    camera.setViewOffset(width, height, 0, height * offset, width, height);
    camera.updateProjectionMatrix();
    if (reduced) render();
  };

  // Pointer parallax
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true });

  let lastTime = performance.now();
  let elapsed = 0;

  function render() {
    const p = state.progress;
    car.rotation.y = -0.55 + p * 1.0 + pointer.sx * 0.3;
    car.rotation.x = pointer.sy * 0.05;
    wireMat.opacity = smoothstep(0.1, 0.55, p) * 0.9;

    camera.position.set(0, 1.25 + p * 0.7, baseDistance + p * 1.4);
    camera.lookAt(0, 0.35, 0);
    renderer.render(scene, camera);
  }

  function frame() {
    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;

    // Drive-in during the intro
    car.position.x = (1 - state.intro) * 8;
    car.position.y = Math.sin(elapsed * 2.2) * 0.008;

    const introBoost = (1 - state.intro) * 22;
    const scrollBoost = Math.min(Math.abs(state.velocity) * 0.18, 12);
    const speed = 2.4 + introBoost + scrollBoost;

    for (const wh of wheels) wh.rotation.z -= (speed * dt) / WHEEL_RADIUS;
    streaks.update(dt, speed);

    render();
  }

  // Only animate while visible
  let inView = true;
  let tabVisible = !document.hidden;
  const syncLoop = () => {
    if (reduced) return;
    renderer.setAnimationLoop(inView && tabVisible ? frame : null);
    if (inView && tabVisible) lastTime = performance.now();
  };

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncLoop();
  });
  io.observe(canvas);

  const onVisibility = () => {
    tabVisible = !document.hidden;
    syncLoop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const ro = new ResizeObserver(resize);
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  resize();

  if (reduced) render();
  else syncLoop();

  return {
    state,
    dispose() {
      renderer.setAnimationLoop(null);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
