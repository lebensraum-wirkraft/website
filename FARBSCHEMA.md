# Farbschema Homepage – Lebensraum WIRKraft

**Umgesetzt: 9. November 2026** · Grundlage: `Farbschema Homepage.docx` (Designvorgaben Homepage)
Ersetzt die bisherige warme Palette (Papier `#F4EEE3` · Sand `#D8C4A8` · Ocker `#C69A57` · Ziegel `#A95F46` · Walnuss `#3B302C`).

## 1. Verbindliche Palette (Design-Tokens in `assets/css/wirkraft.css`, `:root`)

| Funktion | Farbe | HEX | CSS-Variable |
|---|---|---|---|
| Primärfarbe | Dunkles Naturgrün | `#2F5D34` | `--gruen` |
| Primär Hover | – | `#254A29` | `--gruen-hover` |
| Sekundärfarbe | Warmes Blattgrün | `#7FA33A` | `--blattgruen` |
| Hauptakzent | Sonnengold | `#D9A32A` | `--gold` |
| Gold Hover | – | `#C8921C` | `--gold-hover` |
| Zusätzlicher Akzent | Warmes Orange | `#D9851F` | `--orange` |
| Unterstützungsfarbe | Sanftes Türkis | `#69B7C8` | `--tuerkis` |
| Haupt-Hintergrund | Warmes Cremeweiß | `#F7F4EC` | `--cremeweiss` |
| Alternativer Hintergrund | Helles Salbeigrün | `#EEF3E8` | `--salbei` |
| Karten/Inhaltsflächen | Weiß | `#FFFFFF` | `--weiss` |
| Dezente Trennflächen | Warmes Hellgrau | `#E7E4DC` | `--hellgrau` |
| Haupttext | Dunkles Anthrazit | `#2B2B2B` | `--anthrazit` |
| Sekundärtext | Mittelgrau | `#5B5B5B` | `--mittelgrau` |

Ergänzende, barrierefreie Ableitungen (nur für Text, wenn ein Akzentton als Schrift nötig ist):
`--gold-text #7A5A0E` · `--blatt-text #4C6B1F` · `--tuerkis-text #1F5F6E` · `--gold-hell #FBF3DF` (Hinweisflächen) · `--auf-gruen #E3ECDD` (Sekundärtext auf Dunkelgrün).

Die alten Variablennamen (`--papier`, `--walnuss`, `--moos`, `--lehm` …) bleiben als **Aliase** auf die neue Palette bestehen, damit vorhandene Komponenten unverändert funktionieren. Neue Regeln bitte direkt mit den neuen Namen schreiben.

## 2. Anwendung

| Bereich | Umsetzung |
|---|---|
| Kopfzeile | Weiß (96 %), Logo links unverändert, Navigationslinks Dunkelgrün; Hover mit grüner Unterstreichung |
| Aktiver Menüpunkt | Dunkelgrüner Button mit weißer Schrift (freigegebene Button-Markierung beibehalten, Ecken 8 px statt Pille) + `aria-current` |
| Hero / Startseite | Cremeweiß; Überschriften Dunkelgrün; Fließtext Anthrazit; Willkommensband Salbei mit goldener Unterkante |
| Abschnitte | Wechsel Cremeweiß (Standard) · Salbei (`.flaeche-sand`) · Weiß (`.flaeche-moos`) · Dunkelgrün (`.flaeche-tief`) |
| Karten | Weiß, 14 px Radius, feiner Rahmen `#E7E4DC`, dezenter Schatten, Überschrift Dunkelgrün, Akzentstreifen Gold → Blattgrün |
| Footer | Dunkelgrün, Schrift Weiß/`#E3ECDD`, Links unterstrichen, Hover mit goldener, dickerer Unterstreichung |
| Prototyp-Band | `#254A29` mit weißer Schrift |
| Kleine Akzente | Kicker-Linie Gold, Listenpunkte Blattgrün, künftige Zeitstrahl-Punkte Türkis, Aufklapp-Symbol und Bild-Labels Türkis-Text |
| Statusmarken | „besteht“ grün/Salbei, „in Planung“ Gold-Text/Hellgold, „angedacht“ grau/weiß, „offen“ unverändert rot |
| Illustrationen (`assets/img/visual-*.svg`) | Erdtöne systematisch auf Grün-/Gold-/Türkis-Töne der Palette umgefärbt |
| Favicon / Footer-Punktkreis | Dunkelgrün, weiße Punkte, Akzentpunkt Gold (Logo selbst unverändert) |
| `theme-color` | `#2F5D34` |

