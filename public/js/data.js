// Piezas comunes de las páginas interiores. Los datos y textos del idioma de la página los deja Astro en window.DATA
// (salen de src/i18n/site.mjs).
// Piezas comunes: cabecera, pie, scroll suave y letras partidas.
window.SUB = (function () {
  var D = window.DATA;
  var g = window.gsap,
    ST = window.ScrollTrigger;
  var MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches && !!g && !!ST;
  if (g && ST) g.registerPlugin(ST);
  var lenis = null;
  if (MOTION && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ST.update);
    g.ticker.add(function (t) {
      lenis.raf(t * 1000);
    });
    g.ticker.lagSmoothing(0);
  }
  var U = D.ui,
    LANG = D.lang;
  // enlace al otro idioma: la misma página, con la misma consulta (?p=...)
  function langLink() {
    var k = document.documentElement.dataset.page || "home";
    return (
      '<a class="lang" href="' +
      D.alt[k] +
      location.search +
      '" hreflang="' +
      (LANG === "es" ? "en" : "es") +
      '" lang="' +
      (LANG === "es" ? "en" : "es") +
      '" aria-label="' +
      (LANG === "es" ? "EN, " : "ES, ") +
      U.other +
      '">' +
      (LANG === "es" ? "EN" : "ES") +
      "</a>"
    );
  }
  function chrome(current) {
    var nav = ["trabajo", "trayectoria", "contacto"];
    var hd = document.createElement("header");
    hd.className = "hd";
    hd.innerHTML =
      '<a class="brand" href="' +
      D.paths.home +
      '">Luis Carlos</a>' +
      '<button class="mn-btn" type="button" aria-expanded="false" aria-controls="mn" aria-label="' +
      U.menu +
      '"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="l1" d="M4 9h16"/><path class="l2" d="M4 15h16"/></svg></button>' +
      '<nav id="mn" aria-label="' +
      U.pagesAria +
      '">' +
      nav
        .map(function (k) {
          return (
            '<a href="' +
            D.paths[k] +
            '"' +
            (k === current ? ' aria-current="page"' : "") +
            ">" +
            U.nav[k] +
            "</a>"
          );
        })
        .join("") +
      langLink() +
      // abajo del menú del móvil: el correo, los enlaces y Murcia con la hora (menu.css lo oculta en pantalla ancha)
      '<div class="mn-x"><a class="mn-mail" href="mailto:' +
      D.email +
      '">' +
      D.email +
      '</a><p><a href="' +
      D.github +
      '" target="_blank" rel="noopener">GitHub</a><a href="' +
      D.linkedin +
      '" target="_blank" rel="noopener">LinkedIn</a><a href="/cv-luis-carlos.pdf" download="Luis-Carlos-Caicedo-CV.pdf">' +
      U.cv +
      '</a></p><p class="mn-meta"><span>' +
      U.place +
      '</span><span class="mn-time"></span></p></div>' +
      "</nav>";
    document.body.prepend(hd);
    // fuera de .hd para que su mix-blend-mode no le cambie los colores al limón
    var mk = document.createElement("img");
    mk.className = "mk";
    mk.src = "/favicon.svg?v=3";
    mk.alt = "";
    mk.setAttribute("aria-hidden", "true");
    hd.after(mk);
    // resumen de todas las páginas de la web, también en el pie de la portada
    function sitemap() {
      var M = U.sitemap;
      function a(href, t) {
        return '<a href="' + href + '">' + t + "</a>";
      }
      return (
        '<div class="sm"><nav aria-label="' +
        M.pages +
        '"><h3>' +
        M.pages +
        "</h3>" +
        a(D.paths.home, M.home) +
        a(D.paths.trabajo, U.nav.trabajo) +
        a(D.paths.trayectoria, U.nav.trayectoria) +
        a(D.paths.contacto, U.nav.contacto) +
        '</nav><nav aria-label="' +
        M.projects +
        '"><h3>' +
        M.projects +
        "</h3>" +
        D.projects
          .map(function (p) {
            var n = p.nIt
              ? esc(p.n.slice(0, -p.nIt.length)) + '<span class="it">' + esc(p.nIt) + "</span>"
              : esc(p.n);
            return a(D.paths.proyecto + "?p=" + p.id, n);
          })
          .join("") +
        '</nav><nav aria-label="' +
        M.links +
        '"><h3>' +
        M.links +
        "</h3>" +
        '<a href="' +
        D.github +
        '" target="_blank" rel="noopener">GitHub</a><a href="' +
        D.linkedin +
        '" target="_blank" rel="noopener">LinkedIn</a><a href="/cv-luis-carlos.pdf" download="Luis-Carlos-Caicedo-CV.pdf">' +
        U.cv +
        "</a></nav></div>"
      );
    }
    var ft = document.createElement("footer");
    ft.className = "ft3";
    // mismo pie que la portada, más bajo: fondo de capturas desenfocadas, fundido desde el contenido y el cubo de volver arriba
    ft.innerHTML =
      '<div class="ft-bg" aria-hidden="true"><img src="/img/hache-film.png" alt=""><img src="/img/gomur-home.jpeg" alt=""><img src="/img/nido-correo.webp" alt=""></div>' +
      '<div class="ft2"><div><a class="mail" href="mailto:' +
      D.email +
      '">' +
      D.email +
      "</a></div>" +
      sitemap() +
      '<a class="up" href="#top"><span class="cube-s" aria-hidden="true"><span class="cube"><i class="f0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i></span></span><span class="up-t">' +
      U.up +
      '</span></a></div><div class="legal2"><span>© 2026 Luis Carlos Caicedo Giraldo</span><nav aria-label="' +
      U.legal.aria +
      '"><a href="' +
      D.paths.privacidad +
      '">' +
      U.legal.privacy +
      '</a><a href="' +
      D.paths.legal +
      '">' +
      U.legal.notice +
      "</a></nav><span>" +
      U.place +
      "</span></div>";
    document.body.appendChild(ft);
    if (MOTION) {
      g.fromTo(
        ft.querySelector(".ft-bg"),
        { opacity: 0, scale: 1.15 },
        {
          opacity: 0.95,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ft, start: "top bottom", end: "bottom bottom", scrub: true },
        }
      );
      var up = ft.querySelector(".up");
      if (window.cubeUp) window.cubeUp(up);
      ft.querySelectorAll(".legal2 a").forEach(function (a) {
        a.addEventListener("mouseenter", function () {
          window.shuffleText(a);
        });
      });
    }
    document.querySelectorAll('a[href="#top"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else scrollTo(0, 0);
      });
    });
  }
  // parte el texto de un elemento en letras (dentro de palabras que no se cortan); devuelve las letras
  function split(el) {
    var out = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) {
              f.appendChild(document.createTextNode(" "));
              return;
            }
            var ws = document.createElement("span");
            ws.className = "w";
            w.split("").forEach(function (ch) {
              var s = document.createElement("span");
              s.className = "ch";
              s.textContent = ch;
              ws.appendChild(s);
              out.push(s);
            });
            f.appendChild(ws);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    if (!el.getAttribute("aria-label"))
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    el.querySelectorAll(".w").forEach(function (w) {
      w.setAttribute("aria-hidden", "true");
    });
    return out;
  }
  // parte en palabras, para que el texto se ilumine al leerlo
  function words(el) {
    var out = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) {
              f.appendChild(document.createTextNode(w));
              return;
            }
            var s = document.createElement("span");
            s.textContent = w;
            f.appendChild(s);
            out.push(s);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    return out;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // minúscula inicial para unir «dónde, cuándo» en una frase
  function lc(s) {
    return s.charAt(0).toLowerCase() + s.slice(1);
  }
  function project(id) {
    return D.paths.proyecto + "?p=" + id;
  }
  return {
    D: D,
    U: U,
    LANG: LANG,
    g: g,
    ST: ST,
    MOTION: MOTION,
    lenis: lenis,
    chrome: chrome,
    split: split,
    words: words,
    esc: esc,
    lc: lc,
    project: project,
    langLink: langLink,
  };
})();
