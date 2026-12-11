// Estudio, with three openings to compare (?hero=a|b|c):
// A: a laptop opens as you scroll and cycles through the projects on its screen.
// B: a dark desktop with draggable project windows and a live clock.
// C: a particle galaxy that condenses into the name and scatters around the pointer.
(function () {
  var S = window.SITE, g = S.g, ST = S.ST, HERO = document.documentElement.dataset.hero || 'a';
  document.querySelectorAll('.pick a').forEach(function (a) { if (a.dataset.h === HERO) a.setAttribute('aria-current', 'page'); });
  var heroEl = document.querySelector('.h' + HERO);
  heroEl.id = 'top';
  document.querySelectorAll('.hero').forEach(function (h) { if (h !== heroEl) h.removeAttribute('id'); });

  // the name fills the width (A and B)
  var nm = heroEl.querySelector('.nm');
  function fitName() {
    if (!nm) return;
    nm.style.fontSize = '';
    var parts = nm.children, w = 0;
    for (var i = 0; i < parts.length; i++) w += parts[i].getBoundingClientRect().width;
    var fs = parseFloat(getComputedStyle(nm).fontSize), avail = nm.clientWidth - 48 - fs * 0.25;
    if (w > 0) nm.style.fontSize = fs * avail / w + 'px';
  }
  fitName(); document.fonts.ready.then(fitName); addEventListener('resize', fitName);

  // statement: one span per word, so each can come out of the blur on its own
  var st = document.getElementById('stmt'), words = [];
  (function wrap(n) {
    [].slice.call(n.childNodes).forEach(function (c) {
      if (c.nodeType === 3) {
        var f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) return f.appendChild(document.createTextNode(w));
          var s = document.createElement('span'); s.className = 'wd'; s.textContent = w; f.appendChild(s); words.push(s);
        });
        n.replaceChild(f, c);
      } else wrap(c);
    });
  })(st);

  var M = !!(g && ST && S.MOTION);
  ({ a: heroA, b: heroB, c: heroC })[HERO]();

  function heroA() {
    var lid = heroEl.querySelector('.lid'), imgs = heroEl.querySelectorAll('.lid img');
    var t = document.getElementById('ha-t'), k = document.getElementById('ha-k');
    var info = [['Nido', 'Cliente de correo<br>v0.3.0'], ['Hache Film', 'Web de autor<br>En producción'], ['Academ-IQ', 'E-learning<br>Terminado']];
    var shown = 0;
    function screen(i) {
      if (i === shown) return; shown = i;
      imgs.forEach(function (im, j) { im.style.opacity = j === i ? 1 : 0; });
      t.textContent = info[i][0]; k.innerHTML = info[i][1];
    }
    imgs.forEach(function (im) { im.style.transition = 'opacity .6s'; });
    if (!M) { lid.style.transform = 'none'; heroEl.querySelector('.tilt').style.transform = 'none'; return; }
    var tl = g.timeline({ scrollTrigger: { trigger: '.ha-run', start: 'top top', end: 'bottom bottom', scrub: 0.8,
      onUpdate: function (s) { screen(s.progress < 0.55 ? 0 : s.progress < 0.8 ? 1 : 2); } } });
    tl.fromTo(lid, { rotateX: -90 }, { rotateX: 0, ease: 'power2.inOut', duration: 0.35 }, 0)
      .fromTo(heroEl.querySelector('.tilt'), { rotateX: -38 }, { rotateX: -2, ease: 'power2.inOut', duration: 0.4 }, 0)
      .fromTo('.lap2', { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.55 }, { xPercent: -50, yPercent: -62, scale: 1.12, ease: 'power1.inOut', duration: 0.45 }, 0)
      .to('.ha .nm', { opacity: 0.12, filter: 'blur(14px)', scale: 0.92, ease: 'none', duration: 0.35 }, 0.05)
      .to('.ha .lead', { opacity: 0, y: -30, ease: 'none', duration: 0.2 }, 0)
      .fromTo('.ha-cap', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.1 }, 0.3)
      .to({}, { duration: 0.55 });
    document.fonts.ready.then(function () {
      g.timeline({ defaults: { ease: 'expo.out' } })
        .from('.ha .nm .g', { xPercent: -60, filter: 'blur(24px)', opacity: 0, duration: 1.6 }, 0.1)
        .from('.ha .nm .s', { xPercent: 60, filter: 'blur(24px)', opacity: 0, duration: 1.6 }, 0.2)
        .from('.lap2 .tilt', { y: 160, opacity: 0, filter: 'blur(16px)', duration: 1.8 }, 0.4)
        .from('.hd, .ha .bar, .ha .lead', { opacity: 0, filter: 'blur(8px)', duration: 1, stagger: 0.08 }, 1);
    });
  }

  function heroB() {
    var clock = document.getElementById('clock');
    var fmt = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    (function tick() { clock.textContent = fmt.format(new Date()); setTimeout(tick, 1000); })();
    var wins = [].slice.call(heroEl.querySelectorAll('.win')), z = 10;
    wins.forEach(function (w) {
      w.style.rotate = w.dataset.r + 'deg';
      w.addEventListener('pointerdown', function (e) {
        w.setPointerCapture(e.pointerId); w.style.zIndex = ++z;
        var sx = e.clientX, sy = e.clientY, ox = w.offsetLeft, oy = w.offsetTop, last = sx;
        function move(ev) {
          var vx = ev.clientX - last; last = ev.clientX;
          w.style.left = ox + ev.clientX - sx + 'px'; w.style.top = oy + ev.clientY - sy + 'px';
          w.style.rotate = Math.max(-12, Math.min(12, vx * 0.6)) + 'deg';
        }
        function up() { w.removeEventListener('pointermove', move); w.style.transition = 'rotate .5s cubic-bezier(.2,.8,.2,1)'; w.style.rotate = w.dataset.r + 'deg'; setTimeout(function () { w.style.transition = ''; }, 500); }
        w.addEventListener('pointermove', move); w.addEventListener('pointerup', up, { once: true });
      });
    });
    if (!M) return;
    document.fonts.ready.then(function () {
      g.timeline({ defaults: { ease: 'expo.out' } })
        .from(wins, { y: 160, scale: 0.7, opacity: 0, filter: 'blur(20px)', duration: 1.4, stagger: 0.12 }, 0.1)
        .from('.hb .nm .g', { yPercent: 80, filter: 'blur(24px)', opacity: 0, duration: 1.6 }, 0.3)
        .from('.hb .nm .s', { yPercent: 80, filter: 'blur(24px)', opacity: 0, duration: 1.6 }, 0.4)
        .from('.hd, .hb .corner', { opacity: 0, duration: 1, stagger: 0.06 }, 0.9);
    });
    g.to(wins, { yPercent: function (i) { return -40 - i * 25; }, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
  }

  function heroC() {
    var cv = document.getElementById('gal'), x = cv.getContext('2d'), src = document.getElementById('galsrc');
    var W, H, dpr = Math.min(2, devicePixelRatio || 1), P = [], mx = -1e4, my = -1e4, spread = 0;
    function build() {
      W = heroEl.clientWidth; H = heroEl.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      var box = heroEl.getBoundingClientRect();
      var pts = S.sampleText(src, 4200), ox = box.left + scrollX, oy = box.top + scrollY;
      var old = P; P = [];
      pts.forEach(function (p, i) {
        var o = old[i], a = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), 0.6) * Math.min(W, H) * 0.42;
        P.push({ tx: p[0] - ox, ty: p[1] - oy, x: o ? o.x : W / 2 + Math.cos(a) * r, y: o ? o.y : H / 2 + Math.sin(a) * r * 0.6,
          vx: 0, vy: 0, ga: a, gr: r, sz: Math.random() < 0.08 ? 2.2 : 1.4, warm: Math.random() < 0.18 });
      });
    }
    document.fonts.ready.then(function () { build(); requestAnimationFrame(loop); });
    addEventListener('resize', build);
    heroEl.addEventListener('pointermove', function (e) { var b = heroEl.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
    heroEl.addEventListener('pointerleave', function () { mx = my = -1e4; });
    var form = M ? 0 : 1, t0 = performance.now();
    if (ST) ST.create({ trigger: heroEl, start: 'top top', end: 'bottom top', onUpdate: function (s) { spread = s.progress; } });
    function loop(now) {
      var t = M ? (now - t0) / 1000 : 0;
      if (M) form = Math.min(1, Math.max(0, (t - 0.6) / 2.2));
      var f = form * form * (3 - 2 * form) * (1 - spread);
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      for (var i = 0; i < P.length; i++) {
        var p = P[i], a = p.ga + t * (0.05 + 0.25 / (1 + p.gr / 80));
        var gx = W / 2 + Math.cos(a) * p.gr, gy = H / 2 + Math.sin(a) * p.gr * 0.6;
        var hx = gx + (p.tx - gx) * f, hy = gy + (p.ty - gy) * f;
        var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { var k = (14000 - d2) / 14000 * 2.4, d = Math.sqrt(d2 + 1); p.vx += dx / d * k; p.vy += dy / d * k; }
        p.vx += (hx - p.x) * 0.045; p.vy += (hy - p.y) * 0.045; p.vx *= 0.84; p.vy *= 0.84;
        if (!M && d2 >= 14000) { p.x = hx; p.y = hy; } else { p.x += p.vx; p.y += p.vy; }
        var sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
        x.fillStyle = p.warm ? 'rgba(255,' + (120 - sp * 60 | 0) + ',90,.75)' : 'rgba(255,255,255,' + (0.55 + sp * 0.45) + ')';
        x.fillRect(p.x, p.y, p.sz + sp * 1.5, p.sz);
      }
      x.globalCompositeOperation = 'source-over';
      requestAnimationFrame(loop);
    }
    if (M) g.from('.hd, .hc .lead, .hc .tip', { opacity: 0, filter: 'blur(8px)', duration: 1.2, delay: 1.6, stagger: 0.1 });
  }

  if (!M) return;
  g.fromTo(words, { opacity: 0.12, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  g.from('.portrait', { clipPath: 'inset(100% 0 0 0)', ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top 95%', end: 'top 45%', scrub: true } });
  g.from('.big-n .d', { yPercent: 30, opacity: 0, filter: 'blur(30px)', duration: 1.4, ease: 'expo.out', stagger: 0.15, scrollTrigger: { trigger: '.big-n', start: 'top 80%' } });
  g.from('.tl li', { opacity: 0, y: 20, filter: 'blur(8px)', duration: 0.9, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.tl', start: 'top 80%' } });
  document.querySelectorAll('.case .media').forEach(function (m) {
    g.fromTo(m, { clipPath: 'inset(14% 12% 14% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 90%', end: 'top 30%', scrub: true } });
    g.fromTo(m.querySelector('.in'), { scale: 1.25, rotate: -2 }, { scale: 1, rotate: 0, ease: 'none', scrollTrigger: { trigger: m, start: 'top 90%', end: 'bottom 40%', scrub: true } });
  });
  g.from('.ft .big > span', { yPercent: 60, opacity: 0, filter: 'blur(20px)', duration: 1.6, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.ft .big', start: 'top 95%' } });
})();
