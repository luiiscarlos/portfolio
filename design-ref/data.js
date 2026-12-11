// Datos reales del portfolio (de src/data e src/i18n/ui.ts) y piezas comunes de las páginas interiores.
window.DATA = {
  email: 'hello@luisworks.dev',
  github: 'https://github.com/luiiscarlos',
  linkedin: 'https://linkedin.com/in/luiiscarlos',
  projects: [
    { id: 'gomur', n: 'GoMur', kind: 'App de transporte', role: 'Full stack', status: 'En producción', shape: 'portrait',
      intro: 'API REST y app móvil del transporte público de Murcia: los autobuses de TUM, el tranvía y las interurbanas del CTM.',
      body: [
        'GoMur reúne el transporte público de Murcia en un solo sitio: los autobuses urbanos de TUM, el tranvía y las líneas interurbanas del CTM. Son dos cosas a la vez: una API REST que modela la red y una app móvil que la consume.',
        'El repositorio es un monorepo con dos subproyectos autónomos. api/ es un backend de Spring Boot 4.1 sobre Java 21 con PostgreSQL alojado en Supabase, construido con Maven y empaquetado en Docker. mobile/ es un cliente en Expo escrito en TypeScript. No hay más acoplamiento que HTTP: la app solo conoce la URL de la API.',
        'El backend sigue una arquitectura hexagonal, puertos y adaptadores, organizada por features y no por capas, de modo que el dominio no depende ni de la base de datos ni del framework web. Un Makefile en la raíz es el único punto de entrada a todo.',
        'La API se despliega en Railway directamente desde el monorepo. La app se prueba en un iPhone físico con Expo Go y en el emulador de Android, sin necesidad de un Mac ni de una cuenta de desarrollador de pago.'
      ],
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'TypeScript', 'React Native', 'Expo'],
      links: [['gomur-chi.vercel.app', 'https://gomur-chi.vercel.app'], ['Código en GitHub', 'https://github.com/luiiscarlos/gomur']],
      gallery: [['img/gomur-home-page.jpeg', 'Pantalla de inicio'], ['img/gomur-lines-page.jpeg', 'Listado de líneas'], ['img/gomur-line-detail-page.jpeg', 'Detalle de una línea'], ['img/gomur-stop-detail-page.jpeg', 'Detalle de una parada'], ['img/gomur-tickets-page.jpeg', 'Pantalla de billetes']] },
    { id: 'nido', n: 'Nido', kind: 'Cliente de correo', role: 'Fork y mantenimiento', status: 'v0.3.0', shape: 'landscape',
      intro: 'Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less.',
      body: ['Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less. Los errores se envían a su propio Sentry.'],
      stack: ['TypeScript', 'Electron', 'React', 'Less'],
      links: [['Repositorio privado', '']],
      gallery: [['img/nido.png', 'Bandeja de entrada de Nido']] },
    { id: 'hache-film', n: 'Jorge Hache Film', nIt: 'Film', kind: 'Web de autor', role: 'Freelance', status: 'En producción', shape: 'landscape',
      intro: 'La web de Jorge Hernández, director de fotografía y editor.',
      body: ['Hecha con Astro; las animaciones van con GSAP y el scroll suave con Lenis. El contenido se edita en Sanity y los vídeos salen de Mux, firmados por un Cloudflare Worker con límite por IP.'],
      stack: ['Astro', 'GSAP', 'Lenis', 'Sanity', 'Mux', 'Cloudflare Workers'],
      links: [['Repositorio privado', '']],
      gallery: [['img/hache-film.png', 'Portada de la web de Jorge Hache Film']] },
    { id: 'academ-iq', n: 'Academ-IQ', kind: 'E-learning', role: 'Proyecto final', status: 'Terminado', shape: 'landscape',
      intro: 'Plataforma de e-learning hecha como proyecto final del grado. Sacó la nota máxima.',
      body: [
        'Desarrollada como proyecto final de grado, esta plataforma ofrece una experiencia completa de e-learning con arquitectura modular, autenticación segura y sistemas de seguimiento de cursos, gestión del progreso e interacción entre usuarios.',
        'La API está en Java con Spring y PostgreSQL, organizada por módulos y con autenticación; el frontend es Angular con Tailwind.'
      ],
      stack: ['Java', 'Spring', 'PostgreSQL', 'Docker', 'Angular', 'TypeScript', 'Tailwind'],
      links: [['Código en GitHub', 'https://github.com/luiiscarlos/academ-iq-api']],
      gallery: [['img/academiq-home-page.png', 'Página de inicio'], ['img/academiq-login-dialog.png', 'Diálogo de inicio de sesión'], ['img/academiq-dashboard-page.png', 'Panel principal'], ['img/academiq-course-detail-page.png', 'Detalle de un curso']] },
    { id: 'parse-ai', n: 'Parse AI', kind: 'Microservicios con IA', role: 'Backend', status: 'En GitHub', shape: 'none',
      intro: 'Procesa grandes volúmenes de documentos de empresa con IA.',
      body: ['Procesa y organiza grandes volúmenes de documentos empresariales: extrae los datos clave, genera resúmenes y etiquetas con IA y lo almacena todo de forma segura en la nube. Diseñado para agilizar la gestión documental y mejorar las búsquedas mediante filtrado inteligente.'],
      stack: ['Java', 'Spring', 'Spring AI', 'Docker', 'Kafka', 'Eureka'],
      links: [['Código en GitHub', 'https://github.com/luiiscarlos/parse-ai']], gallery: [] },
    { id: 'express-proxy', n: 'Express Proxy', kind: 'Proxy de API', role: 'Backend', status: 'En GitHub', shape: 'none',
      intro: 'Un proxy de API ligero con Express.',
      body: ['Un proxy de API ligero construido con Express, pensado para gestionar la comunicación segura entre servicios de IA y clientes.'],
      stack: ['Node.js', 'Express', 'JavaScript'],
      links: [['Código en GitHub', 'https://github.com/luiiscarlos/expressjs-proxy']], gallery: [] },
    { id: 'portfolio', n: 'Portfolio', kind: 'Frontend', role: 'La versión anterior de esta web', status: 'En GitHub', shape: 'landscape',
      intro: 'Hecho con Astro, React y TypeScript. Soy sobre todo backend; aquí tocó pelearse con el frontend.',
      body: [
        'Este sitio es un build estático de Astro con islas de React: solo envía JavaScript lo que de verdad lo necesita. El hero hidrata al cargar, todo lo que queda bajo el fold hidrata al entrar en pantalla.',
        'Es bilingüe sin librería de i18n en tiempo de ejecución. El inglés vive en / y el español en /es/, los dos construidos en compilación desde el mismo árbol de componentes, y un desajuste entre idiomas rompe el chequeo de tipos en vez de romper en el navegador.',
        'Las animaciones son GSAP, siempre con el scope del componente que las crea y siempre revertidas al desmontar, y todas pasan por una comprobación de movimiento reducido.'
      ],
      stack: ['Astro', 'React', 'GSAP', 'Tailwind', 'TypeScript'],
      links: [['luisworks.dev', 'https://luisworks.dev'], ['Código en GitHub', 'https://github.com/luiiscarlos/luiiscarlos-portfolio']],
      gallery: [['img/portfolio-welcome-section.png', 'Portada'], ['img/portfolio-projects-section.png', 'Sección de proyectos'], ['img/portfolio-aboutme-section.png', 'Sección sobre mí'], ['img/portfolio-project-detail-page.png', 'Página de detalle de un proyecto']] }
  ],
  // etapas: inicio y fin [año, mes]; el DAM solo se conoce por años
  stages: [
    { y: '2023', t: 'Grado superior en DAM', where: 'IES José Luis Martínez Palomo', when: '2023 a 2025', from: [2023, 1], to: [2025, 12], fuzzy: true,
      lead: 'Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java.',
      items: ['El proyecto final, Academ-IQ, sacó la nota máxima: una aplicación web full stack con autenticación de usuarios y gestión de cursos.', 'Un 9,5 sobre 10 en una aplicación de terminal con un algoritmo propio para resolver laberintos en 2D y una pila implementada a mano.', 'Las mejores notas, de forma constante, en persistencia de datos e integración de aplicaciones empresariales.'],
      extraTitle: 'Por mi cuenta, en OpenWebinars', extra: ['Spring Core 5', 'Spring Security', 'Git y Git Flow', 'Principios SOLID y patrones de diseño'] },
    { y: '2024', t: 'QUO Telecom', where: 'Desarrollador junior', when: 'De enero a mayo de 2024', from: [2024, 1], to: [2024, 5],
      lead: 'Software para telecomunicaciones. Aquí aprendí la base del oficio.',
      items: ['Colaboré en el desarrollo de soluciones software para telecomunicaciones.', 'Participé en revisiones de código y aprendí buenas prácticas de los desarrolladores sénior.', 'Contribuí a la depuración y optimización de sistemas ya en marcha.'],
      extraTitle: 'Con qué', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap'] },
    { y: '2024', t: 'Hospital Universitario Reina Sofía', where: 'Desarrollador web', when: 'De junio de 2024 a marzo de 2025', from: [2024, 6], to: [2025, 3],
      lead: 'Aplicaciones web para la gestión del hospital, con datos sanitarios donde importan la fiabilidad y la normativa.',
      items: ['Desarrollé y mantuve aplicaciones web para los sistemas de gestión hospitalaria.', 'Hablaba los requisitos directamente con el personal médico.', 'Mejoré el rendimiento del sistema y la experiencia de uso con un desarrollo iterativo.'],
      extraTitle: 'Con qué', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap'] },
    { y: '2025', t: 'Parker Work Systems', where: 'Desarrollador de software', when: 'De abril de 2025 a febrero de 2026', from: [2025, 4], to: [2026, 2],
      lead: 'Funcionalidades completas dentro de un sistema que ya funcionaba, codo con codo con el equipo. Mi etapa más larga en un entorno profesional.',
      items: ['Participé en el desarrollo completo de funcionalidades, colaborando de cerca con el equipo.', 'Me integré en un sistema ya establecido, sin partir de cero.', 'Mis aportaciones constantes ayudaron a avanzar en las mejoras y actualizaciones del sistema.'],
      extraTitle: 'Con qué', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap'] },
    { y: 'Hoy', t: 'Ahora', where: 'Estudiante y freelance', when: 'Desde marzo de 2026', from: [2026, 3], to: null,
      lead: 'Estudio a tiempo completo y hago algún encargo freelance, como la web de Jorge Hache Film.',
      items: [], extraTitle: '', extra: [] }
  ]
};

// Piezas comunes: cabecera, pie, scroll suave y letras partidas.
window.SUB = (function () {
  var D = window.DATA;
  var g = window.gsap, ST = window.ScrollTrigger;
  var MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches && !!g && !!ST;
  if (g && ST) g.registerPlugin(ST);
  var lenis = null;
  if (MOTION && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
  }
  function chrome(current) {
    var nav = [['trabajo.html', 'Trabajo', 'trabajo'], ['trayectoria.html', 'Bio', 'trayectoria'], ['contacto.html', 'Contacto', 'contacto']];
    var hd = document.createElement('header'); hd.className = 'hd';
    hd.innerHTML = '<a href="index.html">Luis Carlos</a><nav aria-label="Páginas">' + nav.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === current ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>';
    document.body.prepend(hd);
    var ft = document.createElement('footer');
    ft.className = 'ft3';
    // mismo pie que la portada, más bajo: fondo de capturas desenfocadas, fundido desde el contenido y el cubo de volver arriba
    ft.innerHTML = '<div class="ft-bg" aria-hidden="true"><img src="img/hache-film.png" alt=""><img src="img/gomur-home.jpeg" alt=""><img src="img/nido.png" alt=""></div>' +
      '<div class="ft2"><div><a class="mail" href="mailto:' + D.email + '">' + D.email + '</a><nav aria-label="Enlaces"><a href="' + D.github + '" target="_blank" rel="noopener">GitHub</a><a href="' + D.linkedin + '" target="_blank" rel="noopener">LinkedIn</a></nav></div><a class="up" href="#top"><span class="cube-s" aria-hidden="true"><span class="cube"><i class="f0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i></span></span><span class="up-t">Volver arriba</span></a></div><div class="legal2"><span>© 2026 Luis Carlos Caicedo Giraldo</span><span>Murcia, España</span></div>';
    document.body.appendChild(ft);
    if (MOTION) {
      g.fromTo(ft.querySelector('.ft-bg'), { opacity: 0, scale: 1.15 }, { opacity: 0.95, scale: 1, ease: 'none', scrollTrigger: { trigger: ft, start: 'top bottom', end: 'bottom bottom', scrub: true } });
      var up = ft.querySelector('.up');
      up.addEventListener('click', function () {
        g.timeline().to(up.querySelector('.cube-s'), { y: -60, scale: 0.6, opacity: 0, filter: 'blur(6px)', duration: 0.6, ease: 'power3.in' })
          .set(up.querySelector('.cube-s'), { y: 40 }).to(up.querySelector('.cube-s'), { y: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out', delay: 1.2 });
      });
    }
    document.querySelectorAll('a[href="#top"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else scrollTo(0, 0); }); });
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
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
            var ws = document.createElement('span'); ws.className = 'w';
            w.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; ws.appendChild(s); out.push(s); });
            f.appendChild(ws);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.querySelectorAll('.w').forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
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
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
            var s = document.createElement('span'); s.textContent = w; f.appendChild(s); out.push(s);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    return out;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  return { D: D, g: g, ST: ST, MOTION: MOTION, lenis: lenis, chrome: chrome, split: split, words: words, esc: esc };
})();
