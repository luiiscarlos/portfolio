// Textos y datos del sitio en español e inglés. Es la única fuente: Astro los usa para generar las páginas
// y cada página le pasa al navegador los de su idioma en window.DATA (lo leen los scripts de public/js).
// Fuente de los datos: el currículum en PDF y lo que ha confirmado Luis Carlos. No inventar nada aquí.

export const LANGS = ["es", "en"];

// rutas de cada página en cada idioma
export const PATHS = {
  home: { es: "/es/", en: "/en/" },
  trabajo: { es: "/es/trabajo/", en: "/en/work/" },
  trayectoria: { es: "/es/trayectoria/", en: "/en/bio/" },
  proyecto: { es: "/es/proyecto/", en: "/en/project/" },
  contacto: { es: "/es/contacto/", en: "/en/contact/" },
  privacidad: { es: "/es/privacidad/", en: "/en/privacy/" },
  legal: { es: "/es/aviso-legal/", en: "/en/legal-notice/" },
};
export function path(key, lang) {
  return PATHS[key][lang];
}

const COMMON = {
  email: "hello@luisworks.dev",
  github: "https://github.com/luiiscarlos",
  linkedin: "https://linkedin.com/in/luiiscarlos",
};

// lo que no cambia con el idioma; los textos van aparte, por id
const PROJECTS = [
  {
    id: "gomur",
    n: "GoMur",
    shape: "portrait",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "TypeScript", "React Native", "Expo"],
    links: ["https://github.com/luiiscarlos/gomur"],
    gallery: [
      "/img/gomur-home-page.jpeg",
      "/img/gomur-lines-page.jpeg",
      "/img/gomur-line-detail-page.jpeg",
      "/img/gomur-stop-detail-page.jpeg",
      "/img/gomur-tickets-page.jpeg",
    ],
  },
  {
    id: "nido",
    n: "Nido",
    shape: "landscape",
    stack: ["TypeScript", "Electron", "React", "Less", "GitHub Actions"],
    links: [""],
    gallery: [
      "/img/nido-correo.webp",
      "/img/nido-calendario.webp",
      "/img/nido-contactos.webp",
      "/img/nido-actividad.webp",
      "/img/nido-ajustes.webp",
    ],
  },
  {
    id: "hache-film",
    n: "Jorge Hache Film",
    nIt: "Film",
    shape: "landscape",
    stack: ["Astro", "GSAP", "Lenis", "Sanity", "Mux", "Cloudflare Workers"],
    links: ["https://jorgehachefilm.es", ""],
    gallery: [
      "/img/hache-film-inicio.webp",
      "/img/hache-film-trabajo.webp",
      "/img/hache-film-dop.webp",
      "/img/hache-film-postproduccion.webp",
      "/img/hache-film-videoclips.webp",
      "/img/hache-film-movil-inicio.webp",
      "/img/hache-film-movil-trabajo.webp",
      "/img/hache-film-movil-bodas.webp",
      "/img/hache-film-movil-social-media.webp",
    ],
  },
  {
    id: "academ-iq",
    n: "Academ-IQ",
    shape: "landscape",
    stack: ["Java", "Spring", "PostgreSQL", "Docker", "Angular", "TypeScript", "Tailwind"],
    links: ["https://github.com/luiiscarlos/academ-iq-api"],
    gallery: [
      "/img/academiq-home-page.png",
      "/img/academiq-login-dialog.png",
      "/img/academiq-dashboard-page.png",
      "/img/academiq-course-detail-page.png",
    ],
  },
  {
    id: "parse-ai",
    n: "Parse AI",
    shape: "none",
    stack: ["Java", "Spring", "Spring AI", "Docker", "Kafka", "Eureka"],
    links: ["https://github.com/luiiscarlos/parse-ai"],
    gallery: [],
  },
  {
    id: "express-proxy",
    n: "Express Proxy",
    shape: "none",
    stack: ["Node.js", "Express", "JavaScript"],
    links: ["https://github.com/luiiscarlos/expressjs-proxy"],
    gallery: [],
  },
  {
    id: "portfolio",
    n: "Portfolio",
    shape: "landscape",
    stack: ["Astro", "Three.js", "GSAP", "Lenis", "Cloudflare Workers"],
    links: ["https://luisworks.dev", "https://github.com/luiiscarlos/portfolio"],
    gallery: [
      "/img/portfolio-inicio.webp",
      "/img/portfolio-sobre-mi.webp",
      "/img/portfolio-trayectoria-inicio.webp",
      "/img/portfolio-proyectos-inicio.webp",
      "/img/portfolio-pie.webp",
      "/img/portfolio-trabajo.webp",
      "/img/portfolio-bio.webp",
      "/img/portfolio-contacto.webp",
      "/img/portfolio-proyecto.webp",
    ],
  },
];

// etapas: inicio y fin [año, mes]; loose alarga con semanas sueltas
const STAGES = [
  { y: "2021", from: [2021, 3], to: [2021, 6] },
  { y: "2021", from: [2021, 9], to: [2023, 6] },
  { y: "2023", from: [2023, 3], to: [2023, 6] },
  { y: "2023", from: [2023, 9], to: [2025, 6] },
  { y: "2025", from: [2025, 3], to: [2026, 2], loose: [2026, 11] },
  { y: null, from: [2026, 10], to: null },
];