## 3. Buttons

| Klasse | Hintergrund | Text | Hover |
|---|---|---|---|
| `.btn-primaer` | `#2F5D34` | `#FFFFFF` | `#254A29` |
| `.btn-zweit` (Sekundär) | `#D9A32A` | `#2B2B2B` | `#C8921C` (Kontrast 5,1:1) |
| `.btn-alternativ` (neu) | transparent | Dunkelgrün, Rahmen Dunkelgrün | Cremeweiß |

Auf dunkelgrünen Flächen: Primär invertiert (Weiß/Grün), Sekundär bleibt Gold mit Anthrazit. Ecken 8 px (`--radius-s`), keine Pillenform mehr.

## 4. Sprachumschalter

- Oben rechts auf allen zehn Seiten an gleicher Stelle; Beschriftungen **„Standardsprache“ / „Leichte Sprache“** (vorher „Originaltext“).
- Der Schalter zeigt den aktiven Modus als Text („Sprache: Standardsprache“ bzw. „Sprache: Leichte Sprache“); die aktive Option trägt zusätzlich **Haken ✓, Fettschrift** und `aria-pressed="true"` – also nicht nur Farbe.
- Technik unverändert: `data-sprache="original|leicht"`, URL-Parameter `sprache=original|leicht`, `localStorage`.

## 5. Barrierefreiheit – Kontraste (WCAG 2.2 AA)

| Kombination | Kontrast |
|---|---|
| Dunkelgrün auf Cremeweiß / Salbei / Weiß | 7,0 / 6,8 / 7,7 : 1 |
| Anthrazit auf Cremeweiß | 12,9 : 1 |
| Mittelgrau auf Cremeweiß / Weiß | 6,2 / 6,8 : 1 |
| Weiß auf Dunkelgrün | 7,7 : 1 |
| `#E3ECDD` auf Dunkelgrün | 6,3 : 1 |
| Anthrazit auf Gold / Gold-Hover | 6,2 / 5,1 : 1 |
| Fokusrahmen Dunkelgrün auf hell / Gold auf Dunkelgrün | 7,0 / 3,4 : 1 (≥ 3:1) |

Regeln: Gold, Orange, Türkis und Blattgrün **nie** mit weißer Schrift und nie als Schriftfarbe auf hellem Grund (dann die `*-text`-Varianten nutzen). Links bleiben unterstrichen bzw. haben Pfeil/Button-Form. Fokus immer sichtbar (3 px).

## 6. Geprüft am 9. November 2026 (lokal, `python -m http.server`)

- Automatische Kontrastprüfung aller sichtbaren Textknoten auf allen 10 Seiten bei 1440 px: **keine Unterschreitung von 4,5:1** (Bildplatzhalter/Chips ausgenommen).
- 317 lokale Verweise inkl. Fragmentziele: keine fehlenden Ziele. `node --check` für `sprache.js`: ok.
- Desktop 1440 px (Startseite komplett) und Mobil 375 px (Projekt, Startseite, Menü): Darstellung ok, **kein horizontaler Überlauf**.
- Sprachwechsel Standard → Leichte Sprache inkl. Anzeige, Haken, Statusmeldung und URL-Parameter: ok.
- **Nicht geprüft:** Screenreader, Tablet-Breite, echte Browser außer Chromium.

## 7. Veröffentlichung am 9. November 2026

- GitHub `main`: über die Weboberfläche übertragen; alle Dateien per SHA-1 gegen den lokalen Stand geprüft (identisch).
- Cloudflare Pages `lebensraum-wirkraft`: neue Produktions-Bereitstellung per ZIP-Upload (27 Dateien). Live-Abgleich aller Seiten und Assets mit dem lokalen Stand: identisch; HTTP 200 und `X-Robots-Tag: noindex, nofollow, noarchive` vorhanden.
