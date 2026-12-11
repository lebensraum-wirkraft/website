# Lebensraum WIRKraft – Website

Hier liegt der Quellcode der Website **https://lebensraum-wirkraft.de** des Vereins Lebensraum WIRKraft e. V. Die Seiten sind einfache HTML-, CSS- und JavaScript-Dateien: Was hier steht, kommt genau so im Browser an.

- **Regeln und Ablauf** für Menschen und KI: [`AGENTS.md`](AGENTS.md). Das ist die einzige Regelquelle.
- **Projektstand, Entscheidungen, offene Punkte, Zugänge:** `02_Projektwissen/STATUS.md` in der WECHANGE-Ablage `03_ÖA Öffentlichkeitsarbeit/03_Internetseite`
- **Klick-für-Klick-Anleitung:** `02_Projektwissen/ANLEITUNG_Aenderung_vorschlagen_und_freigeben.md`, ebenfalls dort

## Kurz: So kommt eine Änderung auf die Website

1. Den Wunsch im Teamtreffen besprechen. Eine Person setzt ihn um.
2. Datei öffnen, Stift-Symbol klicken, ändern, dann „Propose changes“ und „Create pull request“. Oder ChatGPT/Codex bzw. Claude beauftragen.
3. Nach ca. 1 Minute die Vorschau `https://<zweig>.wirkraft-website.pages.dev` prüfen.
4. „Merge pull request“: Nach ca. 1 Minute ist die Änderung live. Das Team schaut danach drauf.
5. Eine Zeile ins `AENDERUNGSPROTOKOLL.md` in WECHANGE schreiben.

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html`, `projekt.html`, `ueber-uns.html`, `organisation.html`, `unterstuetzen.html`, `aktuelles.html`, `kontakt.html` | Hauptseiten |
| `impressum.html`, `datenschutz.html` | Rechtstexte (nur mit Freigabe des Vorstands) |
| `leichte-sprache.html`, `barrierefreiheit.html`, `404.html` | Erklärseiten, Fehlerseite |
| `assets/css/wirkraft.css` | Gestaltung |
| `assets/js/sprache.js` | Texte in Leichter Sprache und die Umschaltung |
| `assets/js/kontakt.js`, `functions/api/kontakt.js` | Kontaktformular (Spamschutz Turnstile, Versand über Cloudflare) |
| `assets/img/`, `assets/dokumente/` | Bilder und PDFs, alle öffentlich abrufbar |
| `robots.txt`, `sitemap.xml`, `_headers`, `_redirects` | Suchmaschinen, Sicherheits- und Umleitungsregeln für Cloudflare |
| `werkzeuge/` | Prüfskript für die Leichte Sprache |
| `.github/pull_request_template.md` | Vorlage für die Beschreibung eines Vorschlags |

Cloudflare Pages (Projekt `wirkraft-website`) veröffentlicht jeden Stand von `main` automatisch. Domain und E-Mail liegen bei STRATO, DNS liegt bei Cloudflare.
