// Tres propuestas para «Trayectoria», hechas con el sistema común de la página (--t-*, --sec, --gut).
// 1 Escala: los meses reales de 2021 a hoy en una regla; cada etapa es un tramo de su duración real.
// 2 Párrafo: toda la trayectoria contada en un párrafo grande que se ilumina al leerlo, como «Sobre mí».
// 3 Años: una columna por año, con lo que empezó ese año.
// La lista actual se queda oculta como fuente de datos y como versión «Actual».
(function () {
  var old = document.getElementById('bio');
  if (!old) return;
  var g = window.gsap, ST = window.ScrollTrigger;
  var MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches && g && ST;

  var D = [].map.call(old.querySelectorAll('.tl li'), function (li) {
    return { y: li.querySelector('b').textContent, t: li.querySelector('strong').textContent, s: li.querySelector('span').textContent, d: li.querySelector('.tl-more p').textContent };
  });
  // meses de inicio y fin [año, mes], en el mismo orden que la lista de la portada
  var now = new Date();
  var R = [[[2021, 9], [2023, 6]], [[2023, 3], [2023, 6]], [[2023, 9], [2025, 6]], [[2024, 1], [2024, 5]], [[2025, 3], [2026, 2], [2026, 11]], [[2026, 3], [now.getFullYear(), now.getMonth() + 1]]];
  var Y0 = 2021, Y1 = Math.max(2026, now.getFullYear()), MONTHS = (Y1 - Y0 + 1) * 12;
  function m(ym) { return (ym[0] - Y0) * 12 + ym[1] - 1; }

  var css = `
.b-sec{padding:var(--sec) var(--gut) 0}
.b-detail{min-height:6.5em;margin-top:5vh;max-width:62ch;font-size:var(--t-body);line-height:1.55}
.b-detail strong{display:block;font-weight:400;font-size:var(--t-m);letter-spacing:-.035em;line-height:1.1;margin-bottom:6px}
.b-detail span{display:block;color:var(--dim);font-size:var(--t-sm);margin-bottom:12px}
.b-detail p{margin:0}
/* 1 escala */
.b1-chart{display:grid;grid-template-columns:repeat(${MONTHS},minmax(0,1fr));row-gap:0;position:relative}
.b1-yr{grid-row:1;padding:0 0 14px 10px;font-size:var(--t-m);line-height:1}
.b1-row{all:unset;box-sizing:border-box;cursor:pointer;position:relative;padding:22px 0 0;transition:opacity .4s}
.b1-row b{display:block;font-weight:400;font-size:var(--t-sm);white-space:nowrap;margin-bottom:10px}
.b1-row i{display:block;height:2px;background:var(--ink);transform-origin:left}
.b1-row.fuzzy i{background:linear-gradient(90deg,transparent,var(--ink) 18%,var(--ink) 82%,transparent)}
.b1-row.end b{display:flex;justify-content:flex-end}
.b1-chart.focus .b1-row{opacity:.3}
.b1-chart.focus .b1-row.on{opacity:1}
.b1-row:focus-visible b{text-decoration:underline;text-underline-offset:4px}
.b1-now{position:absolute;top:0;bottom:0;width:1px;background:var(--dim)}
.b1-now span{position:absolute;top:0;right:8px;font-size:var(--t-label);font-weight:600;color:var(--dim);white-space:nowrap}
.b1-grid{position:absolute;top:0;bottom:0;width:1px;background:var(--line)}
/* 2 párrafo */
.b2 .txt{margin:0;max-width:22em;font-size:var(--t-l);line-height:1.08;letter-spacing:-.045em}
.b2 .txt button{all:unset;cursor:pointer;transition:color .4s}
.b2 .txt button:focus-visible{outline:2px solid var(--focus);outline-offset:4px}
.b2 .txt .it{font-size:1.08em}
.b2 .txt:hover button,.b2 .txt:focus-within button{color:rgba(255,255,255,.35)}
.b2 .txt button:hover,.b2 .txt button:focus-visible{color:var(--ink)}
/* 3 años */
.b3-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 var(--gut)}
.b3-col{border-top:1px solid var(--line);padding-top:18px;position:relative}
.b3-col::before{content:"";position:absolute;left:0;right:0;top:-1px;height:1px;background:var(--ink);transform:scaleX(var(--draw,1));transform-origin:left}
.b3-col h3{margin:0 0 4vh;font-size:var(--t-l);font-weight:400;line-height:.9}
.b3-col article+article{margin-top:4vh}
.b3-col strong{display:block;font-weight:400;font-size:var(--t-m);letter-spacing:-.035em;line-height:1.1;margin-bottom:6px}
.b3-col span{display:block;color:var(--dim);font-size:var(--t-sm);margin-bottom:12px}
.b3-col p{margin:0;font-size:var(--t-sm);line-height:1.55;max-width:40ch}
/* selector temporal */
.b-pick{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:80;display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(20,20,20,.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .4s}
.b-pick.show{opacity:1;pointer-events:auto}
.b-pick span{padding:8px 10px;color:rgba(255,255,255,.55)}
.b-pick button{all:unset;cursor:pointer;padding:8px 14px;border-radius:999px;color:#fff}
.b-pick button[aria-pressed=true]{background:#fff;color:#000}
.b-pick button:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media(max-width:860px){
 .b1-chart{display:block}.b1-yr,.b1-now,.b1-grid{display:none}.b1-row{display:block;width:100%;padding:18px 0}.b1-row b{white-space:normal}.b1-row.end b{display:block}
 .b3-cols{grid-template-columns:1fr;gap:6vh}
}`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var wrap = document.createElement('div'); wrap.id = 'bio';
  old.removeAttribute('id');
  old.parentNode.insertBefore(wrap, old); wrap.appendChild(old);
  var H = '<h2 class="wk-h">Trayectoria</h2>';
  function detailHTML(e) { return '<strong>' + e.t + '</strong><span>' + e.s + '</span><p>' + e.d + '</p>'; }
  function hookDetail(sec, sel, def) {
    var box = sec.querySelector('.b-detail'), items = sec.querySelectorAll(sel), host = items[0].parentNode;
    function show(i) { box.innerHTML = detailHTML(D[i]); items.forEach(function (b, j) { b.classList.toggle('on', j === i); }); }
    items.forEach(function (b, i) {
      b.addEventListener('mouseenter', function () { host.classList.add('focus'); show(i); });
      b.addEventListener('focus', function () { host.classList.add('focus'); show(i); });
      b.addEventListener('click', function () { host.classList.add('focus'); show(i); });
    });
    host.addEventListener('mouseleave', function () { host.classList.remove('focus'); });
    show(def);
  }

  // 1 escala
  var s1 = document.createElement('section'); s1.className = 'b-sec b1';
  var years = ''; for (var y = Y0; y <= Y1; y++) years += '<span class="b1-yr it" style="grid-column:' + ((y - Y0) * 12 + 1) + '/span 12">' + (y === now.getFullYear() ? y : y) + '</span>';
  var rows = D.map(function (e, i) {
    var a = m(R[i][0]), b = m(R[i][1]), c = R[i][2] ? m(R[i][2]) : b, end = MONTHS - a < 12; // si empieza al final, el nombre se alinea a la derecha para no salirse
    // el tercer valor, si lo hay, alarga la barra con un tramo discontinuo: trabajo suelto, sin contrato
    var solid = (b - a + 1) / (c - a + 1) * 100, bar = c > b ? ' style="background:linear-gradient(90deg,var(--ink) 0 ' + solid + '%,transparent ' + solid + '%),repeating-linear-gradient(90deg,var(--ink) 0 6px,transparent 6px 12px)"' : '';
    return '<button type="button" class="b1-row' + (end ? ' end' : '') + '" style="grid-row:' + (i + 2) + ';grid-column:' + (a + 1) + '/' + (c + 2) + '" aria-label="' + e.t + ', ' + e.s + '"><b>' + e.t + '</b><i' + bar + '></i></button>';
  }).join('');
  var grid = ''; for (var k = 1; k < Y1 - Y0 + 1; k++) grid += '<span class="b1-grid" style="left:' + (k * 12 / MONTHS * 100) + '%"></span>';
  var nowPct = (m([now.getFullYear(), now.getMonth() + 1]) + 1) / MONTHS * 100;
  s1.innerHTML = H + '<div class="b1-chart">' + grid + years + rows + '<span class="b1-now" style="left:' + nowPct + '%"><span>Hoy</span></span></div><div class="b-detail" aria-live="polite"></div>';
  hookDetail(s1, '.b1-row', D.length - 1);

  // 2 párrafo: los mismos datos, contados en frases
  var s2 = document.createElement('section'); s2.className = 'b-sec b2';
  var P = [
    '<span class="it">2021</span>, grado medio en SMR en el IES José Luis Martínez Palomo, hasta junio de 2023.',
    '<span class="it">2023</span>, técnico de dispositivos móviles en QUO Telecom, de marzo a junio,',
    'y en septiembre, el grado superior en DAM, hasta junio de 2025.',
    '<span class="it">2024</span>, técnico informático en el Hospital General Universitario Reina Sofía, de enero a mayo.',
    '<span class="it">2025</span>, desarrollador de software en Parker Work Systems, hasta febrero de 2026.',
    '<span class="it">Hoy</span>, estudiante de Ingeniería Informática en la UNIR y freelance.'
  ];
  s2.innerHTML = H + '<p class="txt">' + P.map(function (t) { return '<button type="button">' + t + '</button>'; }).join(' ') + '</p><div class="b-detail" aria-live="polite"></div>';
  hookDetail(s2, '.txt button', 0);

  // 3 años
  var s3 = document.createElement('section'); s3.className = 'b-sec b3';
  var byYear = {}; D.forEach(function (e) { (byYear[e.y] = byYear[e.y] || []).push(e); });
  s3.innerHTML = H + '<div class="b3-cols">' + Object.keys(byYear).sort(function (a, b) { return a === 'Hoy' ? 1 : b === 'Hoy' ? -1 : a - b; }).map(function (y) {
    return '<div class="b3-col"><h3 class="it">' + y + '</h3>' + byYear[y].map(function (e) { return '<article>' + detailHTML(e) + '</article>'; }).join('') + '</div>';
  }).join('') + '</div>';

  var views = [old, s1, s2, s3];
  [s1, s2, s3].forEach(function (s) { wrap.appendChild(s); });

  // una sola animación por propuesta, ligada al scroll
  var built = {};
  function build(v) {
    if (built[v] || !MOTION || v === 0) return; built[v] = true;
    if (v === 1) g.fromTo(s1.querySelectorAll('.b1-row i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', stagger: 0.15, scrollTrigger: { trigger: s1.querySelector('.b1-chart'), start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } });
    if (v === 2) g.fromTo(s2.querySelectorAll('.txt button'), { opacity: 0.15, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.25, scrollTrigger: { trigger: s2.querySelector('.txt'), start: 'top 80%', end: 'bottom 50%', scrub: true } });
    if (v === 3) g.fromTo(s3.querySelectorAll('.b3-col'), { '--draw': 0 }, { '--draw': 1, ease: 'none', stagger: 0.3, scrollTrigger: { trigger: s3.querySelector('.b3-cols'), start: 'top 85%', end: 'top 35%', scrub: 0.6 } });
  }

  var pick = document.createElement('div'); pick.className = 'b-pick'; pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'Propuestas de Trayectoria');
  pick.innerHTML = '<span>Trayectoria</span>' + ['Actual', '1 Escala', '2 Párrafo', '3 Años'].map(function (l, i) { return '<button type="button" data-to="' + i + '">' + l + '</button>'; }).join('');
  document.body.appendChild(pick);
  function choose(v) {
    views.forEach(function (s, i) { s.hidden = i !== v; });
    pick.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.to === String(v)); });
    build(v);
    if (ST) ST.refresh();
  }
  pick.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { choose(+b.dataset.to); var L = window.SITE && window.SITE.lenis; if (L) L.scrollTo(wrap, { offset: -10, immediate: true }); else wrap.scrollIntoView(); } });
  choose(1);
  window.BIO_CHOOSE = choose;
  new IntersectionObserver(function (en) { pick.classList.toggle('show', en[0].isIntersecting); }).observe(wrap);
})();
