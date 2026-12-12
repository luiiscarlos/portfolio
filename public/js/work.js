// «Trabajo» en dos columnas (la B elegida): la captura a un lado y la ficha fija al otro.
// La captura fluye con el scroll (gira, se acerca y flota un poco) y la ficha se queda fija mientras pasa.
// Al final, un botón abre el panel con los 7 proyectos.
(function () {
  var sec = document.querySelector("section.wk");
  if (!sec) return;
  var g = window.gsap,
    ST = window.ScrollTrigger;
  var MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches && g && ST;

  var css = `
.wk.vb{padding-bottom:27vh}
.wk.vb .cap{display:none}
.wk.vb .case{width:100%;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:0 4vw;align-items:start;margin:0 0 var(--sec)}
.wk.vb .case:nth-of-type(even){grid-template-columns:minmax(0,1fr) minmax(0,1.45fr)}
.wk.vb .case:nth-of-type(even) .media{order:2}
.wk.vb .case .media{border-radius:10px}
.wk.vb .case .txt{position:sticky;top:20vh}
.wk.vb .case:not(.more-card){cursor:pointer}
.case-link{text-decoration:none}
.case-link::after{content:"";display:inline-block;width:.42em;height:.42em;margin-left:.25em;border-top:2px solid currentColor;border-right:2px solid currentColor;transform:translateY(-.32em) rotate(45deg) scale(.6);opacity:0;transition:opacity .4s,transform .6s cubic-bezier(.2,.7,.2,1)}
.wk.vb .case:hover .case-link::after,.case-link:focus-visible::after{opacity:1;transform:translateY(-.32em) rotate(45deg) scale(1)}
.wk.vb .case:hover .media .in{transform:scale(1.03);transition:transform 1s cubic-bezier(.2,.7,.2,1)}
.wk.vb .case .case-top{margin:0 0 20px}
.wk.vb .case h3{margin:0 0 18px;font-size:var(--t-l)}
.wk.vb .meta{display:flex;flex-wrap:wrap;gap:8px 28px;margin-top:18px;padding-top:14px;border-top:1px solid var(--line);font-size:var(--t-sm)}
.wk.vb .meta span{color:var(--dim)}.wk.vb .meta a{color:inherit;text-decoration:underline;text-underline-offset:4px}.wk.vb .meta .priv{color:var(--dim)}
/* los otros cuatro */
.mo-btn{text-align:center;margin-top:-12vh;padding:0 0 6vh}
.mo-btn p{margin:0 0 28px;color:var(--dim);font-size:var(--t-body)}
.mo-btn .mo-a{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:12px;padding:13px 28px;border:1px solid rgba(255,255,255,.35);border-radius:999px;font-size:clamp(16px,1.35vw,20px);letter-spacing:-.03em;transition:background .4s,color .4s}
.mo-btn .mo-a span{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:1.15em}
.mo-btn .mo-a:hover,.mo-btn .mo-a:focus-visible{background:#fff;color:#000}
@media(max-width:860px){
 .wk.vb .case,.wk.vb .case:nth-of-type(even){display:block;min-height:0;margin-bottom:16vh}
 .wk.vb .case .media,.wk.vb .case .txt{position:static}.wk.vb .case .txt{margin-top:20px}
}`;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  sec.classList.add("vb");

  // ficha: el tipo, el estado y los datos que iban sobre la captura pasan a la columna de texto
  sec.querySelectorAll(".case:not(.more-card)").forEach(function (c) {
    var cap = c.querySelector(".cap"),
      top = c.querySelector(".case-top"),
      h3 = c.querySelector(":scope > h3");
    var txt = document.createElement("div");
    txt.className = "txt";
    if (top) txt.appendChild(top);
    if (h3) txt.appendChild(h3);
    c.querySelectorAll(":scope > p").forEach(function (p) {
      txt.appendChild(p);
    });
    if (cap) {
      var meta = document.createElement("div");
      meta.className = "meta";
      [].forEach.call(cap.children, function (sp, i) {
        var d = document.createElement(i === 2 ? "div" : "span");
        d.innerHTML =
          i === 0 ? sp.innerHTML.split("<br>").pop() : sp.innerHTML.replace(/<br>/g, " · "); // el tipo ya está arriba
        meta.appendChild(d);
      });
      txt.appendChild(meta);
    }
    c.appendChild(txt);
  });

  // los otros cuatro: una frase con sus nombres y un botón que abre el panel con los 7
  var card = sec.querySelector(".more-card");
  var DATA = window.DATA,
    U = DATA.ui,
    IDS = ["hache-film", "nido"];
  var names = DATA.projects
    .filter(function (p) {
      return IDS.indexOf(p.id) < 0;
    })
    .map(function (p) {
      return p.n;
    });
  var btn = document.createElement("div");
  btn.className = "mo-btn";
  btn.innerHTML =
    "<p>" +
    U.work.others.replace("{list}", names.join(", ").replace(/, ([^,]*)$/, U.and + "$1")) +
    '</p><a class="mo-a" href="' +
    DATA.paths.trabajo +
    '">' +
    U.work.more +
    "</a>";
  card.replaceWith(btn);

  // cada tarjeta lleva a su página de detalle: el título es el enlace (teclado) y toda la tarjeta responde al clic
  sec.querySelectorAll(".case:not(.more-card)").forEach(function (c, k) {
    var url = DATA.paths.proyecto + "?p=" + IDS[k],
      h = c.querySelector("h3");
    if (h) h.innerHTML = '<a class="case-link" href="' + url + '">' + h.innerHTML + "</a>";
    c.addEventListener("click", function (e) {
      if (!e.target.closest("a")) location.href = url;
    });
  });

  // la animación de la versión original choca con la de esta: se quita
  if (ST)
    ST.getAll().forEach(function (t) {
      if (t.trigger && sec.contains(t.trigger)) {
        if (t.animation) t.animation.kill();
        t.kill();
      }
    });
  if (g) g.set(sec.querySelectorAll(".media, .media .in"), { clearProps: "all" });
  if (MOTION) {
    sec.querySelectorAll(".case:not(.more-card)").forEach(function (c) {
      var m = c.querySelector(".media"),
        inn = m.querySelector(".in"),
        dev = m.querySelectorAll(".lap, .pho"),
        t = c.querySelector(".txt");
      var odd = [].indexOf.call(sec.querySelectorAll(".case:not(.more-card)"), c) % 2 ? -1 : 1;
      g.set(m, { clipPath: "inset(12% 10% 12% 10% round 10px)" });
      var tl = g.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: c, start: "top 90%", end: "bottom 15%", scrub: 0.6 },
      });
      tl.to(m, { clipPath: "inset(0% 0% 0% 0% round 10px)", duration: 0.3 }, 0)
        .fromTo(inn, { scale: 1.2, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 0.35 }, 0)
        .fromTo(
          dev,
          { rotateY: -22 * odd, rotateX: 16 },
          { rotateY: 0, rotateX: 4, duration: 0.45 },
          0
        )
        .to(inn, { scale: 1.12, duration: 0.35 }, 0.45)
        .to(dev, { rotateY: 10 * odd, rotateX: 0, duration: 0.35 }, 0.45)
        .fromTo(
          t.children,
          { opacity: 0, y: 40, filter: "blur(12px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.02, duration: 0.08 },
          0.02
        )
        .fromTo(m, { yPercent: 6 }, { yPercent: -6, duration: 1 }, 0)
        .to([m, t], { opacity: 0.25, duration: 0.12 }, 0.88); // sin desenfoque: sobre capturas grandes repinta en cada fotograma
    });
    g.from(btn.children, {
      opacity: 0,
      y: 30,
      filter: "blur(10px)",
      stagger: 0.06,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: { trigger: btn, start: "top 85%" },
    });
  }
})();
