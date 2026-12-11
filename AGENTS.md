# Regeln für die Website (für Menschen und KI-Assistenten)

Diese Datei ist die **einzige Regelquelle** für Änderungen an https://lebensraum-wirkraft.de. Andere Dokumente (README, Anleitung, KI-Anweisung, STATUS) verweisen hierher und wiederholen keine Regeln. Eine Regel wird nur hier geändert, und die Entscheidung kommt mit Datum in `STATUS.md`.

Die Menschen im Website-Team (Alex, Martina, Maike) programmieren nicht. KI-Assistenten erklären auf Deutsch, kurz und ohne Fachjargon, was sie geändert haben und was in der Vorschau zu prüfen ist.

## 1. Ablauf

1. Das Team bespricht Änderungswünsche im wöchentlichen Teamtreffen. Die Wünsche liegen in WECHANGE unter `01_Inhalte/Aenderungswuensche/`.
2. Die beauftragte Person setzt sie **eigenständig** um, mit Zweig und Pull Request („Vorschlag“), nie direkt auf `main`. GitHub erzwingt das.
3. Sie prüft die Vorschau `https://<zweig>.wirkraft-website.pages.dev` selbst auf Handy und PC und übernimmt den Vorschlag („Merge“). Nach ca. 1 Minute ist die Änderung live.
4. Die anderen im Team sehen sich die veröffentlichte Änderung danach an. Eine Freigabe durch eine zweite Person ist **nicht** nötig (Entscheidung Alex, 09.12. und 11.12.2026).
5. Rücknahme: im übernommenen Pull Request auf „Revert“ klicken und den neuen Vorschlag übernehmen.

Eine KI legt Zweig und Pull Request an. Übernehmen („Merge“) darf sie nur, wenn der Mensch es ausdrücklich sagt.

## 2. Dokumentation (gehört zu jeder Änderung)

Eine Änderung ist erst fertig, wenn sie dokumentiert ist:

- **Pull-Request-Beschreibung** nach der Vorlage: was, warum, wer hat entschieden, welche Seiten, Leichte Sprache angepasst?
- **`AENDERUNGSPROTOKOLL.md`** in WECHANGE (`03_ÖA Öffentlichkeitsarbeit/03_Internetseite/02_Projektwissen/`): eine Zeile `Datum | wer | was | Link zum Pull Request`.
- **`STATUS.md`**, nur wenn sich Entscheidungen, offene Punkte, Rollen, Zugänge oder Ablageorte ändern. STATUS beschreibt nur die Gegenwart: Erledigtes wird gestrichen, nicht gesammelt. Den Verlauf zeigen Protokoll und Pull Requests.
- Kann die KI WECHANGE nicht selbst schreiben, gibt sie am Ende **fertige Zeilen** für Protokoll und STATUS aus. Der Mensch trägt sie ein.
- Widerspricht ein Dokument dieser Datei, gilt diese Datei. Den Widerspruch beim nächsten Mal beheben.

## 3. Nur mit ausdrücklichem Auftrag

- **Impressum, Datenschutz, Beitrittserklärung, Satzung, Beitragsordnung, Bankdaten und Spendenzweck** nur mit Freigabe des Vorstands ändern. Im Pull Request vermerken: „Freigabe Vorstand: Name, Datum“.
- **Personenbezogene Daten oder Fotos von Menschen** nur mit Einwilligung der Person. Persönliche Texte auf „Über uns“ wortgetreu aus der Quelle übernehmen.
- **Suchmaschinen-Einstellungen** (`robots.txt`, `sitemap.xml`, `_headers`, `<meta name="robots">`). Die Website ist seit 11.12.2026 für Suchmaschinen freigegeben. Die Vorschau-Adressen (`*.pages.dev`) bleiben über `_headers` gesperrt.
- **Cloudflare, DNS, Domain, Repository-Einstellungen und Formular-Technik** (`functions/`, `assets/js/kontakt.js`).
- Nie Passwörter, Codes oder Schlüssel in Dateien, Pull Requests oder Doku.

## 4. Technik

