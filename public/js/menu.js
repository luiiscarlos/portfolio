// Menú del móvil: el botón de la cabecera abre la navegación a pantalla completa.
// Va delegado en el documento porque en las páginas interiores la cabecera la crea data.js después.
(function () {
  var d = document;
  var mq = matchMedia("(max-width: 699px)");

  // la hora de Murcia abajo del menú, viva solo mientras está abierto
  var tick = 0,
    fmt = new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/Madrid",
    });
  function clock(hd) {
    var t = hd.querySelector(".mn-time");
    if (t) t.textContent = fmt.format(new Date());
  }

  function set(hd, open) {
    hd.classList.toggle("open", open);
    clearInterval(tick);
    if (open) (clock(hd), (tick = setInterval(clock, 1000, hd)));
    d.documentElement.classList.toggle("mn-open", open);
    hd.querySelector(".mn-btn").setAttribute("aria-expanded", open ? "true" : "false");
    if (open) hd.querySelector("nav a").focus({ preventScroll: true });
  }
  function close(focusBtn) {
    var hd = d.querySelector(".hd.open");
    if (!hd) return;
    set(hd, false);
    if (focusBtn) hd.querySelector(".mn-btn").focus();
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest(".mn-btn");
    if (b) {
      var hd = b.closest(".hd");
      set(hd, !hd.classList.contains("open"));
    } else if (e.target.closest(".hd nav a")) close(false);
  });
  d.addEventListener("keydown", function (e) {
    var hd = d.querySelector(".hd.open");
    if (!hd) return;
    if (e.key === "Escape") close(true);
    // con el menú abierto, el tabulador da la vuelta dentro de la cabecera y no se va a la página de detrás
    if (e.key === "Tab") {
      var f = [].slice.call(hd.querySelectorAll("a, button")),
        i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) (f[f.length - 1].focus(), e.preventDefault());
      else if (!e.shiftKey && i === f.length - 1) (f[0].focus(), e.preventDefault());
    }
  });
  // al pasar a pantalla ancha el menú desaparece: que no se quede el scroll bloqueado
  mq.addEventListener("change", function () {
    close(false);
  });
})();
