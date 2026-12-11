// Cosas que le gustan a Luis, como objetos 3D sueltos bajo luz de estudio.
// La portada los lleva todos; Bio y Trabajo, dos cada una (data-objs en el contenedor).
// Todos son diseños propios: un Fórmula 1 clásico genérico, un dragón verde,
// un balón de fútbol y una claqueta con datos de Luis Carlos. Se arrastran con el ratón o el dedo y giran.
(function () {
  var hero = document.querySelector('[data-objs]') || document.querySelector('.hb');
  if (!hero || !window.THREE) return;
  var preset = hero.dataset.objs || 'home';
  var T = THREE;
  var MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  var canvas = document.createElement('canvas');
  canvas.className = 'objs';
  canvas.setAttribute('role', 'img');
  var U = window.DATA.ui, NAMES = U.objects, CL = U.clapper;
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

  // tubo de radio variable a lo largo de una curva; rad(t) da el radio, fy/fz aplastan la sección
  function tube(pts, rad, opt) {
    opt = opt || {};
    var curve = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'catmullrom', 0.5);
    var seg = opt.seg || 96, rs = opt.radial || 20, fr = curve.computeFrenetFrames(seg, false);
    var pos = [], uv = [], idx = [], P = new T.Vector3();
    for (var i = 0; i <= seg; i++) {
      var t = i / seg; curve.getPointAt(t, P);
      var r = rad(t), N = fr.normals[i], B = fr.binormals[i];
      for (var j = 0; j <= rs; j++) {
        var a = j / rs * Math.PI * 2, cy = Math.cos(a) * r * (opt.fy || 1), cz = Math.sin(a) * r * (opt.fz || 1);
        pos.push(P.x + N.x * cy + B.x * cz, P.y + N.y * cy + B.y * cz, P.z + N.z * cy + B.z * cz);
        uv.push(t * (opt.rep || 1), j / rs);
      }
    }
    for (i = 0; i < seg; i++) for (j = 0; j < rs; j++) { var a0 = i * (rs + 1) + j, b0 = a0 + rs + 1; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
    var geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeVertexNormals();
    geo.userData.curve = curve; return geo;
  }
  // interpola una lista de [t, valor] con curva suave
  function ramp(keys) {
    return function (t) {
      for (var i = 1; i < keys.length; i++) if (t <= keys[i][0]) { var a = keys[i - 1], b = keys[i], f = (t - a[0]) / (b[0] - a[0]); f = f * f * (3 - 2 * f); return a[1] + (b[1] - a[1]) * f; }
      return keys[keys.length - 1][1];
    };
  }

  // --- coche: un Fórmula 1 clásico de los años sesenta, genérico, sin la librea ni el diseño de ningún coche real ---
  function car() {
    var g = new T.Group();
    var paint = new T.MeshPhysicalMaterial({ color: 0xf0f0ec, metalness: 0.1, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.06 });
    var black = new T.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.6 });
    var rubber = new T.MeshStandardMaterial({ color: 0x111111, roughness: 0.85 });
    var chrome = new T.MeshStandardMaterial({ color: 0xd9d9d9, metalness: 1, roughness: 0.15 });
    var alloy = new T.MeshStandardMaterial({ color: 0x8a8a8a, metalness: 0.9, roughness: 0.35 });
    // carrocería de puro: de perfil, el radio crece desde el morro y se cierra en la cola
    var body = new T.Mesh(tube([[4.1, 0.62, 0], [3.4, 0.66, 0], [2.2, 0.72, 0], [0.8, 0.76, 0], [-0.6, 0.74, 0], [-2.0, 0.7, 0], [-3.1, 0.66, 0], [-3.7, 0.64, 0]],
      ramp([[0, 0.24], [0.08, 0.36], [0.3, 0.5], [0.55, 0.55], [0.8, 0.46], [0.95, 0.3], [1, 0.12]]), { seg: 120, radial: 36, fy: 0.85 }), paint);
    g.add(body);
    // boca del morro y su rejilla
    var mouth = new T.Mesh(new T.CircleGeometry(0.21, 40), black); mouth.position.set(4.11, 0.62, 0); mouth.rotation.y = Math.PI / 2; mouth.scale.y = 0.85; g.add(mouth);
    var lip = new T.Mesh(new T.TorusGeometry(0.22, 0.025, 10, 40), chrome); lip.position.set(4.1, 0.62, 0); lip.rotation.y = Math.PI / 2; lip.scale.y = 0.85; g.add(lip);
    // cabina: hueco oscuro, parabrisas curvo, piloto con casco abierto y arco de seguridad
    var hole = new T.Mesh(new T.SphereGeometry(1, 32, 16), black); hole.scale.set(0.75, 0.12, 0.34); hole.position.set(-0.35, 1.18, 0); g.add(hole);
    var glass = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.26, 32, 1, true, -Math.PI / 2, Math.PI), new T.MeshPhysicalMaterial({ color: 0xbfd6e0, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.45, side: T.DoubleSide }));
    glass.position.set(0.5, 1.28, 0); glass.rotation.z = -0.35; g.add(glass);
    var helmet = new T.Mesh(new T.SphereGeometry(0.27, 32, 24), new T.MeshPhysicalMaterial({ color: 0xf6f6f6, roughness: 0.25, clearcoat: 1 })); helmet.position.set(-0.35, 1.45, 0); g.add(helmet);
    var visor = new T.Mesh(new T.SphereGeometry(0.275, 32, 12, -0.9, 1.8, 1.2, 0.55), black); visor.position.copy(helmet.position); visor.rotation.y = Math.PI / 2; g.add(visor);
    var hoop = new T.Mesh(new T.TorusGeometry(0.3, 0.035, 10, 32, Math.PI), chrome); hoop.position.set(-0.85, 1.12, 0); hoop.rotation.y = Math.PI / 2; g.add(hoop);
    // motor al aire detrás del piloto, con sus trompetas y los escapes que suben hacia atrás
    var block = new T.Mesh(new T.BoxGeometry(1.2, 0.34, 0.62), alloy); block.position.set(-2.0, 1.08, 0); g.add(block);
    for (var k = 0; k < 4; k++) [1, -1].forEach(function (sd) {
      var tr = new T.Mesh(new T.CylinderGeometry(0.05, 0.07, 0.22, 16, 1, true), chrome); tr.position.set(-1.55 - k * 0.27, 1.34, sd * 0.16); g.add(tr);
      var ex = new T.Mesh(tube([[-1.6 - k * 0.26, 0.95, sd * 0.38], [-2.3 - k * 0.1, 0.98, sd * 0.5], [-3.3, 1.05, sd * 0.46], [-4.1, 1.22, sd * (0.42 - k * 0.045)]], function () { return 0.045; }, { seg: 40, radial: 10 }), chrome); g.add(ex);
    });
    // número en los costados y en el morro
    var num = tex(256, 256, function (c, W) { c.fillStyle = '#f6f6f6'; c.beginPath(); c.arc(W / 2, W / 2, W / 2 - 4, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#111'; c.stroke(); c.fillStyle = '#111'; c.font = '700 140px Inter Tight, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('26', W / 2, W / 2 + 8); });
    var numMat = new T.MeshStandardMaterial({ map: num, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -2 });
    [1, -1].forEach(function (sd) { var d = new T.Mesh(new T.CircleGeometry(0.3, 40), numMat); d.position.set(1.4, 0.74, sd * 0.535); if (sd < 0) d.rotation.y = Math.PI; g.add(d); });
    var dn = new T.Mesh(new T.CircleGeometry(0.2, 40), numMat); dn.position.set(2.9, 1.07, 0); dn.rotation.set(-Math.PI / 2 + 0.12, 0, -Math.PI / 2); g.add(dn);
    // ruedas: neumático redondeado y llanta de radios
    g.userData.wheels = [];
    [[2.75, 0.56, 0.16, 1.15], [-2.35, 0.62, 0.22, 1.2]].forEach(function (q) {
      [1, -1].forEach(function (sd) {
        var wh = new T.Group(), r = q[1];
        var tyre = new T.Mesh(new T.TorusGeometry(r - q[2], q[2], 20, 56), rubber); tyre.scale.z = 1.25; wh.add(tyre);
        var rimR = new T.Mesh(new T.TorusGeometry(r - q[2] * 1.6, 0.03, 8, 48), chrome); wh.add(rimR);
        for (var s = 0; s < 16; s++) { var a = s / 16 * Math.PI * 2, sp = new T.Mesh(new T.CylinderGeometry(0.008, 0.008, r - q[2] * 1.6, 5), chrome); sp.position.set(Math.cos(a) * (r - q[2] * 1.6) / 2, Math.sin(a) * (r - q[2] * 1.6) / 2, (s % 2 ? 0.05 : -0.05)); sp.rotation.z = a - Math.PI / 2; wh.add(sp); }
        var hub = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 0.2, 16), chrome); hub.rotation.x = Math.PI / 2; hub.position.z = sd * 0.06; wh.add(hub);
        var spin = new T.Mesh(new T.BoxGeometry(0.3, 0.04, 0.04), chrome); spin.position.z = sd * 0.16; wh.add(spin);
        wh.position.set(q[0], r, sd * q[3]); g.add(wh); g.userData.wheels.push(wh);
        // brazos de suspensión de la carrocería a la rueda
        [0.1, -0.12].forEach(function (dy) { var arm = new T.Mesh(tube([[q[0] + 0.25, r + dy, sd * 0.3], [q[0], r + dy, sd * (q[3] - 0.08)]], function () { return 0.022; }, { seg: 4, radial: 8 }), black); g.add(arm);
          var arm2 = new T.Mesh(tube([[q[0] - 0.3, r + dy, sd * 0.3], [q[0], r + dy, sd * (q[3] - 0.08)]], function () { return 0.022; }, { seg: 4, radial: 8 }), black); g.add(arm2); });
      });
    });
    // retrovisores
    [1, -1].forEach(function (sd) { var mr = new T.Mesh(new T.SphereGeometry(0.07, 16, 10), chrome); mr.scale.set(0.5, 1, 1.4); mr.position.set(0.55, 1.2, sd * 0.42); g.add(mr); });
    g.position.y = -0.9;
    var w = new T.Group(); w.add(g); w.rotation.set(0.38, -0.55, 0.04); w.userData.wheels = g.userData.wheels; w.userData.size = 9.0;
    return w;
  }

  // --- balón: 12 pentágonos negros y 20 hexágonos blancos, pintados píxel a píxel en una textura grande ---
  function ball() {
    var phi = (1 + Math.sqrt(5)) / 2, C = [];
    [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]]
      .forEach(function (v) { C.push(new T.Vector3(v[0], v[1], v[2]).normalize()); });
    var ico = new T.IcosahedronGeometry(1, 0), pa = ico.attributes.position;
    for (var i = 0; i < pa.count; i += 3) C.push(new T.Vector3().fromBufferAttribute(pa, i).add(new T.Vector3().fromBufferAttribute(pa, i + 1)).add(new T.Vector3().fromBufferAttribute(pa, i + 2)).normalize());
    var cx = C.map(function (c) { return c.x; }), cy = C.map(function (c) { return c.y; }), cz = C.map(function (c) { return c.z; });
    var W = 1536, H = 768;
    var col = document.createElement('canvas'), bump = document.createElement('canvas'); col.width = bump.width = W; col.height = bump.height = H;
    var ci = col.getContext('2d').createImageData(W, H), bi = bump.getContext('2d').createImageData(W, H);
    for (var y = 0; y < H; y++) {
      var th = (y + 0.5) / H * Math.PI, st = Math.sin(th), ct = Math.cos(th);
      for (var x = 0; x < W; x++) {
        var ph = (x + 0.5) / W * Math.PI * 2, dx = -Math.cos(ph) * st, dz = Math.sin(ph) * st;
        var best = -2, second = -2, pent = false;
        for (var j = 0; j < 32; j++) { var d = dx * cx[j] + ct * cy[j] + dz * cz[j]; if (d > best) { second = best; best = d; pent = j < 12; } else if (d > second) second = d; }
        // costura suave: cuanto más cerca del borde entre dos paneles, más oscura y más hundida
        var e = Math.min(1, Math.max(0, (best - second - 0.004) / 0.012)); e = e * e * (3 - 2 * e);
        var face = pent ? 22 : 236, v = Math.round(48 + (face - 48) * e), o = (y * W + x) * 4;
        ci.data[o] = ci.data[o + 1] = ci.data[o + 2] = v; ci.data[o + 3] = 255;
        bi.data[o] = bi.data[o + 1] = bi.data[o + 2] = Math.round(255 * (0.25 + 0.75 * Math.sqrt(e))); bi.data[o + 3] = 255;
      }
    }
    col.getContext('2d').putImageData(ci, 0, 0); bump.getContext('2d').putImageData(bi, 0, 0);
    var map = new T.CanvasTexture(col); map.encoding = T.sRGBEncoding; map.anisotropy = 8;
    var bmap = new T.CanvasTexture(bump); bmap.anisotropy = 8;
    var m = new T.Mesh(new T.SphereGeometry(1.35, 128, 96), new T.MeshPhysicalMaterial({ map: map, bumpMap: bmap, bumpScale: 0.035, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.22 }));
    var g = new T.Group(); g.add(m); g.userData.size = 2.7; return g;
  }

  // --- dragón verde, diseño propio: cuerpo continuo con escamas, cuernos, púas, garras y alas de membrana ---
  function dragon() {
    var g = new T.Group();
    // escamas: una textura de relieve que se repite a lo largo del cuerpo
    var scales = tex(256, 128, function (c, W, Hh) {
      c.fillStyle = '#808080'; c.fillRect(0, 0, W, Hh);
      for (var r = 0; r < 9; r++) for (var q = 0; q < 17; q++) {
        var x = q * 16 + (r % 2) * 8, y = r * 16, gr = c.createRadialGradient(x, y, 1, x, y, 11);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.75, '#9a9a9a'); gr.addColorStop(1, '#303030');
        c.fillStyle = gr; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill();
      }
    });
    scales.wrapS = scales.wrapT = T.RepeatWrapping; scales.encoding = T.LinearEncoding;
    var skin = new T.MeshPhysicalMaterial({ color: 0x3c8d50, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, bumpMap: scales, bumpScale: 0.025, vertexColors: true });
    var dark = new T.MeshStandardMaterial({ color: 0x1f4f2e, roughness: 0.55 });
    var horn = new T.MeshPhysicalMaterial({ color: 0xe8e1cc, roughness: 0.35, clearcoat: 0.5 });
    var memb = new T.MeshStandardMaterial({ color: 0x2e7444, roughness: 0.7, side: T.DoubleSide, transparent: true, opacity: 0.93 });
    // vientre más claro: tiñe los vértices que miran hacia abajo
    function belly(geo) {
      var n = geo.attributes.normal, c = new Float32Array(n.count * 3), lo = new T.Color(0xc6e6a2), hi = new T.Color(0xffffff), tmp = new T.Color();
      for (var i = 0; i < n.count; i++) { var f = Math.max(0, -n.getY(i) - 0.2) / 0.8; tmp.copy(hi).lerp(lo, Math.min(1, f)); c[i * 3] = tmp.r; c[i * 3 + 1] = tmp.g; c[i * 3 + 2] = tmp.b; }
      geo.setAttribute('color', new T.BufferAttribute(c, 3)); return geo;
    }
    var spine = [[-4.7, -0.55, -0.9], [-4.0, -0.2, -0.5], [-3.1, 0.15, 0.1], [-2.1, 0.38, 0.15], [-1.0, 0.5, 0], [0.1, 0.55, 0], [0.9, 0.62, 0], [1.45, 0.95, 0], [1.8, 1.5, 0], [2.1, 1.95, 0], [2.55, 2.08, 0], [3.05, 1.98, 0], [3.5, 1.86, 0]];
    var R = ramp([[0, 0.02], [0.1, 0.07], [0.28, 0.22], [0.42, 0.46], [0.52, 0.55], [0.6, 0.5], [0.68, 0.3], [0.76, 0.2], [0.83, 0.27], [0.88, 0.27], [0.95, 0.16], [1, 0.05]]);
    var bodyGeo = belly(tube(spine, R, { seg: 180, radial: 28, rep: 14 }));
    g.add(new T.Mesh(bodyGeo, skin));
    var curve = bodyGeo.userData.curve;
    // mandíbula inferior, un poco abierta
    g.add(new T.Mesh(belly(tube([[2.55, 1.86, 0], [2.95, 1.76, 0], [3.38, 1.66, 0]], ramp([[0, 0.17], [1, 0.05]]), { seg: 24, radial: 16, fz: 1.2 })), skin));
    // ojos y cuernos
    [1, -1].forEach(function (sd) {
      var eye = new T.Mesh(new T.SphereGeometry(0.06, 16, 12), new T.MeshStandardMaterial({ color: 0xffd84a, emissive: 0xffb800, emissiveIntensity: 1.2, roughness: 0.2 })); eye.position.set(2.85, 2.1, sd * 0.19); g.add(eye);
      g.add(new T.Mesh(tube([[2.55, 2.2, sd * 0.14], [2.25, 2.5, sd * 0.24], [1.85, 2.62, sd * 0.32], [1.55, 2.55, sd * 0.36]], ramp([[0, 0.07], [1, 0.004]]), { seg: 30, radial: 12 }), horn));
      g.add(new T.Mesh(tube([[2.4, 2.05, sd * 0.22], [2.15, 2.15, sd * 0.36], [1.95, 2.1, sd * 0.44]], ramp([[0, 0.04], [1, 0.003]]), { seg: 16, radial: 10 }), horn));
    });
    // púas a lo largo del lomo, más grandes donde el cuerpo es más ancho
    var P = new T.Vector3();
    for (var k = 0; k < 22; k++) {
      var t = 0.12 + k * 0.034; curve.getPointAt(t, P); var r = R(t);
      var sp = new T.Mesh(new T.ConeGeometry(r * 0.32 + 0.02, r * 0.75 + 0.06, 10), dark);
      sp.position.set(P.x, P.y + r * 0.82, P.z); sp.rotation.z = 0.5; g.add(sp);
    }
    // patas: muslo, pierna y pie con tres garras
    [[0.85, 0.42, 0.34, [[0.85, 0.42], [1.15, -0.05], [1.0, -0.55], [1.2, -0.68]]], [-1.15, 0.38, 0.42, [[-1.15, 0.38], [-1.6, -0.08], [-1.25, -0.5], [-1.0, -0.66]]]].forEach(function (L) {
      [1, -1].forEach(function (sd) {
        var pts = L[3].map(function (p, i) { return [p[0], p[1], sd * (L[2] + i * 0.05)]; });
        g.add(new T.Mesh(belly(tube(pts, ramp([[0, 0.24], [0.4, 0.13], [0.85, 0.09], [1, 0.07]]), { seg: 40, radial: 16 })), skin));
        var f = pts[pts.length - 1];
        [-0.08, 0, 0.08].forEach(function (dz) { var cl = new T.Mesh(new T.ConeGeometry(0.035, 0.17, 8), horn); cl.position.set(f[0] + 0.12, f[1] - 0.04, f[2] + dz); cl.rotation.z = -Math.PI / 2 - 0.4; g.add(cl); });
      });
    });
    // alas: huesos y una membrana tendida entre ellos; el pivote está en el hombro para batirlas
    g.userData.wings = [];
    [1, -1].forEach(function (sd) {
      var piv = new T.Group(); piv.position.set(0.55, 0.95, sd * 0.28);
      var Z = function (p) { return [p[0], p[1], sd * p[2]]; };
      var sh = [0, 0, 0], el = [-0.5, 0.95, 1.0], wr = [0.1, 1.5, 2.2], t1 = [-1.4, 0.95, 3.7], t2 = [-2.3, 0.3, 3.0], t3 = [-2.6, -0.1, 1.8], body = [-1.8, -0.15, 0.15];
      [[sh, el], [el, wr], [wr, t1], [wr, t2], [wr, t3]].forEach(function (b, i) {
        piv.add(new T.Mesh(tube([Z(b[0]), Z([(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2 + 0.06, (b[0][2] + b[1][2]) / 2]), Z(b[1])], ramp([[0, i < 2 ? 0.07 : 0.045], [1, i < 2 ? 0.05 : 0.012]]), { seg: 16, radial: 10 }), dark));
      });
      // membrana: abanico desde la muñeca, con el borde de salida algo hundido entre dedos
      var tri = [[wr, t1, t2], [wr, t2, t3], [wr, t3, body], [wr, body, el], [el, body, sh]], v = [];
      function mid(a, b, s) { return [(a[0] + b[0]) / 2 + s, (a[1] + b[1]) / 2 + s, (a[2] + b[2]) / 2]; }
      tri.forEach(function (q, i) {
        if (i < 3) { var m = mid(q[1], q[2], 0.25); [[q[0], q[1], m], [q[0], m, q[2]]].forEach(function (tq) { tq.forEach(function (p) { v.push.apply(v, Z(p)); }); }); }
        else q.forEach(function (p) { v.push.apply(v, Z(p)); });
      });
      var mg = new T.BufferGeometry(); mg.setAttribute('position', new T.Float32BufferAttribute(v, 3)); mg.computeVertexNormals();
      piv.add(new T.Mesh(mg, memb));
      g.add(piv); g.userData.wings.push({ p: piv, sd: sd });
    });
    var bb = new T.Box3().setFromObject(g), c = bb.getCenter(new T.Vector3());
    g.children.forEach(function (ch) { ch.position.sub(c); });
    g.rotation.set(0.45, -0.35, 0.05);
    var wrap = new T.Group(); wrap.add(g); wrap.userData.inner = g; wrap.userData.size = 8.6; return wrap;
  }

  // --- claqueta, con datos reales de Luis Carlos ---
  function clapper() {
    var g = new T.Group();
    var board = tex(1024, 700, function (c, W, Hh) {
      // escribe el texto y lo encoge si no cabe en su casilla
      function fit(txt, x, y, size, weight, max) { var s = size; do { c.font = weight + ' ' + s + 'px Inter Tight, Arial'; s -= 4; } while (c.measureText(txt).width > max && s > 20); c.fillText(txt, x, y); }
      c.fillStyle = '#121212'; c.fillRect(0, 0, W, Hh);
      c.strokeStyle = '#d8d8d8'; c.lineWidth = 4;
      [[40, 250, W - 40, 250], [40, 470, W - 40, 470], [W / 2, 250, W / 2, 660]].forEach(function (l) { c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke(); });
      c.fillStyle = '#f2f2f2'; fit(CL.title, 50, 170, 104, 600, W - 100);
      CL.cells.forEach(function (cell, i) {
        var x = i % 2 ? W / 2 + 30 : 60, y = i < 2 ? 330 : 550;
        c.fillStyle = '#8a8a8a'; fit(cell[0], x, y, 44, 600, W / 2 - 90);
        c.fillStyle = '#f2f2f2'; fit(cell[1].replace('{n}', String(window.DATA.projects.length).padStart(2, '0')), x, y + 110, 104, 500, W / 2 - 90);
      });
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
    home: [['car', -0.24, 0.18, 0.31], ['dragon', 0.21, 0.24, 0.25], ['ball', -0.01, -0.02, 0.11], ['clapper', 0.3, -0.06, 0.16]],
    bio: [['ball', 0.41, 0.36, 0.07], ['car', 0.415, -0.12, 0.13]],
    trabajo: [['dragon', 0.27, 0.22, 0.17], ['clapper', 0.07, 0.1, 0.12]],
    contacto: [['dragon', 0.3, 0.3, 0.15], ['ball', 0.3, -0.02, 0.08]]
  };
  var items = (PRESETS[preset] || PRESETS.home).map(function (p) { return { n: p[0], o: MAKE[p[0]](), fx: p[1], fy: p[2], k: p[3] }; });
  canvas.setAttribute('aria-label', U.things + ': ' + items.map(function (it) { return NAMES[it.n]; }).join(', ').replace(/, ([^,]*)$/, U.and + '$1'));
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
