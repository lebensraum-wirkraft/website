# Lebensraum WIRKraft – Website

Quellcode der Website **https://lebensraum-wirkraft.de** des Vereins Lebensraum WIRKraft e. V.

Die Website besteht aus einfachen HTML-, CSS- und JavaScript-Dateien. Es gibt kein Programm, das die Seiten erzeugt: Was hier steht, ist genau das, was im Browser ankommt.

## Wer arbeitet hier?

Website-Team: Alex, Martina, Maike.
Texte, Fotos, Änderungswünsche und Projektwissen liegen in der WECHANGE-Ablage der Gruppe unter
`03_ÖA Öffentlichkeitsarbeit/03_Internetseite`. Hier in GitHub liegt nur der Code der Website.

## So kommt eine Änderung auf die Website

1. **Vorschlag anlegen.** Datei öffnen (z. B. `projekt.html`), Stift-Symbol klicken, ändern, unten „Propose changes“ / „Create pull request“. Oder ChatGPT/Codex bzw. Claude beauftragen; sie legen den Vorschlag selbst an.
2. **Vorschau ansehen.** Nach etwa einer Minute erscheint im Vorschlag eine Vorschau-Adresse (`…lebensraum-wirkraft.pages.dev`). Auf Handy und Computer prüfen.
3. **Freigeben.** Eine zweite Person aus dem Website-Team prüft die Vorschau und klickt „Approve“, danach „Merge“. Wer etwas geändert hat, übernimmt es nicht selbst.
4. **Live.** Nach etwa einer Minute ist die Änderung auf lebensraum-wirkraft.de.
5. **Protokoll.** Eine Zeile in `AENDERUNGSPROTOKOLL` in WECHANGE: Datum, wer, was, Link zum Vorschlag.

Rückgängig machen: Im übernommenen Vorschlag auf „Revert“ klicken und diesen neuen Vorschlag wie oben übernehmen.

## Wichtig

- Nie direkt in `main` speichern, immer über einen Vorschlag.
- Impressum, Datenschutz und Beitrittserklärung nur mit Freigabe des Vorstands ändern.
- Fotos nur mit Einwilligung der abgebildeten Personen, vorher verkleinern (unter ca. 300 KB).
- Viele Texte gibt es auch in Leichter Sprache. Die vereinfachten Fassungen stehen in `assets/js/sprache.js`. Wer einen Text ändert, passt dort die Zuordnung mit an oder schreibt in den Vorschlag „Leichte Sprache folgt“.
- Die Seite ist absichtlich noch nicht für Suchmaschinen freigegeben (`noindex` in `_headers`, `robots.txt` und den Seiten). Das bleibt so, bis der Vorstand die Inhalte freigibt.

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite |
| `projekt.html`, `ueber-uns.html`, `organisation.html`, `unterstuetzen.html`, `aktuelles.html`, `kontakt.html` | Hauptseiten |
| `impressum.html`, `datenschutz.html` | Rechtstexte (nur mit Vorstand) |
| `leichte-sprache.html`, `barrierefreiheit.html` | Erklärseiten |
| `assets/css/wirkraft.css` | Gestaltung; Farben nur über die Variablen oben in der Datei |
| `assets/js/sprache.js` | Umschaltung Standardsprache / Leichte Sprache |
| `assets/js/wirkraft.js` | Menü und kleine Hilfsfunktionen |
| `assets/img/`, `assets/img/team/` | Bilder, Porträts (`*-web.jpg`) |
| `assets/dokumente/` | PDFs zum Herunterladen |
| `_headers`, `robots.txt` | Einstellungen für Cloudflare und Suchmaschinen |
| `FARBSCHEMA.md` | Farbpalette und Kontrastregeln |
| `AGENTS.md` | Regeln für KI-Assistenten (ChatGPT/Codex, Claude) |

## Veröffentlichung

Cloudflare Pages veröffentlicht automatisch jeden Stand von `main` und erzeugt für jeden Vorschlag eine Vorschau. Domain und E-Mail liegen bei STRATO, DNS bei Cloudflare.

Startstand dieses Repositorys: veröffentlichter Stand vom 08.12.2026 (66 Dateien, per SHA-256 gegen das Projekt-Manifest geprüft). Die Geschichte davor ist im Archiv der Projektablage dokumentiert.
