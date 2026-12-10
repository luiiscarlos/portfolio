// Datos reales del portfolio (de src/data e src/i18n/ui.ts) y piezas comunes de las páginas interiores.
window.DATA = {
  email: 'hello@luisworks.dev',
  github: 'https://github.com/luiiscarlos',
  linkedin: 'https://linkedin.com/in/luiiscarlos',
  projects: [
    { id: 'gomur', n: 'GoMur', kind: 'App de transporte', role: 'Full stack', status: 'En desarrollo', shape: 'portrait',
      intro: 'API REST y app móvil del transporte público de Murcia: los autobuses de TUM, el tranvía y las interurbanas del CTM. Un monorepo con backend hexagonal en Spring Boot y cliente en Expo, unidos solo por HTTP.',
      body: [
        'GoMur reúne el transporte público de Murcia en un solo sitio: los autobuses urbanos de TUM, el tranvía y las líneas interurbanas del CTM. Son dos cosas a la vez: una API REST que modela la red y una app móvil que la consume.',
        'El repositorio es un monorepo con dos subproyectos autónomos. api/ es un backend de Spring Boot 4.1 sobre Java 21 con PostgreSQL alojado en Supabase, construido con Maven y empaquetado en Docker. mobile/ es un cliente en Expo escrito en TypeScript, con su propio toolchain de Node. No hay más acoplamiento que HTTP: la app solo conoce la URL de la API, así que cualquiera de los dos lados se puede reconstruir o desplegar sin tocar el otro.',
        'El backend sigue una arquitectura hexagonal, puertos y adaptadores, organizada por features y no por capas, de modo que el dominio no depende ni de la base de datos ni del framework web. Un Makefile en la raíz es el único punto de entrada a todo: make run-api levanta el backend en su perfil dev y sigue los logs, y make run-app arranca Expo y muestra el código QR.',
        'La API se despliega en Railway directamente desde el monorepo, apuntando la raíz del servicio a api/ para que detecte ahí el Dockerfile. La app se prueba en un iPhone físico con Expo Go y en el emulador de Android, lo que mantiene todo el ciclo sin necesidad de un Mac ni de una cuenta de desarrollador de pago.',
        'La app aún no está terminada: para publicarla en la App Store falta la licencia de desarrollador de Apple.'
      ],
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'TypeScript', 'React Native', 'Expo'],
      links: [['Código en GitHub', 'https://github.com/luiiscarlos/gomur']],
      gallery: [['/img/gomur-home-page.jpeg', 'Pantalla de inicio'], ['/img/gomur-lines-page.jpeg', 'Listado de líneas'], ['/img/gomur-line-detail-page.jpeg', 'Detalle de una línea'], ['/img/gomur-stop-detail-page.jpeg', 'Detalle de una parada'], ['/img/gomur-tickets-page.jpeg', 'Pantalla de billetes']] },
    { id: 'nido', n: 'Nido', kind: 'Cliente de correo', role: 'Fork y mantenimiento', status: 'v0.3.0', shape: 'landscape',
      intro: 'Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less.',
      body: ['Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less. Los errores se envían a su propio Sentry.'],
      stack: ['TypeScript', 'Electron', 'React', 'Less'],
      links: [['Repositorio privado', '']],
      gallery: [['/img/nido.png', 'Bandeja de entrada de Nido']] },
    { id: 'hache-film', n: 'Jorge Hache Film', nIt: 'Film', kind: 'Web de autor', role: 'Freelance', status: 'En producción', shape: 'landscape',
      intro: 'La web de Jorge Hernández, director de fotografía y editor.',
      body: ['Hecha con Astro; las animaciones van con GSAP y el scroll suave con Lenis. El contenido se edita en Sanity y los vídeos salen de Mux, firmados por un Cloudflare Worker con límite por IP.'],
      stack: ['Astro', 'GSAP', 'Lenis', 'Sanity', 'Mux', 'Cloudflare Workers'],
      links: [['Repositorio privado', '']],
      gallery: [['/img/hache-film.png', 'Portada de la web de Jorge Hache Film']] },
    { id: 'academ-iq', n: 'Academ-IQ', kind: 'E-learning', role: 'Proyecto final', status: 'Terminado', shape: 'landscape',
      intro: 'Plataforma de e-learning hecha como proyecto final del grado superior. Sacó un 10 con Matrícula de Honor.',
      body: [
        'Desarrollada como proyecto final de grado, esta plataforma ofrece una experiencia completa de e-learning con arquitectura modular, autenticación segura y sistemas de seguimiento de cursos, gestión del progreso e interacción entre usuarios.',
        'La API está en Java con Spring y PostgreSQL, organizada por módulos y con autenticación; el frontend es Angular con Tailwind.'
      ],
      stack: ['Java', 'Spring', 'PostgreSQL', 'Docker', 'Angular', 'TypeScript', 'Tailwind'],
      links: [['Código en GitHub', 'https://github.com/luiiscarlos/academ-iq-api']],
      gallery: [['/img/academiq-home-page.png', 'Página de inicio'], ['/img/academiq-login-dialog.png', 'Diálogo de inicio de sesión'], ['/img/academiq-dashboard-page.png', 'Panel principal'], ['/img/academiq-course-detail-page.png', 'Detalle de un curso']] },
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
        'Este sitio es un build estático de Astro con islas de React: solo envía JavaScript lo que de verdad lo necesita. El hero hidrata al cargar, todo lo que queda bajo el fold hidrata al entrar en pantalla, y la sección de formación no envía ni un byte de JavaScript.',
        'Es bilingüe sin librería de i18n en tiempo de ejecución. El inglés vive en / y el español en /es/, los dos construidos en compilación desde el mismo árbol de componentes, así que las dos versiones no pueden divergir y Google indexa ambas. Los hechos neutros al idioma viven en ficheros de datos, la prosa en un diccionario tipado, y un desajuste entre idiomas rompe el chequeo de tipos en vez de romper en el navegador.',
        'El sistema de diseño es un puñado de tokens semánticos de color declarados una sola vez en CSS. El modo claro y el oscuro son los mismos componentes leyendo variables distintas, aplicadas antes del primer pintado para que no haya destello del tema equivocado.',
        'Las animaciones son GSAP, siempre con el scope del componente que las crea y siempre revertidas al desmontar, y todas pasan por una comprobación de movimiento reducido.'
      ],
      stack: ['Astro', 'React', 'GSAP', 'Tailwind', 'TypeScript'],
      links: [['luisworks.dev', 'https://luisworks.dev'], ['Código en GitHub', 'https://github.com/luiiscarlos/luiiscarlos-portfolio']],
      gallery: [['/img/portfolio-welcome-section.png', 'Portada'], ['/img/portfolio-projects-section.png', 'Sección de proyectos'], ['/img/portfolio-aboutme-section.png', 'Sección sobre mí'], ['/img/portfolio-project-detail-page.png', 'Página de detalle de un proyecto']] }
  ],
  // etapas: inicio y fin [año, mes]. Fuente: el currículum en PDF y lo que ha confirmado Luis Carlos
  stages: [
    { y: '2021', t: 'Grado medio en SMR', where: 'IES José Luis Martínez Palomo', when: 'De septiembre de 2021 a junio de 2023', from: [2021, 9], to: [2023, 6],
      lead: 'Sistemas microinformáticos y redes, el grado medio con el que empecé.',
      items: [], extraTitle: '', extra: [] },
    { y: '2023', t: 'QUO Telecom', where: 'Técnico de dispositivos móviles', when: 'De marzo a junio de 2023', from: [2023, 3], to: [2023, 6],
      lead: '', items: [], extraTitle: '', extra: [] },
    { y: '2023', t: 'Grado superior en DAM', where: 'IES José Luis Martínez Palomo', when: 'De septiembre de 2023 a junio de 2025', from: [2023, 9], to: [2025, 6],
      lead: 'Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java.',
      items: ['El proyecto final, Academ-IQ, sacó un 10 con Matrícula de Honor: una aplicación web full stack con autenticación de usuarios y gestión de cursos.', 'Un 9,5 sobre 10 en una aplicación de terminal con un algoritmo propio para resolver laberintos en 2D y una pila implementada a mano.', 'Las mejores notas, de forma constante, en persistencia de datos e integración de aplicaciones empresariales.'],
      extraTitle: 'Por mi cuenta, en OpenWebinars', extra: ['Spring Core 5', 'Spring Security', 'Git y Git Flow', 'Principios SOLID y patrones de diseño', 'GitHub', 'TypeScript avanzado', 'Docker', 'Shell en Linux', 'Fundamentos de PHP', 'HTML', 'CSS', 'JavaScript', 'Fundamentos de Angular', 'Angular avanzado'] },
    { y: '2024', t: 'Hospital General Universitario Reina Sofía', where: 'Técnico informático', when: 'De enero a mayo de 2024', from: [2024, 1], to: [2024, 5],
      lead: 'Soporte informático en varios departamentos del hospital, donde una incidencia no puede parar el día.',
      items: ['Di soporte a equipos médicos conectados a la red y a sus periféricos.', 'Instalé software, actualicé sistemas e hice mantenimiento preventivo para que los equipos siguieran fiables y seguros.', 'Diagnostiqué y resolví incidencias técnicas para no interrumpir el trabajo diario del hospital.', 'Instalé, configuré y mantuve ordenadores, portátiles, impresoras y periféricos en varios departamentos.'],
      extraTitle: '', extra: [] },
    { y: '2025', t: 'Parker Work Systems', where: 'Desarrollador de software', when: 'De marzo de 2025 a febrero de 2026, y semanas sueltas hasta noviembre de 2026', from: [2025, 3], to: [2026, 2], loose: [2026, 11],
      lead: 'Un ERP en producción: funcionalidades nuevas, el PHP heredado y la migración del frontend a React. Mi etapa más larga en un entorno profesional.',
      items: ['Implementé funcionalidades y mejoras nuevas en una plataforma ERP en producción.', 'Mantuve y optimicé aplicaciones PHP heredadas, reduciendo deuda técnica con refactorización continua.', 'Participé en la migración del frontend antiguo a React, Next.js y Tailwind CSS.', 'Desarrollé un chat colaborativo en tiempo real dentro del ERP, para que los empleados hablen desde la propia plataforma.', 'Corregí incidencias en producción junto a equipos de otras áreas.', 'Después volví a trabajar con ellos en momentos puntuales: unas semanas de marzo, agosto, la mitad de octubre y noviembre de 2026.'],
      extraTitle: 'Con qué', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap', 'React', 'Next.js', 'Tailwind CSS'] },
    { y: 'Hoy', t: 'Ingeniería Informática en la UNIR', short: 'Ingeniería Informática', where: 'Estudiante y freelance', when: 'Desde marzo de 2026', from: [2026, 3], to: null,
      lead: 'Estudio Ingeniería Informática en la UNIR a tiempo completo y hago algún encargo freelance, como la web de Jorge Hache Film.',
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
    var nav = [['/trabajo', 'Trabajo', 'trabajo'], ['/trayectoria', 'Bio', 'trayectoria'], ['/contacto', 'Contacto', 'contacto']];
    var hd = document.createElement('header'); hd.className = 'hd';
    hd.innerHTML = '<a href="/">Luis Carlos</a><nav aria-label="Páginas">' + nav.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === current ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>';
    document.body.prepend(hd);
    var ft = document.createElement('footer');
    ft.className = 'ft3';
    // mismo pie que la portada, más bajo: fondo de capturas desenfocadas, fundido desde el contenido y el cubo de volver arriba
    ft.innerHTML = '<div class="ft-bg" aria-hidden="true"><img src="/img/hache-film.png" alt=""><img src="/img/gomur-home.jpeg" alt=""><img src="/img/nido.png" alt=""></div>' +
      '<div class="ft2"><div><a class="mail" href="mailto:' + D.email + '">' + D.email + '</a><nav aria-label="Enlaces"><a href="' + D.github + '" target="_blank" rel="noopener">GitHub</a><a href="' + D.linkedin + '" target="_blank" rel="noopener">LinkedIn</a><a href="/cv-luis-carlos.pdf" download="Luis-Carlos-Caicedo-CV.pdf">Currículum</a></nav></div><a class="up" href="#top"><span class="cube-s" aria-hidden="true"><span class="cube"><i class="f0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i><i class="f5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></i></span></span><span class="up-t">Volver arriba</span></a></div><div class="legal2"><span>© 2026 Luis Carlos Caicedo Giraldo</span><span>Murcia, España</span></div>';
    document.body.appendChild(ft);
    if (MOTION) {
      g.fromTo(ft.querySelector('.ft-bg'), { opacity: 0, scale: 1.15 }, { opacity: 0.95, scale: 1, ease: 'none', scrollTrigger: { trigger: ft, start: 'top bottom', end: 'bottom bottom', scrub: true } });
      var up = ft.querySelector('.up');
      if (window.cubeUp) window.cubeUp(up);
    }
    document.querySelectorAll('a[href="#top"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (lenis) lenis.scrollTo(0, { duration: 1.6 }); else scrollTo(0, 0); }); });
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
