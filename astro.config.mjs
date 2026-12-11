import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Los alias de rutas (@, @components) se declaran en `paths` de tsconfig.json.
// Astro los resuelve de forma nativa: no hace falta vite.resolve.alias.
// https://astro.build/config
export default defineConfig({
  site: "https://luisworks.dev",
  // Las rutas de idioma son carpetas propias: /es/... y /en/... (src/pages/es, src/pages/en).
  // Las direcciones antiguas sin idioma llevan a la versión en español.
  redirects: {
    "/trabajo": "/es/trabajo/",
    "/trayectoria": "/es/trayectoria/",
    "/proyecto": "/es/proyecto/",
    "/contacto": "/es/contacto/",
  },
  integrations: [
    react(),
    sitemap({ filter: (page) => page !== "https://luisworks.dev/" }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
