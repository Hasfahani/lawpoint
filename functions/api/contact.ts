/**
 * Contact form endpoint – Cloudflare Pages Function, served at POST /api/contact.
 *
 * Validates the enquiry and delivers it by e-mail to the firm's inbox via the
 * Resend HTTP API (https://resend.com/docs/api-reference/emails/send-email).
 * Nothing is stored: the data is only passed on.
 *
 * Configuration (Cloudflare Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY  secret   API key of the Resend account (set it as an encrypted secret)
 *   CONTACT_TO      text     recipient, e.g. the firm's inbox
 *   CONTACT_FROM    text     sender on a domain verified in Resend, e.g. "Website <formular@akyuerek.at>"
 * If one of them is missing, the endpoint answers 503 "not_configured" and the form
 * tells the visitor to call or write an e-mail instead – nothing is lost silently.
 *
 * Spam protection without cookies or third-party scripts: a honeypot field, a minimum
 * fill-in time and a same-origin check. For extra protection add a Cloudflare WAF
 * rate-limiting rule for /api/contact (see README).
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

interface Context {
  request: Request;
  env: Env;
}

type Lang = 'de' | 'en' | 'tr';

const LIMITS = { name: 200, email: 254, phone: 50, topic: 200, language: 50, message: 5000 } as const;
const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const TEXT = {
  de: {
    ok: 'Vielen Dank. Ihre Anfrage ist eingegangen; Sie erhalten so bald wie möglich eine Antwort.',
    invalid: 'Bitte prüfen Sie Ihre Angaben: Name, eine gültige E-Mail-Adresse, Ihre Nachricht und die Einwilligung sind erforderlich.',
    unavailable: 'Das Formular ist derzeit nicht verfügbar. Bitte rufen Sie an oder schreiben Sie eine E-Mail.',
    back: 'Zurück zur Kontaktseite',
    backHref: '/kontakt/',
  },
  tr: {
    ok: 'Teşekkür ederiz. Talebiniz büroya ulaştı. Size e-postayla yanıt vereceğiz.',
    invalid: 'Lütfen adınızı, geçerli bir e-posta adresini ve mesajınızı girip onay kutusunu işaretleyin.',
    unavailable: 'Form şu anda kullanılamıyor. Lütfen büroyu arayın veya e-posta gönderin.',
    back: 'İletişim sayfasına dön', backHref: '/tr/iletisim/',
  },
  en: {
    ok: 'Thank you. Your enquiry has been received; you will get a reply as soon as possible.',
    invalid: 'Please check your details: your name, a valid email address, your message and your consent are required.',
    unavailable: 'The form is currently unavailable. Please call or send an email.',
    back: 'Back to the contact page',
    backHref: '/en/contact/',
  },
} as const;

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 'de', 400, 'invalid');
  }

  const field = (name: string) => String(form.get(name) ?? '').trim();
  const requested = field('lang');
  const lang: Lang = requested === 'en' || requested === 'tr' ? requested : 'de';

  // Same-origin check: browsers always send Origin on cross-site POSTs.
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply(request, lang, 403, 'invalid');

  // Bots: honeypot filled in, or form sent faster than a person can type. Answer "ok" so they learn nothing.
  const started = Number(field('t'));
  if (field('website') !== '' || (started > 0 && Date.now() - started < MIN_FILL_MS)) {
    return reply(request, lang, 200, 'ok');
  }

  const data = {
    name: field('name'),
    email: field('email'),
    phone: field('phone'),
    topic: field('topic'),
    language: field('language'),
    deliveryDate: field('delivery_date'),
    message: field('message'),
    consent: form.get('consent') !== null,
  };

  const valid =
    data.consent &&
    data.name.length > 0 && data.name.length <= LIMITS.name &&
    data.email.length <= LIMITS.email && EMAIL_RE.test(data.email) &&
    data.message.length > 0 && data.message.length <= LIMITS.message &&
    data.phone.length <= LIMITS.phone &&
    data.topic.length <= LIMITS.topic &&
    data.language.length <= LIMITS.language &&
    (data.deliveryDate === '' || DATE_RE.test(data.deliveryDate));
  if (!valid) return reply(request, lang, 400, 'invalid');

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return reply(request, lang, 503, 'not_configured');
  }

  const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');
  const subject = `Website-Anfrage: ${oneLine(data.topic || 'Ohne Thema')} – ${oneLine(data.name)}`.slice(0, 180);
  const text = [
    'Neue Anfrage über das Kontaktformular der Website',
    '',
    `Name:               ${oneLine(data.name)}`,
    `E-Mail:             ${data.email}`,
    `Telefon:            ${oneLine(data.phone) || '–'}`,
    `Thema:              ${oneLine(data.topic) || '–'}`,
    `Bevorzugte Sprache: ${oneLine(data.language) || '–'}`,
    `Zustelldatum:       ${data.deliveryDate ? formatDate(data.deliveryDate) : '–'}`,
    `Seite:              ${lang === 'tr' ? 'Türkisch' : lang === 'en' ? 'Englisch' : 'Deutsch'}`,
    'Einwilligung:       ja (Datenschutzerklärung)',
    '',
    'Nachricht:',
    data.message,
    '',
    '—',
    'Antworten Sie direkt auf diese E-Mail, um der anfragenden Person zu schreiben.',
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: env.CONTACT_TO.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: data.email,
        subject,
        text,
      }),
    });
    if (!res.ok) {
      console.error('contact: mail API returned', res.status);
      return reply(request, lang, 502, 'unavailable');
    }
  } catch (err) {
    console.error('contact: mail API unreachable', err);
    return reply(request, lang, 502, 'unavailable');
  }

  return reply(request, lang, 200, 'ok');
}

/** Opening the endpoint in a browser. */
export function onRequestGet(): Response {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

type Result = 'ok' | 'invalid' | 'not_configured' | 'unavailable';

/** JSON for the script on the page; a small HTML page when the form was sent without JavaScript. */
function reply(request: Request, lang: Lang, status: number, result: Result): Response {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  if (wantsJson) {
    return new Response(JSON.stringify({ ok: result === 'ok', result }), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const t = TEXT[lang];
  const message = result === 'ok' ? t.ok : result === 'invalid' ? t.invalid : t.unavailable;
  const html = `<!doctype html><html lang="${lang === 'de' ? 'de-AT' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${message.split('.')[0]}</title><style>body{font:1.125rem/1.6 system-ui,sans-serif;color:#1B2333;background:#FAF8F4;max-width:40rem;margin:4rem auto;padding:0 1.25rem}a{color:#1C2A4A}</style></head><body><p>${message}</p><p><a href="${t.backHref}">${t.back}</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
