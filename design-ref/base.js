// Shared by the three round-15 proposals: smooth scroll, theme, projects panel, copy email,
// letter shuffle on hover, blur-in text, and the sampling helpers the dot engines use.
(function () {
  var R = document.documentElement;
  var MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var g = window.gsap, ST = window.ScrollTrigger;
  if (g && ST) g.registerPlugin(ST);
  var lenis = null;
  if (g && ST && MOTION && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
  }
  if (MOTION) R.classList.add('live');

  var th = document.getElementById('theme');
  th.textContent = R.classList.contains('light') ? 'Oscuro' : 'Claro';
  th.addEventListener('click', function () {
    var l = R.classList.toggle('light');
    th.textContent = l ? 'Oscuro' : 'Claro';
    dispatchEvent(new Event('themechange'));
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView();
    });
  });

  // projects panel
  var ov = document.getElementById('pj-ov'), back = null;
  function openOv() { back = document.activeElement; ov.classList.add('open'); if (lenis) lenis.stop(); ov.querySelector('[data-close]').focus(); }
  function closeOv() { ov.classList.remove('open'); if (lenis) lenis.start(); if (back) back.focus(); }
  document.querySelectorAll('[data-proj]').forEach(function (b) { b.addEventListener('click', openOv); });
  ov.querySelector('[data-close]').addEventListener('click', closeOv);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('open')) closeOv(); });

  var copy = document.getElementById('copy');
  copy.addEventListener('click', function () {
    var done = function (t) { copy.textContent = t; setTimeout(function () { copy.textContent = 'Copiar correo'; }, 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText('hello@luisworks.dev').then(function () { done('Copiado'); }, function () { done('No se pudo copiar'); });
    else done('No se pudo copiar');
  });

  // hover: letters shuffle and settle left to right
  var GL = 'abcdefghijklmnopqrstuvwxyz0123456789#/+';
  function shuffle(el) {
    if (el._sh || el.children.length || !el.textContent.trim()) return;
    el._sh = 1; var txt = el.textContent, n = 0;
    var id = setInterval(function () {
      n++;
      el.textContent = txt.split('').map(function (c, i) { return c === ' ' || i < n / 2 ? c : GL[Math.random() * GL.length | 0]; }).join('');
      if (n / 2 >= txt.length) { clearInterval(id); el.textContent = txt; el._sh = 0; }
    }, 26);
  }
  if (MOTION) document.querySelectorAll('header a, header button:not(#theme), [data-shuffle]').forEach(function (el) {
    el.addEventListener('mouseenter', function () { shuffle(el); });
  });

  // [data-blur]: characters come in from blur as they enter the screen
  function split(el) {
    var out = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
            var ws = document.createElement('span'); ws.className = 'w';
            w.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; ws.appendChild(s); out.push(s); });
            f.appendChild(ws);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    return out;
  }
  if (g && ST && MOTION) document.querySelectorAll('[data-blur]').forEach(function (el) {
    var ch = split(el);
    g.fromTo(ch, { opacity: 0, filter: 'blur(10px)' }, {
      opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out', stagger: { each: 0.012, from: 'random' },
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  // Draws text lines exactly where the DOM puts them (same font, size, tracking), relative to box.
  function drawLines(ctx, lines, box, scale) {
    lines.forEach(function (sp) {
      var cs = getComputedStyle(sp), r = sp.getBoundingClientRect();
      ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + parseFloat(cs.fontSize) * scale + 'px ' + cs.fontFamily;
      ctx.fontStretch = { '75%': 'condensed', '87.5%': 'semi-condensed', '112.5%': 'semi-expanded', '125%': 'expanded' }[cs.fontStretch] || 'normal';
      if ('letterSpacing' in ctx) ctx.letterSpacing = (parseFloat(cs.letterSpacing) || 0) * scale + 'px';
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      var m = ctx.measureText(sp.textContent);
      ctx.fillText(sp.textContent, (r.left - box.left) * scale, (r.top - box.top) * scale + m.fontBoundingBoxAscent);
    });
  }
  // Points inside the glyphs of el's [data-line] spans, in document coordinates, at most max points.
  function sampleText(el, max) {
    var lines = [].slice.call(el.querySelectorAll('[data-line]'));
    var box = el.getBoundingClientRect(), W = Math.ceil(box.width) + 4, H = Math.ceil(box.height) + 4;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'); x.fillStyle = '#fff'; drawLines(x, lines, box, 1);
    var d = x.getImageData(0, 0, W, H).data, pts;
    for (var step = 3; step < 40; step += 0.5) {
      pts = [];
      for (var yy = 0; yy < H; yy += step) for (var xx = 0; xx < W; xx += step) {
        var jx = xx + (Math.random() - 0.5) * step * 0.7 | 0, jy = yy + (Math.random() - 0.5) * step * 0.7 | 0;
        if (jx >= 0 && jy >= 0 && jx < W && jy < H && d[(jy * W + jx) * 4 + 3] > 140) pts.push([jx + box.left + scrollX, jy + box.top + scrollY]);
      }
      if (pts.length <= max) break;
    }
    return pts;
  }
  // The image drawn "cover" into w x h; returns its ImageData.
  function imageData(img, w, h, contain) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'), s = (contain ? Math.min : Math.max)(w / img.naturalWidth, h / img.naturalHeight);
    var iw = img.naturalWidth * s, ih = img.naturalHeight * s;
    x.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
    return x.getImageData(0, 0, w, h);
  }
  function loadImg(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }

  // the footer name fills the width exactly
  function fitBig() {
    document.querySelectorAll('.ft .big').forEach(function (el) {
      el.style.fontSize = ''; var cs = getComputedStyle(el), avail = el.clientWidth;
      var range = document.createRange(); range.selectNodeContents(el); var w = range.getBoundingClientRect().width;
      if (w > 0) el.style.fontSize = parseFloat(cs.fontSize) * avail / w * 0.995 + 'px';
    });
  }
  fitBig(); if (document.fonts) document.fonts.ready.then(fitBig); addEventListener('resize', fitBig);

  window.SITE = { g: g, ST: ST, lenis: lenis, MOTION: MOTION, sampleText: sampleText, drawLines: drawLines, imageData: imageData, loadImg: loadImg,
    css: function (v) { return getComputedStyle(R).getPropertyValue(v).trim(); } };
})();
