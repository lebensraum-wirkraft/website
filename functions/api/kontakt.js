const empfaenger = 'kontakt@lebensraum-wirkraft.de';
const absender = 'website@formular.lebensraum-wirkraft.de';
const aktion = 'kontakt';
const maxBytes = 32768;
const anliegen = {
  kennenlernen: 'Gemeinschaft kennenlernen / vielleicht später dort leben',
  mitgestalten: 'Mitgestalten',
  kooperation: 'Kooperation oder Förderung',
  frage: 'Allgemeine Frage',
};

function antwort(status, daten, diagnose) {
  return Response.json(daten, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(diagnose ? { 'Server-Timing': diagnose } : {}),
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}

function bereit(request, env) {
  return env.CONTACT_HOSTNAME === new URL(request.url).hostname &&
    env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY &&
    /^[a-f0-9]{32}$/i.test(env.CF_EMAIL_ACCOUNT_ID || '') && env.CF_EMAIL_TOKEN;
}

async function leseDaten(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Empty body');

  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new Error('Body too large');
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

function feld(daten, name) {
  return typeof daten?.[name] === 'string' ? daten[name].trim() : '';
}

export function onRequestGet({ request, env }) {
  return bereit(request, env)
    ? antwort(200, { siteKey: env.TURNSTILE_SITE_KEY })
    : antwort(503, { code: 'nichtVerfuegbar' });
}

export async function onRequestPost({ request, env }) {
  if (!bereit(request, env)) return antwort(503, { code: 'nichtVerfuegbar' });
  if (request.headers.get('Origin') !== new URL(request.url).origin ||
      request.headers.get('Sec-Fetch-Site') === 'cross-site') {
    return antwort(403, { code: 'fehler' });
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return antwort(415, { code: 'eingaben' });
  }

  let daten;
  try {
    daten = await leseDaten(request);
  } catch {
    return antwort(400, { code: 'eingaben' });
  }

  const name = feld(daten, 'name');
  const email = feld(daten, 'email');
  const thema = feld(daten, 'anliegen');
  const nachricht = feld(daten, 'nachricht');
  const token = feld(daten, 'token');
  if (name.length > 120 || email.length > 254 || !nachricht || nachricht.length > 5000 ||
      !/^[a-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email) ||
      !Object.hasOwn(anliegen, thema)) {
    return antwort(400, { code: 'eingaben' });
  }
  if (!token || token.length > 2048) return antwort(403, { code: 'spam' });

  let phase = 'turnstile';
  try {
    const pruefung = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    if (!pruefung.ok) return antwort(502, { code: 'fehler' }, 'turnstile-' + pruefung.status);
    const check = await pruefung.json();
    if (!check.success || check.hostname !== env.CONTACT_HOSTNAME || check.action !== aktion) {
      return antwort(403, { code: 'spam' });
    }

    phase = 'mail';
    const mailToken = env.CF_EMAIL_TOKEN.trim();
    if (!/^[A-Za-z0-9_-]+$/.test(mailToken)) {
      return antwort(502, { code: 'fehler' }, 'mail-token-format');
    }
    const mail = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${env.CF_EMAIL_ACCOUNT_ID}/email/sending/send`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${mailToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: absender,
          to: empfaenger,
          reply_to: email,
          subject: 'Nachricht über das WIRKraft-Kontaktformular',
          text: `Anliegen: ${anliegen[thema]}\nName: ${name || '–'}\nE-Mail: ${email}\n\n${nachricht}`,
        }),
        signal: AbortSignal.timeout(12000),
      },
    );
    phase = 'mail-response';
    const { success, result, errors } = await mail.json().catch(() => ({}));
    if (!mail.ok) {
      const errorCode = Number.isSafeInteger(errors?.[0]?.code) ? errors[0].code : 0;
      return antwort(502, { code: 'fehler' }, 'mail-' + mail.status + '-' + errorCode);
    }
    if (success !== true || !(result?.delivered?.includes(empfaenger) ||
        result?.queued?.includes(empfaenger))) {
      return antwort(502, { code: 'fehler' }, 'mail-response');
    }
    return antwort(200, { code: 'gesendet' });
  } catch (error) {
    return antwort(502, { code: 'fehler' }, phase + '-' + (error?.name === 'TimeoutError' ? 'timeout' : /header|byte.?string|invalid character/i.test(error?.message || '') ? 'header-error' : /network|fetch|connection/i.test(error?.message || '') ? 'network-error' : 'error'));
  }
}
