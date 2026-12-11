// Sitemap con todas las páginas de /es/ y /en/; la raíz solo redirige y queda fuera.
const pages = Object.keys(import.meta.glob("./{es,en}/*.astro"));

export function GET({ site }) {
  const urls = pages
    .map((file) => file.slice(2, -".astro".length).replace(/index$/, "").replace(/\/?$/, "/"))
    .sort()
    .map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
