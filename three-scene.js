// CafeOS 3D cup — lazy loaded, CDN three, procedural environment, no bundler.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/* ---------- helpers ---------- */
function softCircleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,.95)');
  grd.addColorStop(0.45, 'rgba(255,255,255,.32)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function backdropTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  const base = g.createLinearGradient(0, 0, 0, 512);
  base.addColorStop(0, '#3a2418');
  base.addColorStop(0.45, '#241510');
  base.addColorStop(1, '#0c0705');
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  const glow = g.createRadialGradient(210, 190, 10, 210, 190, 330);
  glow.addColorStop(0, 'rgba(214,150,92,.55)');
  glow.addColorStop(0.55, 'rgba(150,92,48,.18)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = glow; g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function studioEnvironment(renderer) {
  // painted equirect: warm studio with two soft highlights, so porcelain reflects something
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, '#fffaf2');
  sky.addColorStop(0.42, '#f6e7d3');
  sky.addColorStop(0.62, '#c9a984');
  sky.addColorStop(1, '#2a1c14');
  g.fillStyle = sky;
  g.fillRect(0, 0, 512, 256);
  // soft window highlights
  const blob = (x, y, r, a) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  blob(120, 60, 90, 0.95);
  blob(360, 90, 120, 0.55);
  blob(470, 40, 60, 0.7);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}

