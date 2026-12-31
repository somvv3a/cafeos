// CafeOS 3D cup scene — lazy loaded, CDN Three.js, no bundler.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

function softCircleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,.9)');
  grd.addColorStop(0.45, 'rgba(255,255,255,.35)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  return t;
}

function latteArtTexture(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  g.translate(128, 128);
  g.fillStyle = 'rgba(250,244,236,.95)';
  // simple rosetta: stacked hearts
  for (let i = 0; i < 5; i++) {
    const s = 1 - i * 0.14;
    g.save();
    g.translate(0, -46 + i * 24);
    g.scale(s, s);
    g.beginPath();
    g.moveTo(0, 16);
    g.bezierCurveTo(-26, -6, -16, -26, 0, -12);
    g.bezierCurveTo(16, -26, 26, -6, 0, 16);
    g.fill();
    g.restore();
  }
  g.beginPath();
  g.moveTo(0, 96);
  g.quadraticCurveTo(-8, 60, 0, 44);
  g.quadraticCurveTo(8, 60, 0, 96);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function cupProfile() {
  // (radius, height) from centre-bottom outwards
  const pts = [];
  pts.push(new THREE.Vector2(0.0001, 0));
  pts.push(new THREE.Vector2(0.34, 0));
  pts.push(new THREE.Vector2(0.36, 0.02));
  pts.push(new THREE.Vector2(0.40, 0.10));
  pts.push(new THREE.Vector2(0.46, 0.40));
  pts.push(new THREE.Vector2(0.50, 0.72));
  pts.push(new THREE.Vector2(0.52, 0.78));
  pts.push(new THREE.Vector2(0.49, 0.80));
  pts.push(new THREE.Vector2(0.46, 0.74));
  pts.push(new THREE.Vector2(0.40, 0.30));
  pts.push(new THREE.Vector2(0.30, 0.10));
  pts.push(new THREE.Vector2(0.0001, 0.08));
  return pts;
}

export function createCup(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: opts.antialias !== false, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.45;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
  camera.position.set(0, 1.15, 2.85);
  camera.lookAt(0, 0.42, 0);

  const hemi = new THREE.HemisphereLight(0xfffaf2, 0x4a3020, 2.3);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0d8, 2.6);
  key.position.set(1.4, 2.6, 2.2);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc98a, 1.5);
  rim.position.set(-2.2, 1.4, -1.6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xfff2df, 1.35);
  fill.position.set(0.2, 1.0, 3.2);
  scene.add(fill);
  const top = new THREE.DirectionalLight(0xffffff, 0.7);
  top.position.set(0, 3.2, 0.4);
  scene.add(top);

  const root = new THREE.Group();
  scene.add(root);

  const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xfffdf9, roughness: 0.22, metalness: 0.0, clearcoat: 0.55, clearcoatRoughness: 0.25, sheen: 0.3 });
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupProfile(), 56), ceramic);
  cup.castShadow = false;
  root.add(cup);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.042, 12, 30, Math.PI * 1.3), ceramic);
  handle.position.set(0.60, 0.46, 0);
  handle.rotation.z = -0.45;
  handle.rotation.y = 0.08;
  root.add(handle);

  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.62, 0.04, 48), ceramic);
  saucer.position.y = -0.03;
  root.add(saucer);
  const shadowTex = (function () {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(58,36,24,.42)'); gr.addColorStop(1, 'rgba(58,36,24,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.058;
  scene.add(shadow);

  // liquid
  const liquidMat = new THREE.MeshPhysicalMaterial({ color: 0x3b2317, roughness: 0.12, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x120a05, emissiveIntensity: 0.35 });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.34, 1, 40), liquidMat);
  liquid.position.y = 0.1;
  root.add(liquid);

  // latte art on the surface
  let artTex = latteArtTexture();
  const artMat = new THREE.MeshBasicMaterial({ map: artTex, transparent: true, opacity: 0, depthWrite: false });
  const art = new THREE.Mesh(new THREE.CircleGeometry(0.36, 40), artMat);
  art.rotation.x = -Math.PI / 2;
  root.add(art);

  // steam
  const steamTex = softCircleTexture();
  const steamCount = 26;
  const steamGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(steamCount * 3);
  const seed = [];
  for (let i = 0; i < steamCount; i++) {
    seed.push({ t: Math.random(), r: 0.06 + Math.random() * 0.22, a: Math.random() * Math.PI * 2, s: 0.25 + Math.random() * 0.5 });
    pos[i * 3] = 0; pos[i * 3 + 1] = 0; pos[i * 3 + 2] = 0;
  }
  steamGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const steamMat = new THREE.PointsMaterial({ map: steamTex, size: 0.26, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xf3e2cd });
  const steam = new THREE.Points(steamGeo, steamMat);
  root.add(steam);

  // splash droplets
  const dropCount = 14;
  const drops = [];
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x5a3520, transparent: true, opacity: 0.9 });
  for (let i = 0; i < dropCount; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), dropMat);
    d.visible = false;
    root.add(d);
    drops.push({ mesh: d, vx: 0, vy: 0, vz: 0, life: 0 });
  }

  // pour stream
  const streamMat = new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 0.4, transparent: true, opacity: 0.95 });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 1, 12), streamMat);
  stream.visible = false;
  root.add(stream);

  // beans in the background
  const beanGeo = new THREE.SphereGeometry(0.075, 10, 8);
  beanGeo.scale(1, 0.68, 1.25);
  const beanMat = new THREE.MeshStandardMaterial({ color: 0x3a2317, roughness: 0.75 });
  const beans = [];
  for (let i = 0; i < (opts.beans === false ? 0 : 9); i++) {
    const b = new THREE.Mesh(beanGeo, beanMat);
    b.position.set((Math.random() - 0.5) * 2.6, 0.2 + Math.random() * 1.5, -0.9 - Math.random() * 1.4);
    b.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    scene.add(b);
    beans.push({ mesh: b, sp: 0.15 + Math.random() * 0.35, y0: b.position.y, ph: Math.random() * 6.28 });
  }

  let level = 0;
  let targetLevel = 0;
  let pouring = false;
  let pourT = 0;
  let artOn = false;
  let rotY = 0;
  let dragX = 0, dragging = false, autoRotate = opts.autoRotate !== false;
  let raf = null, disposed = false;
  const clock = new THREE.Clock();

  function applyLevel() {
    const h = Math.max(0.001, level * 0.56);
    liquid.scale.y = h;
    liquid.position.y = 0.1 + h / 2;
    art.position.y = 0.1 + h + 0.002;
    art.visible = level > 0.12;
  }

  function splash(n) {
    for (let i = 0; i < n; i++) {
      const d = drops[i % drops.length];
      d.mesh.visible = true;
      d.mesh.position.set((Math.random() - 0.5) * 0.12, 0.1 + level * 0.56, (Math.random() - 0.5) * 0.12);
      d.vx = (Math.random() - 0.5) * 1.1;
      d.vy = 0.9 + Math.random() * 1.1;
      d.vz = (Math.random() - 0.5) * 1.1;
      d.life = 0.5 + Math.random() * 0.25;
    }
  }

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function frame() {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (autoRotate && !dragging) rotY += dt * 0.18;
    root.rotation.y += (rotY - root.rotation.y) * Math.min(1, dt * 8);

    // liquid follows target
    if (Math.abs(level - targetLevel) > 0.002) {
      level += (targetLevel - level) * Math.min(1, dt * 6);
      applyLevel();
    }

    // pour stream + splash
    if (pouring) {
      pourT += dt;
      const top = 1.55, bottom = 0.12 + level * 0.56;
      const len = Math.max(0.08, top - bottom);
      stream.visible = true;
      stream.scale.y = len;
      stream.position.set(0, bottom + len / 2, 0);
      stream.material.color.set(opts.streamColor || 0x4a2c1a);
      if (Math.random() < dt * 22) splash(3);
    } else {
      stream.visible = false;
    }

    // droplets
    for (const d of drops) {
      if (!d.mesh.visible) continue;
      d.life -= dt;
      if (d.life <= 0) { d.mesh.visible = false; continue; }
      d.vy -= 3.4 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
    }

    // steam
    const wantSteam = level > 0.25 ? 1 : 0;
    steamMat.opacity += ((wantSteam ? 0.5 : 0) - steamMat.opacity) * Math.min(1, dt * 3);
    if (steamMat.opacity > 0.01) {
      const arr = steamGeo.attributes.position.array;
      for (let i = 0; i < steamCount; i++) {
        const s = seed[i];
        s.t += dt * s.s * 0.55;
        if (s.t > 1) { s.t = 0; s.a = Math.random() * Math.PI * 2; s.r = 0.06 + Math.random() * 0.22; }
        const y = 0.12 + level * 0.56 + s.t * 1.15;
        const wob = Math.sin(t * 1.4 + i) * 0.05;
        arr[i * 3] = Math.cos(s.a + s.t * 2) * s.r + wob;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = Math.sin(s.a + s.t * 2) * s.r;
      }
      steamGeo.attributes.position.needsUpdate = true;
    }

    // beans drift
    for (const b of beans) {
      b.mesh.position.y = b.y0 + Math.sin(t * b.sp + b.ph) * 0.18;
      b.mesh.rotation.y += dt * 0.35;
      b.mesh.rotation.x += dt * 0.12;
    }

    // latte art fade
    artMat.opacity += ((artOn ? 0.95 : 0) - artMat.opacity) * Math.min(1, dt * 3);

    renderer.render(scene, camera);
  }

  // pointer: drag to rotate
  function onDown(e) {
    dragging = true;
    dragX = e.clientX;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  }
  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    dragX = e.clientX;
    rotY += dx * 0.012;
  }
  function onUp() { dragging = false; }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onUp);

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  applyLevel();
  frame();

  return {
    setDrink({ color, streamColor, art }) {
      liquidMat.color.set(color || '#3b2317');
      streamMat.color.set(streamColor || color || '#4a2c1a');
      if (art) { artTex.dispose(); artTex = latteArtTexture(); artMat.map = artTex; artMat.needsUpdate = true; }
      artOn = !!art;
    },
    pour(to = 0.85, ms = 1100) {
      pouring = true;
      targetLevel = to;
      setTimeout(() => { pouring = false; }, ms);
    },
    setLevel(v) { targetLevel = Math.max(0, Math.min(1, v)); },
    reset() { targetLevel = 0; artOn = false; },
    spin(on) { autoRotate = !!on; },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onUp);
      renderer.dispose();
      scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { if (Array.isArray(o.material)) o.material.forEach(m => m.dispose()); else o.material.dispose(); }
      });
    }
  };
}
