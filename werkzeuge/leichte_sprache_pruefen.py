#!/usr/bin/env python3
"""Prüft die Zuordnung Standardsprache -> Leichte Sprache in assets/js/sprache.js.

Aufruf im Hauptordner des Repositorys:
    python werkzeuge/leichte_sprache_pruefen.py            # Bericht
    python werkzeuge/leichte_sprache_pruefen.py --liste projekt.html   # Texte einer Seite ohne Leichte Sprache

Meldet:
  1. Schlüssel in sprache.js, die zu keinem Text mehr passen (Originaltext wurde geändert).
  2. Je Seite die Textblöcke ohne Fassung in Leichter Sprache.
Nur Standardbibliothek, keine Installation nötig. Der Bericht ist ein Hinweis, keine Sperre.
"""
import glob
import json
import re
import sys
from html.parser import HTMLParser

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
BLOCK = {"h1", "h2", "h3", "h4", "h5", "p", "li", "dt", "dd", "figcaption", "summary", "legend", "label", "blockquote", "td", "th"}
STOP_INNEN = {"input", "select", "textarea", "button", "img", "svg", "iframe"}
MIN_LAENGE = 25  # kürzere Textstücke (z. B. „Start“) werden im Bericht nicht als fehlend gemeldet


class Knoten:
    def __init__(self, tag, attrs, eltern):
        self.tag, self.attrs, self.eltern, self.kinder = tag, dict(attrs), eltern, []

    def text(self):
        return "".join(k if isinstance(k, str) else k.text() for k in self.kinder)

    def ausgenommen(self):
        k = self
        while k is not None:
            klassen = (k.attrs.get("class") or "").split()
            if k.tag in ("script", "style", "noscript") or "sprachleiste" in klassen \
                    or "data-datenschutz-sprache" in k.attrs or "data-ls-aus" in k.attrs:
                return True
            k = k.eltern
        return False

    def enthaelt_tag(self, tags):
        return any(not isinstance(k, str) and (k.tag in tags or k.enthaelt_tag(tags)) for k in self.kinder)


class Baum(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.wurzel = Knoten("#doc", [], None)
        self.aktuell = self.wurzel

    def handle_starttag(self, tag, attrs):
        k = Knoten(tag, attrs, self.aktuell)
        self.aktuell.kinder.append(k)
        if tag not in VOID:
            self.aktuell = k

    def handle_endtag(self, tag):
        k = self.aktuell
        while k is not None and k.tag != tag:
            k = k.eltern
        if k is not None and k.eltern is not None:
            self.aktuell = k.eltern

    def handle_data(self, data):
        self.aktuell.kinder.append(data)


def normal(text):
    return re.sub(r"\s+", " ", text).strip()


def texte_laden(pfad="assets/js/sprache.js"):
    quelle = open(pfad, encoding="utf-8").read()
    teil = quelle[quelle.index("var texte = {"):quelle.index("\n  };")]
    paare = re.findall(r"^\s*'((?:[^'\\]|\\.)*)'\s*:\s*'((?:[^'\\]|\\.)*)',?\s*$", teil, re.M)
    entschl = lambda s: s.replace("\\'", "'").replace("\\\\", "\\")
    return {entschl(k): entschl(v) for k, v in paare}


def seite_auswerten(datei, texte):
    baum = Baum()
    baum.feed(open(datei, encoding="utf-8").read())
    treffer, fehlend, bloecke = set(), [], []

    def laufen(k):
        if isinstance(k, str):
            return
        if k.tag in BLOCK and not k.ausgenommen():
            schluessel = normal(k.text())
            if schluessel and schluessel in texte and not k.enthaelt_tag(STOP_INNEN):
                treffer.add(schluessel)
                return  # ganzer Block übersetzt
            if schluessel:
                bloecke.append((k, schluessel))
        for kind in k.kinder:
            if isinstance(kind, str):
                s = normal(kind)
                if s in texte and not k.ausgenommen():
                    treffer.add(s)
            else:
                laufen(kind)

    laufen(baum.wurzel)
    for k, schluessel in bloecke:
        # Block gilt als abgedeckt, wenn alle längeren Textstücke darin übersetzt sind
        stuecke = [normal(t) for t in alle_texte(k)]
        offen = [s for s in stuecke if len(s) >= MIN_LAENGE and s not in texte]
        innen_block = k.enthaelt_tag(BLOCK)
        if offen and not innen_block and len(schluessel) >= MIN_LAENGE:
            fehlend.append(schluessel)
    return treffer, fehlend


def alle_texte(k):
    for kind in k.kinder:
        if isinstance(kind, str):
            if normal(kind):
                yield kind
        else:
            yield from alle_texte(kind)


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except AttributeError:
        pass
    texte = texte_laden()
    seiten = sorted(glob.glob("*.html"))
    if len(sys.argv) > 2 and sys.argv[1] == "--liste":
        _, fehlend = seite_auswerten(sys.argv[2], texte)
        print(json.dumps(fehlend, ensure_ascii=False, indent=1))
        return
    alle_treffer = set()
    print("Leichte Sprache – Prüfbericht\n")
    for datei in seiten:
        treffer, fehlend = seite_auswerten(datei, texte)
        alle_treffer |= treffer
        print(f"{datei}: {len(treffer)} Texte in Leichter Sprache, {len(fehlend)} Textblöcke ohne")
        for f in fehlend:
            print(f"    ohne: {f[:90]}{'…' if len(f) > 90 else ''}")
    verwaist = [k for k in texte if k not in alle_treffer]
    print(f"\nSchlüssel ohne passenden Text ({len(verwaist)}):")
    for k in verwaist:
        print(f"    {k[:100]}")
    if "--streng" in sys.argv and verwaist:
        sys.exit(1)


if __name__ == "__main__":
    main()
