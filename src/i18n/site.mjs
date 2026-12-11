// Textos y datos del sitio en español e inglés. Es la única fuente: Astro los usa para generar las páginas
// y cada página le pasa al navegador los de su idioma en window.DATA (lo leen los scripts de public/js).
// Fuente de los datos: el currículum en PDF y lo que ha confirmado Luis Carlos. No inventar nada aquí.

export const LANGS = ['es', 'en'];

// rutas de cada página en cada idioma
export const PATHS = {
  home: { es: '/es/', en: '/en/' },
  trabajo: { es: '/es/trabajo/', en: '/en/work/' },
  trayectoria: { es: '/es/trayectoria/', en: '/en/bio/' },
  proyecto: { es: '/es/proyecto/', en: '/en/project/' },
  contacto: { es: '/es/contacto/', en: '/en/contact/' }
};
export function path(key, lang) { return PATHS[key][lang]; }

const COMMON = {
  email: 'hello@luisworks.dev',
  github: 'https://github.com/luiiscarlos',
  linkedin: 'https://linkedin.com/in/luiiscarlos'
};

// lo que no cambia con el idioma; los textos van aparte, por id
const PROJECTS = [
  { id: 'gomur', n: 'GoMur', shape: 'portrait', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'TypeScript', 'React Native', 'Expo'],
    links: ['https://github.com/luiiscarlos/gomur'], gallery: ['/img/gomur-home-page.jpeg', '/img/gomur-lines-page.jpeg', '/img/gomur-line-detail-page.jpeg', '/img/gomur-stop-detail-page.jpeg', '/img/gomur-tickets-page.jpeg'] },
  { id: 'nido', n: 'Nido', shape: 'landscape', stack: ['TypeScript', 'Electron', 'React', 'Less'], links: [''], gallery: ['/img/nido.png'] },
  { id: 'hache-film', n: 'Jorge Hache Film', nIt: 'Film', shape: 'landscape', stack: ['Astro', 'GSAP', 'Lenis', 'Sanity', 'Mux', 'Cloudflare Workers'], links: [''], gallery: ['/img/hache-film.png'] },
  { id: 'academ-iq', n: 'Academ-IQ', shape: 'landscape', stack: ['Java', 'Spring', 'PostgreSQL', 'Docker', 'Angular', 'TypeScript', 'Tailwind'],
    links: ['https://github.com/luiiscarlos/academ-iq-api'], gallery: ['/img/academiq-home-page.png', '/img/academiq-login-dialog.png', '/img/academiq-dashboard-page.png', '/img/academiq-course-detail-page.png'] },
  { id: 'parse-ai', n: 'Parse AI', shape: 'none', stack: ['Java', 'Spring', 'Spring AI', 'Docker', 'Kafka', 'Eureka'], links: ['https://github.com/luiiscarlos/parse-ai'], gallery: [] },
  { id: 'express-proxy', n: 'Express Proxy', shape: 'none', stack: ['Node.js', 'Express', 'JavaScript'], links: ['https://github.com/luiiscarlos/expressjs-proxy'], gallery: [] },
  { id: 'portfolio', n: 'Portfolio', shape: 'landscape', stack: ['Astro', 'React', 'GSAP', 'Tailwind', 'TypeScript'],
    links: ['https://luisworks.dev', 'https://github.com/luiiscarlos/luiiscarlos-portfolio'], gallery: ['/img/portfolio-welcome-section.png', '/img/portfolio-projects-section.png', '/img/portfolio-aboutme-section.png', '/img/portfolio-project-detail-page.png'] }
];

// etapas: inicio y fin [año, mes]; loose alarga con semanas sueltas
const STAGES = [
  { y: '2021', from: [2021, 9], to: [2023, 6] },
  { y: '2023', from: [2023, 3], to: [2023, 6] },
  { y: '2023', from: [2023, 9], to: [2025, 6] },
  { y: '2024', from: [2024, 1], to: [2024, 5] },
  { y: '2025', from: [2025, 3], to: [2026, 2], loose: [2026, 11] },
  { y: null, from: [2026, 3], to: null }
];

