/* Umschaltung Standardsprache / Leichte Sprache, lokal und ohne Übersetzungsdienst.
   Schlüssel = Originaltext eines Blocks (Absatz, Überschrift, Listenpunkt …) oder eines
   einzelnen Textstücks, Leerzeichen zusammengefasst, Linktexte eingeschlossen.
   Wert = Fassung in Leichter Sprache; darf <a href="…">…</a> und <strong> enthalten.
   Ändert sich ein Originaltext, muss sein Schlüssel hier mitgeändert werden.
   Prüfen: python werkzeuge/leichte_sprache_pruefen.py
   Regeln für die Texte: AGENTS.md, Abschnitt „Leichte Sprache“.
   Die Texte sind von keiner Prüfgruppe geprüft. */
(function () {
  'use strict';
  var texte = {
    // index.html
    'Zum Inhalt springen': 'Zum Text springen',
    'Gemeinschaft neu denken': 'Neue Ideen für das Zusammen-Leben',
    'Start': '<a href="index.html">Start-Seite</a>',
    'Projekt': '<a href="projekt.html">Projekt</a>',
    'Über uns': '<a href="ueber-uns.html">Über uns</a>',
    'Organisation': '<a href="organisation.html">So sind wir organisiert</a>',
    'Mitmachen & Unterstützen': '<a href="unterstuetzen.html">Mitmachen und helfen</a>',
    'Aktuelles': '<a href="aktuelles.html">Neuigkeiten</a>',
    'Kontakt': '<a href="kontakt.html">Kontakt</a>',
    'Herzlich Willkommen bei Lebensraum WIRKraft': 'Herzlich willkommen bei Lebensraum WIRKraft',
    'Lebensraum WIRKraft · Gemeinschaft in Brandenburg gestalten': 'Lebensraum WIRKraft: Gemeinsam leben in Brandenburg',
    'Ein Ort für viele Lebensentwürfe.': 'Ein Ort für unterschiedliche Menschen',
    'Wir schaffen einen Ort an dem Menschen in ihrer ganzen Vielfalt zusammenleben, lernen und arbeiten können.': 'Wir bauen einen Ort auf.<br>Alle Menschen sind verschieden.<br>Viele verschiedene Menschen sollen dort zusammen leben.<br>Sie sollen dort auch lernen und arbeiten können.',
    'Geplant sind vielfältige Wohnformen und Räume für Begegnung, Bildung und Kultur. Bereiche für Natur und Erholung wollen wir erhalten und weiter entwickeln für einen lebendigen Lebensraum, der Gemeinschaft ermöglicht.': 'Wir planen verschiedene Arten zu wohnen.<br>Es soll Räume geben zum Treffen, zum Lernen und für Kultur.<br>Kultur ist zum Beispiel Musik, Theater oder Kunst.<br>Es gibt dort auch Natur und Orte zum Ausruhen.<br>Diese Orte wollen wir behalten und noch besser machen.<br>So können die Menschen dort gut zusammen leben.',
    'Wir entwickeln ein Miteinander, das von Achtsamkeit, gegenseitiger Unterstützung, Offenheit und Freude geprägt ist. Dabei soll sich jeder entsprechend seiner Bedürfnisse, Fähigkeiten und Vorstellungen beteiligen': 'Wir wollen gut miteinander umgehen.<br>Wir achten aufeinander.<br>Wir helfen uns gegenseitig.<br>Wir sind offen für andere.<br>Und wir haben Freude zusammen.<br>Jeder Mensch soll so mitmachen, wie es für ihn passt.<br>Jeder Mensch bringt ein, was er kann und was er möchte.',
    'Nach der Phase der Visionsentwicklung beginnen wir nun mit der konkreten Umsetzung. Wir freuen uns auf Menschen, die sich diesem Vorhaben anschließen oder uns auf andere Weise unterstützen wollen.': 'Zuerst haben wir unsere Ideen gesammelt.<br>Jetzt fangen wir an, die Ideen wahr zu machen.<br>Möchtest du mitmachen?<br>Oder möchtest du uns auf andere Art helfen?<br>Darüber freuen wir uns.',
    'Einblicke in Natur und Miteinander · Bildauswahl aus unserer Materialsammlung. Die Fotos zeigen nicht den bestätigten Projektstandort.': 'Die Fotos zeigen Natur und Menschen.<br>Die Fotos sind aus unserer Sammlung.<br>Die Fotos zeigen <strong>nicht</strong> den Ort für unser Projekt.',
    'Entdecke Lebensraum WIRKraft auf deine Weise': 'Lerne Lebensraum WIRKraft kennen',
    'Gemeinsam leben': 'Zusammen leben',
    'Wie möchten wir miteinander leben? Entdecke unsere Ideen für einen Lebensraum, in dem Vielfalt, Gemeinschaft und individuelle Freiräume ihren Platz haben.': 'Wie möchten wir zusammen leben?<br>Hier findest du unsere Ideen.<br>Bei uns dürfen alle Menschen verschieden sein.<br>Wir machen viele Dinge zusammen.<br>Und jeder Mensch hat auch Zeit und Platz für sich.',
    'Mitgestalten': 'Mitmachen',
    'Du hast Lust, Ideen, Fähigkeiten oder Erfahrungen einzubringen? Lebensraum WIRKraft wächst und wir freuen uns über Menschen, die sich mit uns auf den Weg machen.': 'Hast du Ideen?<br>Kannst du etwas gut?<br>Oder weißt du viel über etwas?<br>Dann mach mit!<br>Lebensraum WIRKraft wird größer.<br>Wir freuen uns über neue Menschen.',
    'Finanziell unterstützen': 'Mit Geld helfen',
    'Gemeinsam lassen wir aus einer Vision Wirklichkeit werden, Hier erfährst du, wie du mit deinem Beitrag die nächsten Schritte unseres Projekts ermöglichen kannst.': 'Zusammen machen wir unsere Ideen wahr.<br>Hier erfährst du:<br>So kannst du mit Geld helfen.<br>Mit deinem Geld kann das Projekt die nächsten Schritte machen.',
    'Zusammenarbeiten': 'Zusammen-Arbeiten',
    'Zusammen mehr bewegen: Wir freuen uns über Unternehmen, Organisationen und Menschen mit Fachwissen, die unsere Vision teilen und neue Möglichkeiten mit uns entwickeln.': 'Zusammen schaffen wir mehr.<br>Wir suchen Firmen und Vereine.<br>Wir suchen auch Menschen mit viel Wissen.<br>Gefallen dir unsere Ideen?<br>Dann arbeite mit uns zusammen.<br>Zusammen finden wir neue Wege.',
    'Impressum': '<a href="impressum.html">Impressum</a>',
    'Datenschutz': '<a href="datenschutz.html">Daten-Schutz</a>',
    'Barrierefreiheit': '<a href="barrierefreiheit.html">Barriere-Freiheit</a>',
    // projekt.html
    'Gemeinsam leben. Miteinander wachsen.': 'Zusammen leben und zusammen lernen',
    'Wie wollen wir leben? Was macht ein gutes Miteinander aus? Und wie können wir eine Gemeinschaft gestalten, in der unterschiedliche Menschen ihren Platz finden?': 'Wir stellen uns Fragen:<br>Wie wollen wir leben?<br>Wie gehen wir gut miteinander um?<br>Wie bauen wir eine Gemeinschaft auf?<br>In der Gemeinschaft sollen viele verschiedene Menschen Platz haben.',
    'Mit Lebensraum WIRKraft möchten wir diesen Fragen nicht nur nachgehen, sondern gemeinsam Antworten darauf finden und sie im Alltag leben.': 'Mit Lebensraum WIRKraft suchen wir zusammen Antworten auf diese Fragen.<br>Und wir wollen die Antworten jeden Tag leben.',
    'Wir lernen miteinander, entwickeln unsere Vorstellungen weiter und schaffen Schritt für Schritt die Grundlagen für einen Ort, an dem wir gemeinsam leben wollen.': 'Wir lernen zusammen.<br>Wir denken unsere Ideen weiter.<br>Schritt für Schritt bereiten wir einen Ort vor.<br>An diesem Ort wollen wir zusammen leben.',
    'Unsere Werte – was uns verbindet': 'Was ist uns wichtig?',
    'Unsere Werte bilden das Fundament von Lebensraum WIRKraft. Sie geben uns Orientierung für unser Zusammenleben und die gemeinsame Gestaltung unseres Lebensraums.': 'Diese Dinge sind uns wichtig.<br>Das schwere Wort dafür ist: Werte.<br>Die Werte sind die Grundlage für Lebensraum WIRKraft.<br>Die Werte helfen uns beim Zusammen-Leben.<br>Und sie helfen uns beim Planen von unserem Ort.',
    'Vielfalt & Teilhabe': 'Alle sind verschieden und alle machen mit',
    'Wir gestalten eine Gemeinschaft, in der körperliche, geistige oder seelische Unterschiede erwünscht sind und Meinungsvielfalt nicht nur toleriert wird, sondern als Stärke genutzt werden kann. Wir sind überzeugt, dass die aktive Auseinandersetzung mit unseren unterschiedlichen Fähigkeiten, Erfahrungen, Bedürfnissen und Sichtweisen unsere Verbundenheit stärkt und Möglichkeiten für gemeinsames Wachstum eröffnet. Wir feiern Vielfalt, schaffen Räume, in denen alle Menschen mitgestalten und gleichberechtigt teilhaben können.': 'Wir bauen eine Gemeinschaft auf.<br>Jeder Mensch ist anders.<br>Menschen haben unterschiedliche Körper.<br>Menschen denken und fühlen unterschiedlich.<br>Das ist bei uns erwünscht.<br>Menschen haben auch unterschiedliche Meinungen.<br>Das ist für uns eine Stärke.<br>Wir sprechen offen über unsere Unterschiede.<br>Zum Beispiel: Was kann jemand gut?<br>Was braucht jemand?<br>So fühlen wir uns verbunden.<br>Und wir können zusammen wachsen.<br>Wir freuen uns über die Unterschiede.<br>Alle Menschen sollen mitmachen und mitbestimmen können.<br>Alle haben dabei die gleichen Rechte.',
    'Achtsamkeit & ehrliche Begegnung': 'Aufeinander achten und ehrlich sein',
    'Wir begegnen einander offen, ehrlich und wohlwollend, hören uns aufmerksam zu und respektieren unterschiedliche Sichtweisen. Auch Konflikte gehören zum Zusammenleben. Uns ist wichtig, sie nicht zu verdrängen, sondern gemeinsam nach Lösungen zu suchen.': 'Wir sind offen und ehrlich zueinander.<br>Wir sind freundlich zueinander.<br>Wir hören einander gut zu.<br>Jeder Mensch darf eine andere Meinung haben.<br>Manchmal gibt es Streit.<br>Das gehört zum Zusammen-Leben dazu.<br>Wir schweigen <strong>nicht</strong> über den Streit.<br>Wir suchen zusammen nach einer Lösung.',
    'Eigenverantwortung & Mitgestaltung': 'Verantwortung übernehmen und mitmachen',
    'Gemeinschaft lebt davon, dass Menschen Verantwortung für sich selbst und füreinander übernehmen. Jeder Mensch soll seine Fähigkeiten und Ideen einbringen und das gemeinsame Leben aktiv mitgestalten können. Verlässlichkeit und gegenseitige Unterstützung sind uns dabei wichtig.': 'Jeder Mensch kümmert sich um sich selbst.<br>Und wir kümmern uns umeinander.<br>Das braucht eine Gemeinschaft.<br>Jeder Mensch soll zeigen können, was er kann.<br>Jeder Mensch soll seine Ideen sagen können.<br>So bestimmen alle mit, wie wir zusammen leben.<br>Wichtig ist uns:<br>Wir können uns aufeinander verlassen.<br>Und wir helfen uns gegenseitig.',
    'Natur & Gemeinwohl': 'Natur und Gutes für alle',
    'Wir leben im Einklang mit der Natur, gehen sorgsam mit Ressourcen um und gestalten unseren Lebensraum soweit wie möglich ökologisch und regenerativ. Unser Handeln soll nicht nur uns als Gemeinschaft zugutekommen, sondern auch der Natur und den Menschen in unserer Umgebung.': 'Wir passen gut auf die Natur auf.<br>Wir gehen sparsam mit Wasser, Strom und Material um.<br>Wir gestalten unseren Ort so gut für die Natur wie möglich.<br>Die Natur soll sich dort erholen können.<br>Unser Projekt soll gut für unsere Gemeinschaft sein.<br>Und es soll auch gut für die Natur sein.<br>Und für die Menschen in der Nähe.',
    'Freiraum & Regeneration': 'Zeit für sich und Ruhe',
    'Gemeinschaft bedeutet für uns nicht, immer alles gemeinsam zu machen. Wir achten die individuellen Bedürfnisse nach Rückzug, Ruhe und persönlichem Freiraum. Jeder Mensch soll seinen eigenen Rhythmus finden können und gleichzeitig Teil einer lebendigen Gemeinschaft sein.': 'In einer Gemeinschaft muss man <strong>nicht</strong> immer alles zusammen machen.<br>Manche Menschen brauchen Zeit für sich allein.<br>Manche Menschen brauchen Ruhe.<br>Das achten wir.<br>Jeder Mensch soll in seinem eigenen Tempo leben können.<br>Und trotzdem gehört jeder Mensch zur Gemeinschaft.',
    'Freude & gemeinsames Lernen': 'Freude haben und zusammen lernen',
    'Wir möchten miteinander und voneinander lernen, Neues ausprobieren und offen für Veränderungen bleiben. Dabei sollen auch Leichtigkeit, Kreativität, Humor und das gemeinsame Feiern ihren Platz haben. Denn Gemeinschaft darf nicht nur Arbeit sein, sondern soll unser Leben bereichern.': 'Wir möchten zusammen lernen.<br>Und wir möchten voneinander lernen.<br>Wir probieren neue Dinge aus.<br>Wir sind offen für Veränderungen.<br>Wir wollen auch Spaß haben.<br>Wir lachen gern und haben neue Ideen.<br>Und wir feiern zusammen.<br>Eine Gemeinschaft ist <strong>nicht</strong> nur Arbeit.<br>Eine Gemeinschaft soll unser Leben schöner machen.',
    'Gemeinsam leben & wohnen': 'Zusammen leben und wohnen',
    'Wie viel Gemeinschaft tut uns gut? Wie viel Raum brauchen wir für uns selbst?': 'Wie viel Zeit mit anderen Menschen tut uns gut?<br>Wie viel Zeit und Platz brauchen wir für uns allein?',
    'Menschen verschiedener Generationen mit unterschiedlichen Lebensentwürfen, Bedürfnissen und Fähigkeiten sollen bei Lebensraum WIRKraft ein Zuhause finden können. Es soll ein Ort sein, an dem Kinder, Erwachsene und ältere Menschen miteinander leben, sich gegenseitig unterstützen und voneinander lernen – und zugleich ihre Eigenständigkeit bewahren.': 'Bei Lebensraum WIRKraft sollen junge und alte Menschen ein Zuhause finden.<br>Die Menschen leben auf unterschiedliche Art.<br>Sie brauchen unterschiedliche Dinge.<br>Und sie können unterschiedliche Dinge gut.<br>Kinder, Erwachsene und ältere Menschen leben dort zusammen.<br>Sie helfen sich gegenseitig.<br>Sie lernen voneinander.<br>Und jeder Mensch bleibt selbstständig.',
    'Vielfältige Wohnformen': 'Viele Arten zu wohnen',
    'Wir planen unterschiedliche Wohnmöglichkeiten für Einzelpersonen, Paare und Familien. Von eigenen Wohnungen über Wohngemeinschaften bis hin zu Wohnformen, die private und gemeinschaftlich genutzte Räume miteinander verbinden. So möchten wir Raum für unterschiedliche Bedürfnisse und Lebenssituationen schaffen.': 'Wir planen verschiedene Arten zu wohnen.<br>Für Menschen allein, für Paare und für Familien.<br>Es soll eigene Wohnungen geben.<br>Es soll Wohn-Gemeinschaften geben.<br>In einer Wohn-Gemeinschaft wohnen mehrere Menschen in einer Wohnung zusammen.<br>Und es soll Wohnungen mit eigenen Räumen und mit Räumen für alle geben.<br>So soll jeder Mensch eine passende Wohnung für sein Leben finden.',
    'Gemeinschaft & Rückzug': 'Zusammen sein und allein sein',
    'Gemeinschaft bedeutet für uns, den Alltag miteinander zu teilen, sich zu begegnen und füreinander da zu sein. Gemeinsame Räume, eine Gemeinschaftsküche und Gärten sollen Möglichkeiten schaffen, zusammenzukommen und Zeit miteinander zu verbringen.': 'Gemeinschaft heißt für uns:<br>Wir erleben den Alltag zusammen.<br>Wir treffen uns.<br>Und wir sind füreinander da.<br>Es soll Räume für alle geben.<br>Es soll eine Küche für alle geben.<br>Und es soll Gärten geben.<br>Dort können wir uns treffen und Zeit zusammen verbringen.',
    'Genauso wichtig ist uns, dass jeder Mensch seinen eigenen Rückzugsort hat und selbst entscheiden kann, wie viel Gemeinschaft gerade guttut.': 'Genauso wichtig ist uns:<br>Jeder Mensch hat einen eigenen Ort für sich allein.<br>Jeder Mensch entscheidet selbst:<br>Wie viel Zeit mit anderen Menschen tut mir gerade gut?',
    'Inklusiv & selbstbestimmt leben': 'Alle gehören dazu und bestimmen selbst',
    'Wir möchten einen Lebensraum gestalten, in dem Menschen mit und ohne Behinderung selbstverständlich zusammenleben können. Dabei wollen wir unterschiedliche Bedürfnisse von Anfang an mitdenken und die Voraussetzungen schaffen, damit möglichst alle Menschen selbstbestimmt leben, teilhaben und ihren Alltag aktiv mitgestalten können.': 'Bei uns sollen Menschen mit und ohne Behinderung zusammen leben.<br>Das ist für uns ganz normal.<br>Das schwere Wort dafür ist: Inklusion.<br>Menschen brauchen unterschiedliche Dinge.<br>Daran denken wir von Anfang an.<br>Möglichst alle Menschen sollen selbst über ihr Leben bestimmen.<br>Alle sollen mitmachen können.<br>Und alle sollen ihren Alltag selbst gestalten können.',
    'Was wir gemeinsam entwickeln möchten': 'Das möchten wir zusammen aufbauen',
    'Lebensraum WIRKraft soll mehr sein als ein gemeinschaftlicher Wohnort. Wir möchten einen lebendigen Ort schaffen, an dem Menschen zusammenkommen, voneinander lernen, sich gegenseitig unterstützen und gemeinsam neue Ideen verwirklichen.': 'Bei Lebensraum WIRKraft sollen Menschen zusammen wohnen.<br>Aber der Ort soll noch mehr sein.<br>Menschen sollen sich dort treffen.<br>Sie sollen voneinander lernen.<br>Sie sollen sich gegenseitig helfen.<br>Und sie sollen zusammen neue Ideen umsetzen.',
    'Dafür haben wir vielfältige Vorstellungen, die wir Schritt für Schritt entwickeln und mit Leben füllen möchten.': 'Dafür haben wir viele Ideen.<br>Diese Ideen wollen wir Schritt für Schritt umsetzen.',
    'Bildung, Lernen & Kultur': 'Lernen und Kultur',
    'Kinder, Jugendliche und Erwachsene sollen ihren Interessen folgen, Neues entdecken und miteinander lernen können.': 'Kinder, Jugendliche und Erwachsene sollen dort lernen können.<br>Sie lernen das, was sie spannend finden.<br>Sie entdecken neue Dinge.<br>Und sie lernen zusammen.',
    'Denkbar sind freie Lernorte, kreative Werkstätten, kulturelle Veranstaltungen und vielfältige Bildungsangebote, die auch Menschen aus der Region offenstehen.': 'Wir haben Ideen dafür.<br>Zum Beispiel:<br>Orte zum freien Lernen.<br>Werkstätten zum Basteln und Bauen.<br>Veranstaltungen mit Musik, Theater oder Kunst.<br>Und viele Angebote zum Lernen.<br>Auch Menschen aus der Umgebung können dabei mitmachen.',
    'Gesundheit, Pflege & Unterstützung': 'Gesundheit, Pflege und Hilfe',
    'Ein wichtiger Teil unserer Vision ist ein Lebensraum, in dem Menschen mit unterschiedlichen Unterstützungsbedürfnissen gut leben können.': 'Manche Menschen brauchen Hilfe im Alltag.<br>Sie brauchen unterschiedlich viel Hilfe.<br>Auch diese Menschen sollen bei uns gut leben können.<br>Das ist uns sehr wichtig.',
    'Wir möchten Angebote im Bereich Gesundheit, Pflege und Eingliederungshilfe entwickeln, die Selbstbestimmung und Teilhabe fördern. Dazu gehört auch die Idee eines Gesundheitshauses.': 'Wir möchten Hilfe anbieten.<br>Zum Beispiel für die Gesundheit und für die Pflege.<br>Und Hilfe für Menschen mit Behinderung.<br>Das schwere Wort dafür ist: Eingliederungs-Hilfe.<br>Mit der Hilfe sollen Menschen selbst über ihr Leben bestimmen.<br>Und sie sollen überall mitmachen können.<br>Wir haben auch eine Idee für ein Gesundheits-Haus.',
    'Begegnung & Gastfreundschaft': 'Sich treffen und Gäste haben',
    'Wir wünschen uns einen offenen Ort, an dem Gemeinschaft nicht an der Grundstücksgrenze endet. Ein Seminar- und Gästehaus, ein Café sowie Räume für gemeinsame Aktivitäten könnten Möglichkeiten schaffen, Menschen zusammenzubringen, Erfahrungen auszutauschen und neue Verbindungen entstehen zu lassen.': 'Unser Ort soll offen für alle sein.<br>Auch Menschen von außen sollen dazugehören.<br>Wir haben dafür Ideen.<br>Zum Beispiel ein Haus für Kurse und für Gäste.<br>Ein Café.<br>Und Räume, in denen Menschen zusammen etwas machen.<br>Dort können sich Menschen treffen.<br>Sie können sich erzählen, was sie erlebt haben.<br>Und sie können sich kennenlernen.',
    'Natur, Landwirtschaft & Regeneration': 'Natur und Landwirtschaft',
    'Wir möchten unseren Lebensraum im Einklang mit der Natur gestalten, die Artenvielfalt fördern und verantwortungsvoll mit natürlichen Ressourcen umgehen. Dazu gehören Ideen für regenerative Landwirtschaft, gemeinschaftliches Gärtnern und die Zusammenarbeit mit solidarischen Landwirtschaftsprojekten aus der Umgebung.': 'Unser Ort soll gut für die Natur sein.<br>Viele verschiedene Pflanzen und Tiere sollen dort leben können.<br>Wir gehen sorgsam mit Wasser, Boden und anderen Dingen aus der Natur um.<br>Wir haben dafür Ideen.<br>Zum Beispiel Landwirtschaft, die den Boden gesund macht.<br>Wir wollen zusammen im Garten arbeiten.<br>Und wir wollen mit Bauern-Höfen aus der Umgebung zusammenarbeiten.<br>Bei diesen Bauern-Höfen teilen sich viele Menschen die Ernte und die Kosten.',
    'Gemeinschaftsräume & gemeinsames Nutzen': 'Räume und Dinge für alle',
    'Wir möchten Räume schaffen, die das gemeinsame Leben bereichern: zum Kochen und Essen, für Kreativität, Bewegung, Entspannung und Begegnung. Eine Bibliothek, Werkstätten, und gemeinsam genutzte Gegenstände und Werkzeuge können dazu beitragen, Ressourcen zu teilen und ein lebendiges Miteinander zu gestalten.': 'Wir möchten Räume für alle bauen.<br>Die Räume sind zum Kochen und Essen.<br>Zum Malen, Basteln und Musik-Machen.<br>Für Bewegung und zum Ausruhen.<br>Und zum Treffen.<br>Es soll eine Bücherei geben.<br>Und Werkstätten.<br>Viele Dinge und Werkzeuge sollen allen zusammen gehören.<br>So teilen wir die Dinge.<br>Und wir leben gut zusammen.',
    'Gemeinsam wachsen lassen': 'Zusammen Schritt für Schritt',
    'Nicht alles wird gleichzeitig entstehen. Welche Ideen wir verwirklichen können und wie sie sich entwickeln, hängt auch von den Menschen ab, die Lebensraum WIRKraft mitgestalten, sowie von den Möglichkeiten des zukünftigen Ortes.': 'Wir können <strong>nicht</strong> alles auf einmal machen.<br>Welche Ideen setzen wir um?<br>Das hängt von den Menschen ab.<br>Diese Menschen machen bei Lebensraum WIRKraft mit.<br>Und es hängt von dem Ort ab.<br>Auf diesem Ort wollen wir später leben.',
    'Unsere Gemeinschaft – Entwicklung und gelebtes Miteinander': 'So ist unsere Gemeinschaft entstanden',
    'Aus einer gemeinsamen Vision wird Schritt für Schritt ein konkretes Vorhaben. Seit 2024 kommen Menschen zusammen, die den Wunsch teilen, einen inklusiven und regenerativen Lebensraum zu schaffen. Dabei leben und gestalten wir Gemeinschaft bereits heute.': 'Wir hatten zusammen eine Idee.<br>Schritt für Schritt wird daraus ein echtes Projekt.<br>Seit 2024 treffen sich Menschen mit einem Wunsch:<br>Sie wollen einen Ort für alle Menschen aufbauen.<br>Der Ort soll gut für die Natur sein.<br>Schon heute leben wir als Gemeinschaft.',
    'Was bisher entstanden ist': 'Was haben wir schon gemacht?',
    'Aus den ersten Begegnungen ist eine engagierte Kerngruppe gewachsen, die regelmäßig zusammenkommt, Ideen entwickelt und gemeinsam Entscheidungen trifft. Wir haben unsere Vision und Werte erarbeitet, mögliche Standorte besichtigt und Kontakte zu Menschen und Organisationen geknüpft, die uns auf unserem Weg begleiten.': 'Aus den ersten Treffen ist eine feste Gruppe geworden.<br>Wir nennen sie: Kern-Gruppe.<br>Die Kern-Gruppe trifft sich regelmäßig.<br>Sie hat Ideen.<br>Und sie entscheidet gemeinsam.<br>Wir haben aufgeschrieben: Was wollen wir?<br>Und was ist uns wichtig?<br>Wir haben uns Orte für das Projekt angesehen.<br>Und wir haben Menschen und Gruppen kennengelernt.<br>Diese Menschen und Gruppen helfen uns.',
    'Ein wichtiger Meilenstein war die Gründung des gemeinnützigen Vereins Lebensraum WIRKraft e.V. im Mai 2026.': 'Im Mai 2026 haben wir den Verein Lebensraum WIRKraft e. V. gegründet.<br>Das war ein wichtiger Schritt.<br>In einem Verein arbeiten Menschen zusammen für ein Ziel.<br>Unser Verein ist gemeinnützig.<br>Das heißt: Der Verein arbeitet für das Wohl von allen.<br>Er will <strong>kein</strong> Geld verdienen.',
    'Seit Juni 2026 befinden wir uns in einem Jahrescoaching der Organisation „Gemeinwohl vom Feinsten“ www.gvf-gmbh.de. Zudem vernetzen wir uns mit anderen Gemeinschaftsprojekten und Gründungsinitiativen, um Erfahrungen auszutauschen und uns gegenseitig zu unterstützen.': 'Seit Juni 2026 bekommen wir Beratung von Gemeinwohl vom Feinsten.<br>Die Beratung dauert 1 Jahr.<br>Die Internet-Seite von Gemeinwohl vom Feinsten ist: <a href="https://www.gvf-gmbh.de" target="_blank" rel="noopener noreferrer">www.gvf-gmbh.de</a><br>Wir treffen auch andere Gruppen.<br>Diese Gruppen bauen auch Gemeinschaften auf.<br>Wir erzählen uns von unseren Erfahrungen.<br>Und wir helfen uns gegenseitig.',
    'Wie wir Gemeinschaft leben': 'So leben wir als Gemeinschaft',
    'Gemeinschaft entsteht für uns durch Begegnung, Vertrauen, gegenseitige Unterstützung und eine bewusste Gestaltung unseres Miteinanders. Dafür haben wir verschiedene Gemeinschaftspraktiken etabliert:': 'Eine Gemeinschaft braucht:<br>Menschen treffen sich.<br>Sie vertrauen einander.<br>Sie helfen sich gegenseitig.<br>Und sie überlegen gut, wie sie miteinander umgehen.<br>Dafür haben wir feste Abläufe:',
    'Ankommen & Begleitung: Neue Mitglieder unserer Kerngruppe werden durch ein Buddy-System begleitet für Fragen, Orientierung und persönliche Anliegen.': 'Gut ankommen: Neue Mitglieder in der Kern-Gruppe bekommen eine feste Person an ihre Seite. Diese Person hilft bei Fragen und Sorgen.',
    'Bewusste Begegnung: Unsere online- und Präsenz-Treffen beginnen mit einem Check-in und enden mit einem Check-out. So nehmen wir wahr, wie es uns geht, was uns bewegt und was noch Raum braucht.': 'Bewusst treffen: Wir treffen uns im Internet und vor Ort. Am Anfang und am Ende erzählt jeder kurz: Wie geht es mir? Was ist mir wichtig?',
    'Achtsame Kommunikation: Wir nutzen Gesprächsrunden, hören einander zu und geben auch Störungen und persönlichen Anliegen Raum.': 'Gut miteinander reden: Wir reden in der Runde. Wir hören einander zu. Jeder darf sagen, was ihn stört oder was ihm wichtig ist.',
    'Lebendige Treffen: Eine gemeinsame Agenda gibt uns Orientierung, bleibt aber flexibel. Besonders bei Präsenztreffen stärken Rituale, gemeinschaftsfördernde Übungen und bewusste Ausrichtung unser Miteinander.': 'Gute Treffen: Wir haben einen Plan für jedes Treffen. Wir können den Plan aber ändern. Bei Treffen vor Ort machen wir gemeinsame Übungen. Das macht unsere Gemeinschaft stärker.',
    'Transparenz & Mitgestaltung: Wir dokumentieren unsere Treffen, teilen Ergebnisse und gestalten unsere Prozesse gemeinsam.': 'Alle wissen Bescheid: Wir schreiben auf, was bei den Treffen passiert. Alle können die Ergebnisse lesen. Wir planen unsere Arbeit gemeinsam.',
    'Klarheit & Struktur: Neben Flexibilität und einem lebendigen, organischen Miteinander legen wir Wert auf klare Strukturen und eine gut organisierte Zusammenarbeit. Eine übersichtliche Organisations-, Ablage- und Arbeitsstruktur schafft Orientierung, ermöglicht effiziente Prozesse und macht Wissen zugänglich.': 'Klare Ordnung: Wir sind offen für Änderungen. Aber wir arbeiten auch mit klaren Regeln. Wir legen unsere Unterlagen ordentlich ab. So findet jeder schnell, was er braucht.',
    'Wie wir uns organisieren und entscheiden': 'Wie arbeiten wir und wie entscheiden wir?',
    'Wir nähern uns in unserer Organisationsstruktur schrittweise der Soziokratie an. Dabei wollen wir Verantwortung verteilen, Selbstorganisation stärken und allen Beteiligten Mitgestaltung ermöglichen.': 'Wir arbeiten Schritt für Schritt nach einer besonderen Art.<br>Das schwere Wort dafür ist: Soziokratie.<br>Dabei teilen sich viele Menschen die Verantwortung.<br>Gruppen kümmern sich selbst um ihre Aufgaben.<br>Und alle können mitbestimmen.',
    'Unsere Entscheidungen treffen wir bereits im Konsent. Das bedeutet, dass eine Entscheidung getroffen werden kann, wenn niemand einen schwerwiegenden, begründeten Einwand hat. So beziehen wir unterschiedliche Perspektiven ein und finden gemeinsam tragfähige Lösungen, ohne dass alle dieselbe Meinung haben müssen. Nach dem Grundprinzip: “Gut genug für jetzt, sicher genug, es auszuprobieren!”': 'Wir entscheiden auf eine besondere Art.<br>Das schwere Wort dafür ist: Konsent.<br>Das heißt:<br>Eine Entscheidung gilt, wenn niemand einen wichtigen Grund dagegen hat.<br>Der Grund muss gut erklärt sein.<br>So hören wir alle Meinungen.<br>Und wir finden zusammen gute Lösungen.<br>Dabei müssen <strong>nicht</strong> alle die gleiche Meinung haben.<br>Unser Leit-Satz ist:<br>„Gut genug für jetzt. Sicher genug, um es auszuprobieren.“',
    'Unterschiedlichkeit verstehen wir als Stärke. Wir möchten eine Gemeinschaftskultur entwickeln, in der Menschen mit ihren Erfahrungen, Bedürfnissen und Fähigkeiten ihren Platz finden und Verantwortung übernehmen können.': 'Alle Menschen sind verschieden.<br>Das ist für uns eine Stärke.<br>In unserer Gemeinschaft soll jeder Mensch einen Platz haben.<br>Mit allem, was er erlebt hat.<br>Mit allem, was er braucht.<br>Und mit allem, was er kann.<br>Jeder Mensch soll Verantwortung übernehmen können.',
    'Woran wir gerade arbeiten': 'Was machen wir gerade?',
    'Aktuell haben wir ein historisches Gelände zwischen Berlin und Cottbus im Blick und prüfen, ob sich unsere Vision dort verwirklichen lässt. Ein wichtiger nächster Schritt ist ein unabhängiges Baugutachten, das uns Aufschluss über den baulichen Zustand und den möglichen Sanierungsbedarf geben soll. Dafür suchen wir Menschen, die uns mit einer Spende unterstützen möchten.': 'Wir haben einen Ort gefunden.<br>Der Ort ist zwischen Berlin und Cottbus.<br>Der Ort ist sehr alt.<br>Wir prüfen: Passt der Ort zu unseren Ideen?<br>Als Nächstes soll eine Fach-Person die Gebäude genau ansehen.<br>Die Fach-Person arbeitet unabhängig von uns.<br>Sie schreibt auf: In welchem Zustand sind die Gebäude?<br>Und was muss man reparieren?<br>Das schwere Wort dafür ist: Bau-Gutachten.<br>Für das Bau-Gutachten brauchen wir Geld.<br>Möchtest du uns mit einer Spende helfen?',
    'Weitere Informationen dazu hier.': '<a href="unterstuetzen.html#finanziell-unterstuetzen">Hier steht mehr zum Spenden.</a>',
    'Parallel entwickeln wir unser gemeinschaftliches Konzept weiter, beschäftigen uns mit Finanzierungsmöglichkeiten und bereiten die Gründung einer Wohngenossenschaft vor.': 'Wir planen auch weiter, wie wir zusammen leben wollen.<br>Wir überlegen, wie wir das Projekt bezahlen können.<br>Und wir wollen eine Genossenschaft für das Wohnen gründen.<br>In einer Genossenschaft gehört allen Mitgliedern zusammen etwas.<br>Zum Beispiel die Häuser.<br>Das bereiten wir gerade vor.',
    'Ein Projekt, das mit uns wächst': 'Unser Projekt wächst mit uns',
    'Noch ist vieles im Entstehen. Wir gehen Schritt für Schritt voran, lernen aus unseren Erfahrungen und entwickeln unsere Ideen gemeinsam weiter. Auch unsere Gemeinschaftspraktiken und Organisationsstrukturen wachsen mit uns. Wir verstehen Gemeinschaft als lebendigen Prozess, der Offenheit, Vertrauen und die Bereitschaft braucht, miteinander und voneinander zu lernen. Dabei möchten wir offen bleiben für neue Menschen, Perspektiven und Möglichkeiten, die unseren Weg bereichern.': 'Vieles ist noch <strong>nicht</strong> fertig.<br>Wir gehen Schritt für Schritt voran.<br>Wir lernen aus dem, was wir erleben.<br>Wir denken unsere Ideen zusammen weiter.<br>Auch unsere Abläufe und unsere Ordnung ändern sich mit der Zeit.<br>Eine Gemeinschaft verändert sich immer.<br>Dafür braucht es Offenheit und Vertrauen.<br>Und wir müssen bereit sein, voneinander zu lernen.<br>Neue Menschen sind bei uns willkommen.<br>Auch neue Ideen sind willkommen.',
    // ueber-uns.html
    'Die Menschen hinter Lebensraum WIRKraft': 'Wer macht Lebensraum WIRKraft?',
    'Seit 2024 wachsen wir als Gemeinschaft zusammen. Wir treffen uns regelmäßig, entwickeln unsere Ideen weiter und arbeiten gemeinsam daran, unsere Vision Wirklichkeit werden zu lassen.': 'Seit 2024 sind wir eine Gemeinschaft.<br>Wir lernen uns immer besser kennen.<br>Wir treffen uns regelmäßig.<br>Wir entwickeln unsere Ideen weiter.<br>Und wir arbeiten zusammen daran: Unsere Idee soll wahr werden.',
    'Dabei bringen wir unsere Zeit, unser Wissen und unsere Fähigkeiten ehrenamtlich ein. Mit viel Engagement, Freude und der Bereitschaft, miteinander und voneinander zu lernen.': 'Wir arbeiten ehrenamtlich.<br>Das heißt: Wir bekommen <strong>kein</strong> Geld für unsere Arbeit.<br>Wir geben unsere Zeit, unser Wissen und unser Können.<br>Wir machen das mit viel Einsatz und Freude.<br>Und wir lernen miteinander und voneinander.',
    'Kerngruppe': 'Die Kern-Gruppe',
    'Unterstützerinnen und Unterstützer': 'Unsere Helferinnen und Helfer',
    'Menschen mit unterschiedlichen Erfahrungen und Fähigkeiten begleiten und bereichern den Aufbau von WIRKraft.': 'Diese Menschen helfen beim Aufbau von WIRKraft.<br>Sie haben verschiedene Erfahrungen.<br>Und sie können verschiedene Dinge gut.',
    // organisation.html
    'Drei Säulen für einen gemeinsamen Lebensraum': '3 Teile für einen gemeinsamen Ort zum Leben',
    'Lebensraum WIRKraft soll von drei eigenständigen, eng miteinander verbundenen Organisationen getragen werden: einem Verein, einer Genossenschaft und einer gemeinnützigen GmbH.': 'Lebensraum WIRKraft soll aus 3 Teilen bestehen.<br>Jeder Teil ist eine eigene Gruppe mit eigenen Aufgaben.<br>Die 3 Teile arbeiten eng zusammen.<br>Der 1. Teil ist ein Verein.<br>Ein Verein ist eine Gruppe von Menschen mit einem gemeinsamen Ziel.<br>Der 2. Teil ist eine Genossenschaft.<br>In einer Genossenschaft gehört etwas vielen Menschen gemeinsam.<br>Zum Beispiel Häuser und Wohnungen.<br>Der 3. Teil ist eine gemeinnützige GmbH.<br>Das ist eine Firma.<br>Sie will <strong>keinen</strong> Gewinn machen.<br>Sie will Menschen helfen.<br>Die Abkürzung dafür ist: gGmbH.',
    'Der Verein besteht bereits. Die Genossenschaft befindet sich in Gründung, die gGmbH ist geplant. Ausführliche Informationen zu diesen beiden Organisationsformen folgen mit ihrer Entwicklung.': 'Den Verein gibt es schon.<br>Die Genossenschaft wird gerade gegründet.<br>Die gGmbH ist geplant.<br>Später schreiben wir mehr über die Genossenschaft und die gGmbH.',
    'Unsere Organisationsformen': 'Unsere 3 Teile',
    'Durch den gemeinnützigen Verein Lebensraum WIRKraft e.V. werden der Aufbau der Gemeinschaft, Bildung, Kultur und Begegnung sowie finanzielle und praktische Unterstützung möglich.': 'Der Verein heißt Lebensraum WIRKraft e. V.<br>Er ist gemeinnützig.<br>Das heißt: Er will Menschen helfen und <strong>keinen</strong> Gewinn machen.<br>Mit dem Verein bauen wir die Gemeinschaft auf.<br>Mit dem Verein machen wir Angebote zum Lernen, für Kultur und zum Kennenlernen.<br>Und der Verein ermöglicht Hilfe mit Geld und mit Taten.',
    'Die Genossenschaft wird das wirtschaftliche Rückgrat von Lebensraum WIRKraft sein.': 'Die Genossenschaft kümmert sich später um das Geld und um die Häuser von Lebensraum WIRKraft.<br>Sie ist für das Projekt sehr wichtig.',
    'Eine gemeinnützige GmbH (gGmbH) soll künftig die sozialen Angebote vor Ort verantworten.': 'Später soll es eine gemeinnützige GmbH geben.<br>Die Abkürzung dafür ist: gGmbH.<br>Die gGmbH soll sich vor Ort um Hilfe für Menschen kümmern.',
    'Lebensraum WIRKraft e.V. - Gemeinsam etwas bewegen': 'Lebensraum WIRKraft e. V.: Zusammen etwas tun',
    'Der gemeinnützige Verein Lebensraum WIRKraft e.V. wurde im Mai 2026 gegründet. Er bildet eine organisatorische Grundlage, um unsere Ideen und gemeinnützigen Vorhaben Schritt für Schritt umzusetzen.': 'Der Verein Lebensraum WIRKraft e. V. ist gemeinnützig.<br>Wir haben den Verein im Mai 2026 gegründet.<br>Mit dem Verein können wir unsere Ideen Schritt für Schritt umsetzen.',
    'Mit unserer Vereinsarbeit möchten wir Inklusion und gesellschaftliche Teilhabe fördern, Begegnungen ermöglichen und neue Räume für gemeinsames Lernen, Leben und Gestalten schaffen.': 'Wir wollen Inklusion fördern.<br>Inklusion heißt: Alle Menschen gehören dazu.<br>Alle Menschen sollen überall mitmachen können.<br>Menschen sollen sich bei uns begegnen.<br>Und wir wollen neue Orte schaffen.<br>Dort können Menschen zusammen lernen, leben und etwas gestalten.',
    'Wofür wir uns einsetzen': 'Was wollen wir erreichen?',
    'Unsere Vereinsarbeit umfasst insbesondere:': 'Der Verein kümmert sich vor allem um diese Dinge:',
    'Inklusion & TeilhabeMöglichkeiten schaffen, damit Menschen mit und ohne Behinderung gleichberechtigt am gesellschaftlichen Leben teilhaben können.': 'Inklusion: Menschen mit und ohne Behinderung sollen überall gleich gut mitmachen können.',
    'Bildung & KulturLernorte, kreative Angebote und kulturelle Begegnungen für Kinder, Jugendliche und Erwachsene fördern.': 'Lernen und Kultur: Kinder, Jugendliche und Erwachsene sollen zusammen lernen, kreativ sein und Kultur erleben.',
    'Jugend- & AltenhilfeAngebote entwickeln, die Menschen unterschiedlicher Generationen unterstützen und miteinander verbinden.': 'Hilfe für junge und alte Menschen: Wir planen Angebote für Jung und Alt. Junge und alte Menschen sollen sich kennenlernen.',
    'Gemeinnütziges WohnenInklusive und generationenübergreifende Wohnformen entwickeln und vergünstigten Wohnraum für Menschen schaffen, die die entsprechenden Voraussetzungen erfüllen.': 'Wohnen: Menschen mit und ohne Behinderung sollen zusammen wohnen. Junge und alte Menschen auch. Manche Menschen sollen weniger Miete zahlen. Dafür müssen sie bestimmte Bedingungen erfüllen.',
    'Du teilst unsere Ziele und möchtest Lebensraum WIRKraft unterstützen? Dann freuen wir uns, wenn du Mitglied unseres Vereins werden möchtest.': 'Findest du unsere Ziele gut?<br>Möchtest du Lebensraum WIRKraft helfen?<br>Dann werde Mitglied in unserem Verein.<br>Darüber freuen wir uns.',
    'Es gibt zwei Möglichkeiten:': 'Es gibt 2 Arten von Mitgliedern:',
    'Ordentliche Mitgliedschaft': 'Ordentliches Mitglied',
    'Als ordentliches Mitglied kannst du dich aktiv in das Vereinsleben einbringen und die Entwicklung des Vereins mitgestalten. Nach drei Monaten Mitgliedschaft erhältst du das Stimmrecht in der Mitgliederversammlung.': 'Als ordentliches Mitglied kannst du im Verein mitmachen.<br>Du kannst mitbestimmen, wie sich der Verein entwickelt.<br>Die Mitglieder treffen sich zur Mitglieder-Versammlung.<br>Nach 3 Monaten als Mitglied darfst du dort abstimmen.',
    'Fördermitgliedschaft': 'Förder-Mitglied',
    'Du möchtest unsere Arbeit unterstützen, ohne dich aktiv am Vereinsleben beteiligen zu müssen? Als Fördermitglied kannst du mit finanziellen Beiträgen, Sachspenden oder deinem Fachwissen helfen. Fördermitglieder haben ein Rede-, aber kein Stimmrecht in der Mitgliederversammlung.': 'Du möchtest uns helfen?<br>Aber du möchtest im Verein <strong>nicht</strong> selbst mitarbeiten?<br>Dann kannst du Förder-Mitglied werden.<br>Als Förder-Mitglied kannst du mit Geld helfen.<br>Oder du schenkst uns Dinge.<br>Oder du hilfst mit deinem Wissen.<br>Förder-Mitglieder dürfen in der Mitglieder-Versammlung reden.<br>Aber sie dürfen <strong>nicht</strong> abstimmen.',
    'Mitgliedsbeiträge': 'Mitglieds-Beiträge',
    'Wir möchten die Mitgliedschaft möglichst vielen Menschen ermöglichen. Deshalb gibt es unterschiedliche Beitragsstufen:': 'Mitglieder zahlen Geld an den Verein.<br>Das Geld heißt: Mitglieds-Beitrag.<br>Viele Menschen sollen Mitglied werden können.<br>Deshalb gibt es 2 verschiedene Beiträge:',
    '60 € jährlich – ermäßigter Beitrag': '60 Euro im Jahr: kleiner Beitrag',
    '120 € jährlich – regulärer Beitrag': '120 Euro im Jahr: normaler Beitrag',
    'Die Ermäßigung richtet sich insbesondere an Menschen mit geringem Einkommen. Du entscheidest selbst, welche Beitragsstufe für dich passend ist.': 'Der kleine Beitrag ist vor allem für Menschen mit wenig Geld.<br>Du entscheidest selbst: Welcher Beitrag passt zu dir?',
    'Auch eine Unterstützung durch einen höheren Förderbeitrag ist möglich. Die genauen Konditionen findest du in unserer Beitragsordnung.': 'Du kannst auch mehr Geld zahlen.<br>Die genauen Regeln stehen in unseren Regeln für die Mitglieds-Beiträge.<br>Das schwere Wort dafür ist: Beitrags-Ordnung.',
    'Die Beiträge werden jährlich oder halbjährlich gezahlt.': 'Du zahlst den Beitrag 1 Mal im Jahr.<br>Oder du zahlst 2 Mal im Jahr.',
    'Werde Teil von Lebensraum WIRKraft': 'Mach mit bei Lebensraum WIRKraft',
    'Hier kannst du die Beitrittserklärung mit Datenschutzhinweisen herunterladen.': 'Hier kannst du das Formular herunterladen.<br>Mit dem Formular wirst du Mitglied.<br>Im Formular steht auch: So schützt der Verein deine Daten.',
    'Beitrittserklärung herunterladen (PDF)': '<a href="assets/dokumente/Beitrittserklaerung-WIRKraft.pdf" download>Formular für Mitglieder herunterladen, PDF</a>',
    'Über die Aufnahme entscheidet der Vereinsvorstand. Anschließend erhältst du eine Aufnahmebestätigung mit deiner persönlichen Mitgliedsnummer.': 'Der Vorstand vom Verein entscheidet: Wirst du Mitglied?<br>Danach bekommst du eine Bestätigung.<br>Darin steht: Du bist jetzt Mitglied.<br>In der Bestätigung steht auch deine Mitglieds-Nummer.',
    'Eine Vereinsmitgliedschaft ist unabhängig von einem möglichen späteren Wohnen bei Lebensraum WIRKraft und begründet keinen Anspruch auf einen Wohnplatz.': 'Wichtig:<br>Mitglied im Verein und Wohnen bei Lebensraum WIRKraft sind 2 verschiedene Dinge.<br>Als Mitglied bekommst du <strong>nicht</strong> automatisch einen Platz zum Wohnen.',
    'Dokumente & Beitritt': 'Wichtige Unterlagen',
    'Hier findest du alle wichtigen Unterlagen:': 'Hier findest du alle wichtigen Unterlagen:',
    'Unsere Vision, Ausrichtung & Werte (PDF)': '<a href="assets/dokumente/Vision-Ausrichtung-Werte-WIRKraft.pdf" download>Unsere Ziele und was uns wichtig ist, PDF</a>',
    'Vereinssatzung (PDF)': '<a href="assets/dokumente/Vereinssatzung-WIRKraft.pdf" download>Regeln vom Verein, PDF</a>',
    'Beitragsordnung (PDF)': '<a href="assets/dokumente/Beitragsordnung-WIRKraft.pdf" download>Regeln für die Mitglieds-Beiträge, PDF</a>',
    'Wir freuen uns, wenn du Teil von Lebensraum WIRKraft werden möchtest!': 'Mach mit bei Lebensraum WIRKraft.<br>Darüber freuen wir uns.',
    'Genossenschaft – gemeinsam Wohnraum schaffen': 'Genossenschaft: zusammen Wohnungen schaffen',
    'Durch sie soll das Gelände erworben, saniert und weiterentwickelt werden. Wohnungen und Räume vermietet sie an die Bewohnerinnen und Bewohner, an die gemeinnützige GmbH und an den Verein.': 'Die Genossenschaft soll das Gelände kaufen.<br>Sie soll die Häuser reparieren und das Gelände weiter-entwickeln.<br>Die Genossenschaft vermietet Wohnungen und Räume.<br>Sie vermietet an die Menschen, die dort wohnen.<br>Und sie vermietet an die gGmbH und an den Verein.',
    'Mit ihren Genossenschaftsanteilen bringen die Mitglieder das Eigenkapital ein. Damit verbunden ist ein dauerhaftes Wohnrecht und Teilhabe an gemeinsamen-Entscheidungen. Auch Menschen, die selbst nicht dort wohnen möchten, sollen sich beteiligen können.': 'Die Mitglieder von der Genossenschaft zahlen Geld ein.<br>Dafür bekommen sie einen Anteil an der Genossenschaft.<br>Mit dem Anteil dürfen sie dauerhaft dort wohnen.<br>Und sie dürfen bei gemeinsamen Entscheidungen mitmachen.<br>Auch Menschen ohne Wohnung dort sollen mitmachen können.',
    'Die Genossenschaft befindet sich in Gründung. Informationen zu Mitgliedschaft, Anteilen und Beteiligung folgen mit ihrer Entwicklung.': 'Die Genossenschaft wird gerade gegründet.<br>Später schreiben wir mehr dazu:<br>Wie wirst du Mitglied?<br>Wie funktionieren die Anteile?<br>Wie kannst du mitmachen?',
    'Interesse an der Genossenschaft melden →': '<a href="kontakt.html#kontaktformular" class="pfeil">Schreib uns: Ich interessiere mich für die Genossenschaft →</a>',
    'Gemeinnützige GmbH – soziale Angebote verlässlich tragen': 'Gemeinnützige GmbH: Hilfe für Menschen sicher anbieten',
    'Dazu können Angebote der Eingliederungshilfe, der Pflege sowie Familien- und Teilhabeangebote gehören, welche eigenen Mitgliedern zugutekommen. Auf diese Weise schaffen wir auch Arbeitsplätze vor Ort.': 'Die gGmbH soll verschiedene Hilfen anbieten.<br>Zum Beispiel:<br>Hilfe für Menschen mit Behinderung.<br>Pflege.<br>Angebote für Familien.<br>Angebote, damit alle mitmachen können.<br>Diese Hilfen sind für die eigenen Mitglieder.<br>So entstehen auch Arbeits-Plätze vor Ort.',
    'Ihre Räume soll die gGmbH von der Genossenschaft mieten. So bleiben Wohnen, soziale Angebote und Gemeinschaftsleben eng verbunden und zugleich rechtlich klar getrennt.': 'Die gGmbH soll ihre Räume von der Genossenschaft mieten.<br>So gehören Wohnen, Hilfe und Gemeinschaft eng zusammen.<br>Aber nach dem Gesetz sind sie klar getrennt.',
    'Die gGmbH ist geplant und noch nicht gegründet. Weitere Informationen folgen mit ihrer Entwicklung.': 'Die gGmbH ist geplant.<br>Es gibt sie aber noch <strong>nicht</strong>.<br>Später schreiben wir mehr dazu.',
    // unterstuetzen.html
    'Gemeinsam können wir mehr bewegen': 'Zusammen können wir mehr tun',
    'Lebensraum WIRKraft wächst durch Menschen, die unsere Vision teilen und etwas dazu beitragen möchten. Ob mit eigenen Ideen, tatkräftiger Unterstützung, Fachwissen oder finanziellen Mitteln – es gibt viele Möglichkeiten, gemeinsam etwas zu bewegen.': 'Lebensraum WIRKraft wächst mit Menschen.<br>Diese Menschen finden unsere Idee gut.<br>Und sie möchten helfen.<br>Du kannst auf viele Arten helfen.<br>Du kannst zum Beispiel Ideen mitbringen.<br>Du kannst mitarbeiten.<br>Du kannst dein Wissen teilen.<br>Oder du gibst Geld.',
    'Wir freuen uns über alle, die Lust haben, diesen Weg mit uns zu gehen.': 'Wir freuen uns über alle Menschen.<br>Mach mit bei uns.',
    'Für Menschen, die mitdenken, mitarbeiten und ihre Fähigkeiten einbringen möchten.': 'Für Menschen mit Lust zum Mitdenken und Mitarbeiten.<br>Du kannst zeigen, was du gut kannst.',
    'Für private Spender und alle, die konkrete Entwicklungsschritte ermöglichen möchten.': 'Möchtest du spenden?<br>Mit deinem Geld kann das Projekt die nächsten Schritte machen.',
    'Kooperationen & Förderpartnerschaften': 'Mit uns zusammen-arbeiten',
    'Für Unternehmen, Stiftungen, Fachleute, soziale Träger und andere Organisationen.': 'Für Firmen, Stiftungen und Fach-Leute.<br>Und für Gruppen, die Menschen helfen.<br>Und für andere Organisationen.',
    'Du möchtest nicht nur zuschauen, sondern selbst etwas bewegen?': 'Möchtest du selbst etwas tun?',
    'Lebensraum WIRKraft ist noch im Aufbau und bietet Raum für Menschen, die ihre Erfahrungen, Fähigkeiten und Ideen einbringen möchten. Ob bei der Planung, Organisation, Öffentlichkeitsarbeit oder ganz praktisch – es gibt viele Möglichkeiten, sich zu beteiligen.': 'Wir bauen Lebensraum WIRKraft gerade auf.<br>Du kannst deine Erfahrungen, dein Können und deine Ideen mitbringen.<br>Es gibt viele Möglichkeiten zum Mitmachen.<br>Zum Beispiel beim Planen und Organisieren.<br>Oder du erzählst anderen Menschen von uns.<br>Oder du packst mit an.',
    'Vielleicht kannst du dir auch vorstellen, eines Tages bei Lebensraum WIRKraft zu wohnen und möchtest schon heute Teil der entstehenden Gemeinschaft werden.': 'Vielleicht möchtest du später bei Lebensraum WIRKraft wohnen?<br>Dann kannst du schon heute Teil von unserer Gemeinschaft werden.',
    'Wir freuen uns darauf, dich kennenzulernen und gemeinsam herauszufinden, wie du dich einbringen möchtest.': 'Wir möchten dich gern kennenlernen.<br>Zusammen überlegen wir: Wie möchtest du mitmachen?',
    'Mit uns in Kontakt kommen →': '<a href="kontakt.html#kontaktformular" class="pfeil">Nachricht schreiben →</a>',
    'Du möchtest Lebensraum WIRKraft langfristig als Vereinsmitglied begleiten und unterstützen?': 'Möchtest du Lebensraum WIRKraft lange helfen?<br>Dann werde Mitglied im Verein.',
    'Erfahre mehr über unseren Verein und die Möglichkeiten einer Mitgliedschaft.': 'Hier erfährst du mehr über unseren Verein.<br>Und du erfährst: So kannst du Mitglied werden.',
    'Zum Verein Lebensraum WIRKraft e.V.': '<a href="organisation.html#verein" class="pfeil">Mehr über den Verein Lebensraum WIRKraft e. V. lesen</a>',
    'Hilf mit, unsere Vision Wirklichkeit werden zu lassen.': 'Hilf mit.<br>Dann kann unsere Idee wahr werden.',
    'Ein wichtiger nächster Schritt ist die Prüfung eines historischen Geländes zwischen Berlin und Cottbus, das möglicherweise der zukünftige Standort von Lebensraum WIRKraft werden könnte.': 'Es gibt ein altes Gelände zwischen Berlin und Cottbus.<br>Vielleicht ist dort später der Ort für Lebensraum WIRKraft.<br>Wir wollen das Gelände jetzt genau prüfen.<br>Das ist ein wichtiger nächster Schritt.',
    'Dafür benötigen wir ein unabhängiges Baugutachten, um den baulichen Zustand und den Sanierungsbedarf besser einschätzen zu können.': 'Dafür brauchen wir ein Bau-Gutachten.<br>Ein Bau-Gutachten ist ein Bericht von einer Fach-Person.<br>Die Fach-Person gehört <strong>nicht</strong> zu uns.<br>Sie prüft die Häuser.<br>Dann wissen wir besser: In welchem Zustand sind die Häuser?<br>Und was müssen wir reparieren?',
    'Mit deiner Spende kannst du dazu beitragen, diese wichtige Grundlage für die weitere Planung zu schaffen.': 'Mit deiner Spende hilfst du beim Bau-Gutachten.<br>Das Bau-Gutachten ist wichtig für unsere weitere Planung.',
    'Wir werden transparent darüber informieren, wofür wir die Spendengelder einsetzen und wie sich das Projekt weiterentwickelt.': 'Wir sagen dir offen: Wofür geben wir das Geld aus den Spenden aus?<br>Und wir erzählen: Wie geht es mit dem Projekt weiter?',
    'Spendenkonto': 'Konto für Spenden',
    'Kontoinhaber': 'Name vom Konto',
    'Verwendungszweck': 'Schreib bei der Überweisung dazu',
    'Gemeinsam neue Möglichkeiten schaffen': 'Zusammen neue Möglichkeiten schaffen',
    'Lebensraum WIRKraft verbindet gemeinschaftliches Leben, Inklusion, Bildung und ökologische Verantwortung. Für die Entwicklung unseres Vorhabens suchen wir Menschen, Unternehmen, Stiftungen und Organisationen, die unsere Ziele teilen und mit uns zusammenarbeiten wollen.': 'Bei Lebensraum WIRKraft gehört vieles zusammen:<br>Wir leben in einer Gemeinschaft.<br>Alle Menschen gehören dazu.<br>Wir lernen zusammen.<br>Und wir schützen die Natur.<br>Wir suchen Menschen, Firmen, Stiftungen und Organisationen.<br>Sie finden unsere Ziele gut.<br>Und sie wollen mit uns zusammen-arbeiten.',
    'Ob durch fachliche Expertise, finanzielle Förderung, gemeinsame Projekte oder regionale Kooperationen – wir freuen uns über einen Austausch und darauf, neue Möglichkeiten miteinander zu entwickeln.': 'Ihr könnt uns auf viele Arten helfen.<br>Zum Beispiel mit eurem Fach-Wissen.<br>Oder mit Geld.<br>Oder mit gemeinsamen Projekten.<br>Oder mit Zusammen-Arbeit in der Region.<br>Wir freuen uns über Gespräche mit euch.<br>Zusammen finden wir neue Möglichkeiten.',
    'Kooperation anfragen →': '<a href="kontakt.html?anliegen=kooperation#kontaktformular" class="pfeil">Zusammen-Arbeit anfragen →</a>',
    // aktuelles.html
    'Aktuelles & Termine': 'Neuigkeiten und Termine',
    'Was WIRKraft gerade bewegt.': 'Das passiert gerade bei WIRKraft.',
    'Neuigkeiten, Entwicklungsschritte und künftig auch Termine finden hier ihren Platz.': 'Hier stehen Neuigkeiten über das Projekt.<br>Später stehen hier auch Termine.',
    'Projektstand': 'Stand vom Projekt',
    'Ein möglicher Ort für Lebensraum WIRKraft': 'Ein Ort für Lebensraum WIRKraft?',
    'Aktuell setzen wir uns intensiver mit einer Immobilie auseinander, die Potenzial für die Verwirklichung unseres Projektes bietet.': 'Wir sehen uns gerade einen Ort genauer an.<br>Vielleicht können wir unser Projekt dort verwirklichen.',
    'Um die Möglichkeiten und Voraussetzungen fundiert einschätzen zu können, benötigen wir ein fachliches Gutachten. Hierzu stehen wir derzeit mit Gutachtern im Austausch.': 'Wir möchten wissen: Was ist an diesem Ort möglich?<br>Und was brauchen wir dafür?<br>Fachleute sollen das prüfen.<br>Danach schreiben sie einen Bericht.<br>Das schwere Wort dafür ist: Gutachten.<br>Wir sprechen gerade mit Fachleuten über das Gutachten.',
    'Wenn Du uns auf diesem Weg begleiten und die nächsten Schritte auch finanziell unterstützen möchtest, freuen wir uns über eine Spende. Jeder Beitrag hilft uns dabei, unserer gemeinsamen Vision ein Stück näherzukommen.': 'Möchtest du uns dabei helfen?<br>Dann freuen wir uns über eine Spende.<br>Jede Spende hilft uns.<br>So kommen wir unserem gemeinsamen Ziel näher.',
    'Projekt unterstützen': '<a href="unterstuetzen.html#spenden" class="btn btn-alternativ">Für das Projekt spenden</a>',
    // kontakt.html
    'In Verbindung bleiben': 'In Kontakt bleiben',
    'Du möchtest Lebensraum WIRKraft kennenlernen, dich einbringen oder erfahren, wie sich unser Projekt entwickelt?': 'Möchtest du Lebensraum WIRKraft kennenlernen?<br>Möchtest du mitmachen?<br>Oder möchtest du wissen, was es Neues im Projekt gibt?',
    'Wir freuen uns, von dir zu hören und mit dir in Verbindung zu bleiben!': 'Wir freuen uns auf dich.<br>Wir bleiben gern mit dir in Kontakt.',
    'Wir freuen uns auf deine Nachricht!': 'Schreib uns eine Nachricht!',
    'Du hast Fragen, möchtest uns kennenlernen oder gemeinsam mit uns etwas bewegen? Schreib uns gerne, was dich interessiert.': 'Hast du Fragen?<br>Möchtest du uns kennenlernen?<br>Oder möchtest du mit uns zusammen etwas tun?<br>Dann schreib uns.',
    'Wenn das Formular nicht lädt, schreibe uns per E-Mail: kontakt@lebensraum-wirkraft.de': 'Manchmal geht das Formular <strong>nicht</strong>.<br>Dann schreib uns eine E-Mail an: <a href="mailto:kontakt@lebensraum-wirkraft.de">kontakt@lebensraum-wirkraft.de</a>',
    'Kontaktformular': 'Kontakt-Formular',
    'Dein Name (optional)': 'Dein Name, freiwillig',
    'Deine E-Mail-Adresse (Pflichtfeld)': 'Deine E-Mail-Adresse, musst du ausfüllen',
    'Ich möchte die Gemeinschaft kennenlernen / vielleicht später dort leben': 'Ich möchte die Gemeinschaft kennenlernen oder vielleicht später dort wohnen',
    'Ich möchte mitgestalten': 'Ich möchte mitmachen',
    'Ich interessiere mich für eine Kooperation oder Förderung': 'Ich möchte mit dem Verein zusammen-arbeiten oder ihn fördern',
    'Ich habe eine allgemeine Frage': 'Ich habe eine Frage',
    'Deine Nachricht (Pflichtfeld)': 'Deine Nachricht, musst du ausfüllen',
    'Wir verwenden deine Angaben nur, um deine Nachricht zu beantworten. Mehr dazu in unserer Datenschutzerklärung.': 'Wir brauchen deine Angaben nur für unsere Antwort an dich.<br>Mehr dazu steht in der <a href="datenschutz.html#kontakt">Erklärung zum Daten-Schutz</a>.',
    'Bleib mit uns im Austausch': 'Bleib mit uns in Kontakt',
    'Du möchtest erfahren, was sich bei Lebensraum WIRKraft gerade entwickelt, welche nächsten Schritte anstehen oder wann wir uns treffen?': 'Möchtest du wissen, was es Neues bei Lebensraum WIRKraft gibt?<br>Möchtest du wissen, was wir als Nächstes machen?<br>Oder wann wir uns treffen?',
    'In unserer Telegram-Interessentengruppe teilen wir Neuigkeiten und Informationen rund um unser Projekt.': 'Telegram ist eine App für Nachrichten.<br>Wir haben dort eine Gruppe für alle Interessierten.<br>In der Gruppe teilen wir Neuigkeiten über unser Projekt.',
    'Wir freuen uns, wenn du dabei bist!': 'Wir freuen uns, wenn du mitmachst!',
    'Zur Telegram-Interessentengruppe': '<a href="https://t.me/+xVyzgwoHhSAxYWQ6" rel="noopener noreferrer" class="btn btn-primaer">Zur Telegram-Gruppe gehen</a>',
    'Beim Anklicken öffnet sich Telegram – in der App oder im Browser.': 'Klick auf den Knopf.<br>Dann öffnet sich Telegram.<br>Entweder in der App oder im Internet-Browser.',
    'Mit der Handykamera scannen, um der Gruppe beizutreten.': 'Halte die Kamera von deinem Handy auf den Code.<br>Dann kommst du in die Gruppe.',
    'Du möchtest unsere Entwicklung verfolgen, ohne regelmäßig auf der Homepage vorbeizuschauen?': 'Möchtest du wissen, was es Neues gibt?<br>Und möchtest du dafür <strong>nicht</strong> immer auf unsere Internet-Seite schauen?',
    'Mit unserem Newsletter möchten wir dich gelegentlich über Fortschritte, Veranstaltungen, neue Ideen und Möglichkeiten zum Mitmachen informieren.': 'Dann gibt es bald unseren Newsletter.<br>Ein Newsletter ist eine E-Mail mit Neuigkeiten.<br>Wir schicken ihn ab und zu.<br>Darin steht: Was hat sich im Projekt getan?<br>Welche Treffen gibt es?<br>Welche neuen Ideen gibt es?<br>Wie kannst du mitmachen?',
    'Wir freuen uns, wenn du uns auf diesem Weg begleitest!': 'Wir freuen uns, wenn du den Newsletter liest!',
    'Der Newsletter wird gerade vorbereitet. Die Anmeldung ist möglich, sobald er eingerichtet ist.': 'Wir bereiten den Newsletter gerade vor.<br>Du kannst dich erst später anmelden.',
    'Ich möchte den Newsletter erhalten. Die Einwilligung kann ich jederzeit widerrufen. Hinweise in der Datenschutzerklärung.': 'Ich möchte den Newsletter bekommen. Ich kann das jederzeit wieder abbestellen. Mehr dazu steht in der <a href="datenschutz.html#newsletter">Erklärung zum Daten-Schutz</a>.',
    // barrierefreiheit.html
    'Eine zugängliche Website ist uns wichtig.': 'Alle sollen diese Internet-Seite gut nutzen können.',
    'Wir achten auf gut lesbare Texte, klare Wege durch die Website und Bedienung mit der Tastatur.': 'Die Texte sollen gut lesbar sein.<br>Du sollst dich gut auf der Internet-Seite zurechtfinden.<br>Du sollst die Internet-Seite auch mit der Tastatur bedienen können.',
    'Feedback zur Barrierefreiheit': 'Hast du Probleme mit der Internet-Seite?',
    'Wenn du auf unserer Website auf eine Barriere stößt, kannst du uns schreiben. Sag uns möglichst, auf welcher Seite das Problem auftritt.': 'Hast du ein Problem auf unserer Internet-Seite?<br>Dann schreib uns.<br>Sag uns bitte: Auf welcher Seite ist das Problem?',
    'Barriere melden': '<a href="kontakt.html#kontaktformular">Ein Problem melden</a>',
    // leichte-sprache.html
    'Informationen in einfacher Sprache': 'Informationen in Leichter Sprache',
    'Wir planen einen Ort zum Leben. Dort sollen verschiedene Menschen zusammen wohnen.': 'Wir planen einen Ort zum Leben.<br>Dort sollen verschiedene Menschen zusammen wohnen.',
    'Junge und alte Menschen sollen dort leben können. Menschen mit und ohne Behinderung sollen dazugehören. Alle Menschen sollen mitentscheiden können.': 'Junge und alte Menschen sollen dort leben können.<br>Menschen mit und ohne Behinderung sollen dazugehören.<br>Alle Menschen sollen mitentscheiden können.',
    'Es gibt einen Verein. Der Ort ist noch nicht fertig. Die Gruppe sucht und prüft Möglichkeiten.': 'Es gibt einen Verein.<br>Der Ort ist noch <strong>nicht</strong> fertig.<br>Wir suchen und prüfen Möglichkeiten.',
    'Man kann Geld spenden. Man kann mitarbeiten. Man kann Ideen und Wissen einbringen.': 'Du kannst Geld spenden.<br>Du kannst mitarbeiten.<br>Du kannst Ideen und Wissen einbringen.',
    'Unterstützen': '<a href="unterstuetzen.html" class="btn btn-primaer">Helfen</a>',
    'Dieser Text ist noch nicht von einer Prüfgruppe für Leichte Sprache geprüft.': 'Eine Prüf-Gruppe für Leichte Sprache hat diesen Text noch <strong>nicht</strong> geprüft.',
    // impressum.html
    'Rechtliches': 'Angaben nach dem Gesetz',
    'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)': 'Wer betreibt diese Internet-Seite?',
    'Lebensraum WIRKraft e.V.Wilhelm-Guse-Str. 1716321 RüdnitzDeutschland': 'Lebensraum WIRKraft e.V.<br>Wilhelm-Guse-Str. 17<br>16321 Rüdnitz<br>Deutschland',
    'Vertretungsberechtigter Vorstand gemäß § 26 BGB': 'Wer leitet den Verein?',
    'Maike Dieckmann – VorsitzendeManja Jacob – stellvertretende Vorsitzende': 'Maike Dieckmann ist die Vorsitzende.<br>Manja Jacob ist die stellvertretende Vorsitzende.',
    'Der Verein wird durch beide Vorstandsmitglieder gemeinschaftlich vertreten.': 'Die beiden sind der Vorstand.<br>Der Vorstand handelt für den Verein.<br>Das machen die beiden immer gemeinsam.',
    'E-Mail: kontakt@lebensraum-wirkraft.deZum Kontaktformular': 'Schreib uns eine E-Mail an: <a href="mailto:kontakt@lebensraum-wirkraft.de">kontakt@lebensraum-wirkraft.de</a><br>Oder nutze unser <a href="kontakt.html#kontaktformular">Kontakt-Formular</a>.',
    'Vereinsregister': 'Wo ist der Verein eingetragen?',
    'Registergericht: Amtsgericht Frankfurt (Oder)Vereinsregisternummer: VR 7300 FF': 'Der Verein steht im Vereins-Register.<br>Das Register führt ein Gericht.<br>Registergericht: Amtsgericht Frankfurt (Oder)<br>Vereinsregisternummer: VR 7300 FF',
    // 404.html
    'Diese Seite gibt es nicht.': 'Diese Seite gibt es <strong>nicht</strong>.',
    'Vielleicht hat sich die Adresse geändert oder es gibt einen Tippfehler.': 'Vielleicht hat sich die Adresse geändert.<br>Oder die Adresse hat einen Tipp-Fehler.',
    'Zur Startseite': '<a href="/" class="btn btn-primaer">Zur Start-Seite gehen</a>',
  };
  function normal(text) { return text.replace(/\s+/g, ' ').trim(); }
  var AUSGENOMMEN = 'script, style, noscript, .sprachleiste, [data-datenschutz-sprache], [data-ls-aus]';
  var BLOCK = 'h1, h2, h3, h4, h5, p, li, dt, dd, figcaption, summary, legend, label, blockquote, td, th';
  var original = [];
  var bloecke = [];
  /* 1. Ganze Textblöcke: Schlüssel = sichtbarer Text des Blocks (mit Linktexten).
        Die Fassung in Leichter Sprache darf eigene Links enthalten (HTML). */
  document.querySelectorAll(BLOCK).forEach(function (el) {
    if (el.closest(AUSGENOMMEN)) return;
    if (bloecke.some(function (b) { return b.el.contains(el); })) return;
    if (el.querySelector('input, select, textarea, button, img, svg, iframe')) return;
    var key = normal(el.textContent);
    if (!key || !Object.prototype.hasOwnProperty.call(texte, key)) return;
    bloecke.push({ el: el, html: el.innerHTML, leicht: texte[key] });
  });
  /* 2. Einzelne Textstücke außerhalb dieser Blöcke (Navigation, Knöpfe, Links). */
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest(AUSGENOMMEN)) continue;
    if (bloecke.some(function (b) { return b.el.contains(node); })) continue;
    var key = normal(node.nodeValue);
    if (Object.prototype.hasOwnProperty.call(texte, key)) {
      original.push({ node: node, text: node.nodeValue, leicht: node.nodeValue.match(/^\s*/)[0] + texte[key] + node.nodeValue.match(/\s*$/)[0] });
    }
  }
  var auswahl = document.querySelector('.sprachauswahl');
  var status = document.querySelector('.sprachstatus');
  var buttons = document.querySelectorAll('[data-sprache]');
  var datenschutzFassungen = document.querySelectorAll('[data-datenschutz-sprache]');
  var modus = 'original';
  function setzen(wert, speichern) {
    modus = wert === 'leicht' ? 'leicht' : 'original';
    bloecke.forEach(function (item) { item.el.innerHTML = modus === 'leicht' ? item.leicht : item.html; });
    original.forEach(function (item) { item.node.nodeValue = modus === 'leicht' ? item.leicht : item.text; });
    document.querySelectorAll('[data-nur-leicht]').forEach(function (el) { el.hidden = modus !== 'leicht'; });
    datenschutzFassungen.forEach(function (fassung) {
      fassung.hidden = fassung.dataset.datenschutzSprache !== modus;
    });
    document.documentElement.dataset.sprache = modus;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.sprache === modus)); });
    var aktiv = auswahl && auswahl.querySelector('.sprachauswahl-aktiv');
    if (aktiv) aktiv.textContent = modus === 'leicht' ? 'Leichte Sprache' : 'Standardsprache';
    status.textContent = modus === 'leicht' ? 'Es gibt noch nicht alle Texte in Leichter Sprache. Eine Prüfgruppe hat die Texte bisher nicht geprüft.' : '';
    if (speichern) {
      try { localStorage.setItem('wirkraft-sprache', modus); } catch (error) { /* URL trägt Auswahl auch ohne Speicher weiter. */ }
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('sprache', modus);
        window.history.replaceState(null, '', url);
      } catch (error) { /* Lokale Datei: Auswahl bleibt trotzdem bedienbar. */ }
    }
    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!/^[a-z0-9-]+\.html(?:[?#]|$)/i.test(href)) return;
      var ziel = new URL(href, window.location.href);
      ziel.searchParams.set('sprache', modus);
      link.setAttribute('href', ziel.pathname.split('/').pop() + ziel.search + ziel.hash);
    });
  }
  var gespeichert;
  try { gespeichert = localStorage.getItem('wirkraft-sprache'); } catch (error) { /* Speicher ist optional. */ }
  var parameter = new URLSearchParams(window.location.search).get('sprache');
  setzen(parameter === 'leicht' || parameter === 'original' ? parameter : gespeichert, false);
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      setzen(button.dataset.sprache, true);
      auswahl.open = false;
      auswahl.querySelector('summary').focus();
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && auswahl.open) {
      auswahl.open = false;
      auswahl.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (!auswahl.contains(event.target)) auswahl.open = false;
  });
})();