- **Aufbau:** statische Website aus HTML, CSS, JavaScript und Bildern. **Kein Build, kein Framework.** Keine Abhängigkeiten, Tracker, externen Schriften oder CDNs.
- **Navigation und Fußzeile** stehen in jeder HTML-Datei. Änderungen daran in **allen** Seiten gleich übernehmen, auch in `404.html`.
- **Neue Seite:** in `sitemap.xml` eintragen und `<link rel="canonical">` sowie `og:url` setzen (Muster: vorhandene Seiten).
- **Farben** nur über die CSS-Variablen in `assets/css/wirkraft.css` (Palette: `FARBSCHEMA.md`). Gold, Orange, Türkis und Blattgrün nie mit weißer Schrift. Kontrast nach WCAG 2.2 AA, mindestens 4,5:1.
- **Barrierefreiheit erhalten:** eine `h1` je Seite, lückenlose Überschriftenfolge, Alternativtexte, Bedienung per Tastatur, sichtbarer Fokus.
- **Bilder:**
  - Webfassungen unter 300 KB in `assets/img/`, Porträts als `assets/img/team/<name>-web.jpg`.
  - Keine Originale oder ungenutzten Dateien hochladen, denn alles im Repository ist öffentlich abrufbar.
  - Was nicht mehr eingebunden ist, löschen.
- **Zeilenenden:** LF (regelt `.gitattributes`).

## 5. Leichte Sprache

**So funktioniert die Umschaltung**
- Die Fassungen stehen in `assets/js/sprache.js`.
- Der **Schlüssel** ist der sichtbare Originaltext, und zwar entweder eines ganzen Blocks (Absatz, Überschrift, Listenpunkt, mit Linktexten) oder eines einzelnen Textstücks (Menüpunkt, Knopf). Mehrere Leerzeichen zählen als eines.
- Der **Wert** ist die Fassung in Leichter Sprache. Er darf `<br>`, `<strong>` und `<a href="…">` enthalten.
- **Wer einen Originaltext ändert, ändert den Schlüssel mit und passt die Fassung in Leichter Sprache an.** Sonst wird der Text beim Umschalten nicht mehr übersetzt.
- **Vor dem Pull Request prüfen:** `python werkzeuge/leichte_sprache_pruefen.py`. Das Skript meldet verwaiste Schlüssel und Texte ohne Leichte Sprache. Nach der Änderung dürfen es nicht mehr sein als vorher.
- **Ausgenommen** sind Bereiche mit `data-ls-aus`: die persönlichen Texte auf „Über uns“ und die Datenschutzerklärung (sie hat eine eigene, vom Vorstand freigegebene Fassung).

**Schreibregeln** (nach DIN SPEC 33429:2025, Regelwerk Netzwerk Leichte Sprache 2022, BMAS-Ratgeber 2025, BITV 2.0 Anlage 2)
- Anrede **„du“**, durchgehend.
- Eine Aussage pro Satz, jeder Satz in einer neuen Zeile (`<br>`). Keine Nebensätze.
- Bekannte Wörter verwenden und für dieselbe Sache immer dasselbe Wort: „Internet-Seite“, „Verein“, „Projekt“.
- Lange Wörter mit Bindestrich trennen: Mitglieds-Beitrag, Bau-Gutachten. Nötige Fachwörter erklären: „Das schwere Wort dafür ist: …“.
- Aktiv statt Passiv. Kein Konjunktiv, kein Genitiv, keine Redewendungen, keine Abkürzungen, keine Klammern, kein „&“.
- Zahlen als Ziffern, „Euro“ ausschreiben. Verneinungen fett: `<strong>nicht</strong>`.
- Linktexte sagen, wohin sie führen.
- Nichts hinzuerfinden. Namen, Adressen, Registerangaben und Bankdaten unverändert lassen.

**Prüfung:** Die Texte sind **nicht** von einer Prüfgruppe geprüft. Darauf weist der Sprach-Hinweis hin. Das Logo für Leichte Sprache erst nach einer Prüfung verwenden.

## 6. Vor dem Pull Request prüfen

- Alle lokalen Links, Sprungziele (`#…`) und Verweise auf Bilder, CSS und JS funktionieren.
- Darstellung bei ca. 375 px und bei breitem Bildschirm ohne seitliches Scrollen.
- Umschaltung Standardsprache / Leichte Sprache auf den geänderten Seiten, dazu das Prüfskript aus Abschnitt 5.
- Was nicht geprüft werden konnte, im Pull Request offen nennen.
