// «Trayectoria» en la portada y en Bio: la escala elegida. Los meses reales de 2021 a hoy en una regla, cada etapa
// es un tramo de su duración real y debajo se lee el detalle de la que señalas. Datos: window.DATA.stages.
(function () {
  var old = document.getElementById("bio");
  if (!old) return;
  var g = window.gsap,
    ST = window.ScrollTrigger;
  var MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches && g && ST;

  var DATA = window.DATA,
    U = DATA.ui,
    now = new Date(),
    nowYM = [now.getFullYear(), now.getMonth() + 1];
  function lc(s) {
    return s.charAt(0).toLowerCase() + s.slice(1);
  }
  var D = DATA.stages.map(function (st) {
    return { y: st.y, t: st.t, s: st.where + ", " + lc(st.when), d: st.sum || st.lead };
  });
  // meses de inicio y fin [año, mes]; el tercero, si lo hay, es el trabajo puntual de después
  var R = DATA.stages.map(function (st) {
    return st.loose ? [st.from, st.to, st.loose] : [st.from, st.to || nowYM];
  });
  var Y0 = 2021,
    Y1 = Math.max(2026, now.getFullYear()),
    MONTHS = (Y1 - Y0 + 1) * 12;
  function m(ym) {
    return (ym[0] - Y0) * 12 + ym[1] - 1;
  }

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
@media(max-width:860px){
 .b1-chart{display:block}.b1-yr,.b1-now,.b1-grid{display:none}.b1-row{display:block;width:100%;padding:18px 0}.b1-row b{white-space:normal}.b1-row.end b{display:block}
}`;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var wrap = document.createElement("div");
  wrap.id = "bio";
  old.removeAttribute("id");
  old.parentNode.insertBefore(wrap, old);
  wrap.appendChild(old);
  // en Bio (data-bare) la página ya tiene su título y sus márgenes
  var bare = old.hasAttribute("data-bare");
  var H = bare
    ? ""
    : '<h2 class="wk-h"><a class="tr-go" href="' +
      DATA.paths.trayectoria +
      '">' +
      U.bio.career +
      "</a></h2>";
  function detailHTML(e) {
    return "<strong>" + e.t + "</strong><span>" + e.s + "</span><p>" + e.d + "</p>";
  }
  function hookDetail(sec, sel, def) {
    var box = sec.querySelector(".b-detail"),
      items = sec.querySelectorAll(sel),
      host = items[0].parentNode;
    function show(i) {
      box.innerHTML = detailHTML(D[i]);
      items.forEach(function (b, j) {
        b.classList.toggle("on", j === i);
      });
    }
    items.forEach(function (b, i) {
      b.addEventListener("mouseenter", function () {
        host.classList.add("focus");
        show(i);
      });
      b.addEventListener("focus", function () {
        host.classList.add("focus");
        show(i);
      });
      b.addEventListener("click", function () {
        host.classList.add("focus");
        show(i);
      });
    });
    host.addEventListener("mouseleave", function () {
      host.classList.remove("focus");
    });
    show(def);
  }

  // 1 escala
  var s1 = document.createElement("section");
  s1.className = bare ? "b1" : "b-sec b1";
  var years = "";
  for (var y = Y0; y <= Y1; y++)
    years +=
      '<span class="b1-yr it" style="grid-column:' +
      ((y - Y0) * 12 + 1) +
      '/span 12">' +
      (y === now.getFullYear() ? y : y) +
      "</span>";
  var rows = D.map(function (e, i) {
    var a = m(R[i][0]),
      b = m(R[i][1]),
      c = R[i][2] ? m(R[i][2]) : b,
      end = MONTHS - a < 12; // si empieza al final, el nombre se alinea a la derecha para no salirse
    // el tercer valor, si lo hay, alarga la barra con un tramo discontinuo: trabajo puntual
    var solid = ((b - a + 1) / (c - a + 1)) * 100,
      bar =
        c > b
          ? ' style="background:linear-gradient(90deg,var(--ink) 0 ' +
            solid +
            "%,transparent " +
            solid +
            '%),repeating-linear-gradient(90deg,var(--ink) 0 6px,transparent 6px 12px)"'
          : "";
    return (
      '<button type="button" class="b1-row' +
      (end ? " end" : "") +
      '" style="grid-row:' +
      (i + 2) +
      ";grid-column:" +
      (a + 1) +
      "/" +
      (c + 2) +
      '" aria-label="' +
      e.t +
      ", " +
      e.s +
      '"><b>' +
      e.t +
      "</b><i" +
      bar +
      "></i></button>"
    );
  }).join("");
  var grid = "";
  for (var k = 1; k < Y1 - Y0 + 1; k++)
    grid += '<span class="b1-grid" style="left:' + ((k * 12) / MONTHS) * 100 + '%"></span>';
  var nowPct = ((m([now.getFullYear(), now.getMonth() + 1]) + 1) / MONTHS) * 100;
  s1.innerHTML =
    H +
    '<div class="b1-chart">' +
    grid +
    years +
    rows +
    '<span class="b1-now" style="left:' +
    nowPct +
    '%"><span>' +
    U.bio.today +
    '</span></span></div><div class="b-detail" aria-live="polite"></div>';
  hookDetail(s1, ".b1-row", D.length - 1);

  wrap.appendChild(s1);
  var spot = old.querySelector(".spot");
  if (spot) s1.prepend(spot);
  old.hidden = true;
  if (MOTION)
    g.fromTo(
      s1.querySelectorAll(".b1-row i"),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        stagger: 0.15,
        scrollTrigger: {
          trigger: s1.querySelector(".b1-chart"),
          start: "top 80%",
          end: "bottom 45%",
          scrub: 0.6,
        },
      }
    );
})();