function latteArtTexture() {
  // radial rosetta: symmetric, so it sits centred whatever way the surface is rotated
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  g.translate(128, 128);
  g.fillStyle = 'rgba(253,248,241,.97)';
  // outer thin ring of foam
  g.beginPath();
  g.arc(0, 0, 92, 0, Math.PI * 2);
  g.lineWidth = 7;
  g.strokeStyle = 'rgba(253,248,241,.75)';
  g.stroke();
  // petals
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.save();
    g.rotate(a);
    g.beginPath();
    g.ellipse(0, -40, 17, 33, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  // heart core
  g.beginPath();
  g.arc(0, 0, 21, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}

function cupProfile() {
  // outer wall up, rim with thickness, inner wall down — revolved
  const v = (r, y) => new THREE.Vector2(r, y);
  return [
    v(0.0001, 0.00),
    v(0.30, 0.00),
    v(0.335, 0.015),
    v(0.355, 0.05),
    v(0.395, 0.16),
    v(0.44, 0.34),
    v(0.475, 0.56),
    v(0.492, 0.74),
    v(0.498, 0.795),
    v(0.500, 0.805),   // outer rim edge
    v(0.482, 0.807),   // rim top
    v(0.468, 0.795),   // inner rim
    v(0.455, 0.74),
    v(0.435, 0.56),
    v(0.398, 0.34),
    v(0.352, 0.16),
    v(0.30, 0.075),
    v(0.0001, 0.07)
  ];
}

function liquidProfile(h) {
  const v = (r, y) => new THREE.Vector2(r, y);
  return [
    v(0.0001, 0),
    v(0.27, 0),
    v(0.315, 0.02),
    v(0.355, 0.08),
    v(0.392, 0.22),
    v(0.412, 0.34),
    v(0.412, Math.max(0.05, h - 0.012)),
    v(0.404, Math.max(0.06, h))     // slight inward meniscus lip
  ];
}

export function createCup(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: opts.antialias !== false, alpha: true, powerPreference: 'low-power'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.useLegacyLights = false;

  const scene = new THREE.Scene();
  scene.background = backdropTexture();
  const env = studioEnvironment(renderer);
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0, 1.72, 2.02);
  camera.lookAt(0, 0.30, 0);

  // lights: key, warm fill, rim
  const key = new THREE.DirectionalLight(0xffdcb2, 3.6);
  key.position.set(-2.0, 2.7, 1.9);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffcfa4, 0.55);
  fill.position.set(0.6, 0.9, 2.2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xa8c4f0, 2.9);
  rim.position.set(2.3, 1.5, -1.7);
  scene.add(rim);
  const ambient = new THREE.AmbientLight(0xffeedd, 0.16);
  scene.add(ambient);

  const root = new THREE.Group();
  scene.add(root);

  const ceramic = new THREE.MeshPhysicalMaterial({
    color: 0xfbf6ef,
    roughness: 0.19,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.15,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xffe9cf),
    side: THREE.DoubleSide
  });

  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupProfile(), 72), ceramic);
  root.add(cup);

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xc9a86a, metalness: 0.95, roughness: 0.22, envMapIntensity: 1.6
  });
  const goldRim = new THREE.Mesh(new THREE.TorusGeometry(0.489, 0.0062, 10, 96), goldMat);
  goldRim.rotation.x = Math.PI / 2;
  goldRim.position.y = 0.803;
  root.add(goldRim);

  // toppings live on the cup, so the cup answers the taps
  const toppings = new THREE.Group();
  root.add(toppings);
  const creamMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff8ee, roughness: 0.38, metalness: 0, clearcoat: 0.9,
    clearcoatRoughness: 0.22, sheen: 0.8, sheenColor: new THREE.Color(0xfff1df),
    envMapIntensity: 1.25
  });
  const creamShadowMat = new THREE.MeshBasicMaterial({
    color: 0x3a2114, transparent: true, opacity: 0.28, depthWrite: false
  });
  const caramelMat = new THREE.MeshPhysicalMaterial({
    color: 0xa9601f, roughness: 0.22, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.15
  });
  const shotMat = new THREE.MeshPhysicalMaterial({
    color: 0x3a2114, roughness: 0.28, metalness: 0, clearcoat: 0.85
  });

  function clearToppings() {
    while (toppings.children.length) {
      const c = toppings.children.pop();
      if (c.geometry) c.geometry.dispose();
    }
  }

  function buildToppings(names) {
    clearToppings();
    const list = (names || []).join(' ');
    if (/كريمة|كريم|cream|whipped/i.test(list)) {
      // warm shadow where the cream meets the coffee
      const bed = new THREE.Mesh(new THREE.CircleGeometry(0.225, 40), creamShadowMat);
      bed.rotation.x = -Math.PI / 2;
      bed.position.y = 0.806;
      toppings.add(bed);
      // overlapping lobes climbing in a spiral, each a little irregular
      const lobes = [
        { r: 0.185, a: 0.0, y: 0.855, sx: 1.06, sz: 0.94 },
        { r: 0.150, a: 2.1, y: 0.925, sx: 0.95, sz: 1.05 },
        { r: 0.113, a: 4.3, y: 0.990, sx: 1.04, sz: 0.96 },
        { r: 0.076, a: 0.9, y: 1.046, sx: 0.97, sz: 1.03 }
      ];
      lobes.forEach(function (L) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(L.r, 28, 20), creamMat);
        m.position.set(Math.cos(L.a) * L.r * 0.34, L.y, Math.sin(L.a) * L.r * 0.34);
        m.scale.set(L.sx, 0.74, L.sz);
        toppings.add(m);
      });
      // the tip, leaning slightly like a real swirl
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.115, 20, 1, true), creamMat);
      tip.position.set(0.014, 1.108, 0.008);
      tip.rotation.z = -0.28;
      tip.rotation.x = 0.12;
      toppings.add(tip);
      // a small bright peak on the upper-left lobe so it is not a flat white ball
      const peak = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 14),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.18, clearcoat: 1,
          clearcoatRoughness: 0.1, emissive: 0xfff3e2, emissiveIntensity: 0.12 }));
      peak.position.set(-0.052, 1.012, 0.028);
      peak.scale.set(1, 0.55, 0.9);
      toppings.add(peak);
    }
    if (/كراميل|caramel|صوص|drizzle/i.test(list)) {
      for (let i = 0; i < 2; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.30 - i * 0.075, 0.017, 8, 64, Math.PI * 1.5), caramelMat);
        ring.rotation.x = Math.PI / 2;
        ring.rotation.z = 0.6 + i * 2.1;
        ring.position.y = 0.812 + i * 0.004;
        toppings.add(ring);
      }
    }
    if (/شوت|shot/i.test(list)) {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.335, 48), shotMat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.795;
      toppings.add(disc);
    }
  }

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.038, 14, 36, Math.PI * 1.35), ceramic);
  handle.position.set(0.585, 0.47, 0);
  handle.rotation.z = -0.5;
  root.add(handle);

  const saucer = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0.0001, 0.012),
    new THREE.Vector2(0.30, 0.010),
    new THREE.Vector2(0.46, 0.004),
    new THREE.Vector2(0.60, -0.004),
    new THREE.Vector2(0.63, -0.016),
    new THREE.Vector2(0.61, -0.028),
    new THREE.Vector2(0.0001, -0.028)
  ], 64), ceramic);
  saucer.position.y = -0.045;
  root.add(saucer);

  // soft contact shadow
  const shadowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(10,6,4,.82)'); gr.addColorStop(0.55, 'rgba(10,6,4,.42)'); gr.addColorStop(1, 'rgba(10,6,4,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.075;
  scene.add(shadow);

  // liquid (lathe so it gets a meniscus lip)
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b2317, roughness: 0.06, metalness: 0.0,
    emissive: 0x2a160c, emissiveIntensity: 0.28,
    clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.5, side: THREE.DoubleSide
  });
  let liquid = new THREE.Mesh(new THREE.LatheGeometry(liquidProfile(0.5), 64), liquidMat);
  liquid.position.y = 0.075;
  root.add(liquid);
  let liquidH = 0.5;

  const liquidLight = new THREE.PointLight(0xfff0dc, 1.35, 1.8, 2);
  liquidLight.position.set(0, 0.95, 0.35);
  root.add(liquidLight);

  // crema ring at the surface edge
  const cremaMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9a468, roughness: 0.42, metalness: 0.0, clearcoat: 0.6, envMapIntensity: 1.0, side: THREE.DoubleSide
  });
  const crema = new THREE.Mesh(new THREE.RingGeometry(0.345, 0.404, 64), cremaMat);
  crema.rotation.x = -Math.PI / 2;
  crema.visible = false;
  root.add(crema);

  // latte art on the surface
  let artTex = latteArtTexture();
  const artMat = new THREE.MeshBasicMaterial({ map: artTex, transparent: true, opacity: 0, depthWrite: false });
  const art = new THREE.Mesh(new THREE.CircleGeometry(0.355, 48), artMat);
  art.rotation.x = -Math.PI / 2;
  root.add(art);

  // steam
  const steamTex = softCircleTexture();
  const steamCount = 30;
  const steamGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(steamCount * 3);
  const seed = [];
  for (let i = 0; i < steamCount; i++) {
    seed.push({ t: Math.random(), r: 0.05 + Math.random() * 0.2, a: Math.random() * Math.PI * 2, s: 0.3 + Math.random() * 0.5 });
  }
  steamGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const steamMat = new THREE.PointsMaterial({
    map: steamTex, size: 0.30, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xfff3e2
  });
  const steam = new THREE.Points(steamGeo, steamMat);
  root.add(steam);

  // splash droplets
  const drops = [];
  const dropMat = new THREE.MeshPhysicalMaterial({ color: 0x6b4423, roughness: 0.1, clearcoat: 1, envMapIntensity: 1.2 });
  for (let i = 0; i < 16; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), dropMat);
    d.visible = false;
    root.add(d);
    drops.push({ mesh: d, vx: 0, vy: 0, vz: 0, life: 0 });
  }

  // pour stream
  const streamMat = new THREE.MeshPhysicalMaterial({ color: 0x4a2c1a, roughness: 0.15, clearcoat: 1, envMapIntensity: 1.2, transparent: true, opacity: 0.96 });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.03, 1, 14), streamMat);
  stream.visible = false;
  root.add(stream);

  // beans behind
  const beanGeo = new THREE.SphereGeometry(0.07, 12, 10);
  beanGeo.scale(1, 0.66, 1.3);
  const beanMat = new THREE.MeshStandardMaterial({ color: 0x2a1a11, roughness: 0.55, metalness: 0.05 });
  const beans = [];
  for (let i = 0; i < (opts.beans === true ? 4 : 0); i++) {
    const b = new THREE.Mesh(beanGeo, beanMat);
    b.position.set((Math.random() - 0.5) * 2.4, 0.15 + Math.random() * 1.4, -1.0 - Math.random() * 1.2);
    b.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    scene.add(b);
    beans.push({ mesh: b, sp: 0.14 + Math.random() * 0.3, y0: b.position.y, ph: Math.random() * 6.28 });
  }

  let level = 0, targetLevel = 0, pouring = false, artOn = false;
  let rotY = 0, dragX = 0, dragging = false, autoRotate = opts.autoRotate !== false;
  let raf = null, disposed = false;
  const clock = new THREE.Clock();

  function rebuildLiquid(h) {
    if (Math.abs(h - liquidH) < 0.004) return;
    liquidH = h;
    const g = liquid.geometry;
    liquid.geometry = new THREE.LatheGeometry(liquidProfile(Math.max(0.02, h)), 64);
    g.dispose();
  }

  function applyLevel() {
    const h = Math.max(0.02, level * 0.78);
    rebuildLiquid(h);
    liquid.position.y = 0.075;
    art.position.y = 0.075 + h + 0.004;
    art.visible = level > 0.12;
    crema.position.y = 0.075 + h + 0.003;
    crema.visible = level > 0.12;
  }

  function splash(n) {
    for (let i = 0; i < n; i++) {
      const d = drops[i % drops.length];
      d.mesh.visible = true;
      d.mesh.position.set((Math.random() - 0.5) * 0.1, 0.09 + level * 0.78, (Math.random() - 0.5) * 0.1);
      d.vx = (Math.random() - 0.5) * 1.0;
      d.vy = 0.9 + Math.random() * 1.0;
      d.vz = (Math.random() - 0.5) * 1.0;
      d.life = 0.45 + Math.random() * 0.25;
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

    if (autoRotate && !dragging) rotY += dt * 0.16;
    root.rotation.y += (rotY - root.rotation.y) * Math.min(1, dt * 8);

    if (Math.abs(level - targetLevel) > 0.003) {
      level += (targetLevel - level) * Math.min(1, dt * 5);
      applyLevel();
    }

    if (pouring) {
      const top = 1.5, bottom = 0.09 + level * 0.78;
      const len = Math.max(0.06, top - bottom);
      stream.visible = true;
      stream.scale.y = len;
      stream.position.set(0, bottom + len / 2, 0);
      if (Math.random() < dt * 20) splash(3);
    } else {
      stream.visible = false;
    }

    for (const d of drops) {
      if (!d.mesh.visible) continue;
      d.life -= dt;
      if (d.life <= 0) { d.mesh.visible = false; continue; }
      d.vy -= 3.2 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
    }

    steamMat.opacity += ((level > 0.25 ? 0.62 : 0) - steamMat.opacity) * Math.min(1, dt * 3);
    if (steamMat.opacity > 0.01) {
      const arr = steamGeo.attributes.position.array;
      for (let i = 0; i < steamCount; i++) {
        const s = seed[i];
        s.t += dt * s.s * 0.5;
        if (s.t > 1) { s.t = 0; s.a = Math.random() * Math.PI * 2; s.r = 0.05 + Math.random() * 0.2; }
        arr[i * 3] = Math.cos(s.a + s.t * 2) * s.r + Math.sin(t * 1.3 + i) * 0.04;
        arr[i * 3 + 1] = 0.09 + level * 0.78 + s.t * 1.1;
        arr[i * 3 + 2] = Math.sin(s.a + s.t * 2) * s.r;
      }
      steamGeo.attributes.position.needsUpdate = true;
    }

    for (const b of beans) {
      b.mesh.position.y = b.y0 + Math.sin(t * b.sp + b.ph) * 0.16;
      b.mesh.rotation.y += dt * 0.3;
      b.mesh.rotation.x += dt * 0.1;
    }

    artMat.opacity += ((artOn ? 0.92 : 0) - artMat.opacity) * Math.min(1, dt * 3);

    renderer.render(scene, camera);
  }

  function onDown(e) { dragging = true; dragX = e.clientX; if (canvas.setPointerCapture) try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
  function onMove(e) { if (!dragging) return; rotY += (e.clientX - dragX) * 0.012; dragX = e.clientX; }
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
      liquidMat.emissive.set(color || '#3b2317');
      liquidMat.emissiveIntensity = 0.28;
      streamMat.color.set(streamColor || color || '#4a2c1a');
      dropMat.color.set(color || '#6b4423');
      cremaMat.color.set(color || '#d9a468').lerp(new THREE.Color(0xffe0b8), 0.45);
      if (art) { artTex.dispose(); artTex = latteArtTexture(); artMat.map = artTex; artMat.needsUpdate = true; }
      artOn = !!art;
    },
    pour(to = 0.9, ms = 1200) {
      pouring = true;
      targetLevel = to;
      setTimeout(() => { pouring = false; }, ms);
    },
    setLevel(v) { targetLevel = Math.max(0, Math.min(1, v)); },
    setSize(k) {
      const v = Math.max(0.7, Math.min(1.35, Number(k) || 1));
      root.scale.setScalar(v);
      if (shadow) shadow.scale.setScalar(v);
    },
    setToppings(names) { buildToppings(names); },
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
      scene.environment && scene.environment.dispose && scene.environment.dispose();
      renderer.dispose();
      scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { Array.isArray(o.material) ? o.material.forEach(m => m.dispose()) : o.material.dispose(); }
      });
    }
  };
}
