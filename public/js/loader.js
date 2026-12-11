// Estados de carga de todas las páginas. Va en el <head>, antes que nada:
// 1. una barra arriba que avanza con lo que ya ha cargado (HTML, fuentes, imágenes) y, al terminar,
//    brilla y sale por la derecha; al pulsar un enlace interno vuelve a empezar mientras llega la otra página;
// 2. el contenido no se enseña hasta tener HTML y fuentes (como mucho 2,5 s), para no ver cosas a medias;
// 3. las imágenes que aún no han llegado muestran un brillo de esqueleto y entran con un fundido.
(function () {
  var d = document, html = d.documentElement;
  html.classList.add('ld-wait');
  var st = d.createElement('style');
  st.textContent =
    'body{transition:opacity .5s ease}' +
    'html.ld-wait body{opacity:0}html.ld-leave body{opacity:.25;transition-duration:.3s}' +
    '.ld-bar{position:fixed;top:0;left:0;right:0;z-index:9999;height:2px;background:#fff;transform:scaleX(0);transform-origin:left;transition:transform .3s ease,height .3s ease,box-shadow .3s ease;pointer-events:none}' +
    '.ld-bar.done{height:3px;box-shadow:0 0 14px 2px rgba(255,255,255,.7)}' +
    '.ld-bar.out{transform-origin:right;transform:scaleX(0)!important;transition:transform .7s cubic-bezier(.7,0,.2,1),height .3s,box-shadow .3s}' +
    '.ld-bar.reset{transition:none}' +
    'img:not(.ld-ok){background:linear-gradient(100deg,#0c0c0c 30%,#1d1d1d 50%,#0c0c0c 70%) 0 0/300% 100%;animation:ld-sh 1.4s linear infinite}' +
    'img.ld-ok{animation:ld-in .6s ease both}' +
    '@keyframes ld-sh{from{background-position:100% 0}to{background-position:0 0}}' +
    '@keyframes ld-in{from{opacity:0}to{opacity:1}}' +
    '@media(prefers-reduced-motion:reduce){img:not(.ld-ok),img.ld-ok{animation:none}.ld-bar{transition:none}}';
  d.head.appendChild(st);

  var bar = d.createElement('div');
  bar.className = 'ld-bar';
  bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', (window.DATA && DATA.ui.loading) || 'Cargando la página');
  bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100');
  html.appendChild(bar);

  var p = 0, floor = 0, finished = false, timer = 0;
  function set(v) {
    p = Math.max(p, Math.min(v, 1));
    bar.style.transform = 'scaleX(' + p + ')';
    bar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  }
  // mientras no hay noticias, la barra se acerca poco a poco a lo que falta, sin llegar al final
  function trickle(cap) {
    clearInterval(timer);
    timer = setInterval(function () { if (p < cap) set(p + (cap - p) * 0.06); }, 180);
  }
  set(0.08); trickle(0.3);

  function reveal() { html.classList.remove('ld-wait'); }
  function finish() {
    if (finished) return; finished = true;
    clearInterval(timer); set(1); reveal();
    bar.classList.add('done');
    setTimeout(function () { bar.classList.add('out'); }, 350);
  }

  // imágenes: esqueleto hasta que llegan; también las que se añaden después por JavaScript
  var total = 0, loaded = 0;
  function track(img) {
    if (img.__ld) return; img.__ld = 1; total++;
    function ok() { img.classList.add('ld-ok'); loaded++; if (!finished) set(floor + (0.95 - floor) * loaded / total); }
    if (img.complete && img.naturalWidth) ok();
    else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', ok, { once: true }); }
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) {
      if (n.nodeType !== 1) return;
      if (n.tagName === 'IMG') track(n); else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('img'), track);
    }); });
  }).observe(html, { childList: true, subtree: true });

  d.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(d.images, track);
    floor = 0.45; set(floor); trickle(0.85);
    var fonts = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();
    fonts.then(function () { set(0.6); reveal(); });
  });
  setTimeout(reveal, 2500);
  addEventListener('load', finish);
  setTimeout(finish, 9000);

  // al pulsar un enlace a otra página del sitio, la barra arranca ya y el contenido se apaga un poco
  d.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
    finished = true; clearInterval(timer);
    bar.classList.add('reset'); bar.classList.remove('done', 'out');
    p = 0; set(0.05); void bar.offsetWidth; bar.classList.remove('reset');
    set(0.2); trickle(0.9);
    html.classList.add('ld-leave');
  });
  // al volver con el botón de atrás, la página sale de la caché tal cual: se limpia el estado de salida
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    clearInterval(timer); html.classList.remove('ld-leave', 'ld-wait');
    bar.classList.add('out');
  });
})();
