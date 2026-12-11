// Worker de la web: sirve dist/ y atiende el formulario de contacto en POST /api/contacto.
// Comprueba Turnstile y envía dos correos con Resend: uno para mí y la respuesta automática para quien escribe.
// Secretos (wrangler secret put): RESEND_API_KEY, TURNSTILE_SECRET. Variables en wrangler.jsonc: CONTACT_TO, CONTACT_FROM.

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const json = (status, body) => Response.json(body, { status });

const T = {
  es: {
    subject: "He recibido tu mensaje",
    hi: (n) => `Hola, ${n}:`,
    body: "Gracias por escribirme. Me ha llegado tu mensaje y te contesto en cuanto pueda, normalmente en uno o dos días.",
    copy: "Tu mensaje",
    sign: "Luis Carlos",
  },
  en: {
    subject: "I got your message",
    hi: (n) => `Hi ${n},`,
    body: "Thanks for writing. Your message reached me and I’ll get back to you as soon as I can, usually within a day or two.",
    copy: "Your message",
    sign: "Luis Carlos",
  },
};

// plantilla común: fondo claro, una columna, letra del sistema, sin imágenes
function page(title, inner) {
  return `<!doctype html><html><body style="margin:0;padding:32px 16px;background:#f4f4f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:14px;border:1px solid #e4e4e0">
<tr><td style="padding:28px 32px 0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#888">luisworks.dev</td></tr>
<tr><td style="padding:10px 32px 0;font-size:26px;line-height:1.2;letter-spacing:-.02em">${title}</td></tr>
<tr><td style="padding:20px 32px 32px;font-size:15px;line-height:1.6">${inner}</td></tr>
</table></td></tr></table></body></html>`;
}

const quote = (m) => `<div style="margin-top:8px;padding:16px 18px;background:#f4f4f2;border-radius:10px;white-space:pre-wrap">${esc(m)}</div>`;
const row = (k, v) => `<tr><td style="padding:6px 16px 6px 0;color:#888;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0">${v}</td></tr>`;

export function validate(d) {
  const name = String(d.name ?? "").trim(), email = String(d.email ?? "").trim(), message = String(d.message ?? "").trim();
  if (d.botcheck) return { error: "bot" };
  if (!name || name.length > 100) return { error: "name" };
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };
  if (message.length < 5 || message.length > 5000) return { error: "message" };
  return { name, email, message, lang: d.lang === "en" ? "en" : "es" };
}

export function emails(f, env, now = new Date()) {
  const t = T[f.lang], when = now.toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "full", timeStyle: "short" });
  return [
    {
      from: `${f.name.replace(/[<>"\r\n,]/g, "")} vía luisworks.dev <${env.CONTACT_FROM}>`, // el nombre va en una cabecera: sin caracteres que la rompan
      to: [env.CONTACT_TO],
      reply_to: f.email,
      subject: `${f.name} te ha escrito desde luisworks.dev`,
      html: page(`Mensaje de ${esc(f.name)}`, `${quote(f.message)}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;font-size:14px">
${row("Correo", `<a href="mailto:${esc(f.email)}" style="color:#111">${esc(f.email)}</a>`)}
${row("Idioma", f.lang === "en" ? "Inglés" : "Español")}
${row("Enviado", esc(when))}</table>
<p style="margin:20px 0 0;color:#888;font-size:13px">Responde a este correo para contestar a ${esc(f.name)}.</p>`),
      text: `${f.message}\n\n${f.name} <${f.email}>\n${when}`,
    },
    {
      from: `Luis Carlos <${env.CONTACT_FROM}>`,
      to: [f.email],
      reply_to: env.CONTACT_TO,
      subject: t.subject,
      html: page(esc(t.hi(f.name)), `<p style="margin:0">${t.body}</p>
<p style="margin:24px 0 0;color:#888;font-size:13px">${t.copy}</p>${quote(f.message)}
<p style="margin:24px 0 0">${t.sign}<br><a href="https://luisworks.dev" style="color:#888">luisworks.dev</a></p>`),
      text: `${t.hi(f.name)}\n\n${t.body}\n\n${t.copy}:\n${f.message}\n\n${t.sign}\nhttps://luisworks.dev`,
    },
  ];
}

async function contact(request, env) {
  let d;
  try { d = await request.json(); } catch { return json(400, { error: "json" }); }
  const f = validate(d);
  if (f.error === "bot") return json(200, { ok: true }); // al bot se le dice que ha ido bien y no se envía nada
  if (f.error) return json(400, f);

  const ts = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(d.token ?? ""), remoteip: request.headers.get("CF-Connecting-IP") ?? "" }),
  }).then((r) => r.json());
  if (!ts.success) return json(403, { error: "turnstile" });

  const r = await fetch("https://api.resend.com/emails/batch", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(emails(f, env)),
  });
  if (!r.ok) { console.error("resend", r.status, await r.text()); return json(502, { error: "send" }); }
  return json(200, { ok: true });
}

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contacto") return request.method === "POST" ? contact(request, env) : json(405, { error: "method" });
    return env.ASSETS.fetch(request);
  },
};
