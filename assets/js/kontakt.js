(function () {
  'use strict';

  const formular = document.querySelector('#kontakt-formular');
  const felder = formular.querySelector('fieldset');
  const senden = formular.querySelector('button[type="submit"]');
  const widget = document.querySelector('#kontakt-spamschutz');
  const meldung = document.querySelector('#form-meldung');
  const endpoint = '/api/kontakt';
  const texte = {
    wartet: ['Deine Nachricht wird gesendet …', 'Wir senden deine Nachricht. Bitte warte.'],
    gesendet: ['Danke für deine Nachricht! Wir melden uns bei dir.', 'Danke für deine Nachricht! Wir antworten dir.'],
    eingaben: ['Bitte prüfe deine E-Mail-Adresse und deine Angaben.', 'Bitte prüfe deine E-Mail-Adresse und was du geschrieben hast.'],
    spam: ['Die Sicherheitsprüfung ist noch nicht fertig oder abgelaufen. Bitte versuche es erneut.', 'Die Sicherheits-Prüfung ist noch nicht fertig oder abgelaufen. Bitte versuche es noch einmal.'],
    fehler: ['Der Versand konnte nicht bestätigt werden. Deine Angaben sind noch da. Bitte versuche es später erneut oder schreibe uns per E-Mail.', 'Wir wissen nicht sicher, ob deine Nachricht angekommen ist. Dein Text ist noch da. Bitte versuche es später noch einmal. Oder schreibe uns eine E-Mail.'],
    nichtVerfuegbar: ['Das Formular ist gerade nicht verfügbar. Bitte schreibe uns per E-Mail.', 'Das Formular geht gerade nicht. Bitte schreibe uns eine E-Mail.'],
  };
  let letzterCode;
  let widgetId;
  let token = '';
  let sendet = false;

  function status(code) {
    letzterCode = Object.hasOwn(texte, code) ? code : 'fehler';
    meldung.textContent = texte[letzterCode][document.documentElement.dataset.sprache === 'leicht' ? 1 : 0];
  }

  new MutationObserver(() => {
    if (letzterCode) status(letzterCode);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-sprache'] });

  formular.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sendet || felder.disabled) return;
    if (!token) {
      status('spam');
      return;
    }

    const daten = Object.fromEntries(new FormData(formular));
    const anliegen = formular.elements.anliegen.value;
    sendet = true;
    senden.setAttribute('aria-disabled', 'true');
    status('wartet');

    try {
      const antwort = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...daten, token }),
        signal: AbortSignal.timeout(25000),
      });
      const { code } = await antwort.json();
      if (!antwort.ok) console.warn('Kontaktformular:', antwort.status, antwort.headers.get('Server-Timing'));
      if (antwort.ok && code === 'gesendet') {
        // Preserve edits made while the request was in flight.
        if (Object.entries(daten).every(([name, wert]) => formular.elements[name].value === wert)) {
          formular.reset();
          formular.elements.anliegen.value = anliegen;
        }
        status('gesendet');
      } else {
        status(code === 'gesendet' || code === 'wartet' ? 'fehler' : code);
      }
    } catch {
      status('fehler');
    } finally {
      token = '';
      sendet = false;
      senden.removeAttribute('aria-disabled');
      window.turnstile.reset(widgetId);
    }
  });

  async function vorbereiten() {
    try {
      const antwort = await fetch(endpoint, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
      if (!antwort.ok) return;
      const { siteKey } = await antwort.json();
      if (!siteKey) return;

      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.addEventListener('error', () => status('nichtVerfuegbar'));
      script.addEventListener('load', () => {
        try {
          widgetId = window.turnstile.render(widget, {
            sitekey: siteKey,
            action: 'kontakt',
            language: 'de',
            size: 'flexible',
            'response-field': false,
            callback(wert) { token = wert; },
            'expired-callback'() { token = ''; },
            'error-callback'() {
              token = '';
              if (!sendet) status('spam');
            },
          });
          document.querySelector('#kontakt-inaktiv').hidden = true;
          document.querySelector('#form-status').hidden = true;
          felder.classList.remove('formular-inaktiv');
          formular.querySelector('legend').textContent = 'Kontaktformular';
          felder.disabled = false;
        } catch {
          status('nichtVerfuegbar');
        }
      });
      document.head.append(script);
    } catch {
      // The existing inactive notice remains visible.
    }
  }

  vorbereiten();
})();
