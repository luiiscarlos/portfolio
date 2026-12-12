// Cosas que le gustan a Luis, como objetos 3D sueltos bajo luz de estudio.
// La portada los lleva todos; Bio y Trabajo, dos cada una (data-objs en el contenedor).
// Todos son diseños propios: un Fórmula 1 genérico de finales de los ochenta, un dragón negro y gris de bloques,
// un balón de fútbol, un mando de videojuegos y un portátil con el editor abierto (la claqueta queda apartada). Se arrastran con el ratón o el dedo y giran.
// El .hb de la portada lleva su propia escena. Los demás data-objs (los «spot-» de la portada y los contenedores de
// Bio, Trabajo y Contacto) solo marcan dónde empieza cada objeto: todos van en una capa fija por encima de la página
// y se pueden arrastrar por toda ella.
(function () {
  if (!window.THREE) return;
  var spots = [];
  [].forEach.call(document.querySelectorAll("[data-objs], .hb"), function (el, i) {
    if (el.dataset.objs) spots.push(el);
    else mount(el, i);
  });
  if (spots.length) mount(null, -1, spots);
  function mount(hero, idx, anchors) {
    var fl = !!anchors,
      preset = fl ? "" : hero.dataset.objs || "home";
    var T = THREE;
    var MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;

    var canvas = document.createElement("canvas");
    canvas.className = "objs";
    canvas.setAttribute("role", "img");
    var U = window.DATA.ui,
      NAMES = U.objects,
      CL = U.clapper;
    // aparece con un fundido cuando ya ha pintado el primer fotograma
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 1.2s ease";
    if (fl) {
      canvas.style.cssText +=
        ";position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:40";
      document.body.appendChild(canvas);
    } else hero.appendChild(canvas);

    var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); // a 2× se pintan el doble de píxeles sin que se note en objetos tan pequeños
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    var scene = new T.Scene();
    var camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 22);

    // studio: dark room with three softboxes, used only for reflections
    (function () {
      var env = new T.Scene();
      env.add(
        new T.Mesh(
          new T.SphereGeometry(20, 32, 16),
          new T.MeshBasicMaterial({ color: 0x0c0c0c, side: T.BackSide })
        )
      );
      [
        [-8, 9, 6, 10, 5, 2.4],
        [9, 4, 4, 5, 8, 1.4],
        [0, -2, 12, 14, 3, 0.5],
      ].forEach(function (b) {
        var m = new T.Mesh(
          new T.PlaneGeometry(b[3], b[4]),
          new T.MeshBasicMaterial({ color: new T.Color(b[5], b[5], b[5]), side: T.DoubleSide })
        );
        m.position.set(b[0], b[1], b[2]);
        m.lookAt(0, 0, 0);
        env.add(m);
      });
      var pm = new T.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(env, 0.04).texture;
    })();
    var key = new T.DirectionalLight(0xffffff, 1.6);
    key.position.set(-5, 8, 7);
    scene.add(key);
    var rim = new T.DirectionalLight(0xb9a8ff, 0.8);
    rim.position.set(6, 2, -6);
    scene.add(rim);

    function tex(w, h, draw) {
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d"), w, h);
      var t = new T.CanvasTexture(c);
      t.encoding = T.sRGBEncoding;
      t.anisotropy = 8;
      return t;
    }
    function stripes(ctx, w, h) {
      ctx.fillStyle = "#f2f2f2";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#111";
      for (var x = -h; x < w + h; x += h * 1.6) {
        ctx.beginPath();
        ctx.moveTo(x, h);
        ctx.lineTo(x + h * 0.8, h);
        ctx.lineTo(x + h * 1.6, 0);
        ctx.lineTo(x + h * 0.8, 0);
        ctx.fill();
      }
    }

    // interpola una lista de [t, valor] con curva suave
    function ramp(keys) {
      return function (t) {
        for (var i = 1; i < keys.length; i++)
          if (t <= keys[i][0]) {
            var a = keys[i - 1],
              b = keys[i],
              f = (t - a[0]) / (b[0] - a[0]);
            f = f * f * (3 - 2 * f);
            return a[1] + (b[1] - a[1]) * f;
          }
        return keys[keys.length - 1][1];
      };
    }

    // --- coche: un Fórmula 1 de finales de los ochenta, genérico, sin la librea ni el diseño de ningún coche real ---
    // morro bajo, pontones planos, toma de aire sobre el casco, alerón trasero alto y ruedas lisas anchas
    function car() {
      var g = new T.Group();
      var paint = new T.MeshPhysicalMaterial({
        color: 0xf2f2ef,
        metalness: 0.1,
        roughness: 0.28,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      });
      var accent = new T.MeshPhysicalMaterial({
        color: 0x1c1c1c,
        metalness: 0.2,
        roughness: 0.35,
        clearcoat: 0.8,
      });
      var black = new T.MeshStandardMaterial({ color: 0x080808, roughness: 0.7 });
      var rubber = new T.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.95 });
      var metal = new T.MeshStandardMaterial({ color: 0x4b4b50, metalness: 0.9, roughness: 0.35 }); // llantas oscuras, sin llegar a negro
      // colores al estilo del coche de Senna de 1988: blanco arriba, rojo abajo y el 21; sin logotipos ni patrocinadores
      var red = new T.MeshPhysicalMaterial({
        color: 0xb8000a,
        emissive: 0x1a0000,
        metalness: 0.05,
        roughness: 0.38,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      });
      var trim = new T.MeshPhysicalMaterial({
        color: 0xf2f2ef,
        metalness: 0.1,
        roughness: 0.3,
        clearcoat: 1,
      });
      function ext(pts, depth, bevel, mat, z) {
        var sh = new T.Shape();
        pts.forEach(function (q, i) {
          i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1]);
        });
        var geo = new T.ExtrudeGeometry(sh, {
          depth: depth,
          bevelEnabled: true,
          bevelThickness: bevel,
          bevelSize: bevel,
          bevelSegments: 4,
          curveSegments: 16,
        });
        geo.translate(0, 0, -depth / 2 + (z || 0));
        var m = new T.Mesh(geo, mat);
        g.add(m);
        return m;
      }
      function box(w, h, d, x, y, z, mat, rz) {
        var m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z);
        if (rz) m.rotation.z = rz;
        g.add(m);
        return m;
      }
      // monocasco: el morro acaba redondeado, no en punta
      ext(
        [
          [3.45, 0.3],
          [3.67, 0.33],
          [3.78, 0.41],
          [3.74, 0.5],
          [3.55, 0.56],
          [2.7, 0.65],
          [1.9, 0.76],
          [0.75, 0.92],
          [0.2, 0.98],
          [-0.25, 1.05],
          [-1.5, 1.14],
          [-3.1, 0.9],
          [-3.55, 0.7],
          [-3.55, 0.3],
          [3.45, 0.3],
        ],
        0.62,
        0.1,
        paint
      );
      // toma de aire detrás del piloto, más estrecha que el monocasco vista de frente
      ext(
        [
          [-0.2, 1.0],
          [-0.45, 1.5],
          [-1.0, 1.5],
          [-1.75, 1.13],
          [-1.75, 1.0],
        ],
        0.36,
        0.07,
        paint
      );
      // franja oscura a lo largo del morro y la cubierta
      // morro: solo una banda roja transversal delante de la cabina; más ancha que el monocasco para que asome
      ext(
        [
          [1.3, 0.19],
          [1.3, 0.96],
          [1.72, 0.91],
          [1.72, 0.19],
        ],
        0.84,
        0.03,
        red
      ); // banda roja que cruza el morro de lado a lado, delante de la cabina
      box(0.08, 0.3, 0.3, -0.33, 1.3, 0, black); // boca de la toma de aire
      // pontones planos y anchos, con la boca del radiador delante
      ext(
        [
          [1.05, 0.3],
          [1.05, 0.66],
          [0.75, 0.74],
          [-2.3, 0.74],
          [-3.05, 0.5],
          [-3.05, 0.3],
        ],
        1.9,
        0.08,
        paint
      );
      ext(
        [
          [-1.1, 0.29],
          [-1.1, 0.76],
          [-2.3, 0.76],
          [-3.08, 0.5],
          [-3.08, 0.29],
        ],
        1.95,
        0.08,
        red
      ); // parte de atrás de los pontones, en rojo
      // la cola de la carrocería, también roja, une los dos pontones por detrás: vista desde arriba forma una U
      ext(
        [
          [-2.3, 0.19],
          [-2.3, 1.13],
          [-3.1, 1.0],
          [-3.62, 0.8],
          [-3.66, 0.19],
        ],
        0.84,
        0.03,
        red
      );
      // cubierta del motor: una sola superficie lisa que sube desde los pontones hasta la toma de aire, sin escalones
      function cover(x, z) {
        var hs = x > -2.3 ? 0.85 : Math.max(0.3, 0.85 - (-2.3 - x) * 0.45); // altura de los pontones
        var P = [
            [-0.4, 1.17],
            [-1.5, 1.26],
            [-3.1, 1.02],
          ],
          hc = P[2][1]; // altura del centro (lomo del monocasco)
        for (var i = 1; i < P.length; i++)
          if (x >= P[i][0]) {
            var f = (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]);
            hc = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f;
            break;
          }
        var u = Math.min(1, Math.max(0, (0.85 - Math.abs(z)) / 0.6));
        u = u * u * (3 - 2 * u);
        return hs + (hc - hs) * u;
      }
      (function () {
        var NX = 70,
          NZ = 36,
          pos = [],
          col = [],
          idx = [],
          cW = new T.Color(0xf2f2ef),
          cR = new T.Color(0xb8000a);
        for (var a = 0; a <= NX; a++)
          for (var b = 0; b <= NZ; b++) {
            var x = -0.4 - (a / NX) * 2.7,
              z = -0.85 + (b / NZ) * 1.7,
              c = x < -2.3 || (x < -1.1 && Math.abs(z) > 0.5) ? cR : cW; // rojo: la U de atrás
            pos.push(x, cover(x, z), z);
            col.push(c.r, c.g, c.b);
            if (a < NX && b < NZ) {
              var q = a * (NZ + 1) + b;
              idx.push(q, q + 1, q + NZ + 1, q + 1, q + NZ + 2, q + NZ + 1);
            }
          }
        var geo = new T.BufferGeometry();
        geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
        geo.setAttribute("color", new T.Float32BufferAttribute(col, 3));
        geo.setIndex(idx);
        geo.computeVertexNormals();
        g.add(
          new T.Mesh(
            geo,
            new T.MeshPhysicalMaterial({
              vertexColors: true,
              metalness: 0.1,
              roughness: 0.3,
              clearcoat: 1,
              clearcoatRoughness: 0.05,
              side: T.DoubleSide,
            })
          )
        );
      })();
      [1, -1].forEach(function (sd) {
        box(0.06, 0.3, 0.5, 1.12, 0.5, sd * 0.68, black);
        box(3.0, 0.05, 0.06, -0.8, 0.7, sd * 1.0, trim);
      });
      // parte de abajo del coche en gris oscuro: solo bajo la carrocería, sin asomar por los lados
      var under = new T.MeshStandardMaterial({ color: 0x2b2b2f, roughness: 0.7 });
      box(4.15, 0.04, 1.85, -1.0, 0.17, 0, under);
      box(2.5, 0.04, 0.72, 2.2, 0.17, 0, under);
      // cabina abierta, parabrisas pequeño, casco y retrovisores
      var hole = new T.Mesh(new T.SphereGeometry(1, 28, 12), black);
      hole.scale.set(0.82, 0.12, 0.37);
      hole.position.set(0.2, 0.99, 0); // cabina más amplia g.add(hole);
      // parabrisas pequeño y curvo delante del piloto, ahumado
      var shield = new T.Mesh(
        new T.CylinderGeometry(0.3, 0.3, 0.2, 32, 1, true, Math.PI / 2 - 1.2, 2.4),
        new T.MeshPhysicalMaterial({
          color: 0x1e262c,
          roughness: 0.05,
          transparent: true,
          opacity: 0.6,
          side: T.DoubleSide,
        })
      );
      shield.position.set(0.5, 1.12, 0);
      shield.rotation.z = 0.35;
      g.add(shield);
      var helmet = new T.Mesh(
        new T.SphereGeometry(0.25, 32, 24),
        new T.MeshPhysicalMaterial({ color: 0xf5cf00, roughness: 0.22, clearcoat: 1 })
      );
      helmet.position.set(0.1, 1.2, 0);
      g.add(helmet);
      var visor = new T.Mesh(new T.BoxGeometry(0.1, 0.09, 0.34), black);
      visor.position.set(0.31, 1.22, 0);
      g.add(visor);
      var stripe = new T.Mesh(new T.TorusGeometry(0.252, 0.025, 8, 40, Math.PI), red);
      stripe.position.copy(helmet.position);
      stripe.rotation.y = Math.PI / 2;
      g.add(stripe);
      [1, -1].forEach(function (sd) {
        box(0.04, 0.04, 0.25, 0.6, 1.0, sd * 0.42, accent);
        box(0.06, 0.1, 0.16, 0.6, 1.05, sd * 0.56, accent);
      });
      // alerón delantero de dos planos con derivas
      box(0.75, 0.05, 3.0, 3.6, 0.2, 0, paint);
      box(0.4, 0.04, 2.9, 3.35, 0.3, 0, paint, 0.22); // alerón delantero blanco
      [1, -1].forEach(function (sd) {
        box(0.85, 0.34, 0.04, 3.58, 0.3, sd * 1.5, paint);
      });
      // alerón trasero alto, de dos planos, con derivas grandes
      var rw = box(0.75, 0.07, 1.95, -3.85, 1.72, 0, paint, -0.12);
      box(0.45, 0.06, 1.95, -3.62, 1.5, 0, red, -0.3); // plano de abajo rojo, el de arriba blanco con patrocinador
      box(0.6, 0.05, 1.7, -3.7, 0.55, 0, accent, -0.15);
      [1, -1].forEach(function (sd) {
        box(1.0, 1.35, 0.04, -3.75, 1.2, sd * 0.99, red);
        box(1.0, 0.18, 0.045, -3.75, 1.78, sd * 0.99, red);
        box(1.0, 0.05, 0.05, -3.75, 1.66, sd * 0.99, trim);
      });
      box(0.12, 0.9, 0.08, -3.4, 1.05, 0, accent);
      // número
      var num = tex(256, 256, function (c, W) {
        c.fillStyle = "#111";
        c.font = "italic 800 190px Inter Tight, Arial";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("21", W / 2, W / 2 + 8);
      });
      var numMat = new T.MeshStandardMaterial({
        map: num,
        transparent: true,
        roughness: 0.35,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }); // sin fondo: solo las cifras
      var dn = new T.Mesh(new T.PlaneGeometry(0.55, 0.55), numMat);
      dn.position.set(2.45, 0.73, 0);
      dn.rotation.set(-Math.PI / 2 + 0.15, 0, -Math.PI / 2);
      g.add(dn);
      // «patrocinadores»: tecnologías que usa, escritas en negro como texto, sin sus logotipos
      function decal(txt, w, h, color, x, y, z, ry, rx, rz, parent) {
        var t = tex(512, 128, function (c, W, H) {
          c.fillStyle = color;
          c.textAlign = "center";
          c.textBaseline = "middle";
          var fs = 96;
          do {
            c.font = "italic 800 " + fs + "px Inter Tight, Arial";
            fs -= 4;
          } while (c.measureText(txt).width > W - 16);
          c.fillText(txt, W / 2, H / 2 + 4);
        });
        var m = new T.Mesh(
          new T.PlaneGeometry(w, h),
          new T.MeshStandardMaterial({
            map: t,
            transparent: true,
            roughness: 0.4,
            polygonOffset: true,
            polygonOffsetFactor: -3,
          })
        );
        m.position.set(x, y, z);
        m.rotation.set(rx || 0, ry || 0, rz || 0);
        (parent || g).add(m);
      }
      [1, -1].forEach(function (sd) {
        var ry = sd < 0 ? Math.PI : 0;
        decal(
          "SPRING",
          0.7,
          0.18,
          "#111111",
          -0.78,
          cover(-0.78, 0.55) + 0.012,
          sd * 0.55,
          ry,
          -sd * 0.72
        ); // en la ladera de la cubierta
        decal("REACT", 0.62, 0.16, "#111111", 0.5, 0.52, sd * 1.06, ry); // parte blanca, delante del número
        decal("JAVA", 0.8, 0.22, "#111111", -3.75, 1.15, sd * 1.015, ry); // derivas del alerón trasero
        decal("DOCKER", 0.72, 0.18, "#111111", 3.58, 0.3, sd * 1.525, ry); // derivas del alerón delantero
        decal("ASTRO", 0.95, 0.34, "#111111", -0.95, 1.27, sd * 0.255, ry); // grande, en la toma de aire
        decal("POSTGRESQL", 0.72, 0.13, "#111111", 2.3, 0.5, sd * 0.425, ry); // pequeño, en el costado del morro
        decal("GSAP", 0.42, 0.13, "#111111", -3.75, 0.74, sd * 1.015, ry); // pequeño, bajo JAVA en las derivas
        decal(
          "SANITY",
          0.66,
          0.18,
          "#111111",
          3.62,
          0.228,
          sd * 0.92,
          0,
          -Math.PI / 2,
          Math.PI / 2
        ); // encima del alerón delantero
      });
      decal("KAFKA", 0.44, 0.12, "#111111", 3.08, 0.712, 0, 0, -Math.PI / 2 + 0.12, -Math.PI / 2); // pequeño, en la punta del morro
      decal("TAILWIND", 1.25, 0.24, "#111111", 3.62, 0.228, 0, 0, -Math.PI / 2, Math.PI / 2); // grande, en el centro del alerón delantero
      decal("TYPESCRIPT", 1.7, 0.36, "#111111", 0, 0.037, 0, 0, -Math.PI / 2, Math.PI / 2, rw); // encima del alerón trasero
      [1, -1].forEach(function (sd) {
        var sn = new T.Mesh(new T.PlaneGeometry(0.58, 0.58), numMat);
        sn.position.set(-0.4, 0.52, sd * 1.045);
        if (sd < 0) sn.rotation.y = Math.PI;
        g.add(sn);
      });
      // ruedas lisas: las traseras, solo un poco más grandes y anchas que las delanteras
      g.userData.wheels = [];
      [
        [2.5, 0.6, 0.56, 1.28],
        [-2.6, 0.64, 0.66, 1.32],
      ].forEach(function (q) {
        [1, -1].forEach(function (sd) {
          var wh = new T.Group(),
            r = q[1],
            w = q[2];
          var tyre = new T.Mesh(new T.CylinderGeometry(r, r, w, 56), rubber);
          tyre.rotation.x = Math.PI / 2;
          wh.add(tyre);
          [1, -1].forEach(function (e) {
            var lip = new T.Mesh(new T.TorusGeometry(r - 0.03, 0.04, 10, 56), rubber);
            lip.position.z = (e * w) / 2;
            wh.add(lip);
          });
          var rimM = new T.Mesh(new T.CylinderGeometry(r * 0.62, r * 0.62, w + 0.02, 40), metal);
          rimM.rotation.x = Math.PI / 2;
          wh.add(rimM);
          var dish = new T.Mesh(new T.CylinderGeometry(r * 0.5, r * 0.5, w + 0.04, 40), black);
          dish.rotation.x = Math.PI / 2;
          wh.add(dish);
          for (var s = 0; s < 6; s++) {
            var sp = new T.Mesh(new T.BoxGeometry(r * 0.95, 0.05, 0.04), metal);
            sp.rotation.z = (s / 6) * Math.PI;
            sp.position.z = sd * (w / 2 + 0.03);
            wh.add(sp);
          }
          var nut = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 0.08, 6), metal);
          nut.rotation.x = Math.PI / 2;
          nut.position.z = sd * (w / 2 + 0.06);
          wh.add(nut);
          wh.position.set(q[0], r, sd * q[3]);
          g.add(wh);
          g.userData.wheels.push(wh);
          [0.1, -0.1].forEach(function (dy) {
            var arm = box(
              0.05,
              0.04,
              q[3] - w / 2 - 0.25,
              q[0],
              r + dy,
              sd * (0.3 + (q[3] - w / 2 - 0.25) / 2),
              accent
            );
            arm.rotation.y = dy > 0 ? 0.12 : -0.12;
          });
        });
      });
      // más corto y compacto: la carrocería se encoge a lo largo y las ruedas se acercan, sin deformarse
      var bodyG = new T.Group();
      bodyG.scale.x = 0.82;
      g.children.slice().forEach(function (ch) {
        if (g.userData.wheels.indexOf(ch) >= 0) ch.position.x *= 0.82;
        else bodyG.add(ch);
      });
      g.add(bodyG);
      g.position.y = -0.85;
      var w = new T.Group();
      w.add(g);
      w.rotation.set(0.38, -0.55, 0.04);
      w.userData.wheels = g.userData.wheels;
      w.userData.size = 7.3;
      return w;
    }

    // --- balón: 12 pentágonos negros y 20 hexágonos blancos, pintados píxel a píxel en una textura grande ---
    // limón, como el del favicon: gordo, con las dos puntas, poros más oscuros, brillo, rabito, cáliz y una hoja con su nervio
    function lemon() {
      var pts = [];
      for (var i = 0; i <= 96; i++) {
        var y = -1.3 + (2.6 * i) / 96,
          a = Math.abs(y);
        var body = a < 1.12 ? 0.9 * Math.pow(1 - Math.pow(a / 1.12, 2.4), 0.5) : 0,
          tip = a > 0.95 ? 0.26 * (1 - (a - 0.95) / 0.35) + 0.03 : 0;
        pts.push(new T.Vector2(Math.max(body, tip, i === 0 || i === 96 ? 0 : 0.01), y));
      }
      var geo = new T.LatheGeometry(pts, 128),
        pa = geo.attributes.position,
        v = new T.Vector3(),
        col = [],
        base = new T.Color(0xf2d43a),
        pore = new T.Color(0xddba26),
        end = new T.Color(0xd4ae1c),
        c = new T.Color();
      // poros: hoyuelos pequeños repartidos sin patrón visible, algo más oscuros; las puntas tiran a mostaza
      function hash(x, y) {
        var h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        return h - Math.floor(h);
      }
      for (var k = 0; k < pa.count; k++) {
        v.fromBufferAttribute(pa, k);
        var r = Math.hypot(v.x, v.z),
          ang = Math.atan2(v.z, v.x),
          gy = Math.floor((v.y + 1.3) * 34),
          ga = Math.floor((ang + Math.PI) * 18),
          d = r < 0.05 ? 0 : hash(gy, ga) > 0.72 ? 1 : 0;
        if (r >= 0.05) {
          var f = 1 - 0.006 * d;
          pa.setXYZ(k, v.x * f, v.y, v.z * f);
        }
        c.copy(base).lerp(end, Math.min(1, Math.max(0, (Math.abs(v.y) - 0.7) / 0.5)));
        if (d) c.lerp(pore, 0.8);
        c.convertSRGBToLinear(); // los colores por vértice van en lineal
        col.push(c.r, c.g, c.b);
      }
      geo.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      geo.computeVertexNormals();
      var g = new T.Group();
      g.add(
        new T.Mesh(
          geo,
          new T.MeshPhysicalMaterial({
            vertexColors: true,
            roughness: 0.45,
            clearcoat: 0.35,
            clearcoatRoughness: 0.5,
          })
        )
      );
      // cáliz: una estrellita verde oliva donde nace el rabito
      var calyx = new T.Mesh(
        new T.CylinderGeometry(0.13, 0.16, 0.05, 5),
        new T.MeshStandardMaterial({ color: 0x7a7a2c, roughness: 0.8 })
      );
      calyx.position.y = 1.29;
      g.add(calyx);
      var stem = new T.Mesh(
        new T.CylinderGeometry(0.035, 0.055, 0.2, 10),
        new T.MeshStandardMaterial({ color: 0x5c4a1e, roughness: 0.9 })
      );
      stem.position.y = 1.4;
      stem.rotation.z = -0.2;
      g.add(stem);
      // hoja: silueta con punta, algo curvada, y el nervio central más oscuro
      var ls = new T.Shape();
      ls.moveTo(0, 0);
      ls.quadraticCurveTo(0.48, 0.4, 0, 1);
      ls.quadraticCurveTo(-0.48, 0.4, 0, 0);
      var lg = new T.ShapeGeometry(ls, 16),
        lp = lg.attributes.position;
      for (k = 0; k < lp.count; k++) {
        var lx = lp.getX(k),
          ly = lp.getY(k);
        lp.setZ(k, 0.35 * lx * lx + 0.12 * ly * ly);
      }
      lg.computeVertexNormals();
      var leafG = new T.Group();
      leafG.add(
        new T.Mesh(
          lg,
          new T.MeshStandardMaterial({ color: 0x4fa34a, roughness: 0.55, side: T.DoubleSide })
        )
      );
      var vein = [];
      for (k = 0; k <= 10; k++)
        vein.push(new T.Vector3(0, k / 10, 0.12 * (k / 10) * (k / 10) + 0.006));
      leafG.add(
        new T.Mesh(
          new T.TubeGeometry(new T.CatmullRomCurve3(vein), 16, 0.012, 5, false),
          new T.MeshStandardMaterial({ color: 0x2e7a2c, roughness: 0.6 })
        )
      );
      leafG.scale.setScalar(1.15);
      leafG.position.set(0.03, 1.46, 0);
      leafG.rotation.set(0.35, 0.3, -0.95);
      g.add(leafG);
      g.rotation.z = Math.PI / 2 - 0.7; // en diagonal, como en el favicon
      var w = new T.Group();
      w.add(g);
      w.rotation.set(0.25, 0.15, 0.2);
      w.userData.size = 3.2;
      return w;
    }

    // perfume: frasco de cristal de paredes gruesas con el líquido naranja dorado oscuro, quieto, tapón redondo plateado pegado al frasco
    function perfume() {
      function rounded(w, h, r) {
        var s = new T.Shape(),
          x = -w / 2,
          y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      }
      function slab(w, h, d, r, mat) {
        var geo = new T.ExtrudeGeometry(rounded(w, h, r), {
          depth: d,
          bevelEnabled: true,
          bevelSize: 0.08,
          bevelThickness: 0.08,
          bevelSegments: 4,
          curveSegments: 10,
        });
        geo.translate(0, 0, -d / 2);
        return new T.Mesh(geo, mat);
      }
      var g = new T.Group();
      var glass = new T.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.04,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.2,
        envMapIntensity: 2.5,
        depthWrite: false,
      });
      var juice = new T.MeshStandardMaterial({ color: 0x2a0e01, roughness: 0.25, metalness: 0.3 });
      var silver = new T.MeshStandardMaterial({
        color: 0xeaeaee,
        roughness: 0.26,
        metalness: 0.85,
      });
      // líquido quieto, lleno al 62 %: sin recortes ni balanceo, que cada fotograma costaba mucho.
      // Es más estrecho que el frasco y empieza alto: así se ven las paredes y el fondo de vidrio grueso
      var liquid = slab(1.52, 1.35, 0.52, 0.24, juice);
      liquid.position.y = -0.88 + 1.35 / 2;
      g.add(liquid);
      var bottle = slab(1.8, 2.1, 0.8, 0.3, glass);
      bottle.renderOrder = 2;
      g.add(bottle);
      // tapón: una bola plateada sostenida por dos aros iguales, rectos
      [
        [0.22, 1.19],
        [0.22, 1.3],
      ].forEach(function (r) {
        var ring = new T.Mesh(new T.TorusGeometry(r[0], 0.055, 16, 48), silver);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = r[1];
        g.add(ring);
      });
      var knob = new T.Mesh(new T.SphereGeometry(0.34, 48, 32), silver);
      knob.position.y = 1.65;
      g.add(knob);
      // etiqueta en el frente: «working with you» en el centro, con «you» grande, y «Luis Carlos» abajo
      var lc = document.createElement("canvas");
      lc.width = 512;
      lc.height = 600;
      var lx = lc.getContext("2d"),
        ltex = new T.CanvasTexture(lc);
      ltex.encoding = T.sRGBEncoding;
      ltex.anisotropy = 4;
      function label() {
        lx.clearRect(0, 0, 512, 600);
        lx.fillStyle = "#f3dcae";
        lx.textAlign = "center";
        lx.textBaseline = "alphabetic";
        lx.font = '500 58px "Inter Tight", Arial, sans-serif';
        lx.fillText("working with", 256, 235);
        lx.font = 'italic 500 190px "Cormorant Garamond", Georgia, serif';
        lx.fillText("you", 256, 380);
        lx.font = '600 38px "Inter Tight", Arial, sans-serif';
        lx.fillText("LUIS CARLOS", 256, 560);
        ltex.needsUpdate = true;
      }
      label();
      if (document.fonts) document.fonts.ready.then(label);
      var tag = new T.Mesh(
        new T.PlaneGeometry(1.6, 1.875),
        new T.MeshBasicMaterial({ map: ltex, transparent: true, depthWrite: false })
      );
      tag.position.set(0, 0, 0.49);
      tag.renderOrder = 3;
      g.add(tag);
      g.position.y = -0.3;
      var w = new T.Group();
      w.add(g);
      w.rotation.set(0.12, -0.5, 0.1);
      w.userData.size = 3.2;
      return w;
    }

    // ratón inalámbrico blanco y ergonómico: frontal recto de perfil y redondeado visto desde arriba, lomo alto y lleno hacia atrás, laterales apenas hundidos,
    // dos botones separados por una ranura, rueda en medio y «LC» en el lomo
    function mouse() {
      function clamp(v) {
        return Math.max(0, Math.min(1, v));
      }
      // z va del frontal (-1) a la cola (1); H es la altura del lomo y W la media anchura
      function H(z) {
        var b = 0.32 + 0.24 * Math.sin((clamp((z + 1) / 1.2) * Math.PI) / 2);
        return z > 0.2 ? b * Math.sqrt(Math.max(0, 1 - Math.pow((z - 0.2) / 0.8, 2))) : b;
      }
      function W(z) {
        var r = clamp((z + 0.4) / 0.85),
          b = 0.56 + 0.08 * r * r * (3 - 2 * r); // se ensancha hacia la palma con una curva suave: una rampa recta deja pliegues en la luz
        if (z < -0.6) b *= Math.pow(Math.max(0, 1 - Math.pow((-0.6 - z) / 0.4, 2.2)), 1 / 2.2); // frontal redondeado visto desde arriba (squircle)
        return z > 0.3 ? b * Math.pow(Math.max(0, 1 - Math.pow((z - 0.3) / 0.7, 2.4)), 1 / 2.4) : b; // cola redonda, cerrada poco a poco
      }
      // sección: superelipse con los laterales llenos, sin cintura ni hundido de agarre
      function sec(z, t) {
        // t de 0 (lateral derecho, abajo) a 1 (lateral izquierdo, abajo)
        var a = t * Math.PI,
          c = Math.cos(a),
          s = Math.sin(a),
          ys = Math.pow(Math.abs(s), 0.45); // laterales llenos: suben casi rectos antes de curvarse
        var x = W(z) * Math.sign(c) * Math.pow(Math.abs(c), 0.4);
        return [x, H(z) * ys];
      }
      var NZ = 90,
        NT = 48,
        pos = [],
        idx = [];
      for (var i = 0; i <= NZ; i++)
        for (var j = 0; j <= NT; j++) {
          var z = -1 + (2 * i) / NZ,
            p = sec(z, j / NT);
          pos.push(p[0], p[1], z);
        }
      for (i = 0; i < NZ; i++)
        for (j = 0; j < NT; j++) {
          var a = i * (NT + 1) + j,
            b = a + NT + 1;
          idx.push(a, a + 1, b, a + 1, b + 1, b);
        }
      var shell = new T.BufferGeometry();
      shell.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      shell.setIndex(idx);
      shell.computeVertexNormals();
      var white = new T.MeshStandardMaterial({
        color: 0xf2f2f0,
        roughness: 0.32,
        metalness: 0,
        side: T.DoubleSide,
      });
      var g = new T.Group();
      g.add(new T.Mesh(shell, white));
      // base gris oscura
      var bs = new T.Shape();
      bs.moveTo(W(-1), -1);
      for (i = 1; i <= NZ; i++) {
        z = -1 + (2 * i) / NZ;
        bs.lineTo(W(z), z);
      }
      for (i = NZ; i >= 0; i--) {
        z = -1 + (2 * i) / NZ;
        bs.lineTo(-W(z), z);
      }
      var base = new T.Mesh(
        new T.ShapeGeometry(bs),
        new T.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.8 })
      );
      base.rotation.x = Math.PI / 2;
      base.position.y = 0.001;
      g.add(base);
      // ranuras: la que separa los dos botones (de delante hasta la rueda y de la rueda hasta el final de los botones)
      // y la que cierra los botones por detrás, siguiendo la curva del lomo
      var dark = new T.MeshStandardMaterial({ color: 0x9c9c9c, roughness: 0.6 }),
        ZB = -0.12;
      function groove(points) {
        g.add(
          new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points), 64, 0.007, 6, false), dark)
        );
      }
      var mid1 = [],
        mid2 = [],
        back = [];
      for (i = 0; i <= 20; i++) {
        z = -1 + ((-0.66 + 1) * i) / 20;
        mid1.push(new T.Vector3(0, H(z) + 0.002, z));
      }
      for (i = 0; i <= 20; i++) {
        z = -0.44 + ((ZB + 0.44) * i) / 20;
        mid2.push(new T.Vector3(0, H(z) + 0.002, z));
      }
      for (j = 0; j <= 30; j++) {
        var r = sec(ZB, 0.2 + (0.6 * j) / 30);
        back.push(new T.Vector3(r[0] * 1.004, r[1] + 0.002, ZB));
      }
      groove(mid1);
      groove(mid2);
      groove(back);
      // rueda, medio hundida en su hueco
      var wheel = new T.Mesh(
        new T.CylinderGeometry(0.1, 0.1, 0.075, 28),
        new T.MeshStandardMaterial({ color: 0x8a8a8a, roughness: 0.55 })
      );
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(0, H(-0.55) - 0.045, -0.55);
      g.add(wheel);
      // «LC» en el lomo, inclinado con la pendiente de la superficie
      var cv = document.createElement("canvas");
      cv.width = 256;
      cv.height = 128;
      var cx = cv.getContext("2d");
      cx.fillStyle = "#3a3a3a";
      cx.font = '600 92px "Inter Tight", Arial, sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("LC", 128, 68);
      var tex = new T.CanvasTexture(cv);
      tex.encoding = T.sRGBEncoding;
      tex.anisotropy = 4;
      var ZL = 0.5,
        slope = (H(ZL + 0.01) - H(ZL - 0.01)) / 0.02;
      var lc = new T.Mesh(
        new T.PlaneGeometry(0.34, 0.17),
        new T.MeshStandardMaterial({
          map: tex,
          transparent: true,
          roughness: 0.4,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        })
      );
      lc.position.set(0, H(ZL) + 0.006, ZL);
      lc.rotation.x = -Math.PI / 2 - Math.atan(slope);
      g.add(lc);
      // patines (gliders) de teflón bajo la base: un arco algo mayor que medio círculo bajo la palma,
      // un aro completo alrededor del sensor y un semicírculo relleno delante
      var skate = new T.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.25 });
      function arc(sh, cx, cy, r, a0, a1, back) {
        var n = 40;
        for (var q = 0; q <= n; q++) {
          var an = back ? a1 - ((a1 - a0) * q) / n : a0 + ((a1 - a0) * q) / n;
          var px = cx + r * Math.cos(an),
            py = cy + r * Math.sin(an);
          if (q || !sh.started) {
            if (!sh.started) {
              sh.moveTo(px, py);
              sh.started = true;
            } else sh.lineTo(px, py);
          } else sh.lineTo(px, py);
        }
      }
      function foot(sh) {
        var m = new T.Mesh(
          new T.ExtrudeGeometry(sh, { depth: 0.022, bevelEnabled: false, curveSegments: 24 }),
          skate
        );
        m.rotation.x = Math.PI / 2;
        m.position.y = 0.0;
        g.add(m);
      }
      var D = Math.PI / 180,
        rear = new T.Shape();
      arc(rear, 0, 0.5, 0.38, -12 * D, 192 * D);
      arc(rear, 0, 0.5, 0.31, -12 * D, 192 * D, true);
      foot(rear);
      var ring = new T.Shape();
      ring.absarc(0, -0.05, 0.17, 0, Math.PI * 2, false);
      var hole = new T.Path();
      hole.absarc(0, -0.05, 0.12, 0, Math.PI * 2, true);
      ring.holes.push(hole);
      foot(ring);
      var lens = new T.Mesh(
        new T.CircleGeometry(0.05, 24),
        new T.MeshStandardMaterial({ color: 0x050505, roughness: 0.2, side: T.DoubleSide })
      );
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, -0.002, -0.05);
      g.add(lens);
      var nose = new T.Shape();
      arc(nose, 0, -0.6, 0.3, Math.PI, Math.PI * 2);
      nose.closePath();
      foot(nose);
      // botones laterales en el lado del pulgar (izquierdo), en la zona hundida
      var sideMat = new T.MeshStandardMaterial({ color: 0xd2d2d0, roughness: 0.35 });
      [-0.36, -0.06].forEach(function (zb) {
        var bt = new T.Mesh(new T.SphereGeometry(1, 24, 16), sideMat);
        bt.scale.set(0.03, 0.045, 0.13);
        bt.position.set(-W(zb) * 0.82 - 0.012, H(zb) * 0.62, zb);
        g.add(bt);
      });
      g.scale.z = 1.08; // algo más largo de delante a atrás
      g.position.y = -0.2;
      var w = new T.Group();
      w.add(g);
      w.rotation.set(0.5, 0.6, 0);
      w.userData.size = 2.2;
      return w;
    }

    function ball() {
      var phi = (1 + Math.sqrt(5)) / 2,
        C = [];
      [
        [-1, phi, 0],
        [1, phi, 0],
        [-1, -phi, 0],
        [1, -phi, 0],
        [0, -1, phi],
        [0, 1, phi],
        [0, -1, -phi],
        [0, 1, -phi],
        [phi, 0, -1],
        [phi, 0, 1],
        [-phi, 0, -1],
        [-phi, 0, 1],
      ].forEach(function (v) {
        C.push(new T.Vector3(v[0], v[1], v[2]).normalize());
      });
      var ico = new T.IcosahedronGeometry(1, 0),
        pa = ico.attributes.position;
      for (var i = 0; i < pa.count; i += 3)
        C.push(
          new T.Vector3()
            .fromBufferAttribute(pa, i)
            .add(new T.Vector3().fromBufferAttribute(pa, i + 1))
            .add(new T.Vector3().fromBufferAttribute(pa, i + 2))
            .normalize()
        );
      var cx = C.map(function (c) {
          return c.x;
        }),
        cy = C.map(function (c) {
          return c.y;
        }),
        cz = C.map(function (c) {
          return c.z;
        });
      var W = 1536,
        H = 768;
      var col = document.createElement("canvas"),
        bump = document.createElement("canvas");
      col.width = bump.width = W;
      col.height = bump.height = H;
      var ci = col.getContext("2d").createImageData(W, H),
        bi = bump.getContext("2d").createImageData(W, H);
      for (var y = 0; y < H; y++) {
        var th = ((y + 0.5) / H) * Math.PI,
          st = Math.sin(th),
          ct = Math.cos(th);
        for (var x = 0; x < W; x++) {
          var ph = ((x + 0.5) / W) * Math.PI * 2,
            dx = -Math.cos(ph) * st,
            dz = Math.sin(ph) * st;
          var best = -2,
            second = -2,
            pent = false;
          for (var j = 0; j < 32; j++) {
            var d = dx * cx[j] + ct * cy[j] + dz * cz[j];
            if (d > best) {
              second = best;
              best = d;
              pent = j < 12;
            } else if (d > second) second = d;
          }
          // costura suave: cuanto más cerca del borde entre dos paneles, más oscura y más hundida
          var e = Math.min(1, Math.max(0, (best - second - 0.004) / 0.012));
          e = e * e * (3 - 2 * e);
          var face = pent ? 22 : 236,
            v = Math.round(48 + (face - 48) * e),
            o = (y * W + x) * 4;
          ci.data[o] = ci.data[o + 1] = ci.data[o + 2] = v;
          ci.data[o + 3] = 255;
          bi.data[o] =
            bi.data[o + 1] =
            bi.data[o + 2] =
              Math.round(255 * (0.25 + 0.75 * Math.sqrt(e)));
          bi.data[o + 3] = 255;
        }
      }
      col.getContext("2d").putImageData(ci, 0, 0);
      bump.getContext("2d").putImageData(bi, 0, 0);
      var map = new T.CanvasTexture(col);
      map.encoding = T.sRGBEncoding;
      map.anisotropy = 8;
      var bmap = new T.CanvasTexture(bump);
      bmap.anisotropy = 8;
      var m = new T.Mesh(
        new T.SphereGeometry(1.35, 128, 96),
        new T.MeshPhysicalMaterial({
          map: map,
          bumpMap: bmap,
          bumpScale: 0.035,
          roughness: 0.4,
          clearcoat: 0.6,
          clearcoatRoughness: 0.22,
        })
      );
      var g = new T.Group();
      g.add(m);
      g.userData.size = 2.7;
      return g;
    }

    // --- dragón negro y gris de bloques, diseño propio: cuerpo, patas y alas hechos de cubos pequeños ---
    // las formas se definen con curvas y radios y luego se pasan a una rejilla; solo se pintan los cubos de la superficie
    function dragon() {
      var g = new T.Group(),
        s = 0.14; // bloques algo más grandes
      function hash(x, y, z) {
        var h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
        return h - Math.floor(h);
      }
      function grid() {
        return {
          m: {},
          add: function (x, y, z, c) {
            this.m[x + "," + y + "," + z] = [x, y, z, c];
          },
          has: function (x, y, z) {
            return x + "," + y + "," + z in this.m;
          },
        };
      }
      // rellena esferas a lo largo de una curva; col(t, dy) decide el tono de cada cubo
      function limb(G, pts, rad, col, n) {
        var curve = new T.CatmullRomCurve3(
            pts.map(function (p) {
              return new T.Vector3(p[0], p[1], p[2]);
            })
          ),
          P = new T.Vector3();
        for (var i = 0; i <= n; i++) {
          var t = i / n;
          curve.getPointAt(t, P);
          var r = rad(t),
            R = Math.ceil(r / s);
          var cx = Math.round(P.x / s),
            cy = Math.round(P.y / s),
            cz = Math.round(P.z / s);
          for (var x = -R; x <= R; x++)
            for (var y = -R; y <= R; y++)
              for (var z = -R; z <= R; z++) {
                var X = (cx + x) * s - P.x,
                  Y = (cy + y) * s - P.y,
                  Z = (cz + z) * s - P.z;
                if (X * X + Y * Y + Z * Z <= r * r && !G.has(cx + x, cy + y, cz + z))
                  G.add(cx + x, cy + y, cz + z, col(t, Y / (r || 1), cx + x, cy + y, cz + z));
              }
        }
        return curve;
      }
      // un ala: triángulos de membrana rasterizados en una capa y los huesos encima
      function tri(G, a, b, c, col) {
        var n = 60;
        for (var i = 0; i <= n; i++)
          for (var j = 0; j <= n - i; j++) {
            var u = i / n,
              v = j / n,
              w = 1 - u - v;
            G.add(
              Math.round((a[0] * u + b[0] * v + c[0] * w) / s),
              Math.round((a[1] * u + b[1] * v + c[1] * w) / s),
              Math.round((a[2] * u + b[2] * v + c[2] * w) / s),
              col
            );
          }
      }
      // negro con detalles grises sueltos: algunas escamas, las púas, los huesos de las alas, cuernos y garras
      var C = {
        top: [0.07, 0.07, 0.075],
        mid: [0.12, 0.12, 0.13],
        light: [0.42, 0.42, 0.44],
        belly: [0.1, 0.1, 0.11],
        spike: [0.36, 0.36, 0.38],
        horn: [0.4, 0.4, 0.42],
        claw: [0.5, 0.5, 0.52],
        memb: [0.06, 0.06, 0.065],
        membL: [0.06, 0.06, 0.065],
        bone: [0.26, 0.26, 0.28],
      };
      function skin(t, dy, x, y, z) {
        if (dy < -0.35) return C.belly;
        var h = hash(x, y, z);
        return dy > 0.55 ? C.top : h < 0.06 ? C.light : h > 0.85 ? C.top : C.mid; // solo unas pocas escamas grises
      }
      // cuerpo: cola larga, tronco, cuello y cabeza
      var B = grid();
      var spine = [
        [-4.7, 0.12, 0],
        [-4.0, 0.2, 0],
        [-3.1, 0.3, 0],
        [-2.1, 0.42, 0],
        [-1.0, 0.5, 0],
        [0.1, 0.55, 0],
        [0.9, 0.62, 0],
        [1.45, 0.8, 0],
        [1.85, 1.05, 0],
        [2.2, 1.22, 0],
        [2.55, 1.28, 0],
        [3.05, 1.18, 0],
        [3.5, 1.06, 0],
      ]; // cuello casi recto: la cabeza poco más alta que el lomo
      var R = ramp([
        [0, 0.06],
        [0.1, 0.09],
        [0.28, 0.22],
        [0.42, 0.46],
        [0.52, 0.55],
        [0.6, 0.5],
        [0.68, 0.3],
        [0.76, 0.2],
        [0.83, 0.28],
        [0.88, 0.28],
        [0.95, 0.18],
        [1, 0.08],
      ]);
      // el vientre del cuerpo, negro como el lomo
      function torso(t, dy, x, y, z) {
        return dy < -0.35 ? C.top : skin(t, dy, x, y, z);
      }
      var body = limb(B, spine, R, torso, 260);
      limb(
        B,
        [
          [2.55, 1.05, 0],
          [2.95, 0.94, 0],
          [3.35, 0.86, 0],
        ],
        ramp([
          [0, 0.17],
          [1, 0.07],
        ]),
        function (t, dy) {
          return dy < 0 ? C.top : C.mid;
        },
        30
      ); // mandíbula
      // patas cortas con garras pequeñas
      [
        [
          [0.85, 0.42],
          [0.9, 0.08],
          [0.93, -0.26],
          [1.02, -0.36],
        ],
        [
          [-1.15, 0.38],
          [-1.22, 0.04],
          [-1.18, -0.27],
          [-1.08, -0.36],
        ],
      ].forEach(function (L) {
        [1, -1].forEach(function (sd) {
          var pts = L.map(function (p, i) {
              return [p[0], p[1], sd * 0.38];
            }),
            f = pts[pts.length - 1];
          limb(
            B,
            pts,
            ramp([
              [0, 0.24],
              [0.4, 0.14],
              [0.85, 0.1],
              [1, 0.09],
            ]),
            skin,
            50
          );
          [-1, 0, 1].forEach(function (k) {
            for (var i = 0; i < 2; i++)
              B.add(
                Math.round((f[0] + 0.04) / s) + i,
                Math.round((f[1] - 0.06) / s),
                Math.round(f[2] / s) + k * 1,
                C.claw
              );
          });
        });
      });
      // púas del lomo: columnas de cubos sobre la línea de la espalda, más altas en el tronco
      var P = new T.Vector3();
      for (var k = 0; k < 26; k++) {
        var t = 0.1 + k * 0.03;
        body.getPointAt(t, P);
        var r = R(t),
          hgt = Math.max(1, Math.round(r * 5));
        var x0 = Math.round(P.x / s),
          y0 = Math.round((P.y + r) / s),
          z0 = Math.round(P.z / s);
        for (var i = 0; i < hgt; i++) B.add(x0 - Math.round(i * 0.5), y0 + i, z0, C.spike);
      }
      // cuernos pequeños hacia arriba
      [1, -1].forEach(function (sd) {
        for (var i = 0; i < 3; i++)
          B.add(Math.round(2.5 / s), Math.round(1.4 / s) + i, Math.round((sd * 0.15) / s), C.horn); // cortos y hacia arriba
      });
      function mesh(G, shine) {
        var keys = Object.keys(G.m),
          cells = [];
        keys.forEach(function (k) {
          var c = G.m[k],
            x = c[0],
            y = c[1],
            z = c[2];
          if (!(
            G.has(x + 1, y, z) &&
            G.has(x - 1, y, z) &&
            G.has(x, y + 1, z) &&
            G.has(x, y - 1, z) &&
            G.has(x, y, z + 1) &&
            G.has(x, y, z - 1)
          ))
            cells.push(c);
        });
        var im = new T.InstancedMesh(
          new T.BoxGeometry(s * 0.96, s * 0.96, s * 0.96),
          new T.MeshStandardMaterial({ roughness: shine, metalness: 0.15 }),
          cells.length
        );
        var o = new T.Object3D(),
          col = new T.Color();
        cells.forEach(function (c, i) {
          o.position.set(c[0] * s, c[1] * s, c[2] * s);
          o.updateMatrix();
          im.setMatrixAt(i, o.matrix);
          col.setRGB(c[3][0], c[3][1], c[3][2]).convertSRGBToLinear();
          im.setColorAt(i, col);
        });
        return im;
      }
      g.add(mesh(B, 0.35));
      var eyeMat = new T.MeshStandardMaterial({
        color: 0x5a1f9e,
        emissive: 0x3a0f70,
        emissiveIntensity: 1.2,
        roughness: 0.4,
      });
      [1, -1].forEach(function (sd) {
        var ex = Math.round(2.85 / s),
          ey = Math.round(1.3 / s),
          ez = 0;
        while (B.has(ex, ey, ez + sd)) ez += sd; // el cubo de piel más exterior a esa altura
        var eye = new T.Mesh(new T.BoxGeometry(s * 0.98, s * 0.98, s * 0.3), eyeMat);
        eye.position.set(ex * s, ey * s, (ez + sd * 0.62) * s);
        g.add(eye);
      });
      // alas: pivote en el hombro; membrana en dos tonos y huesos más oscuros
      g.userData.wings = [];
      [1, -1].forEach(function (sd) {
        var W = grid(),
          Z = function (p) {
            return [p[0], p[1], sd * p[2]];
          };
        var sh = [0, 0, 0.1],
          el = [-0.5, 0.95, 1.0],
          wr = [0.1, 1.5, 2.2],
          t1 = [-1.4, 0.95, 3.7],
          t2 = [-2.3, 0.3, 3.0],
          t3 = [-2.6, -0.1, 1.8],
          bd = [-1.8, -0.15, 0.3];
        [
          [wr, t1, t2],
          [wr, t2, t3],
          [wr, t3, bd],
          [wr, bd, el],
          [el, bd, sh],
        ].forEach(function (q, i) {
          tri(W, Z(q[0]), Z(q[1]), Z(q[2]), C.memb);
        });
        [
          [sh, el],
          [el, wr],
          [wr, t1],
          [wr, t2],
          [wr, t3],
        ].forEach(function (b) {
          for (var i = 0; i <= 40; i++) {
            var u = i / 40,
              p = Z([
                b[0][0] + (b[1][0] - b[0][0]) * u,
                b[0][1] + (b[1][1] - b[0][1]) * u,
                b[0][2] + (b[1][2] - b[0][2]) * u,
              ]);
            W.add(Math.round(p[0] / s), Math.round(p[1] / s) + 1, Math.round(p[2] / s), C.bone);
          }
        });
        var piv = new T.Group();
        piv.position.set(0.55, 0.95, sd * 0.28);
        piv.add(mesh(W, 0.7));
        g.add(piv);
        g.userData.wings.push({ p: piv, sd: sd });
      });
      var bb = new T.Box3().setFromObject(g),
        c = bb.getCenter(new T.Vector3());
      g.children.forEach(function (ch) {
        ch.position.sub(c);
      });
      g.rotation.set(0.45, -0.35, 0.05);
      var wrap = new T.Group();
      wrap.add(g);
      wrap.userData.inner = g;
      wrap.userData.size = 8.6;
      return wrap;
    }

    // --- claqueta, con datos reales de Luis Carlos ---
    // Apartada: ya no sale en ninguna página (la sustituye el mando). Se recupera añadiendo 'clapper' a PRESETS.
    function clapper() {
      var g = new T.Group();
      var board = tex(1024, 700, function (c, W, Hh) {
        // escribe el texto y lo encoge si no cabe en su casilla
        function fit(txt, x, y, size, weight, max) {
          var s = size;
          do {
            c.font = weight + " " + s + "px Inter Tight, Arial";
            s -= 4;
          } while (c.measureText(txt).width > max && s > 20);
          c.fillText(txt, x, y);
        }
        c.fillStyle = "#121212";
        c.fillRect(0, 0, W, Hh);
        c.strokeStyle = "#d8d8d8";
        c.lineWidth = 4;
        [
          [40, 250, W - 40, 250],
          [40, 470, W - 40, 470],
          [W / 2, 250, W / 2, 660],
        ].forEach(function (l) {
          c.beginPath();
          c.moveTo(l[0], l[1]);
          c.lineTo(l[2], l[3]);
          c.stroke();
        });
        c.fillStyle = "#f2f2f2";
        fit(CL.title, 50, 170, 104, 600, W - 100);
        CL.cells.forEach(function (cell, i) {
          var x = i % 2 ? W / 2 + 30 : 60,
            y = i < 2 ? 330 : 550;
          c.fillStyle = "#8a8a8a";
          fit(cell[0], x, y, 44, 600, W / 2 - 90);
          c.fillStyle = "#f2f2f2";
          fit(
            cell[1].replace("{n}", String(window.DATA.projects.length).padStart(2, "0")),
            x,
            y + 110,
            104,
            500,
            W / 2 - 90
          );
        });
      });
      var st = tex(1024, 128, stripes);
      var dark = new T.MeshPhysicalMaterial({ color: 0x141414, roughness: 0.35, clearcoat: 0.8 });
      var slate = new T.Mesh(new T.BoxGeometry(3.2, 2.2, 0.12), [
        dark,
        dark,
        dark,
        dark,
        new T.MeshStandardMaterial({ map: board, roughness: 0.5 }),
        dark,
      ]);
      g.add(slate);
      var stickMat = [
        dark,
        dark,
        new T.MeshStandardMaterial({ map: st, roughness: 0.4 }),
        dark,
        new T.MeshStandardMaterial({ map: st, roughness: 0.4 }),
        dark,
      ];
      var low = new T.Mesh(new T.BoxGeometry(3.2, 0.36, 0.16), stickMat);
      low.position.set(0, 1.28, 0);
      g.add(low);
      var hinge = new T.Group();
      hinge.position.set(-1.6, 1.48, 0);
      g.add(hinge);
      var top = new T.Mesh(new T.BoxGeometry(3.2, 0.36, 0.16), stickMat);
      top.position.set(1.6, 0.2, 0);
      hinge.add(top);
      var pin = new T.Mesh(
        new T.CylinderGeometry(0.09, 0.09, 0.3, 20),
        new T.MeshStandardMaterial({ color: 0xcccccc, metalness: 1, roughness: 0.2 })
      );
      pin.rotation.x = Math.PI / 2;
      pin.position.set(-1.48, 1.48, 0);
      g.add(pin);
      g.userData.hinge = hinge;
      g.rotation.set(-0.08, -0.35, 0.05);
      g.userData.size = 3.6;
      return g;
    }

    // --- mando de videojuegos negro, diseño propio: no copia el de ninguna consola (sin letras ni símbolos en los botones) ---
    function pad() {
      var g = new T.Group();
      var shell = new T.MeshStandardMaterial({ color: 0x08080a, roughness: 0.78, metalness: 0 }); // mate: la luz lila de contra no lo tiñe
      var dark = new T.MeshPhysicalMaterial({ color: 0x34343a, roughness: 0.45, clearcoat: 0.4 });
      var violet = new T.MeshPhysicalMaterial({ color: 0x5a2db8, roughness: 0.35, clearcoat: 0.8 });
      var red = new T.MeshPhysicalMaterial({ color: 0xb8000a, roughness: 0.35, clearcoat: 0.8 });
      // cuerpo: silueta de mando moderno (hombros anchos y empuñaduras largas), cara casi plana y bordes muy redondeados
      var R = [
        // mitad derecha, de arriba en el centro hasta abajo en el centro: [c1, c2, fin] de cada curva
        [
          [0.6, 0.98],
          [1.2, 1.08],
          [1.6, 1.05],
        ],
        [
          [2.05, 1.02],
          [2.3, 0.7],
          [2.35, 0.2],
        ],
        [
          [2.42, -0.4],
          [2.55, -1.2],
          [2.4, -1.65],
        ],
        [
          [2.25, -2.05],
          [1.75, -2.1],
          [1.6, -1.75],
        ],
        [
          [1.45, -1.4],
          [1.35, -0.85],
          [0.95, -0.62],
        ],
        [
          [0.7, -0.5],
          [0.3, -0.5],
          [0, -0.5],
        ],
      ];
      function outline(sc, dy) {
        var sh = new T.Shape(),
          P = function (q, m) {
            var y = q[1] < -0.5 ? -0.5 + (q[1] + 0.5) * 0.72 : q[1];
            return [q[0] * m * sc, y * sc + dy];
          },
          prev = [0, 0.98];
        var a = P(prev, 1);
        sh.moveTo(a[0], a[1]);
        R.forEach(function (c) {
          var c1 = P(c[0], 1),
            c2 = P(c[1], 1),
            e = P(c[2], 1);
          sh.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]);
        });
        for (var k = R.length - 1; k >= 0; k--) {
          var st = k ? R[k - 1][2] : [0, 0.98],
            c = R[k],
            c2 = P(c[1], -1),
            c1 = P(c[0], -1),
            e = P(st, -1);
          sh.bezierCurveTo(c2[0], c2[1], c1[0], c1[1], e[0], e[1]);
        }
        return sh;
      }
      // se extruye la silueta, se subdivide en triángulos pequeños y se deforma: cara algo abombada,
      // empuñaduras mucho más gruesas, redondas y echadas hacia atrás al bajar
      function sstep(a, b, v) {
        var t = Math.min(1, Math.max(0, (v - a) / (b - a)));
        return t * t * (3 - 2 * t);
      }
      var Zf = 0.49;
      function D(x, y, z) {
        var grip = sstep(-0.25, -1.2, y) * sstep(0.85, 1.55, Math.abs(x));
        var zz = z * (1 + 0.25 * grip) - 0.1 * grip; // empuñaduras poco más gruesas que el cuerpo: tumbado, el mando queda bajo
        return zz;
      }
      function F(x, y) {
        return D(x, y, Zf);
      }
      function smoothBody(geo, maxLen) {
        var a = Array.prototype.slice.call(geo.attributes.position.array),
          tris = [];
        for (var k = 0; k < a.length; k += 9) tris.push(a.slice(k, k + 9));
        var out = [],
          d2 = maxLen * maxLen,
          guard = 0;
        while (tris.length) {
          if (++guard > 3000000) {
            out = out.concat(tris);
            break;
          }
          var t = tris.pop(),
            e = [
              [0, 3],
              [3, 6],
              [6, 0],
            ],
            best = -1,
            bl = d2;
          e.forEach(function (q, n) {
            var dx = t[q[0]] - t[q[1]],
              dy = t[q[0] + 1] - t[q[1] + 1],
              dz = t[q[0] + 2] - t[q[1] + 2],
              l = dx * dx + dy * dy + dz * dz;
            if (l > bl) {
              bl = l;
              best = n;
            }
          });
          if (best < 0) {
            out.push(t);
            continue;
          }
          var A = e[best][0],
            B = e[best][1],
            C = 9 - A - B - 0,
            m = [(t[A] + t[B]) / 2, (t[A + 1] + t[B + 1]) / 2, (t[A + 2] + t[B + 2]) / 2];
          C = [0, 3, 6].filter(function (v) {
            return v !== A && v !== B;
          })[0];
          var P = function (o) {
            return [t[o], t[o + 1], t[o + 2]];
          };
          tris.push([].concat(P(A), m, P(C)), [].concat(m, P(B), P(C)));
        }
        var map = {},
          pos = [],
          idx = [];
        out.forEach(function (t) {
          for (var o = 0; o < 9; o += 3) {
            var key =
              Math.round(t[o] * 1e4) +
              "," +
              Math.round(t[o + 1] * 1e4) +
              "," +
              Math.round(t[o + 2] * 1e4);
            if (!(key in map)) {
              map[key] = pos.length / 3;
              pos.push(t[o], t[o + 1], D(t[o], t[o + 1], t[o + 2]));
            }
            idx.push(map[key]);
          }
        });
        var g2 = new T.BufferGeometry();
        g2.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
        g2.setIndex(idx);
        g2.computeVertexNormals();
        return g2;
      }
      var raw = new T.ExtrudeGeometry(outline(1, 0), {
        depth: 0.5,
        bevelEnabled: true,
        bevelThickness: 0.24,
        bevelSize: 0.2,
        bevelSegments: 10,
        curveSegments: 40,
      });
      raw.translate(0, 0, -0.25);
      g.add(new T.Mesh(smoothBody(raw, 0.14), shell));
      function cyl(r, h, x, y, dz, mat, seg) {
        var m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg || 48), mat);
        m.rotation.x = Math.PI / 2;
        m.position.set(x, y, F(x, y) + dz);
        g.add(m);
        return m;
      }
      // panel táctil arriba, con una línea de luz debajo
      var tp = new T.Mesh(
        new T.BoxGeometry(1.1, 0.52, 0.05),
        new T.MeshPhysicalMaterial({ color: 0x141417, roughness: 0.5, clearcoat: 0.3 })
      );
      tp.position.set(0, 0.56, F(0, 0.56) + 0.01);
      g.add(tp);
      var bar = new T.Mesh(
        new T.BoxGeometry(0.44, 0.028, 0.02),
        new T.MeshStandardMaterial({ color: 0xa64dff, emissive: 0xa64dff, emissiveIntensity: 1.5 })
      );
      bar.position.set(0, 0.22, F(0, 0.22) + 0.01);
      g.add(bar);
      [-0.74, 0.74].forEach(function (x) {
        cyl(0.05, 0.08, x, 0.66, 0.0, dark, 16);
      }); // botones de menú a los lados del panel
      // cruceta
      var dx = -1.5,
        dy = 0.3,
        dzz = F(dx, dy);
      cyl(
        0.33,
        0.04,
        dx,
        dy,
        0.01,
        new T.MeshStandardMaterial({ color: 0x1d1d21, roughness: 0.6 }),
        40
      ); // asoma entera sobre la cara
      [
        [0.52, 0.17],
        [0.17, 0.52],
      ].forEach(function (d) {
        var b = new T.Mesh(new T.BoxGeometry(d[0], d[1], 0.08), dark);
        b.position.set(dx, dy, dzz + 0.06);
        g.add(b);
      });
      // cuatro botones: dos oscuros, uno morado y uno rojo
      [
        [0, 0.29, dark],
        [0.29, 0, red],
        [0, -0.29, dark],
        [-0.29, 0, violet],
      ].forEach(function (b) {
        cyl(0.12, 0.1, 1.5 + b[0], 0.3 + b[1], 0.02, b[2]);
      });
      // palancas simétricas abajo, con base hundida y capuchón que se inclina
      g.userData.sticks = [];
      [-0.78, 0.78].forEach(function (x) {
        cyl(0.3, 0.04, x, -0.1, 0.0, dark, 48);
        var st = new T.Group();
        st.position.set(x, -0.1, F(x, -0.1));
        var stem = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 0.16, 16), dark);
        stem.rotation.x = Math.PI / 2;
        stem.position.z = 0.08;
        st.add(stem);
        var cap = new T.Mesh(new T.CylinderGeometry(0.24, 0.22, 0.09, 40), dark);
        cap.rotation.x = Math.PI / 2;
        cap.position.z = 0.2;
        st.add(cap);
        var ring = new T.Mesh(new T.TorusGeometry(0.2, 0.022, 10, 40), violet);
        ring.position.z = 0.25;
        st.add(ring);
        g.add(st);
        g.userData.sticks.push(st);
      });
      // botón central con sus iniciales, entre las palancas
      var lc = tex(256, 256, function (c, W) {
        c.fillStyle = "#1b1b1e";
        c.fillRect(0, 0, W, W);
        c.fillStyle = "#f2f2ef";
        c.font = "700 110px Inter Tight, Arial";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("LC", W / 2, W / 2 + 6);
      });
      cyl(0.14, 0.05, 0, -0.2, 0.0, dark, 48);
      var home = new T.Mesh(
        new T.CircleGeometry(0.14, 40),
        new T.MeshStandardMaterial({
          map: lc,
          roughness: 0.4,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        })
      );
      home.position.set(0, -0.2, F(0, -0.2) + 0.026);
      g.add(home);
      // gatillos y botones de hombro en el borde de arriba
      [-1, 1].forEach(function (sd) {
        var bump = new T.Mesh(new T.BoxGeometry(0.85, 0.12, 0.4), dark);
        bump.position.set(sd * 1.55, 1.2, 0.02);
        bump.rotation.z = sd * -0.12;
        g.add(bump);
        var trig = new T.Mesh(new T.BoxGeometry(0.7, 0.2, 0.34), dark);
        trig.position.set(sd * 1.55, 1.2, -0.36);
        trig.rotation.z = sd * -0.12;
        g.add(trig);
      });
      var w = new T.Group();
      w.add(g);
      w.rotation.set(-0.38, -0.3, 0.08);
      w.userData.size = 5.0;
      w.userData.sticks = g.userData.sticks;
      return w;
    }

    // --- portátil abierto con el editor: el código se va escribiendo solo y el cursor parpadea ---
    function laptop() {
      var g = new T.Group();
      var shell = new T.MeshPhysicalMaterial({
        color: 0x2a2a2e,
        metalness: 0.7,
        roughness: 0.35,
        clearcoat: 0.4,
      });
      var dark = new T.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.6 });
      // datos reales: tecnologías de sus proyectos, Murcia, desde 2021 y disponible para freelance
      var CODE = [
        [["c", "// luis.ts"]],
        [
          ["k", "export const "],
          ["v", "luis"],
          ["p", " = {"],
        ],
        [
          ["p", "  from: "],
          ["s", "'Murcia'"],
          ["p", ","],
        ],
        [
          ["p", "  since: "],
          ["n", "2021"],
          ["p", ","],
        ],
        [
          ["p", "  stack: ["],
          ["s", "'Java'"],
          ["p", ", "],
          ["s", "'Spring'"],
          ["p", ","],
        ],
        [
          ["p", "    "],
          ["s", "'TypeScript'"],
          ["p", ", "],
          ["s", "'React'"],
          ["p", "],"],
        ],
        [
          ["p", "  freelance: "],
          ["k", "true"],
          ["p", ","],
        ],
        [["p", "};"]],
      ];
      var COL = {
        c: "#6b6b78",
        k: "#b48cff",
        v: "#f2f2f2",
        p: "#d6d6dc",
        s: "#ffb36b",
        n: "#7fd4ff",
      };
      var total = CODE.reduce(function (a, l) {
        return (
          a +
          l.reduce(function (b, t) {
            return b + t[1].length;
          }, 0) +
          1
        );
      }, 0);
      var cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 640;
      var cx = cv.getContext("2d"),
        screenTex = new T.CanvasTexture(cv);
      screenTex.encoding = T.sRGBEncoding;
      screenTex.anisotropy = 8;
      function draw(chars, cursorOn) {
        cx.fillStyle = "#121216";
        cx.fillRect(0, 0, 1024, 640);
        cx.fillStyle = "#1b1b21";
        cx.fillRect(0, 0, 1024, 52);
        cx.fillRect(0, 52, 64, 588);
        ["#ff5f57", "#febc2e", "#28c840"].forEach(function (c, i) {
          cx.fillStyle = c;
          cx.beginPath();
          cx.arc(30 + i * 28, 26, 9, 0, 7);
          cx.fill();
        });
        cx.fillStyle = "#121216";
        cx.fillRect(130, 10, 170, 42);
        cx.fillStyle = "#d6d6dc";
        cx.font = "500 22px Inter Tight, Arial";
        cx.fillText("luis.ts", 160, 39);
        cx.font = "30px JetBrains Mono, Consolas, monospace";
        var left = chars,
          y = 110,
          cw = cx.measureText("M").width,
          endX = 90,
          endY = 110;
        CODE.forEach(function (line, i) {
          cx.fillStyle = "#4a4a55";
          cx.fillText(String(i + 1), 18, y);
          var x = 90;
          line.forEach(function (tk) {
            if (left <= 0) return;
            var txt = tk[1].slice(0, left);
            left -= txt.length;
            cx.fillStyle = COL[tk[0]];
            cx.fillText(txt, x, y);
            x += txt.length * cw;
            endX = x;
            endY = y;
          });
          left -= 1;
          y += 62;
        });
        if (cursorOn) {
          cx.fillStyle = "#b48cff";
          cx.fillRect(endX + 2, endY - 28, 4, 36);
        }
        screenTex.needsUpdate = true;
      }
      draw(0, true);
      // base con teclado y trackpad
      var base = new T.Mesh(new T.BoxGeometry(3.2, 0.12, 2.2), shell);
      g.add(base);
      // teclado con teclas en relieve y la distribución de un portátil: fila de funciones, tabulador, mayúsculas, espacio y flechas
      var ROWS = [
        [0.55, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
        [1, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2]],
        [1, [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5]],
        [1, [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25]],
        [1, [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75]],
        [1, [1, 1, 1, 1.25, 5.5, 1.25, 1, 1, 1, 1]],
      ]; // cada fila suma 15 unidades
      var U = 2.8 / 15,
        gap = 0.028,
        rowD = 0.172,
        kz = -0.92,
        list = [];
      ROWS.forEach(function (row) {
        var d = rowD * row[0],
          kx = -1.4;
        row[1].forEach(function (w) {
          list.push([kx + (w * U) / 2, kz + d / 2, w * U - gap, d - gap]);
          kx += w * U;
        });
        kz += d + 0.004;
      });
      var keyIm = new T.InstancedMesh(
          new T.BoxGeometry(1, 0.03, 1),
          new T.MeshStandardMaterial({ color: 0x101013, roughness: 0.55 }),
          list.length
        ),
        ko = new T.Object3D();
      list.forEach(function (k, i) {
        ko.position.set(k[0], 0.075, k[1]);
        ko.scale.set(k[2], 1, k[3]);
        ko.updateMatrix();
        keyIm.setMatrixAt(i, ko.matrix);
      });
      g.add(keyIm);
      var well = new T.Mesh(
        new T.PlaneGeometry(2.86, kz + 0.96),
        new T.MeshStandardMaterial({ color: 0x1c1c20, roughness: 0.7 })
      );
      well.rotation.x = -Math.PI / 2;
      well.position.set(0, 0.061, (kz - 0.96) / 2);
      g.add(well); // hueco del teclado, justo del tamaño de las teclas
      var pad = new T.Mesh(
        new T.PlaneGeometry(1.25, 0.68),
        new T.MeshPhysicalMaterial({
          color: 0x252529,
          metalness: 0.7,
          roughness: 0.3,
          clearcoat: 0.4,
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0, 0.062, 0.66);
      g.add(pad); // apenas más oscuro que la carcasa
      // tapa con la pantalla, abierta unos 105 grados
      var hinge = new T.Group();
      hinge.position.set(0, 0.06, -1.1);
      hinge.rotation.x = -0.28;
      g.add(hinge);
      var lid = new T.Mesh(new T.BoxGeometry(3.2, 2.05, 0.08), shell);
      lid.position.set(0, 1.03, 0);
      hinge.add(lid);
      var bezel = new T.Mesh(new T.PlaneGeometry(3.14, 1.99), dark);
      bezel.position.set(0, 1.03, 0.041);
      hinge.add(bezel);
      var scr = new T.Mesh(
        new T.PlaneGeometry(3.08, 1.925),
        new T.MeshBasicMaterial({ map: screenTex, toneMapped: false })
      );
      scr.position.set(0, 1.03, 0.043);
      hinge.add(scr); // marco fino
      // un limón en la parte de atrás de la tapa, como la marca de un portátil
      var logo = tex(256, 256, function (c) {
        c.fillStyle = "#ffffff";
        c.save();
        c.translate(116, 150);
        c.rotate(-0.35);
        c.beginPath();
        c.ellipse(0, 0, 78, 58, 0, 0, Math.PI * 2);
        c.fill(); // cuerpo
        c.beginPath();
        c.moveTo(-70, -16);
        c.quadraticCurveTo(-100, 0, -70, 16);
        c.fill(); // puntas del limón
        c.beginPath();
        c.moveTo(70, -16);
        c.quadraticCurveTo(100, 0, 70, 16);
        c.fill();
        c.restore();
        c.beginPath();
        c.moveTo(196, 116);
        c.quadraticCurveTo(198, 70, 242, 60);
        c.quadraticCurveTo(238, 106, 196, 116);
        c.fill(); // hoja, saliendo de la punta
      });
      var lg = new T.Mesh(
        new T.PlaneGeometry(0.62, 0.62),
        new T.MeshPhysicalMaterial({
          map: logo,
          color: 0xc9c9d2,
          metalness: 1,
          roughness: 0.15,
          clearcoat: 1,
          transparent: true,
        })
      );
      lg.position.set(0, 1.03, -0.042);
      lg.rotation.y = Math.PI;
      hinge.add(lg);
      g.position.y = -0.9;
      var w = new T.Group();
      w.add(g);
      w.rotation.set(0.3, 0.32, 0);
      w.userData.size = 3.6;
      // escribe un carácter cada 70 ms, espera con el cursor parpadeando y vuelve a empezar
      var shown = 0,
        clock = 0,
        last = -1;
      w.userData.tick = function (dt) {
        clock += dt;
        var typed = Math.min(total, Math.floor(clock / 0.07)),
          blink = Math.floor(clock / 0.5) % 2 === 0;
        if (clock > total * 0.07 + 6) clock = 0;
        var key = typed * 2 + (blink ? 1 : 0);
        if (key !== last) {
          last = key;
          draw(typed, typed < total || blink);
        }
      };
      w.userData.full = function () {
        draw(total, true);
      };
      return w;
    }

    // posición en fracción del ancho/alto visible (0,0 es el centro); escala respecto al ancho
    var MAKE = {
      lemon: lemon,
      perfume: perfume,
      mouse: mouse,
      car: car,
      dragon: dragon,
      ball: ball,
      clapper: clapper,
      laptop: laptop,
      pad: pad,
    };
    var PRESETS = {
      home: [
        ["car", -0.27, 0.2, 0.27],
        ["dragon", 0.21, 0.24, 0.25],
        ["ball", 0.02, 0.2, 0.08],
        ["pad", 0.3, 0.01, 0.15],
        ["laptop", -0.06, -0.02, 0.19],
      ],
      bio: [
        ["ball", 0.41, 0.36, 0.07],
        ["car", 0.415, -0.12, 0.13],
      ],
      trabajo: [
        ["laptop", 0.27, 0.2, 0.15],
        ["pad", 0.07, 0.1, 0.11],
      ],
      contacto: [
        // el quinto valor es la posición y escala en el móvil: el balón junto al título, el dragón bajo el formulario
        ["dragon", 0.3, 0.3, 0.15, [0.2, -0.47, 0.45]],
        ["ball", 0.3, -0.02, 0.08, [0.38, 0.35, 0.14]],
      ],
      // portada, por el camino: uno en cada hueco
      "spot-lemon": [["lemon", 0, 0, 0.32]],
      "spot-perfume": [["perfume", 0, 0, 0.26]],
      "spot-mouse": [["mouse", 0, 0, 0.42]],
    };
    // en la capa suelta, pre marca los objetos de un contenedor (fx, fy y k son fracciones de su caja), no de un hueco
    var items = fl
      ? anchors.reduce(function (a, el) {
          var pre = !/^spot-/.test(el.dataset.objs);
          (PRESETS[el.dataset.objs] || []).forEach(function (p) {
            a.push({
              n: p[0],
              o: MAKE[p[0]](),
              fx: p[1],
              fy: p[2],
              k: p[3],
              m: p[4],
              anchor: el,
              pre: pre,
            });
          });
          return a;
        }, [])
      : (PRESETS[preset] || PRESETS.home).map(function (p) {
          return { n: p[0], o: MAKE[p[0]](), fx: p[1], fy: p[2], k: p[3] };
        });
    canvas.setAttribute(
      "aria-label",
      U.things +
        ": " +
        items
          .map(function (it) {
            return NAMES[it.n];
          })
          .join(", ")
          .replace(/, ([^,]*)$/, U.and + "$1")
    );
    items.forEach(function (it, i) {
      var holder = new T.Group();
      holder.add(it.o);
      scene.add(holder);
      it.h = holder;
      it.base = it.o.rotation.clone();
      it.vx = 0;
      it.vy = 0;
      it.ph = i * 1.7;
      it.vel = new T.Vector2();
      it.r = 1;
      holder.traverse(function (m) {
        m.userData.item = it;
      });
    });

    var visW = 1,
      visH = 1,
      W = 1,
      H = 1;
    // capa suelta: posiciones en coordenadas de página (y hacia abajo en negativo); so es el desplazamiento del scroll
    function so() {
      return ((scrollY + H / 2) * visH) / H;
    }
    // la caja de cada hueco, en coordenadas de página. Se mide al cargar, al cambiar el tamaño y cuando cambia la
    // altura de la página, nunca en cada fotograma: medir ahí obliga al navegador a recalcular la página entera
    function measure() {
      items.forEach(function (it) {
        if (!it.anchor) return;
        var r = it.anchor.getBoundingClientRect();
        it.rc = { left: r.left, top: r.top + scrollY, width: r.width, height: r.height };
      });
    }
    function home(it) {
      // centro del hueco de partida
      if (!it.rc) measure();
      var r = it.rc,
        nw = it.pre && W < 700; // en el móvil, como hacía la escena del contenedor
      var m = nw && it.m,
        fx = m ? m[0] : it.fx * (nw ? 0.8 : 1),
        fy = m ? m[1] : it.fy * (nw ? 0.7 : 1) + (nw ? 0.08 : 0);
      var cx = r.left + r.width * (0.5 + fx),
        cy = r.top + r.height * (0.5 - fy);
      it.pos.set(((cx - W / 2) / W) * visW, (-cy * visH) / H, 0);
    }
    function layout() {
      W = fl ? innerWidth : hero.clientWidth;
      H = fl ? innerHeight : hero.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      visH = 2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      visW = visH * camera.aspect;
      var narrow = W < 700;
      if (fl) {
        items.forEach(function (it) {
          var k = it.pre && narrow ? (it.m ? it.m[2] : it.k * 1.5) : it.k,
            sz = ((it.anchor.clientWidth * k) / W) * visW;
          it.r = sz * 0.36;
          it.h.scale.setScalar(sz / it.o.userData.size);
          if (!it.pos) it.pos = new T.Vector3();
          if (!it.moved) home(it);
        });
        return;
      }
      items.forEach(function (it) {
        var k = it.k * (narrow ? 1.9 : 1);
        it.r = visW * k * 0.36; // radio de choque, algo menor que el objeto
        if (it.moved) return;
        it.h.scale.setScalar((visW * k) / it.o.userData.size);
        it.h.position.set(
          it.fx * visW * (narrow ? 0.8 : 1),
          // en el móvil, más grandes y algo más abajo, para llenar el hueco hasta el nombre
          it.fy * visH - (narrow ? visH * 0.07 : 0),
          0
        );
        it.pos = it.h.position.clone();
      });
    }
    if (fl) {
      measure();
      new ResizeObserver(measure).observe(document.body);
    }
    layout();
    if (fl) addEventListener("resize", layout);
    else new ResizeObserver(layout).observe(hero);
    // los materiales se preparan ahora, con la página quieta, y no la primera vez que cada objeto entra en pantalla
    renderer.compile(scene, camera);

    // arrastrar: el objeto sigue al puntero y gira con la velocidad del gesto
    var ray = new T.Raycaster(),
      ndc = new T.Vector2(),
      plane = new T.Plane(new T.Vector3(0, 0, 1), 0),
      hit = new T.Vector3(),
      drag = null;
    function pick(e) {
      var r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, (-(e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
    }
    function onPlane() {
      ray.ray.intersectPlane(plane, hit);
      if (fl) hit.y -= so();
    }
    // la capa suelta no recibe el ratón (deja pasar los clics a la página): se escucha en el documento
    var tgt = fl ? document : canvas,
      curEl = fl ? document.documentElement : canvas;
    function grabAt(e) {
      // con «reducir movimiento» los objetos se quedan quietos: no se pueden coger ni lanzar
      if (!MOTION) return null;
      // con el menú del móvil abierto, los toques son para el menú
      if (document.documentElement.classList.contains("mn-open")) return null;
      // la capa suelta sin pintar deja sus objetos en el centro, invisibles: no se pueden coger (si no, ningún toque hace scroll)
      if (fl && !visible) return null;
      pick(e);
      var h = ray.intersectObjects(scene.children, true)[0];
      return h && h.object.userData.item;
    }
    tgt.addEventListener(
      "pointerdown",
      function (e) {
        var it = grabAt(e);
        if (!it) return;
        onPlane();
        drag = {
          it: it,
          off: it.pos.clone().sub(hit),
          x: e.clientX,
          y: e.clientY,
          t: performance.now(),
        };
        it.vel.set(0, 0);
        active = true;
        it.moved = true;
        if (!fl) canvas.setPointerCapture(e.pointerId);
        curEl.style.cursor = "grabbing";
        e.preventDefault();
        if (fl) e.stopPropagation();
      },
      fl
    );
    // en el móvil, tocar un objeto no hace scroll
    if (fl)
      document.addEventListener(
        "touchstart",
        function (e) {
          if (grabAt(e.touches[0])) e.preventDefault();
        },
        { passive: false }
      );
    tgt.addEventListener("pointermove", function (e) {
      if (!drag) {
        if (fl && e.pointerType !== "mouse") return;
        curEl.style.cursor = grabAt(e) ? "grab" : "";
        return;
      }
      pick(e);
      onPlane();
      var now = performance.now(),
        px = drag.it.pos.x,
        py = drag.it.pos.y,
        el = Math.max((now - drag.t) / 1000, 0.008);
      drag.it.pos.copy(hit.add(drag.off));
      drag.it.pos.z = 0;
      // velocidad del gesto, suavizada, para lanzarlo al soltar
      drag.it.vel.lerp(new T.Vector2((drag.it.pos.x - px) / el, (drag.it.pos.y - py) / el), 0.5);
      drag.t = now;
      drag.it.vy = (e.clientX - drag.x) * 0.004;
      drag.it.vx = (e.clientY - drag.y) * 0.004;
      drag.x = e.clientX;
      drag.y = e.clientY;
    });
    function release() {
      if (drag) {
        var v = drag.it.vel,
          max = visW * 1.5;
        if (performance.now() - drag.t > 90)
          v.set(0, 0); // se paró antes de soltar: se queda donde está
        else if (v.length() > max) v.setLength(max);
      }
      if (drag && fl) {
        dragged = true;
        setTimeout(function () {
          dragged = false;
        }, 0);
      }
      drag = null;
      curEl.style.cursor = "";
    }
    var dragged = false;
    tgt.addEventListener("pointerup", release);
    tgt.addEventListener("pointercancel", release);
    // soltar un objeto encima de un enlace o una tarjeta no cuenta como clic
    if (fl)
      document.addEventListener(
        "click",
        function (e) {
          if (dragged) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );

    // inercia y choques: lo que se suelta sigue con la velocidad del gesto y frena; rebota en los bordes y entre objetos.
    // Los choques empiezan con el primer arrastre, para que la composición inicial no se mueva sola.
    var active = false;
    function physics(dt) {
      var fr = Math.pow(0.2, dt);
      items.forEach(function (it) {
        if ((drag && drag.it === it) || it.vel.lengthSq() < 1e-6) return;
        it.pos.x += it.vel.x * dt;
        it.pos.y += it.vel.y * dt;
        it.vel.multiplyScalar(fr);
        it.vy += it.vel.x * dt * 0.02;
        it.vx -= it.vel.y * dt * 0.02; // gira un poco al deslizar
        var mx = visW / 2 - it.r * 0.6,
          my = visH / 2 - it.r * 0.6;
        // la capa suelta rebota en los bordes de la página entera, no de la pantalla
        var top = fl ? -it.r * 0.6 : my,
          bot = fl ? (-document.documentElement.scrollHeight * visH) / H + it.r * 0.6 : -my;
        if (it.pos.x > mx || it.pos.x < -mx) {
          it.pos.x = Math.max(-mx, Math.min(mx, it.pos.x));
          it.vel.x *= -0.6;
        }
        if (it.pos.y > top || it.pos.y < bot) {
          it.pos.y = Math.max(bot, Math.min(top, it.pos.y));
          it.vel.y *= -0.6;
        }
      });
      if (!active) return;
      var n = new T.Vector2();
      for (var i = 0; i < items.length; i++)
        for (var j = i + 1; j < items.length; j++) {
          var A = items[i],
            B = items[j],
            min = A.r + B.r;
          n.set(B.pos.x - A.pos.x, B.pos.y - A.pos.y);
          var d = n.length();
          if (d >= min || d < 1e-4) continue;
          n.divideScalar(d);
          var wa = drag && drag.it === A ? 0 : 1,
            wb = drag && drag.it === B ? 0 : 1; // lo que se arrastra empuja sin ceder
          if (!wa && !wb) continue;
          var push = (min - d) / (wa + wb);
          A.pos.x -= n.x * push * wa;
          A.pos.y -= n.y * push * wa;
          B.pos.x += n.x * push * wb;
          B.pos.y += n.y * push * wb;
          var vn = (B.vel.x - A.vel.x) * n.x + (B.vel.y - A.vel.y) * n.y;
          if (vn < 0) {
            var imp = (-1.7 * vn) / (wa + wb);
            A.vel.x -= n.x * imp * wa;
            A.vel.y -= n.y * imp * wa;
            B.vel.x += n.x * imp * wb;
            B.vel.y += n.y * imp * wb;
          }
          A.moved = B.moved = true;
        }
    }

    var visible = true;
    if (!fl)
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
      }).observe(hero);
    var clock = new T.Clock(),
      t = 0;
    function frame() {
      requestAnimationFrame(frame);
      if (fl) {
        // los que no se han tocado siguen a su hueco (la página puede moverse al cargar); solo se pinta si alguno se ve
        var off = so();
        visible = false;
        items.forEach(function (it) {
          if (!it.moved) home(it);
          if (Math.abs(it.pos.y + off) < visH / 2 + it.r * 2) visible = true;
        });
        if (!visible && !drag) {
          renderer.clear();
          return;
        }
      }
      if (!visible) return;
      var dt = Math.min(clock.getDelta(), 0.05);
      if (MOTION) t += dt;
      physics(dt);
      // el hero sube con el scroll; la capa suelta va con la página
      var lift = fl || !MOTION ? 0 : Math.min(scrollY / H, 1.2), // con reducir movimiento van con la página, sin subir más rápido
        pageY = fl ? so() : 0;
      items.forEach(function (it, i) {
        var o = it.o;
        o.rotation.y += it.vy;
        o.rotation.x += it.vx;
        it.vy *= 0.94;
        it.vx *= 0.94;
        // el portátil no gira solo para que la pantalla se lea; se puede girar arrastrándolo
        if (MOTION && it.n !== "laptop") o.rotation.y += dt * (it.n === "ball" ? 0.5 : 0.12);
        var bob = MOTION ? Math.sin(t * 0.9 + it.ph) * visH * 0.008 : 0;
        it.h.position.set(
          it.pos.x,
          it.pos.y + pageY + bob + lift * visH * (0.45 + i * 0.1),
          MOTION ? Math.sin(t * 0.8 + it.ph) * 0.4 : 0
        );
      });
      items.forEach(function (it) {
        var u = it.o.userData;
        if (it.n === "car" && MOTION)
          u.wheels.forEach(function (w) {
            w.rotation.z -= dt * 4;
          });
        if (it.n === "dragon")
          u.inner.userData.wings.forEach(function (w) {
            w.p.rotation.x = w.sd * (MOTION ? Math.sin(t * 5) * 0.55 : 0.3);
          });
        if (it.n === "pad" && MOTION)
          u.sticks.forEach(function (st, i) {
            st.rotation.x = Math.sin(t * 1.3 + i * 2) * 0.25;
            st.rotation.y = Math.cos(t * 1.1 + i) * 0.25;
          });
        if (it.n === "laptop") {
          if (MOTION) u.tick(dt);
          else if (!u.done) {
            u.done = true;
            u.full();
          }
        }
        if (it.n === "clapper") {
          var cyc = (t % 3.2) / 3.2;
          u.hinge.rotation.z = MOTION
            ? cyc < 0.55
              ? 0.32
              : cyc < 0.62
                ? 0.32 * (1 - (cyc - 0.55) / 0.07)
                : cyc < 0.8
                  ? 0
                  : (0.32 * (cyc - 0.8)) / 0.2
            : 0.32;
        }
      });
      renderer.render(scene, camera);
    }
    frame();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        canvas.style.opacity = "1";
      });
    });
    if (!idx)
      window.SITE_OBJECTS = { items: items, renderer: renderer, camera: camera, canvas: canvas };
    if (fl) window.FLOAT_OBJECTS = { items: items };
  }
})();
