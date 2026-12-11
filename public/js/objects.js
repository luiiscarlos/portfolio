// Cosas que le gustan a Luis, como objetos 3D sueltos bajo luz de estudio.
// La portada los lleva todos; Bio y Trabajo, dos cada una (data-objs en el contenedor).
// Todos son diseños propios: un Fórmula 1 genérico, un dragón verde de bloques,
// un balón de fútbol y una claqueta. Se arrastran con el ratón o el dedo y giran.
(function () {
  var hero = document.querySelector('[data-objs]') || document.querySelector('.hb');
  if (!hero || !window.THREE) return;
  var preset = hero.dataset.objs || 'home';
  var T = THREE;
  var MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  var canvas = document.createElement('canvas');
  canvas.className = 'objs';
  canvas.setAttribute('role', 'img');
  var NAMES = { car: 'un Fórmula 1', dragon: 'un dragón verde de bloques', ball: 'un balón de fútbol', clapper: 'una claqueta de cine' };
  // aparece con un fundido cuando ya ha pintado el primer fotograma
  canvas.style.opacity = '0'; canvas.style.transition = 'opacity 1.2s ease';
  hero.appendChild(canvas);

  var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 22);

  // studio: dark room with three softboxes, used only for reflections
  (function () {
    var env = new T.Scene();
    env.add(new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ color: 0x0c0c0c, side: T.BackSide })));
    [[-8, 9, 6, 10, 5, 2.4], [9, 4, 4, 5, 8, 1.4], [0, -2, 12, 14, 3, 0.5]].forEach(function (b) {
      var m = new T.Mesh(new T.PlaneGeometry(b[3], b[4]), new T.MeshBasicMaterial({ color: new T.Color(b[5], b[5], b[5]), side: T.DoubleSide }));
      m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); env.add(m);
    });
    var pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(env, 0.04).texture;
  })();
  var key = new T.DirectionalLight(0xffffff, 1.6); key.position.set(-5, 8, 7); scene.add(key);
  var rim = new T.DirectionalLight(0xb9a8ff, 0.8); rim.position.set(6, 2, -6); scene.add(rim);

  function tex(w, h, draw) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function stripes(ctx, w, h) {
    ctx.fillStyle = '#f2f2f2'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#111';
    for (var x = -h; x < w + h; x += h * 1.6) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h * 0.8, h); ctx.lineTo(x + h * 1.6, 0); ctx.lineTo(x + h * 0.8, 0); ctx.fill(); }
  }

  // --- coche: un Fórmula 1 genérico, sin colores de ningún equipo ---
  function car() {
    var g = new T.Group();
    var paint = new T.MeshPhysicalMaterial({ color: 0xf2f2f2, metalness: 0.15, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 });
    var carbon = new T.MeshPhysicalMaterial({ color: 0x161616, metalness: 0.4, roughness: 0.35, clearcoat: 0.6 });
    var rubber = new T.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.9 });
    var rim = new T.MeshStandardMaterial({ color: 0x9a9a9a, metalness: 1, roughness: 0.25 });
    function ext(pts, depth, bevel, mat, z) {
      var sh = new T.Shape(); pts.forEach(function (q, i) { i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1]); });
      var geo = new T.ExtrudeGeometry(sh, { depth: depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 24 });
      geo.translate(0, 0, -depth / 2 + (z || 0));
      var m = new T.Mesh(geo, mat); g.add(m); return m;
    }
    function box(w, h, d, x, y, z, mat, rz) { var m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (rz) m.rotation.z = rz; g.add(m); return m; }
    // monocasco: morro largo y bajo, cabina, cubierta del motor que cae hacia atrás
    ext([[4.6, 0.42], [3.2, 0.5], [1.6, 0.72], [0.6, 0.9], [-0.2, 1.05], [-0.9, 1.5], [-1.6, 1.45], [-3.2, 0.95], [-3.9, 0.7], [-3.9, 0.3], [4.6, 0.3]], 0.5, 0.12, paint);
    // pontones laterales
    ext([[0.9, 0.35], [0.6, 0.85], [-1.2, 0.9], [-3.0, 0.55], [-3.0, 0.3], [0.9, 0.3]], 1.55, 0.14, paint);
    // franja negra a lo largo
    ext([[4.5, 0.5], [3.2, 0.58], [1.6, 0.8], [0.7, 0.96], [0.7, 0.9], [1.6, 0.72], [3.2, 0.5], [4.5, 0.44]], 0.52, 0.06, carbon);
    // toma de aire sobre la cabeza del piloto
    ext([[-0.95, 1.5], [-1.2, 1.78], [-1.6, 1.78], [-1.7, 1.45]], 0.32, 0.08, carbon);
    // casco y halo
    var helm = new T.Mesh(new T.SphereGeometry(0.26, 32, 24), new T.MeshPhysicalMaterial({ color: 0x1a1a1a, roughness: 0.2, clearcoat: 1 })); helm.position.set(-0.45, 1.18, 0); g.add(helm);
    var halo = new T.Mesh(new T.TorusGeometry(0.42, 0.045, 12, 40, Math.PI), carbon); halo.rotation.set(Math.PI / 2, 0, Math.PI / 2); halo.position.set(-0.55, 1.32, 0); halo.scale.set(1, 1.5, 1); g.add(halo);
    box(0.06, 0.32, 0.06, 0.05, 1.15, 0, carbon);
    // alerón delantero y trasero
    box(0.7, 0.06, 2.9, 4.35, 0.22, 0, carbon); box(0.5, 0.05, 2.7, 4.0, 0.34, 0, paint, 0.15);
    [1, -1].forEach(function (sd) { box(0.8, 0.32, 0.04, 4.3, 0.32, sd * 1.45, carbon); box(0.75, 0.75, 0.04, -3.85, 1.15, sd * 0.85, carbon); });
    box(0.6, 0.08, 1.7, -3.85, 1.5, 0, carbon, -0.1); box(0.5, 0.06, 1.7, -3.7, 1.3, 0, paint, -0.18);
    box(0.08, 0.6, 0.08, -3.55, 0.95, 0, carbon);
    // número
    var num = tex(256, 256, function (c, W) { c.fillStyle = '#111'; c.beginPath(); c.arc(W / 2, W / 2, W / 2 - 4, 0, 7); c.fill(); c.fillStyle = '#f2f2f2'; c.font = '600 128px Inter Tight, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('26', W / 2, W / 2 + 6); });
    [1, -1].forEach(function (sd) { var d = new T.Mesh(new T.CircleGeometry(0.22, 36), new T.MeshStandardMaterial({ map: num, roughness: 0.35 })); d.position.set(-2.3, 0.82, sd * 0.92); if (sd < 0) d.rotation.y = Math.PI; g.add(d); });
    // ruedas anchas, descubiertas, con suspensiones
    g.userData.wheels = [];
    [[3.1, 0.62, 0.48], [-2.75, 0.68, 0.62]].forEach(function (q) {
      [1, -1].forEach(function (sd) {
        var wh = new T.Group(), r = q[1], w = q[2];
        var t = new T.Mesh(new T.CylinderGeometry(r, r, w, 48), rubber); t.rotation.x = Math.PI / 2; wh.add(t);
        var side = new T.Mesh(new T.TorusGeometry(r * 0.8, 0.03, 8, 48), new T.MeshStandardMaterial({ color: 0xdedede, roughness: 0.5 })); side.position.z = sd * w / 2; wh.add(side);
        var hub = new T.Mesh(new T.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 32), rim); hub.rotation.x = Math.PI / 2; wh.add(hub);
        var sp = new T.Mesh(new T.BoxGeometry(r * 1.05, 0.05, w + 0.04), carbon); wh.add(sp); var sp2 = sp.clone(); sp2.rotation.z = Math.PI / 2; wh.add(sp2);
        wh.position.set(q[0], q[1], sd * (1.05 + w / 2)); g.add(wh); g.userData.wheels.push(wh);
        [0.12, -0.12].forEach(function (dy) { var arm = box(0.05, 0.05, 0.95, q[0], q[1] + dy, sd * 0.8, carbon); arm.rotation.y = dy > 0 ? 0.15 : -0.15; });
      });
    });
    g.position.y = -0.8;
    var w = new T.Group(); w.add(g); w.rotation.set(0.32, -0.85, 0.04); w.userData.wheels = g.userData.wheels; w.userData.size = 9.4;
    return w;
  }

  // --- balón: 12 pentágonos negros y 20 hexágonos blancos sobre una esfera ---
  function ball() {
    var phi = (1 + Math.sqrt(5)) / 2, V = [];
    [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]]
      .forEach(function (v) { V.push(new T.Vector3(v[0], v[1], v[2]).normalize()); });
    var ico = new T.IcosahedronGeometry(1, 0), pa = ico.attributes.position, C = [];
    for (var i = 0; i < pa.count; i += 3) C.push(new T.Vector3().fromBufferAttribute(pa, i).add(new T.Vector3().fromBufferAttribute(pa, i + 1)).add(new T.Vector3().fromBufferAttribute(pa, i + 2)).normalize());
    var geo = new T.SphereGeometry(1.35, 160, 120), pos = geo.attributes.position, col = new Float32Array(pos.count * 3), v = new T.Vector3();
    for (var k = 0; k < pos.count; k++) {
      v.fromBufferAttribute(pos, k).normalize();
      var best = -2, second = -2, pent = false;
      V.concat(C).forEach(function (c, j) { var d = v.dot(c); if (d > best) { second = best; best = d; pent = j < 12; } else if (d > second) second = d; });
      var seam = best - second < 0.012;
      var shade = seam ? 0.18 : pent ? 0.05 : 0.93;
      col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = shade;
    }
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    var m = new T.Mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
    var g = new T.Group(); g.add(m); g.userData.size = 2.7; return g;
  }

  // --- dragón verde de bloques, diseño propio ---
  function dragon() {
    var g = new T.Group(), s = 0.2;
    var M = function (c, r, e) { return new T.MeshStandardMaterial({ color: c, roughness: r == null ? 0.6 : r, emissive: e || 0, emissiveIntensity: e ? 1.8 : 0 }); };
    var mats = { g: M(0x3f9e4c), d: M(0x23683a), l: M(0xa7d98a), h: M(0x1b1f1b, 0.4), y: M(0xffd84a, 0.3, 0xffb800), w: M(0x2f8a52, 0.5), t: M(0xf2f2e6, 0.4) };
    var geo = new T.BoxGeometry(s * 0.97, s * 0.97, s * 0.97);
    function fill(parent, m, x0, x1, y0, y1, z0, z1) {
      for (var x = x0; x <= x1; x++) for (var y = y0; y <= y1; y++) for (var z = z0; z <= z1; z++) { var b = new T.Mesh(geo, mats[m]); b.position.set(x * s, y * s, z * s); parent.add(b); }
    }
    fill(g, 'g', -4, 4, 1, 3, -2, 2); fill(g, 'l', -4, 4, 0, 0, -1, 1);          // cuerpo y vientre
    fill(g, 'g', 5, 6, 2, 4, -1, 1); fill(g, 'g', 7, 7, 3, 5, -1, 1);            // cuello
    fill(g, 'g', 8, 11, 4, 6, -1, 1); fill(g, 'd', 12, 13, 4, 5, -1, 1);          // cabeza y hocico
    fill(g, 't', 12, 13, 3, 3, -1, -1); fill(g, 't', 12, 13, 3, 3, 1, 1);         // colmillos
    fill(g, 'y', 10, 10, 6, 6, -2, -2); fill(g, 'y', 10, 10, 6, 6, 2, 2);         // ojos
    fill(g, 'h', 8, 8, 7, 8, -1, -1); fill(g, 'h', 8, 8, 7, 8, 1, 1); fill(g, 'h', 7, 7, 9, 9, -1, -1); fill(g, 'h', 7, 7, 9, 9, 1, 1); // cuernos
    fill(g, 'g', -7, -5, 1, 2, -1, 1); fill(g, 'g', -10, -8, 1, 1, 0, 0); fill(g, 'd', -12, -11, 2, 2, 0, 0); fill(g, 'd', -13, -13, 3, 3, 0, 0); // cola
    for (var x = -6; x <= 6; x += 2) fill(g, 'd', x, x, x > 4 ? 5 : 4, x > 4 ? 5 : 4, 0, 0);                                                    // púas del lomo
    [[3, 2], [-3, 2]].forEach(function (q) { [-2, 2].forEach(function (z) { fill(g, 'd', q[0], q[0] + 1, -2, 0, z, z); fill(g, 'h', q[0] + 1, q[0] + 2, -2, -2, z, z); }); }); // patas y garras
    g.userData.wings = [];
    [1, -1].forEach(function (sd) {
      var piv = new T.Group(); piv.position.set(1 * s, 3.4 * s, sd * 2 * s);
      for (var zz = 1; zz <= 9; zz++) {
        var len = Math.max(1, 7 - Math.floor(zz * 0.6));
        for (var xx = 0; xx < len; xx++) {
          var bone = xx === 0 || zz % 3 === 0;
          var b = new T.Mesh(geo, mats[bone ? 'd' : 'w']); b.position.set((2 - xx - zz * 0.25) * s, 0, sd * zz * s); b.scale.y = bone ? 1 : 0.45; piv.add(b);
        }
      }
      g.add(piv); g.userData.wings.push({ p: piv, sd: sd });
    });
    var bb = new T.Box3().setFromObject(g), c = bb.getCenter(new T.Vector3());
    g.children.forEach(function (ch) { ch.position.sub(c); });
    g.rotation.set(0.25, -0.7, 0);
    var wrap = new T.Group(); wrap.add(g); wrap.userData.inner = g; wrap.userData.size = 5.2; return wrap;
  }

  // --- claqueta ---
  function clapper() {
    var g = new T.Group();
    var board = tex(1024, 700, function (c, W, Hh) {
      c.fillStyle = '#121212'; c.fillRect(0, 0, W, Hh);
      c.strokeStyle = '#d8d8d8'; c.lineWidth = 4;
      [[40, 250, W - 40, 250], [40, 470, W - 40, 470], [W / 2, 250, W / 2, 660]].forEach(function (l) { c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke(); });
      c.fillStyle = '#f2f2f2'; c.font = '600 96px Inter Tight, Arial'; c.fillText('PELIS Y SERIES', 50, 170);
      c.font = '600 44px Inter Tight, Arial'; c.fillStyle = '#8a8a8a'; c.fillText('ESCENA', 60, 330); c.fillText('TOMA', W / 2 + 30, 330); c.fillText('FAVORITAS', 60, 550); c.fillText('POR VER', W / 2 + 30, 550);
      c.fillStyle = '#f2f2f2'; c.font = '500 110px Inter Tight, Arial'; c.fillText('01', 60, 440); c.fillText('01', W / 2 + 30, 440);
    });
    var st = tex(1024, 128, stripes);
    var dark = new T.MeshPhysicalMaterial({ color: 0x141414, roughness: 0.35, clearcoat: 0.8 });
    var slate = new T.Mesh(new T.BoxGeometry(3.2, 2.2, 0.12), [dark, dark, dark, dark, new T.MeshStandardMaterial({ map: board, roughness: 0.5 }), dark]);
    g.add(slate);
    var stickMat = [dark, dark, new T.MeshStandardMaterial({ map: st, roughness: 0.4 }), dark, new T.MeshStandardMaterial({ map: st, roughness: 0.4 }), dark];
    var low = new T.Mesh(new T.BoxGeometry(3.2, 0.36, 0.16), stickMat); low.position.set(0, 1.28, 0); g.add(low);
    var hinge = new T.Group(); hinge.position.set(-1.6, 1.48, 0); g.add(hinge);
    var top = new T.Mesh(new T.BoxGeometry(3.2, 0.36, 0.16), stickMat); top.position.set(1.6, 0.2, 0); hinge.add(top);
    var pin = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.3, 20), new T.MeshStandardMaterial({ color: 0xcccccc, metalness: 1, roughness: 0.2 })); pin.rotation.x = Math.PI / 2; pin.position.set(-1.48, 1.48, 0); g.add(pin);
    g.userData.hinge = hinge;
    g.rotation.set(-0.08, -0.35, 0.05);
    g.userData.size = 3.6;
    return g;
  }

  // posición en fracción del ancho/alto visible (0,0 es el centro); escala respecto al ancho
  var MAKE = { car: car, dragon: dragon, ball: ball, clapper: clapper };
  var PRESETS = {
    home: [['car', -0.24, 0.18, 0.31], ['dragon', 0.21, 0.24, 0.22], ['ball', -0.01, -0.02, 0.11], ['clapper', 0.3, -0.06, 0.16]],
    bio: [['ball', 0.41, 0.36, 0.07], ['car', 0.415, -0.12, 0.13]],
    trabajo: [['dragon', 0.27, 0.22, 0.17], ['clapper', 0.07, 0.1, 0.12]],
    contacto: [['dragon', 0.3, 0.3, 0.15], ['ball', 0.3, -0.02, 0.08]]
  };
  var items = (PRESETS[preset] || PRESETS.home).map(function (p) { return { n: p[0], o: MAKE[p[0]](), fx: p[1], fy: p[2], k: p[3] }; });
  canvas.setAttribute('aria-label', 'Cosas que me gustan: ' + items.map(function (it) { return NAMES[it.n]; }).join(', ').replace(/, ([^,]*)$/, ' y $1'));
  items.forEach(function (it, i) {
    var holder = new T.Group(); holder.add(it.o); scene.add(holder);
    it.h = holder; it.base = it.o.rotation.clone(); it.vx = 0; it.vy = 0; it.ph = i * 1.7;
    holder.traverse(function (m) { m.userData.item = it; });
  });

  var visW = 1, visH = 1, W = 1, H = 1;
  function layout() {
    W = hero.clientWidth; H = hero.clientHeight;
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    visH = 2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * camera.position.z; visW = visH * camera.aspect;
    var narrow = W < 700;
    items.forEach(function (it) {
      if (it.moved) return;
      var k = it.k * (narrow ? 1.5 : 1);
      it.h.scale.setScalar(visW * k / it.o.userData.size);
      it.h.position.set(it.fx * visW * (narrow ? 0.8 : 1), it.fy * visH * (narrow ? 0.7 : 1) + (narrow ? visH * 0.08 : 0), 0);
      it.pos = it.h.position.clone();
    });
  }
  layout();
  new ResizeObserver(layout).observe(hero);

  // arrastrar: el objeto sigue al puntero y gira con la velocidad del gesto
  var ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(new T.Vector3(0, 0, 1), 0), hit = new T.Vector3(), drag = null;
  function pick(e) {
    var r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
  }
  canvas.addEventListener('pointerdown', function (e) {
    pick(e);
    var h = ray.intersectObjects(scene.children, true)[0];
    if (!h) return;
    var it = h.object.userData.item; if (!it) return;
    ray.ray.intersectPlane(plane, hit);
    drag = { it: it, off: it.pos.clone().sub(hit), x: e.clientX, y: e.clientY };
    it.moved = true; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!drag) {
      pick(e); canvas.style.cursor = ray.intersectObjects(scene.children, true).length ? 'grab' : '';
      return;
    }
    pick(e); ray.ray.intersectPlane(plane, hit);
    drag.it.pos.copy(hit.add(drag.off)); drag.it.pos.z = 0;
    drag.it.vy = (e.clientX - drag.x) * 0.004; drag.it.vx = (e.clientY - drag.y) * 0.004;
    drag.x = e.clientX; drag.y = e.clientY;
  });
  function release() { drag = null; canvas.style.cursor = ''; }
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);

  var visible = true;
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(hero);
  var clock = new T.Clock(), t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    var dt = Math.min(clock.getDelta(), 0.05); if (MOTION) t += dt;
    var lift = Math.min(scrollY / H, 1.2);
    items.forEach(function (it, i) {
      var o = it.o;
      o.rotation.y += it.vy; o.rotation.x += it.vx; it.vy *= 0.94; it.vx *= 0.94;
      if (MOTION) o.rotation.y += dt * (it.n === 'ball' ? 0.5 : 0.12);
      var bob = MOTION ? Math.sin(t * 0.9 + it.ph) * visH * 0.008 : 0;
      it.h.position.set(it.pos.x, it.pos.y + bob + lift * visH * (0.45 + i * 0.1), MOTION ? Math.sin(t * 0.8 + it.ph) * 0.4 : 0);
    });
    items.forEach(function (it) {
      var u = it.o.userData;
      if (it.n === 'car' && MOTION) u.wheels.forEach(function (w) { w.rotation.z -= dt * 4; });
      if (it.n === 'dragon') u.inner.userData.wings.forEach(function (w) { w.p.rotation.x = w.sd * (MOTION ? Math.sin(t * 5) * 0.55 : 0.3); });
      if (it.n === 'clapper') { var cyc = (t % 3.2) / 3.2; u.hinge.rotation.z = MOTION ? (cyc < 0.55 ? 0.32 : cyc < 0.62 ? 0.32 * (1 - (cyc - 0.55) / 0.07) : cyc < 0.8 ? 0 : 0.32 * (cyc - 0.8) / 0.2) : 0.32; }
    });
    renderer.render(scene, camera);
  }
  frame();
  requestAnimationFrame(function () { requestAnimationFrame(function () { canvas.style.opacity = '1'; }); });
  window.SITE_OBJECTS = { items: items, renderer: renderer, camera: camera, canvas: canvas };
})();
