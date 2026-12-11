// Cubo de volver arriba: gira despacio, acelera al pasar por encima y, al pulsarlo, sube rodando
// cara a cara hasta arriba de la pantalla mientras la página hace scroll (el scroll lo pone cada página).
window.cubeUp = function (btn) {
  var g = window.gsap;
  if (!g || !btn || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var box = btn.querySelector('.cube-s'), cube = box.querySelector('.cube');
  cube.style.animation = 'none';
  g.set(cube, { rotationX: -22 });
  var spin = g.to(cube, { rotationY: '+=360', duration: 9, ease: 'none', repeat: -1 });
  function speed(n) { g.to(spin, { timeScale: n, duration: 0.6, ease: 'power2.out' }); }
  btn.addEventListener('pointerenter', function () { speed(5); });
  btn.addEventListener('pointerleave', function () { speed(1); });
  btn.addEventListener('click', function () {
    // un gemelo fijo en pantalla hace el viaje; el original se esconde hasta que acaba
    var r = box.getBoundingClientRect(), gh = box.cloneNode(true), c2 = gh.querySelector('.cube');
    gh.style.cssText = 'position:fixed;z-index:60;pointer-events:none;margin:0;left:' + r.left + 'px;top:' + r.top + 'px';
    document.body.appendChild(gh);
    g.set(c2, { rotationX: -22, rotationY: g.getProperty(cube, 'rotationY') });
    g.set(box, { opacity: 0 });
    var steps = Math.max(4, Math.round((r.top - 70) / r.height));
    g.timeline({ onComplete: function () { gh.remove(); g.to(box, { opacity: 1, duration: 0.6 }); } })
      .to(c2, { rotationX: '+=' + 90 * steps, rotationY: '+=90', duration: 1.6, ease: 'power2.inOut' }, 0)
      .to(gh, { y: 64 - r.top, duration: 1.6, ease: 'power2.inOut' }, 0)
      .to(gh, { scale: 0.4, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.5);
  });
};