const TEXT = {
  es: {
    projects: {
      gomur: { kind: 'App de transporte', role: 'Full stack', status: 'En desarrollo',
        intro: 'API REST y app móvil del transporte público de Murcia: los autobuses de TUM, el tranvía y las interurbanas del CTM. Un monorepo con backend hexagonal en Spring Boot y cliente en Expo, unidos solo por HTTP.',
        body: [
          'GoMur reúne el transporte público de Murcia en un solo sitio: los autobuses urbanos de TUM, el tranvía y las líneas interurbanas del CTM. Son dos cosas a la vez: una API REST que modela la red y una app móvil que la consume.',
          'El repositorio es un monorepo con dos subproyectos autónomos. api/ es un backend de Spring Boot 4.1 sobre Java 21 con PostgreSQL alojado en Supabase, construido con Maven y empaquetado en Docker. mobile/ es un cliente en Expo escrito en TypeScript, con su propio toolchain de Node. No hay más acoplamiento que HTTP: la app solo conoce la URL de la API, así que cualquiera de los dos lados se puede reconstruir o desplegar sin tocar el otro.',
          'El backend sigue una arquitectura hexagonal, puertos y adaptadores, organizada por features y no por capas, de modo que el dominio no depende ni de la base de datos ni del framework web. Un Makefile en la raíz es el único punto de entrada a todo: make run-api levanta el backend en su perfil dev y sigue los logs, y make run-app arranca Expo y muestra el código QR.',
          'La API se despliega en Railway directamente desde el monorepo, apuntando la raíz del servicio a api/ para que detecte ahí el Dockerfile. La app se prueba en un iPhone físico con Expo Go y en el emulador de Android, lo que mantiene todo el ciclo sin necesidad de un Mac ni de una cuenta de desarrollador de pago.',
          'La app aún no está terminada: para publicarla en la App Store falta la licencia de desarrollador de Apple.'
        ],
        links: ['Código en GitHub'], gallery: ['Pantalla de inicio', 'Listado de líneas', 'Detalle de una línea', 'Detalle de una parada', 'Pantalla de billetes'] },
      nido: { kind: 'Cliente de correo', role: 'Fork y mantenimiento', status: 'v0.3.0',
        intro: 'Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less.',
        body: ['Fork de Mailspring en TypeScript sobre Electron, con la interfaz en React y los estilos en Less. Los errores se envían a su propio Sentry.'],
        links: ['Repositorio privado'], gallery: ['Bandeja de entrada de Nido'] },
      'hache-film': { kind: 'Web de autor', role: 'Freelance', status: 'En producción',
        intro: 'La web de Jorge Hernández, director de fotografía y editor.',
        body: ['Hecha con Astro; las animaciones van con GSAP y el scroll suave con Lenis. El contenido se edita en Sanity y los vídeos salen de Mux, firmados por un Cloudflare Worker con límite por IP.'],
        links: ['Repositorio privado'], gallery: ['Portada de la web de Jorge Hache Film'] },
      'academ-iq': { kind: 'E-learning', role: 'Proyecto final', status: 'Terminado',
        intro: 'Plataforma de e-learning hecha como proyecto final del grado superior. Sacó un 10 con Matrícula de Honor.',
        body: [
          'Desarrollada como proyecto final de grado, esta plataforma ofrece una experiencia completa de e-learning con arquitectura modular, autenticación segura y sistemas de seguimiento de cursos, gestión del progreso e interacción entre usuarios.',
          'La API está en Java con Spring y PostgreSQL, organizada por módulos y con autenticación; el frontend es Angular con Tailwind.'
        ],
        links: ['Código en GitHub'], gallery: ['Página de inicio', 'Diálogo de inicio de sesión', 'Panel principal', 'Detalle de un curso'] },
      'parse-ai': { kind: 'Microservicios con IA', role: 'Backend', status: 'En GitHub',
        intro: 'Procesa grandes volúmenes de documentos de empresa con IA.',
        body: ['Procesa y organiza grandes volúmenes de documentos empresariales: extrae los datos clave, genera resúmenes y etiquetas con IA y lo almacena todo de forma segura en la nube. Diseñado para agilizar la gestión documental y mejorar las búsquedas mediante filtrado inteligente.'],
        links: ['Código en GitHub'], gallery: [] },
      'express-proxy': { kind: 'Proxy de API', role: 'Backend', status: 'En GitHub',
        intro: 'Un proxy de API ligero con Express.',
        body: ['Un proxy de API ligero construido con Express, pensado para gestionar la comunicación segura entre servicios de IA y clientes.'],
        links: ['Código en GitHub'], gallery: [] },
      portfolio: { kind: 'Frontend', role: 'La versión anterior de esta web', status: 'En GitHub',
        intro: 'Hecho con Astro, React y TypeScript. Soy sobre todo backend; aquí tocó pelearse con el frontend.',
        body: [
          'Este sitio es un build estático de Astro con islas de React: solo envía JavaScript lo que de verdad lo necesita. El hero hidrata al cargar, todo lo que queda bajo el fold hidrata al entrar en pantalla, y la sección de formación no envía ni un byte de JavaScript.',
          'Es bilingüe sin librería de i18n en tiempo de ejecución. El inglés vive en / y el español en /es/, los dos construidos en compilación desde el mismo árbol de componentes, así que las dos versiones no pueden divergir y Google indexa ambas. Los hechos neutros al idioma viven en ficheros de datos, la prosa en un diccionario tipado, y un desajuste entre idiomas rompe el chequeo de tipos en vez de romper en el navegador.',
          'El sistema de diseño es un puñado de tokens semánticos de color declarados una sola vez en CSS. El modo claro y el oscuro son los mismos componentes leyendo variables distintas, aplicadas antes del primer pintado para que no haya destello del tema equivocado.',
          'Las animaciones son GSAP, siempre con el scope del componente que las crea y siempre revertidas al desmontar, y todas pasan por una comprobación de movimiento reducido.'
        ],
        links: ['luisworks.dev', 'Código en GitHub'], gallery: ['Portada', 'Sección de proyectos', 'Sección sobre mí', 'Página de detalle de un proyecto'] }
    },
    stages: [
      { t: 'Grado medio en SMR', where: 'IES José Luis Martínez Palomo', when: 'De septiembre de 2021 a junio de 2023',
        lead: 'Sistemas microinformáticos y redes, el grado medio con el que empecé.', items: [], extraTitle: '', extra: [] },
      { t: 'QUO Telecom', where: 'Técnico de dispositivos móviles', when: 'De marzo a junio de 2023', lead: '', sum: 'Técnico de dispositivos móviles.', items: [], extraTitle: '', extra: [] },
      { t: 'Grado superior en DAM', where: 'IES José Luis Martínez Palomo', when: 'De septiembre de 2023 a junio de 2025',
        lead: 'Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java.',
        sum: 'Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java. El proyecto final, Academ-IQ, sacó un 10 con Matrícula de Honor. Por mi cuenta, cursos de Spring, Git, TypeScript, Docker y Angular en OpenWebinars.',
        items: ['El proyecto final, Academ-IQ, sacó un 10 con Matrícula de Honor: una aplicación web full stack con autenticación de usuarios y gestión de cursos.', 'Un 9,5 sobre 10 en una aplicación de terminal con un algoritmo propio para resolver laberintos en 2D y una pila implementada a mano.', 'Las mejores notas, de forma constante, en persistencia de datos e integración de aplicaciones empresariales.'],
        extraTitle: 'Por mi cuenta, en OpenWebinars', extra: ['Spring Core 5', 'Spring Security', 'Git y Git Flow', 'Principios SOLID y patrones de diseño', 'GitHub', 'TypeScript avanzado', 'Docker', 'Shell en Linux', 'Fundamentos de PHP', 'HTML', 'CSS', 'JavaScript', 'Fundamentos de Angular', 'Angular avanzado'] },
      { t: 'Hospital General Universitario Reina Sofía', where: 'Técnico informático', when: 'De enero a mayo de 2024',
        lead: 'Soporte informático en varios departamentos del hospital, donde una incidencia no puede parar el día.',
        sum: 'Soporte informático en varios departamentos del hospital: equipos médicos conectados a la red, instalaciones, mantenimiento e incidencias.',
        items: ['Di soporte a equipos médicos conectados a la red y a sus periféricos.', 'Instalé software, actualicé sistemas e hice mantenimiento preventivo para que los equipos siguieran fiables y seguros.', 'Diagnostiqué y resolví incidencias técnicas para no interrumpir el trabajo diario del hospital.', 'Instalé, configuré y mantuve ordenadores, portátiles, impresoras y periféricos en varios departamentos.'],
        extraTitle: '', extra: [] },
      { t: 'Parker Work Systems', where: 'Desarrollador de software', when: 'De marzo de 2025 a febrero de 2026, y semanas sueltas hasta noviembre de 2026',
        lead: 'Un ERP en producción: funcionalidades nuevas, el PHP heredado y la migración del frontend a React. Mi etapa más larga en un entorno profesional.',
        sum: 'Un ERP en producción: funcionalidades nuevas, el PHP heredado, la migración del frontend a React, Next.js y Tailwind, y un chat en tiempo real dentro del propio ERP. Después volví a trabajar con ellos en momentos puntuales: unas semanas de marzo, agosto, la mitad de octubre y noviembre de 2026.',
        items: ['Implementé funcionalidades y mejoras nuevas en una plataforma ERP en producción.', 'Mantuve y optimicé aplicaciones PHP heredadas, reduciendo deuda técnica con refactorización continua.', 'Participé en la migración del frontend antiguo a React, Next.js y Tailwind CSS.', 'Desarrollé un chat colaborativo en tiempo real dentro del ERP, para que los empleados hablen desde la propia plataforma.', 'Corregí incidencias en producción junto a equipos de otras áreas.', 'Después volví a trabajar con ellos en momentos puntuales: unas semanas de marzo, agosto, la mitad de octubre y noviembre de 2026.'],
        extraTitle: 'Con qué', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap', 'React', 'Next.js', 'Tailwind CSS'] },
      { y: 'Hoy', t: 'Ingeniería Informática en la UNIR', short: 'Ingeniería Informática', where: 'Estudiante y freelance', when: 'Desde marzo de 2026',
        lead: 'Estudio Ingeniería Informática en la UNIR a tiempo completo y hago algún encargo freelance, como la web de Jorge Hache Film.', items: [], extraTitle: '', extra: [] }
    ],
    ui: {
      title: { home: 'Luis Carlos, desarrollador', trabajo: 'Trabajo · Luis Carlos', trayectoria: 'Bio · Luis Carlos', proyecto: 'Proyecto · Luis Carlos', contacto: 'Contacto · Luis Carlos' },
      description: 'Portfolio de Luis Carlos Caicedo, desarrollador de software: backend, apps y webs desde Murcia.',
      nav: { trabajo: 'Trabajo', trayectoria: 'Bio', contacto: 'Contacto' },
      pagesAria: 'Páginas', sectionsAria: 'Secciones', linksAria: 'Enlaces', langAria: 'Idioma', other: 'English',
      cv: 'Currículum', up: 'Volver arriba', place: 'Murcia, España', loading: 'Cargando la página', and: ' y ',
      things: 'Cosas que me gustan', objects: { car: 'un Fórmula 1 de finales de los ochenta', dragon: 'un dragón negro y morado de bloques', ball: 'un balón de fútbol', clapper: 'una claqueta de cine', laptop: 'un portátil con el editor abierto', pad: 'un mando de videojuegos' },
      // claqueta: título y cuatro casillas [etiqueta, valor]; {n} es el número de proyectos
      clapper: { title: 'LUIS CARLOS', cells: [['PROGRAMANDO DESDE', '2021'], ['PROYECTOS', '{n}'], ['PROYECTO FINAL DAM', '10/10'], ['RODADO EN', 'MURCIA']] },
      corner: 'Disponible para proyectos freelance',
      home: {
        start: 'Inicio', about: 'Sobre mí', lead: 'Desarrollador de software: <span class="it">backend, apps</span> y webs.', dev: 'Desarrollador', years: '2021 a 2026',
        edition: 'Portfolio, edición 2026', time: 'Hora en España', from: 'Backend, apps y webs desde Murcia', tip: 'Mueve el ratón por las partículas',
        stmt: 'Soy <span class="it">desarrollador</span> y hago backends, apps y webs. Empecé en 2021 con el grado medio de SMR y después hice DAM. Desde entonces he trabajado en QUO Telecom, en el Hospital General Universitario Reina Sofía y en Parker Work Systems. Ahora estudio Ingeniería Informática en la UNIR y hago algún encargo freelance.',
        shot: 'Captura de ', contact: 'Contacto', locale: 'es-ES'
      },
      work: { title: 'Trabajo', lead: 'Los {n} proyectos: apps, webs y backend, del trabajo en empresa a lo que hago por mi cuenta.', more: 'Ver más', others: 'Y {list}.' },
      bio: {
        title: 'Sobre mí', career: 'Trayectoria', timeline: 'Línea de tiempo', today: 'Hoy',
        about: [
          'Soy de Murcia y estudio Ingeniería Informática en la UNIR, la Universidad Internacional de La Rioja.',
          'Me gusta programar cualquier cosa que me sirva para aprender.',
          'Soy exigente con lo que hago. Si algo no me convence lo digo claro y lo empiezo de nuevo, y este portfolio lo he rehecho unas quince veces hasta dar con él. Me importa que lo que hago tenga algo mío.',
          'También hago encargos freelance de cualquier tamaño, desde un portfolio hasta proyectos más grandes y largos.'
        ]
      },
      project: { back: 'Volver a proyectos', role: 'Rol', status: 'Estado', links: 'Enlaces', priv: 'Repositorio privado', stack: 'Tecnologías', how: 'Cómo está hecho', prev: 'Anterior', next: 'Siguiente', more: 'Más proyectos' },
      contact: {
        title: 'Hablemos', lead: 'Para un puesto, un proyecto freelance o solo para saludar.',
        msg: 'Tu mensaje', ph: 'Escribe aquí lo que me quieras contar.', name: 'Tu nombre', namePh: 'Cómo te llamas', email: 'Tu correo', emailPh: 'tu@correo.com',
        send: 'Enviar', sending: 'Enviando', errMsg: 'Escribe un mensaje, aunque sea corto.', errName: 'Falta tu nombre.', errEmail: 'Ese correo no parece válido.',
        off: 'El formulario aún no está conectado. Escríbeme a ', fail: 'No se ha podido enviar. Prueba otra vez o escríbeme a ',
        sent: 'Enviado, ', reply: '. Te contesto a ', subject: 'Mensaje desde el portfolio'
      }
    }
  },
  en: {
    projects: {
      gomur: { kind: 'Transit app', role: 'Full stack', status: 'In development',
        intro: 'A REST API and mobile app for public transport in Murcia: the TUM buses, the tram and the CTM intercity lines. A monorepo with a hexagonal Spring Boot backend and an Expo client, joined only by HTTP.',
        body: [
          'GoMur brings public transport in Murcia together in one place: the TUM city buses, the tram and the CTM intercity lines. It is two things at once: a REST API that models the network and a mobile app that uses it.',
          'The repository is a monorepo with two self-contained subprojects. api/ is a Spring Boot 4.1 backend on Java 21 with PostgreSQL hosted on Supabase, built with Maven and packaged in Docker. mobile/ is an Expo client written in TypeScript, with its own Node toolchain. HTTP is the only coupling: the app only knows the API’s URL, so either side can be rebuilt or deployed without touching the other.',
          'The backend follows a hexagonal architecture, ports and adapters, organised by feature rather than by layer, so the domain depends on neither the database nor the web framework. A Makefile at the root is the single entry point to everything: make run-api starts the backend in its dev profile and follows the logs, and make run-app starts Expo and shows the QR code.',
          'The API is deployed to Railway straight from the monorepo, with the service root pointing at api/ so it finds the Dockerfile there. The app is tested on a physical iPhone with Expo Go and on the Android emulator, which keeps the whole cycle free of a Mac or a paid developer account.',
          'The app isn’t finished yet: publishing it on the App Store still needs an Apple developer licence.'
        ],
        links: ['Code on GitHub'], gallery: ['Home screen', 'Line list', 'Line detail', 'Stop detail', 'Tickets screen'] },
      nido: { kind: 'Email client', role: 'Fork and maintenance', status: 'v0.3.0',
        intro: 'A Mailspring fork in TypeScript on Electron, with the interface in React and the styles in Less.',
        body: ['A Mailspring fork in TypeScript on Electron, with the interface in React and the styles in Less. Errors are sent to its own Sentry.'],
        links: ['Private repository'], gallery: ['Nido’s inbox'] },
      'hache-film': { kind: 'Personal website', role: 'Freelance', status: 'Live',
        intro: 'The website of Jorge Hernández, cinematographer and editor.',
        body: ['Built with Astro; the animations run on GSAP and the smooth scrolling on Lenis. The content is edited in Sanity and the videos come from Mux, signed by a Cloudflare Worker with a per-IP limit.'],
        links: ['Private repository'], gallery: ['Home page of the Jorge Hache Film website'] },
      'academ-iq': { kind: 'E-learning', role: 'Final project', status: 'Finished',
        intro: 'An e-learning platform built as the final project of my higher vocational degree. It got a 10 out of 10 with honours.',
        body: [
          'Built as my final degree project, this platform offers a complete e-learning experience with a modular architecture, secure authentication and systems for course tracking, progress management and interaction between users.',
          'The API is in Java with Spring and PostgreSQL, organised in modules and with authentication; the frontend is Angular with Tailwind.'
        ],
        links: ['Code on GitHub'], gallery: ['Home page', 'Login dialog', 'Main dashboard', 'Course detail'] },
      'parse-ai': { kind: 'AI microservices', role: 'Backend', status: 'On GitHub',
        intro: 'Processes large volumes of company documents with AI.',
        body: ['Processes and organises large volumes of business documents: it extracts the key data, generates summaries and tags with AI and stores everything securely in the cloud. Designed to streamline document management and improve search through smart filtering.'],
        links: ['Code on GitHub'], gallery: [] },
      'express-proxy': { kind: 'API proxy', role: 'Backend', status: 'On GitHub',
        intro: 'A lightweight API proxy with Express.',
        body: ['A lightweight API proxy built with Express, designed to handle secure communication between AI services and clients.'],
        links: ['Code on GitHub'], gallery: [] },
      portfolio: { kind: 'Frontend', role: 'The previous version of this site', status: 'On GitHub',
        intro: 'Built with Astro, React and TypeScript. I’m mostly a backend developer; here I had to wrestle with the frontend.',
        body: [
          'This site is a static Astro build with React islands: only what really needs JavaScript ships it. The hero hydrates on load, everything below the fold hydrates when it comes into view, and the education section ships no JavaScript at all.',
          'It is bilingual with no runtime i18n library. English lives at / and Spanish at /es/, both built at compile time from the same component tree, so the two versions can’t drift apart and Google indexes both. Language-neutral facts live in data files and prose in a typed dictionary, so a mismatch between languages breaks the type check instead of breaking in the browser.',
          'The design system is a handful of semantic colour tokens declared once in CSS. Light and dark mode are the same components reading different variables, applied before the first paint so there is no flash of the wrong theme.',
          'The animations are GSAP, always scoped to the component that creates them and always reverted on unmount, and all of them go through a reduced-motion check.'
        ],
        links: ['luisworks.dev', 'Code on GitHub'], gallery: ['Home', 'Projects section', 'About section', 'Project detail page'] }
    },
    stages: [
      { t: 'Intermediate vocational degree in SMR', where: 'IES José Luis Martínez Palomo', when: 'From September 2021 to June 2023',
        lead: 'Microcomputer systems and networks, the intermediate vocational degree I started with.', items: [], extraTitle: '', extra: [] },
      { t: 'QUO Telecom', where: 'Mobile device technician', when: 'From March to June 2023', lead: '', sum: 'Mobile device technician.', items: [], extraTitle: '', extra: [] },
      { t: 'Higher vocational degree in DAM', where: 'IES José Luis Martínez Palomo', when: 'From September 2023 to June 2025',
        lead: 'Two years of software for desktop, web and mobile. What stuck with me was the backend, data access and Java.',
        sum: 'Two years of software for desktop, web and mobile. What stuck with me was the backend, data access and Java. The final project, Academ-IQ, got a 10 out of 10 with honours. On my own, courses on Spring, Git, TypeScript, Docker and Angular at OpenWebinars.',
        items: ['The final project, Academ-IQ, got a 10 out of 10 with honours: a full stack web application with user authentication and course management.', 'A 9.5 out of 10 for a terminal application with my own algorithm for solving 2D mazes and a hand-built stack.', 'Consistently the top marks in data persistence and enterprise application integration.'],
        extraTitle: 'On my own, at OpenWebinars', extra: ['Spring Core 5', 'Spring Security', 'Git and Git Flow', 'SOLID principles and design patterns', 'GitHub', 'Advanced TypeScript', 'Docker', 'Linux shell', 'PHP fundamentals', 'HTML', 'CSS', 'JavaScript', 'Angular fundamentals', 'Advanced Angular'] },
      { t: 'Hospital General Universitario Reina Sofía', where: 'IT technician', when: 'From January to May 2024',
        lead: 'IT support across several hospital departments, where an incident can’t be allowed to stop the day.',
        sum: 'IT support across several hospital departments: networked medical equipment, installations, maintenance and incidents.',
        items: ['I supported networked medical equipment and its peripherals.', 'I installed software, updated systems and did preventive maintenance to keep the equipment reliable and secure.', 'I diagnosed and solved technical incidents so the hospital’s daily work wasn’t interrupted.', 'I installed, configured and maintained computers, laptops, printers and peripherals in several departments.'],
        extraTitle: '', extra: [] },
      { t: 'Parker Work Systems', where: 'Software developer', when: 'From March 2025 to February 2026, plus separate weeks until November 2026',
        lead: 'An ERP in production: new features, the legacy PHP and the frontend migration to React. My longest stint in a professional setting.',
        sum: 'An ERP in production: new features, the legacy PHP, the frontend migration to React, Next.js and Tailwind, and a real-time chat inside the ERP itself. Afterwards I worked with them again at specific times: a few weeks in March, August, half of October and November 2026.',
        items: ['I built new features and improvements for an ERP platform in production.', 'I maintained and optimised legacy PHP applications, reducing technical debt through continuous refactoring.', 'I took part in migrating the old frontend to React, Next.js and Tailwind CSS.', 'I built a real-time collaborative chat inside the ERP, so employees can talk from within the platform.', 'I fixed production incidents together with teams from other areas.', 'Afterwards I worked with them again at specific times: a few weeks in March, August, half of October and November 2026.'],
        extraTitle: 'Tools', extra: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML', 'Bootstrap', 'React', 'Next.js', 'Tailwind CSS'] },
      { y: 'Now', t: 'Computer Engineering at UNIR', short: 'Computer Engineering', where: 'Student and freelancer', when: 'Since March 2026',
        lead: 'I study Computer Engineering at UNIR full time and take on the odd freelance job, like the Jorge Hache Film website.', items: [], extraTitle: '', extra: [] }
    ],
    ui: {
      title: { home: 'Luis Carlos, developer', trabajo: 'Work · Luis Carlos', trayectoria: 'Bio · Luis Carlos', proyecto: 'Project · Luis Carlos', contacto: 'Contact · Luis Carlos' },
      description: 'Portfolio of Luis Carlos Caicedo, software developer: backend, apps and websites from Murcia.',
      nav: { trabajo: 'Work', trayectoria: 'Bio', contacto: 'Contact' },
      pagesAria: 'Pages', sectionsAria: 'Sections', linksAria: 'Links', langAria: 'Language', other: 'Español',
      cv: 'CV', up: 'Back to top', place: 'Murcia, Spain', loading: 'Loading the page', and: ' and ',
      things: 'Things I like', objects: { car: 'a late-eighties Formula 1 car', dragon: 'a black and purple block dragon', ball: 'a football', clapper: 'a film clapperboard', laptop: 'a laptop with the code editor open', pad: 'a game controller' },
      clapper: { title: 'LUIS CARLOS', cells: [['CODING SINCE', '2021'], ['PROJECTS', '{n}'], ['DAM FINAL PROJECT', '10/10'], ['SHOT IN', 'MURCIA']] },
      corner: 'Available for freelance projects',
      home: {
        start: 'Home', about: 'About me', lead: 'Software developer: <span class="it">backend, apps</span> and websites.', dev: 'Developer', years: '2021 to 2026',
        edition: 'Portfolio, 2026 edition', time: 'Time in Spain', from: 'Backend, apps and websites from Murcia', tip: 'Move your mouse through the particles',
        stmt: 'I’m a <span class="it">developer</span> and I build backends, apps and websites. I started in 2021 with the SMR vocational degree and then did DAM. Since then I’ve worked at QUO Telecom, the Hospital General Universitario Reina Sofía and Parker Work Systems. Now I study Computer Engineering at UNIR and take on the odd freelance job.',
        shot: 'Screenshot of ', contact: 'Contact', locale: 'en-GB'
      },
      work: { title: 'Work', lead: 'All {n} projects: apps, websites and backend, from company work to what I build on my own.', more: 'See more', others: 'And {list}.' },
      bio: {
        title: 'About me', career: 'Career', timeline: 'Timeline', today: 'Now',
        about: [
          'I’m from Murcia and I study Computer Engineering at UNIR, the Universidad Internacional de La Rioja.',
          'I like programming anything that helps me learn.',
          'I’m demanding about what I do. If something doesn’t convince me I say so plainly and start it again, and I’ve rebuilt this portfolio some fifteen times until I got it right. I care that what I make has something of me in it.',
          'I also take on freelance work of any size, from a portfolio to bigger, longer projects.'
        ]
      },
      project: { back: 'Back to projects', role: 'Role', status: 'Status', links: 'Links', priv: 'Private repository', stack: 'Technologies', how: 'How it’s built', prev: 'Previous', next: 'Next', more: 'More projects' },
      contact: {
        title: 'Let’s talk', lead: 'About a job, a freelance project or just to say hello.',
        msg: 'Your message', ph: 'Write here whatever you want to tell me.', name: 'Your name', namePh: 'What’s your name', email: 'Your email', emailPh: 'you@email.com',
        send: 'Send', sending: 'Sending', errMsg: 'Write a message, even a short one.', errName: 'Your name is missing.', errEmail: 'That email doesn’t look valid.',
        off: 'The form isn’t connected yet. Email me at ', fail: 'It couldn’t be sent. Try again or email me at ',
        sent: 'Sent, ', reply: '. I’ll reply to ', subject: 'Mensaje desde el portfolio (EN)'
      }
    }
  }
};

// los datos de un idioma, con la misma forma que usan los scripts del navegador
export function site(lang) {
  const T = TEXT[lang];
  return {
    lang, ...COMMON, ui: T.ui,
    paths: Object.fromEntries(Object.entries(PATHS).map(([k, v]) => [k, v[lang]])),
    alt: Object.fromEntries(Object.entries(PATHS).map(([k, v]) => [k, v[lang === 'es' ? 'en' : 'es']])),
    projects: PROJECTS.map((p) => {
      const t = T.projects[p.id];
      return { id: p.id, n: p.n, nIt: p.nIt, shape: p.shape, stack: p.stack, kind: t.kind, role: t.role, status: t.status, intro: t.intro, body: t.body,
        links: p.links.map((u, i) => [t.links[i], u]), gallery: p.gallery.map((src, i) => [src, t.gallery[i]]) };
    }),
    stages: STAGES.map((s, i) => ({ ...s, ...T.stages[i], y: T.stages[i].y || s.y }))
  };
}

// minúscula inicial para unir «dónde, cuándo» en una frase
export function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

// <script> que deja los datos del idioma en window.DATA (con < escapado para no cerrar la etiqueta)
export function dataScript(lang) { return 'window.DATA=' + JSON.stringify(site(lang)).replace(/</g, '\\u003c') + ';'; }

// autocomprobación: los dos idiomas tienen los mismos proyectos, etapas y claves de interfaz
for (const id of PROJECTS.map((p) => p.id)) for (const l of LANGS) {
  const t = TEXT[l].projects[id], p = PROJECTS.find((x) => x.id === id);
  if (!t || t.links.length !== p.links.length || t.gallery.length !== p.gallery.length) throw new Error('i18n: proyecto ' + id + ' incompleto en ' + l);
}
if (TEXT.es.stages.length !== STAGES.length || TEXT.en.stages.length !== STAGES.length) throw new Error('i18n: etapas descuadradas');
(function same(a, b, k) {
  for (const key of Object.keys(a)) {
    if (!(key in b)) throw new Error('i18n: falta ui.' + k + key + ' en inglés');
    if (a[key] && typeof a[key] === 'object' && !Array.isArray(a[key])) same(a[key], b[key], k + key + '.');
  }
})(TEXT.es.ui, TEXT.en.ui, '');
