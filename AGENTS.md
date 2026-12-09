# Regeln für KI-Assistenten (ChatGPT/Codex, Claude u. a.)

Dieses Repository enthält die Website https://lebensraum-wirkraft.de des Vereins Lebensraum WIRKraft e. V. Die Menschen, für die du arbeitest (Alex, Martina, Maike), sind keine Programmierer:innen. Erkläre auf Deutsch, kurz und ohne Fachjargon, was du geändert hast und was sie in der Vorschau prüfen sollen.

## Arbeitsweise

- Arbeite immer auf einem eigenen Zweig und lege einen Pull Request an. **Nie direkt auf `main` schreiben, nie selbst mergen.** Das Übernehmen ist die Freigabe durch einen Menschen.
- Ändere nur, was beauftragt ist. Keine ungefragten Umformulierungen, Umbauten oder „Verbesserungen“.
- Beschreibe im Pull Request: was geändert wurde, welche Seiten betroffen sind, was in der Vorschau zu prüfen ist, was nicht geprüft wurde.
- Persönliche Texte (Vorstellungen auf „Über uns“) wortgetreu aus der gelieferten Quelle übernehmen, nicht umschreiben.

## Technik

- Statische Website: HTML, CSS, JavaScript, Bilder. **Kein Build, kein Generator, kein Framework.** Keine Abhängigkeiten, Tracker, externen Schriften oder CDNs hinzufügen.
- Navigation und Fußzeile stehen in jeder HTML-Datei. Änderungen daran in **allen** Seiten gleich übernehmen.
- Leichte Sprache: `assets/js/sprache.js` ordnet Originaltexte exakt (zeichengenau) ihren vereinfachten Fassungen zu. Wird ein Originaltext geändert, muss der Schlüssel in `sprache.js` angepasst werden, sonst funktioniert die Umschaltung für diesen Text nicht mehr. Vereinfachte Texte sind ungeprüfte Entwürfe; neue nur anlegen, wenn beauftragt.
- Farben nur über die CSS-Variablen in `assets/css/wirkraft.css` (Palette: `FARBSCHEMA.md`). Gold, Orange, Türkis und Blattgrün nie mit weißer Schrift. Kontrast nach WCAG 2.2 AA (mindestens 4,5:1).
- Barrierefreiheit erhalten: eine `h1` je Seite, lückenlose Überschriftenfolge, Alternativtexte für Bilder, Bedienung per Tastatur, sichtbarer Fokus.
- Bilder: Webfassungen unter `assets/img/` bzw. `assets/img/team/*-web.jpg`, möglichst unter 300 KB.

## Nicht ohne ausdrücklichen Auftrag

- `noindex` in `_headers`, `robots.txt` und den `<meta name="robots">`-Angaben entfernen oder ändern.
- Impressum, Datenschutz, Beitrittserklärung oder andere rechtliche Angaben ändern (Freigabe durch den Vorstand nötig).
- Personenbezogene Daten, Bankdaten, Adressen oder Zugangsdaten ergänzen.
- Cloudflare-, DNS-, Domain- oder Repository-Einstellungen ändern.

## Vor dem Pull Request prüfen

- Alle lokalen Links, Sprungziele (`#…`) und Verweise auf Bilder, CSS und JS funktionieren.
- Darstellung auf schmalem (ca. 375 px) und breitem Bildschirm ohne seitliches Scrollen.
- Umschaltung Standardsprache / Leichte Sprache auf den geänderten Seiten.
- Was du nicht prüfen konntest, im Pull Request offen nennen.