const TEXT = {
  es: {
    projects: {
      gomur: {
        kind: "App de transporte",
        role: "Full stack",
        status: "En desarrollo",
        intro:
          "API REST y app móvil del transporte público de Murcia, con los autobuses de TUM, el tranvía y las interurbanas del CTM. Un monorepo con backend hexagonal en Spring Boot y cliente en Expo, unidos solo por HTTP.",
        body: [
          "GoMur reúne el transporte público de Murcia en un solo sitio, con los autobuses urbanos de TUM, el tranvía y las líneas interurbanas del CTM. Son dos cosas a la vez, una API REST que modela la red y una app móvil que la consume.",
          "El repositorio es un monorepo con dos subproyectos autónomos. api/ es un backend de Spring Boot 4.1 sobre Java 21 con PostgreSQL alojado en Supabase, construido con Maven y empaquetado en Docker. mobile/ es un cliente en Expo escrito en TypeScript, con su propio toolchain de Node. No hay más acoplamiento que HTTP, porque la app solo conoce la URL de la API, así que cualquiera de los dos lados se puede reconstruir o desplegar sin tocar el otro.",
          "El backend sigue una arquitectura hexagonal, puertos y adaptadores, organizada por features y no por capas, de modo que el dominio no depende ni de la base de datos ni del framework web. Un Makefile en la raíz es el único punto de entrada a todo, y make run-api levanta el backend en su perfil dev y sigue los logs, y make run-app arranca Expo y muestra el código QR.",
          "La API se despliega en Railway directamente desde el monorepo, apuntando la raíz del servicio a api/ para que detecte ahí el Dockerfile. La app se prueba en un iPhone físico con Expo Go y en el emulador de Android, lo que mantiene todo el ciclo sin necesidad de un Mac ni de una cuenta de desarrollador de pago.",
          "La app aún no está terminada. Para publicarla en la App Store falta la licencia de desarrollador de Apple.",
        ],
        links: ["Código en GitHub"],
        gallery: [
          "Pantalla de inicio",
          "Listado de líneas",
          "Detalle de una línea",
          "Detalle de una parada",
          "Pantalla de billetes",
        ],
      },
      nido: {
        kind: "Cliente de correo",
        role: "Fork y rediseño",
        status: "v0.3.0",
        intro:
          "Mi cliente de correo para Windows, un fork de Mailspring 1.26.2 rediseñado para que la pantalla muestre solo lo necesario y todo lo demás viva en Ajustes.",
        body: [
          "Mailspring sincroniza bien, pero su interfaz es densa, con barra de herramientas, menú de la app y árbol de carpetas. Nido conserva su sincronización, sus cuentas y sus funciones y cambia todo lo que se ve. Es un fork y no un plugin, así que el diseño puede tocar cualquier parte del código.",
          "La ventana no tiene marco, solo una barra de título mínima, sin barra de herramientas ni menú. Una barra de apps, al estilo de Outlook, lleva a Correo, Calendario, Contactos, Actividad y Ajustes. Calendario y Contactos dejaron de ser ventanas aparte y ahora son vistas de la ventana principal.",
          "Partí de una maqueta en HTML y la llevé a la app por fases, con un sistema de diseño de tokens, modo claro y oscuro que sigue al sistema, iconos de Lucide en toda la app, menú contextual propio, lista de correos en dos líneas y un lector más limpio. Al terminar cada tanda pasé auditorías de accesibilidad y de rendimiento.",
          "Está hecho en TypeScript y React sobre Electron, con los estilos en Less. Cada versión es una etiqueta en main. GitHub Actions pasa el lint, los tipos y las pruebas y, si todo va bien, compila el instalador de Windows y publica la release. Los errores van a su propio Sentry.",
        ],
        links: ["Repositorio privado"],
        gallery: ["Correo", "Calendario", "Contactos", "Actividad", "Ajustes"],
      },
      "hache-film": {
        kind: "Web de autor",
        role: "Freelance",
        status: "En producción",
        intro: "La web de Jorge Hernández, director de fotografía y editor.",
        body: [
          "Es un sitio estático de Astro en español y en inglés, con las direcciones también traducidas. El trabajo se divide en seis secciones y cada una tiene su maqueta. Social media va en vertical, Bodas apilado en 16:9, Videoclips en 2.39:1, DOP y Galería de autor en rejillas justificadas que respetan la proporción de cada pieza, y Postproducción con un comparador antes y después.",
          "Jorge lo edita todo desde un Studio de Sanity hecho a medida, incluidas las piezas de cada sección, sus textos en los dos idiomas, la bio y el showreel. Un botón «Publicar todo» valida los borradores, los publica de una vez y lanza un único build. Si se borra una pieza, su vídeo se borra también de Mux cuando ya nadie lo usa, para no seguir pagándolo.",
          "Los vídeos están en Mux con reproducción firmada, y la web no guarda ningún token. Pide cada vídeo a un Cloudflare Worker, que firma el JWT con WebCrypto, redirige a Mux y limita cada IP a 120 peticiones por minuto. hls.js solo se carga en los navegadores que no reproducen HLS por sí mismos, y los vídeos solo se reproducen mientras están en pantalla.",
          "El comparador de Postproducción superpone dos capas y recorta la de encima con clip-path. Se arrastra con el ratón o con el dedo sin bloquear el scroll y también funciona con teclado. Cuando los dos lados son vídeo, el antes se mantiene sincronizado con el etalonado.",
          "Las animaciones van con GSAP y ScrollTrigger, y el scroll suave con Lenis; con movimiento reducido no hay reproducción automática ni animaciones. Se despliega en Cloudflare Workers desde GitHub, y cada publicación en Sanity lanza el build de producción con un webhook.",
        ],
        links: ["jorgehachefilm.es", "Repositorio privado"],
        gallery: [
          "Portada",
          "Trabajo",
          "DOP",
          "Postproducción, con el comparador antes y después",
          "Videoclips",
          "Portada en el móvil",
          "Trabajo en el móvil",
          "Bodas en el móvil",
          "Social media en el móvil",
        ],
      },
      "academ-iq": {
        kind: "E-learning",
        role: "Proyecto final",
        status: "Terminado",
        intro:
          "Plataforma de e-learning hecha como proyecto final del grado superior. Sacó un 10 con Matrícula de Honor.",
        body: [
          "Desarrollada como proyecto final de grado, esta plataforma ofrece una experiencia completa de e-learning con arquitectura modular, autenticación segura y sistemas de seguimiento de cursos, gestión del progreso e interacción entre usuarios.",
          "La API está en Java con Spring y PostgreSQL, organizada por módulos y con autenticación; el frontend es Angular con Tailwind.",
        ],
        links: ["Código en GitHub"],
        gallery: [
          "Página de inicio",
          "Diálogo de inicio de sesión",
          "Panel principal",
          "Detalle de un curso",
        ],
      },
      "parse-ai": {
        kind: "Microservicios con IA",
        role: "Backend",
        status: "En GitHub",
        intro: "Procesa grandes volúmenes de documentos de empresa con IA.",
        body: [
          "Procesa y organiza grandes volúmenes de documentos empresariales. Extrae los datos clave, genera resúmenes y etiquetas con IA y lo almacena todo de forma segura en la nube. Diseñado para agilizar la gestión documental y mejorar las búsquedas mediante filtrado inteligente.",
        ],
        links: ["Código en GitHub"],
        gallery: [],
      },
      "express-proxy": {
        kind: "Proxy de API",
        role: "Backend",
        status: "En GitHub",
        intro: "Un proxy de API ligero con Express.",
        body: [
          "Un proxy de API ligero construido con Express, pensado para gestionar la comunicación segura entre servicios de IA y clientes.",
        ],
        links: ["Código en GitHub"],
        gallery: [],
      },
      portfolio: {
        kind: "Web personal",
        role: "Diseño y desarrollo",
        status: "En producción",
        intro:
          "Mi web personal, diseñada y programada por mí con Astro, objetos 3D con Three.js que se pueden arrastrar, animaciones con GSAP y un Cloudflare Worker para el formulario de contacto.",
        body: [
          "Es un build estático de Astro. Cada página es una vista con su propio CSS y JavaScript sin framework, así que solo carga lo que usa.",
          "Los objetos de la portada (el coche, el balón, el dragón, el portátil, el mando…) están modelados en código con Three.js, sin archivos de modelos. Se pueden coger y lanzar, tienen inercia y chocan entre ellos y con los bordes. En las demás páginas van en una capa por encima de todo y se pueden llevar a cualquier parte.",
          "Está en español y en inglés, en /es/ y /en/, y las dos versiones salen del mismo diccionario. Si a un idioma le falta un texto, la build falla.",
          "El scroll suave es Lenis y las animaciones son GSAP, y respetan la preferencia de movimiento reducido. En el móvil, la cabecera se convierte en un menú a pantalla completa.",
          "Todo se sirve desde un Cloudflare Worker, que también recibe el formulario de contacto, lo valida, comprueba Turnstile y manda los correos con Resend.",
        ],
        links: ["luisworks.dev", "Código en GitHub"],
        gallery: [
          "Portada con los objetos 3D",
          "Presentación con la foto",
          "Trayectoria en la portada",
          "Proyectos en la portada",
          "Pie con el contacto",
          "Página de trabajo",
          "Página sobre mí",
          "Página de contacto",
          "Página de un proyecto",
        ],
      },
    },
    stages: [
      {
        t: "QUO Telecom",
        where: "Técnico de dispositivos móviles",
        when: "De marzo a junio de 2021",
        lead: "",
        sum: "Técnico de dispositivos móviles.",
        items: [],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Grado medio en SMR",
        where: "IES José Luis Martínez Palomo",
        when: "De septiembre de 2021 a junio de 2023",
        lead: "Sistemas microinformáticos y redes. Durante el grado trabajé en el Hospital General Universitario Reina Sofía.",
        items: [],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Hospital General Universitario Reina Sofía",
        where: "Técnico informático",
        when: "De marzo a junio de 2023",
        lead: "Soporte informático en varios departamentos del hospital, donde una incidencia no puede parar el día.",
        sum: "Soporte informático en varios departamentos del hospital, con equipos médicos conectados a la red, instalaciones, mantenimiento e incidencias.",
        items: [
          "Di soporte a equipos médicos conectados a la red y a sus periféricos.",
          "Instalé software, actualicé sistemas e hice mantenimiento preventivo para que los equipos siguieran fiables y seguros.",
          "Diagnostiqué y resolví incidencias técnicas para no interrumpir el trabajo diario del hospital.",
          "Instalé, configuré y mantuve ordenadores, portátiles, impresoras y periféricos en varios departamentos.",
        ],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Grado superior en DAM",
        where: "IES José Luis Martínez Palomo",
        when: "De septiembre de 2023 a junio de 2025",
        lead: "Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java.",
        sum: "Dos años de software para escritorio, web y móvil. Me quedé con el backend, el acceso a datos y Java. El proyecto final, Academ-IQ, sacó un 10 con Matrícula de Honor. Por mi cuenta, cursos de Spring, Git, TypeScript, Docker y Angular en OpenWebinars.",
        items: [
          "El proyecto final, Academ-IQ, sacó un 10 con Matrícula de Honor. Era una aplicación web full stack con autenticación de usuarios y gestión de cursos.",
          "Un 9,5 sobre 10 en una aplicación de terminal con un algoritmo propio para resolver laberintos en 2D y una pila implementada a mano.",
          "Las mejores notas, de forma constante, en persistencia de datos e integración de aplicaciones empresariales.",
        ],
        extraTitle: "Por mi cuenta, en OpenWebinars",
        extra: [
          "Spring Core 5",
          "Spring Security",
          "Git y Git Flow",
          "Principios SOLID y patrones de diseño",
          "GitHub",
          "TypeScript avanzado",
          "Docker",
          "Shell en Linux",
          "Fundamentos de PHP",
          "HTML",
          "CSS",
          "JavaScript",
          "Fundamentos de Angular",
          "Angular avanzado",
        ],
      },
      {
        t: "Parker Work Systems",
        where: "Desarrollador de software",
        when: "De marzo de 2025 a febrero de 2026, y semanas sueltas hasta noviembre de 2026",
        lead: "Funcionalidades nuevas en un ERP en producción, el PHP heredado y la migración del frontend a React. Mi etapa más larga en un entorno profesional.",
        sum: "Funcionalidades nuevas en un ERP en producción, el PHP heredado, la migración del frontend a React, Next.js y Tailwind, y un chat en tiempo real dentro del propio ERP. Después volví a trabajar con ellos en momentos puntuales, unas semanas de marzo, agosto, la mitad de octubre y noviembre de 2026.",
        items: [
          "Implementé funcionalidades y mejoras nuevas en una plataforma ERP en producción.",
          "Mantuve y optimicé aplicaciones PHP heredadas, reduciendo deuda técnica con refactorización continua.",
          "Participé en la migración del frontend antiguo a React, Next.js y Tailwind CSS.",
          "Desarrollé un chat colaborativo en tiempo real dentro del ERP, para que los empleados hablen desde la propia plataforma.",
          "Corregí incidencias en producción junto a equipos de otras áreas.",
          "Después volví a trabajar con ellos en momentos puntuales, unas semanas de marzo, agosto, la mitad de octubre y noviembre de 2026.",
        ],
        extraTitle: "Con qué",
        extra: [
          "PHP",
          "JavaScript",
          "jQuery",
          "SQL",
          "HTML",
          "Bootstrap",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        y: "Hoy",
        t: "Ingeniería Informática en la UNIR",
        short: "Ingeniería Informática",
        where: "Estudiante y freelance",
        when: "Desde mediados de octubre de 2026",
        lead: "Estudio Ingeniería Informática en la UNIR a tiempo completo y hago algún encargo freelance, como la web de Jorge Hache Film.",
        items: [],
        extraTitle: "",
        extra: [],
      },
    ],
    ui: {
      title: {
        home: "Luis Carlos, desarrollador",
        trabajo: "Trabajo · Luis Carlos",
        trayectoria: "Bio · Luis Carlos",
        proyecto: "Proyecto · Luis Carlos",
        contacto: "Contacto · Luis Carlos",
        privacidad: "Privacidad · Luis Carlos",
        legal: "Aviso legal · Luis Carlos",
      },
      description:
        "Portfolio de Luis Carlos Caicedo, desarrollador de software de backend, apps y webs en Murcia.",
      nav: { trabajo: "Trabajo", trayectoria: "Bio", contacto: "Contacto" },
      pagesAria: "Páginas",
      sectionsAria: "Secciones",
      linksAria: "Enlaces",
      langAria: "Idioma",
      other: "English",
      menu: "Menú",
      cv: "Currículum",
      up: "Volver arriba",
      place: "Murcia, España",
      loading: "Cargando la página",
      and: " y ",
      things: "Cosas que me gustan",
      objects: {
        car: "un Fórmula 1 de finales de los ochenta",
        dragon: "un dragón negro de bloques",
        ball: "un balón de fútbol",
        clapper: "una claqueta de cine",
        laptop: "un portátil con el editor abierto",
        pad: "un mando de videojuegos",
        lemon: "un limón",
        perfume: "un frasco de perfume",
        mouse: "un ratón inalámbrico blanco",
      },
      // claqueta: título y cuatro casillas [etiqueta, valor]; {n} es el número de proyectos
      clapper: {
        title: "LUIS CARLOS",
        cells: [
          ["PROGRAMANDO DESDE", "2021"],
          ["PROYECTOS", "{n}"],
          ["PROYECTO FINAL DAM", "10/10"],
          ["RODADO EN", "MURCIA"],
        ],
      },
      corner: "Disponible para proyectos freelance",
      home: {
        start: "Inicio",
        about: "Sobre mí",
        lead: 'Desarrollo <span class="it">backends, apps</span> y webs.',
        dev: "Desarrollador",
        years: "2021 a 2026",
        edition: "Portfolio, edición 2026",
        time: "Hora en España",
        from: "Backend, apps y webs desde Murcia",
        tip: "Mueve el ratón por las partículas",
        stmt: 'Soy <span class="it">desarrollador</span> y hago backends, apps y webs. Estudié SMR y DAM, y durante el grado superior entré a trabajar en Parker Work Systems, donde seguí hasta febrero de 2026 con un ERP en producción, su PHP heredado y la migración del frontend a React y Next.js. Ahora estudio Ingeniería Informática en la UNIR y hago algún encargo freelance.',
        shot: "Captura de ",
        contact: "Contacto",
        locale: "es-ES",
      },
      work: {
        title: "Trabajo",
        lead: "Los {n} proyectos, entre apps, webs y backend, del trabajo en empresa a lo que hago por mi cuenta.",
        more: "Ver más",
        others: "Y {list}.",
      },
      bio: {
        title: "Sobre mí",
        career: "Trayectoria",
        timeline: "Línea de tiempo",
        today: "Hoy",
        about: [
          "Soy de Murcia y estudio Ingeniería Informática en la UNIR, la Universidad Internacional de La Rioja.",
          "Me gusta programar cualquier cosa que me sirva para aprender.",
          "Soy exigente con lo que hago. Si algo no me convence lo digo claro y lo empiezo de nuevo, y este portfolio lo he rehecho unas quince veces hasta dar con él. Me importa que lo que hago tenga algo mío.",
          "También hago encargos freelance de cualquier tamaño, desde un portfolio hasta proyectos más grandes y largos.",
        ],
      },
      project: {
        back: "Volver a proyectos",
        role: "Rol",
        status: "Estado",
        links: "Enlaces",
        priv: "Repositorio privado",
        stack: "Tecnologías",
        how: "Cómo está hecho",
        prev: "Anterior",
        next: "Siguiente",
        more: "Más proyectos",
      },
      contact: {
        title: "Hablemos",
        lead: "Para un puesto, un proyecto freelance o solo para saludar.",
        msg: "Tu mensaje",
        ph: "Escribe aquí lo que me quieras contar.",
        name: "Tu nombre",
        namePh: "Cómo te llamas",
        email: "Tu correo",
        emailPh: "tu@correo.com",
        send: "Enviar",
        sending: "Enviando",
        errMsg: "Escribe un mensaje, aunque sea corto.",
        errName: "Falta tu nombre.",
        errEmail: "Ese correo no parece válido.",
        fail: "No se ha podido enviar. Prueba otra vez o escríbeme a ",
        sent: "Enviado, ",
        reply: ". Te contesto a ",
      },
      // páginas legales; los párrafos admiten enlaces (HTML propio, no viene de fuera)
      legal: {
        aria: "Legal",
        privacy: "Privacidad",
        notice: "Aviso legal",
        updated: "Última actualización: diciembre de 2026",
        formNote:
          "Uso tus datos solo para contestarte y mandarte un correo automático de recibido. Puedes pedirme que los borre cuando quieras. ",
        formLink: "Política de privacidad",
        privacidad: {
          title: "Política de privacidad",
          sections: [
            [
              "Quién trata tus datos",
              [
                'Luis Carlos Caicedo Giraldo, desarrollador en Murcia (España). Para cualquier cosa sobre tus datos, escríbeme a <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
              ],
            ],
            [
              "Qué datos recojo",
              [
                "Los que escribes en el formulario de contacto, es decir, tu nombre, tu correo y el mensaje, más la fecha en que lo envías. Si me escribes directamente por correo, los que vengan en ese correo.",
                "Al enviar el formulario, Cloudflare Turnstile comprueba que eres una persona y no un programa. Para eso trata tu dirección IP y datos técnicos del navegador. Yo no veo ni guardo esos datos.",
              ],
            ],
            [
              "Para qué los uso",
              [
                "Para leer tu mensaje, contestarte y mandarte un correo automático que confirma que lo he recibido, con una copia de lo que escribiste. No los uso para nada más. No te apunto a ninguna lista ni se los paso a nadie para publicidad.",
              ],
            ],
            [
              "Base legal",
              [
                "Tu consentimiento, que das al enviar el formulario (artículo 6.1.a del RGPD). Puedes retirarlo cuando quieras escribiéndome.",
              ],
            ],
            [
              "Quién más los recibe",
              [
                'La web está alojada en Cloudflare, que además comprueba con Turnstile que el formulario lo envía una persona y no un programa. Cloudflare trata esos datos según <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">su política de privacidad</a>.',
                'Los correos (el que me llega a mí y la respuesta automática que te llega a ti) se envían con Resend, que los trata según <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener">su política de privacidad</a>.',
                'Los mensajes los leo y guardo en mi correo de iCloud, de Apple, que los trata según <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">su política de privacidad</a>.',
                "Cloudflare, Resend y Apple son empresas de Estados Unidos, así que tus datos pueden salir de la Unión Europea. Esas transferencias se hacen con las garantías del RGPD, que son el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea.",
              ],
            ],
            [
              "Cuánto tiempo los guardo",
              [
                "Mientras dure la conversación y lo razonable después por si hay que retomarla. Si me pides que los borre, los borro.",
              ],
            ],
            [
              "Tus derechos",
              [
                'Puedes pedirme acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o llevártelos, escribiendo a <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
                'Si crees que no los he tratado bien, puedes reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener">Agencia Española de Protección de Datos</a>.',
              ],
            ],
            [
              "Cookies",
              [
                "Esta web no instala cookies propias ni usa herramientas de analítica. Sí carga tipografías de Google Fonts y librerías de cdnjs y unpkg, así que esos servicios reciben tu dirección IP al descargarlas, como en cualquier petición a una web. En la página de contacto también se carga Cloudflare Turnstile, que solo sirve para frenar el spam del formulario.",
              ],
            ],
          ],
        },
        legal: {
          title: "Aviso legal",
          sections: [
            [
              "Titular",
              [
                'Esta web, luisworks.dev, es la web personal de Luis Carlos Caicedo Giraldo, desarrollador en Murcia (España). Contacto: <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
              ],
            ],
            [
              "Para qué sirve",
              [
                "Para enseñar mis proyectos y mi trayectoria y para que me puedas escribir. No vende nada ni tiene anuncios.",
              ],
            ],
            [
              "Propiedad intelectual",
              [
                "Los textos, el diseño y el código de esta web son míos, salvo que se diga otra cosa. Las capturas son de proyectos en los que he trabajado.",
                "Los nombres de tecnologías y servicios que aparecen (Java, Spring, Astro y demás) son marcas de sus dueños y solo se usan para decir con qué está hecho cada proyecto.",
              ],
            ],
            [
              "Enlaces a otras webs",
              [
                "Hay enlaces a GitHub, LinkedIn y otras webs. No controlo su contenido ni respondo de él.",
              ],
            ],
            [
              "Responsabilidad",
              [
                "Intento que lo que cuento sea correcto y esté al día, pero la web puede tener errores o dejar de estar disponible en algún momento.",
              ],
            ],
            ["Ley aplicable", ["Esta web se rige por la ley española."]],
          ],
        },
      },
    },
  },
  en: {
    projects: {
      gomur: {
        kind: "Transit app",
        role: "Full stack",
        status: "In development",
        intro:
          "A REST API and mobile app for public transport in Murcia, covering the TUM buses, the tram and the CTM intercity lines. A monorepo with a hexagonal Spring Boot backend and an Expo client, joined only by HTTP.",
        body: [
          "GoMur brings public transport in Murcia together in one place, with the TUM city buses, the tram and the CTM intercity lines. It is two things at once, a REST API that models the network and a mobile app that uses it.",
          "The repository is a monorepo with two self-contained subprojects. api/ is a Spring Boot 4.1 backend on Java 21 with PostgreSQL hosted on Supabase, built with Maven and packaged in Docker. mobile/ is an Expo client written in TypeScript, with its own Node toolchain. HTTP is the only coupling, since the app only knows the API’s URL, so either side can be rebuilt or deployed without touching the other.",
          "The backend follows a hexagonal architecture, ports and adapters, organised by feature rather than by layer, so the domain depends on neither the database nor the web framework. A Makefile at the root is the single entry point to everything, and make run-api starts the backend in its dev profile and follows the logs, and make run-app starts Expo and shows the QR code.",
          "The API is deployed to Railway straight from the monorepo, with the service root pointing at api/ so it finds the Dockerfile there. The app is tested on a physical iPhone with Expo Go and on the Android emulator, which keeps the whole cycle free of a Mac or a paid developer account.",
          "The app isn’t finished yet. Publishing it on the App Store still needs an Apple developer licence.",
        ],
        links: ["Code on GitHub"],
        gallery: ["Home screen", "Line list", "Line detail", "Stop detail", "Tickets screen"],
      },
      nido: {
        kind: "Email client",
        role: "Fork and redesign",
        status: "v0.3.0",
        intro:
          "My email client for Windows, a fork of Mailspring 1.26.2 redesigned so the screen shows only what is needed and everything else lives in Settings.",
        body: [
          "Mailspring syncs well, but its interface is dense, with a toolbar, an app menu and a folder tree. Nido keeps its sync, accounts and features and changes everything you see. It is a fork rather than a plugin, so the design can touch any part of the code.",
          "The window is frameless, with just a minimal title bar and no toolbar or menu. An Outlook-style app rail leads to Mail, Calendar, Contacts, Activity and Settings. Calendar and Contacts are no longer separate windows; they are views inside the main window.",
          "I started from an HTML mockup and brought it into the app in phases, with a token-based design system, light and dark modes that follow the system, Lucide icons across the app, a custom context menu, a two-line message list and a cleaner reader. After each batch I ran accessibility and performance audits.",
          "It is written in TypeScript and React on Electron, with the styles in Less. Each version is a tag on main. GitHub Actions runs lint, type checks and tests and, if they pass, builds the Windows installer and publishes the release. Errors go to its own Sentry.",
        ],
        links: ["Private repository"],
        gallery: ["Mail", "Calendar", "Contacts", "Activity", "Settings"],
      },
      "hache-film": {
        kind: "Personal website",
        role: "Freelance",
        status: "Live",
        intro: "The website of Jorge Hernández, cinematographer and editor.",
        body: [
          "It is a static Astro site in Spanish and English, with translated URLs too. The work is split into six sections, each with its own layout. Social media is in portrait, Weddings stacked in 16:9, Music videos in 2.39:1, DOP and the author gallery in justified grids that keep each piece's proportions, and Post-production with a before and after slider.",
          "Jorge edits everything from a custom Sanity Studio, including the pieces in each section, their texts in both languages, the bio and the showreel. A «Publish all» button validates the drafts, publishes them at once and triggers a single build. When a piece is deleted, its video is also removed from Mux once nothing else uses it, so it stops costing money.",
          "The videos are on Mux with signed playback, and the site holds no tokens. It asks a Cloudflare Worker for each video, which signs the JWT with WebCrypto, redirects to Mux and limits each IP to 120 requests per minute. hls.js only loads in browsers that can't play HLS natively, and videos only play while they are on screen.",
          "The Post-production slider stacks two layers and clips the top one with clip-path. You can drag it with a mouse or a finger without blocking the scroll, and it works with the keyboard too. When both sides are video, the before stays in sync with the graded version.",
          "Animations run on GSAP and ScrollTrigger, and smooth scrolling on Lenis; with reduced motion there is no autoplay and no animation. It deploys to Cloudflare Workers from GitHub, and every publish in Sanity triggers the production build through a webhook.",
        ],
        links: ["jorgehachefilm.es", "Private repository"],
        gallery: [
          "Home page",
          "Work",
          "DOP",
          "Post-production, with the before and after slider",
          "Music videos",
          "Home page on a phone",
          "Work on a phone",
          "Weddings on a phone",
          "Social media on a phone",
        ],
      },
      "academ-iq": {
        kind: "E-learning",
        role: "Final project",
        status: "Finished",
        intro:
          "An e-learning platform built as the final project of my higher vocational degree. It got a 10 out of 10 with honours.",
        body: [
          "Built as my final degree project, this platform offers a complete e-learning experience with a modular architecture, secure authentication and systems for course tracking, progress management and interaction between users.",
          "The API is in Java with Spring and PostgreSQL, organised in modules and with authentication; the frontend is Angular with Tailwind.",
        ],
        links: ["Code on GitHub"],
        gallery: ["Home page", "Login dialog", "Main dashboard", "Course detail"],
      },
      "parse-ai": {
        kind: "AI microservices",
        role: "Backend",
        status: "On GitHub",
        intro: "Processes large volumes of company documents with AI.",
        body: [
          "Processes and organises large volumes of business documents. It extracts the key data, generates summaries and tags with AI and stores everything securely in the cloud. Designed to streamline document management and improve search through smart filtering.",
        ],
        links: ["Code on GitHub"],
        gallery: [],
      },
      "express-proxy": {
        kind: "API proxy",
        role: "Backend",
        status: "On GitHub",
        intro: "A lightweight API proxy with Express.",
        body: [
          "A lightweight API proxy built with Express, designed to handle secure communication between AI services and clients.",
        ],
        links: ["Code on GitHub"],
        gallery: [],
      },
      portfolio: {
        kind: "Personal website",
        role: "Design and development",
        status: "Live",
        intro:
          "My personal website, designed and built by me with Astro, draggable 3D objects with Three.js, GSAP animations and a Cloudflare Worker for the contact form.",
        body: [
          "It is a static Astro build. Each page is a view with its own CSS and framework-free JavaScript, so it only loads what it uses.",
          "The objects on the home page (the car, the ball, the dragon, the laptop, the controller…) are modelled in code with Three.js, with no model files. You can grab and throw them, and they have inertia and bounce off each other and the edges. On the other pages they sit in a layer above everything and can be moved anywhere.",
          "It is in Spanish and English, at /es/ and /en/, and both versions come from the same dictionary. If a language is missing a text, the build fails.",
          "Smooth scrolling is Lenis and the animations are GSAP, and they respect the reduced-motion setting. On phones, the header becomes a full-screen menu.",
          "Everything is served from a Cloudflare Worker, which also handles the contact form. It validates it, checks Turnstile and sends the emails with Resend.",
        ],
        links: ["luisworks.dev", "Code on GitHub"],
        gallery: [
          "Home with the 3D objects",
          "Introduction with the photo",
          "Career on the home page",
          "Projects on the home page",
          "Footer with contact details",
          "Work page",
          "About page",
          "Contact page",
          "Project page",
        ],
      },
    },
    stages: [
      {
        t: "QUO Telecom",
        where: "Mobile device technician",
        when: "From March to June 2021",
        lead: "",
        sum: "Mobile device technician.",
        items: [],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Intermediate vocational degree in SMR",
        where: "IES José Luis Martínez Palomo",
        when: "From September 2021 to June 2023",
        lead: "Microcomputer systems and networks. During the course I worked at the Hospital General Universitario Reina Sofía.",
        items: [],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Hospital General Universitario Reina Sofía",
        where: "IT technician",
        when: "From March to June 2023",
        lead: "IT support across several hospital departments, where an incident can’t be allowed to stop the day.",
        sum: "IT support across several hospital departments, covering networked medical equipment, installations, maintenance and incidents.",
        items: [
          "I supported networked medical equipment and its peripherals.",
          "I installed software, updated systems and did preventive maintenance to keep the equipment reliable and secure.",
          "I diagnosed and solved technical incidents so the hospital’s daily work wasn’t interrupted.",
          "I installed, configured and maintained computers, laptops, printers and peripherals in several departments.",
        ],
        extraTitle: "",
        extra: [],
      },
      {
        t: "Higher vocational degree in DAM",
        where: "IES José Luis Martínez Palomo",
        when: "From September 2023 to June 2025",
        lead: "Two years of software for desktop, web and mobile. What stuck with me was the backend, data access and Java.",
        sum: "Two years of software for desktop, web and mobile. What stuck with me was the backend, data access and Java. The final project, Academ-IQ, got a 10 out of 10 with honours. On my own, courses on Spring, Git, TypeScript, Docker and Angular at OpenWebinars.",
        items: [
          "The final project, Academ-IQ, got a 10 out of 10 with honours. It was a full stack web application with user authentication and course management.",
          "A 9.5 out of 10 for a terminal application with my own algorithm for solving 2D mazes and a hand-built stack.",
          "Consistently the top marks in data persistence and enterprise application integration.",
        ],
        extraTitle: "On my own, at OpenWebinars",
        extra: [
          "Spring Core 5",
          "Spring Security",
          "Git and Git Flow",
          "SOLID principles and design patterns",
          "GitHub",
          "Advanced TypeScript",
          "Docker",
          "Linux shell",
          "PHP fundamentals",
          "HTML",
          "CSS",
          "JavaScript",
          "Angular fundamentals",
          "Advanced Angular",
        ],
      },
      {
        t: "Parker Work Systems",
        where: "Software developer",
        when: "From March 2025 to February 2026, plus separate weeks until November 2026",
        lead: "New features for an ERP in production, the legacy PHP and the frontend migration to React. My longest stint in a professional setting.",
        sum: "New features for an ERP in production, the legacy PHP, the frontend migration to React, Next.js and Tailwind, and a real-time chat inside the ERP itself. Afterwards I worked with them again at specific times, for a few weeks in March, August, half of October and November 2026.",
        items: [
          "I built new features and improvements for an ERP platform in production.",
          "I maintained and optimised legacy PHP applications, reducing technical debt through continuous refactoring.",
          "I took part in migrating the old frontend to React, Next.js and Tailwind CSS.",
          "I built a real-time collaborative chat inside the ERP, so employees can talk from within the platform.",
          "I fixed production incidents together with teams from other areas.",
          "Afterwards I worked with them again at specific times, for a few weeks in March, August, half of October and November 2026.",
        ],
        extraTitle: "Tools",
        extra: [
          "PHP",
          "JavaScript",
          "jQuery",
          "SQL",
          "HTML",
          "Bootstrap",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        y: "Now",
        t: "Computer Engineering at UNIR",
        short: "Computer Engineering",
        where: "Student and freelancer",
        when: "Since mid-October 2026",
        lead: "I study Computer Engineering at UNIR full time and take on the odd freelance job, like the Jorge Hache Film website.",
        items: [],
        extraTitle: "",
        extra: [],
      },
    ],
    ui: {
      title: {
        home: "Luis Carlos, developer",
        trabajo: "Work · Luis Carlos",
        trayectoria: "Bio · Luis Carlos",
        proyecto: "Project · Luis Carlos",
        contacto: "Contact · Luis Carlos",
        privacidad: "Privacy · Luis Carlos",
        legal: "Legal notice · Luis Carlos",
      },
      description:
        "Portfolio of Luis Carlos Caicedo, a software developer in Murcia who builds backends, apps and websites.",
      nav: { trabajo: "Work", trayectoria: "Bio", contacto: "Contact" },
      pagesAria: "Pages",
      sectionsAria: "Sections",
      linksAria: "Links",
      langAria: "Language",
      other: "Español",
      menu: "Menu",
      cv: "CV",
      up: "Back to top",
      place: "Murcia, Spain",
      loading: "Loading the page",
      and: " and ",
      things: "Things I like",
      objects: {
        car: "a late-eighties Formula 1 car",
        dragon: "a black block dragon",
        ball: "a football",
        clapper: "a film clapperboard",
        laptop: "a laptop with the code editor open",
        pad: "a game controller",
        lemon: "a lemon",
        perfume: "a perfume bottle",
        mouse: "a white wireless mouse",
      },
      clapper: {
        title: "LUIS CARLOS",
        cells: [
          ["CODING SINCE", "2021"],
          ["PROJECTS", "{n}"],
          ["DAM FINAL PROJECT", "10/10"],
          ["SHOT IN", "MURCIA"],
        ],
      },
      corner: "Available for freelance projects",
      home: {
        start: "Home",
        about: "About me",
        lead: 'I build <span class="it">backends, apps</span> and websites.',
        dev: "Developer",
        years: "2021 to 2026",
        edition: "Portfolio, 2026 edition",
        time: "Time in Spain",
        from: "Backend, apps and websites from Murcia",
        tip: "Move your mouse through the particles",
        stmt: 'I’m a <span class="it">developer</span> and I build backends, apps and websites. I studied SMR and DAM, and during the higher degree I started working at Parker Work Systems, where I stayed until February 2026 on an ERP in production, its legacy PHP and moving the frontend to React and Next.js. Now I study Computer Engineering at UNIR and take on the odd freelance job.',
        shot: "Screenshot of ",
        contact: "Contact",
        locale: "en-GB",
      },
      work: {
        title: "Work",
        lead: "All {n} projects, from apps and websites to backend, from company work to what I build on my own.",
        more: "See more",
        others: "And {list}.",
      },
      bio: {
        title: "About me",
        career: "Career",
        timeline: "Timeline",
        today: "Now",
        about: [
          "I’m from Murcia and I study Computer Engineering at UNIR, the Universidad Internacional de La Rioja.",
          "I like programming anything that helps me learn.",
          "I’m demanding about what I do. If something doesn’t convince me I say so plainly and start it again, and I’ve rebuilt this portfolio some fifteen times until I got it right. I care that what I make has something of me in it.",
          "I also take on freelance work of any size, from a portfolio to bigger, longer projects.",
        ],
      },
      project: {
        back: "Back to projects",
        role: "Role",
        status: "Status",
        links: "Links",
        priv: "Private repository",
        stack: "Technologies",
        how: "How it’s built",
        prev: "Previous",
        next: "Next",
        more: "More projects",
      },
      contact: {
        title: "Let’s talk",
        lead: "About a job, a freelance project or just to say hello.",
        msg: "Your message",
        ph: "Write here whatever you want to tell me.",
        name: "Your name",
        namePh: "What’s your name",
        email: "Your email",
        emailPh: "you@email.com",
        send: "Send",
        sending: "Sending",
        errMsg: "Write a message, even a short one.",
        errName: "Your name is missing.",
        errEmail: "That email doesn’t look valid.",
        fail: "It couldn’t be sent. Try again or email me at ",
        sent: "Sent, ",
        reply: ". I’ll reply to ",
      },
      legal: {
        aria: "Legal",
        privacy: "Privacy",
        notice: "Legal notice",
        updated: "Last updated: December 2026",
        formNote:
          "I only use your details to reply to you and send you an automatic confirmation email. You can ask me to delete them at any time. ",
        formLink: "Privacy policy",
        privacidad: {
          title: "Privacy policy",
          sections: [
            [
              "Who handles your data",
              [
                'Luis Carlos Caicedo Giraldo, a developer in Murcia (Spain). For anything about your data, email me at <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
              ],
            ],
            [
              "What I collect",
              [
                "What you type into the contact form, that is, your name, your email and your message, plus the date you send it. If you email me directly, whatever comes in that email.",
                "When you send the form, Cloudflare Turnstile checks that you are a person and not a program. To do that it processes your IP address and technical data from your browser. I don’t see or keep that data.",
              ],
            ],
            [
              "What I use it for",
              [
                "To read your message, reply, and send you an automatic email confirming I got it, with a copy of what you wrote. Nothing else. I don’t add you to any list or pass your details on to anyone for advertising.",
              ],
            ],
            [
              "Legal basis",
              [
                "Your consent, which you give by sending the form (Article 6(1)(a) GDPR). You can withdraw it at any time by emailing me.",
              ],
            ],
            [
              "Who else receives it",
              [
                'This site is hosted on Cloudflare, which also uses Turnstile to check that the form is sent by a person and not a program. Cloudflare handles that data under <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">its own privacy policy</a>.',
                'The emails (the one I receive and the automatic reply you receive) are sent through Resend, which handles them under <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener">its own privacy policy</a>.',
                'I read and keep the messages in my iCloud email, from Apple, which handles them under <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">its own privacy policy</a>.',
                "Cloudflare, Resend and Apple are US companies, so your data may leave the European Union. Those transfers are covered by GDPR safeguards, namely the EU-US Data Privacy Framework or the European Commission’s standard contractual clauses.",
              ],
            ],
            [
              "How long I keep it",
              [
                "For as long as the conversation lasts and a reasonable time after, in case we pick it up again. If you ask me to delete it, I will.",
              ],
            ],
            [
              "Your rights",
              [
                'You can ask me to access, correct or delete your data, restrict or object to its use, or take it with you, by emailing <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
                'If you think I haven’t handled it properly, you can complain to the <a href="https://www.aepd.es" target="_blank" rel="noopener">Spanish Data Protection Agency (AEPD)</a>.',
              ],
            ],
            [
              "Cookies",
              [
                "This site sets no cookies of its own and uses no analytics. It does load fonts from Google Fonts and libraries from cdnjs and unpkg, so those services receive your IP address when they are downloaded, as with any request to a website. The contact page also loads Cloudflare Turnstile, which is only there to stop spam on the form.",
              ],
            ],
          ],
        },
        legal: {
          title: "Legal notice",
          sections: [
            [
              "Owner",
              [
                'This site, luisworks.dev, is the personal website of Luis Carlos Caicedo Giraldo, a developer in Murcia (Spain). Contact: <a href="mailto:hello@luisworks.dev">hello@luisworks.dev</a>.',
              ],
            ],
            [
              "What it is for",
              [
                "To show my projects and my career, and so you can get in touch. It sells nothing and has no ads.",
              ],
            ],
            [
              "Intellectual property",
              [
                "The texts, design and code of this site are mine unless stated otherwise. The screenshots are of projects I have worked on.",
                "The names of technologies and services that appear (Java, Spring, Astro and so on) are trademarks of their owners and are only used to say what each project is built with.",
              ],
            ],
            [
              "Links to other sites",
              [
                "There are links to GitHub, LinkedIn and other sites. I don’t control their content and am not responsible for it.",
              ],
            ],
            [
              "Liability",
              [
                "I try to keep what I say accurate and up to date, but the site may contain mistakes or be unavailable at times.",
              ],
            ],
            ["Governing law", ["This site is governed by Spanish law."]],
          ],
        },
      },
    },
  },
};

// los datos de un idioma, con la misma forma que usan los scripts del navegador
export function site(lang) {
  const T = TEXT[lang];
  return {
    lang,
    ...COMMON,
    ui: T.ui,
    paths: Object.fromEntries(Object.entries(PATHS).map(([k, v]) => [k, v[lang]])),
    alt: Object.fromEntries(
      Object.entries(PATHS).map(([k, v]) => [k, v[lang === "es" ? "en" : "es"]])
    ),
    projects: PROJECTS.map((p) => {
      const t = T.projects[p.id];
      return {
        id: p.id,
        n: p.n,
        nIt: p.nIt,
        shape: p.shape,
        stack: p.stack,
        kind: t.kind,
        role: t.role,
        status: t.status,
        intro: t.intro,
        body: t.body,
        links: p.links.map((u, i) => [t.links[i], u]),
        gallery: p.gallery.map((src, i) => [src, t.gallery[i]]),
      };
    }),
    stages: STAGES.map((s, i) => ({ ...s, ...T.stages[i], y: T.stages[i].y || s.y })),
  };
}

// minúscula inicial para unir «dónde, cuándo» en una frase
export function lc(s) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

// <script> que deja los datos del idioma en window.DATA (con < escapado para no cerrar la etiqueta)
export function dataScript(lang) {
  return "window.DATA=" + JSON.stringify(site(lang)).replace(/</g, "\\u003c") + ";";
}

// autocomprobación: los dos idiomas tienen los mismos proyectos, etapas y claves de interfaz
for (const id of PROJECTS.map((p) => p.id))
  for (const l of LANGS) {
    const t = TEXT[l].projects[id],
      p = PROJECTS.find((x) => x.id === id);
    if (!t || t.links.length !== p.links.length || t.gallery.length !== p.gallery.length)
      throw new Error("i18n: proyecto " + id + " incompleto en " + l);
  }
if (TEXT.es.stages.length !== STAGES.length || TEXT.en.stages.length !== STAGES.length)
  throw new Error("i18n: etapas descuadradas");
(function same(a, b, k) {
  for (const key of Object.keys(a)) {
    if (!(key in b)) throw new Error("i18n: falta ui." + k + key + " en inglés");
    if (a[key] && typeof a[key] === "object" && !Array.isArray(a[key]))
      same(a[key], b[key], k + key + ".");
  }
})(TEXT.es.ui, TEXT.en.ui, "");
