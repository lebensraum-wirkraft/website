/* Redaktionelle Textfassungen, lokal und ohne Übersetzungsdienst.
   Entwurf für Leichte Sprache; eine Prüfung durch eine Prüfgruppe steht aus.
   Originaltexte und vorhandene Links/Markup bleiben vollständig erhalten. */
(function () {
  'use strict';
  var texte = {
    'Im Zentrum unseres Vorhabens steht der Wunsch, zusammen eine Gemeinschaft zu entwickeln, in der Unterschiede sichtbar sein dürfen und körperliche, geistige und Meinungsvielfalt nicht nur toleriert wird, sondern unsere Stärke sind. Wir sind der Überzeugung, dass die authentische und aktive Auseinandersetzung mit Vielfalt unsere Verbundenheit zueinander stärkt und ganz neue Räume für ein Miteinander eröffnet.': 'Wir möchten eine Gemeinschaft aufbauen. Jeder Mensch ist anders. Menschen haben unterschiedliche Körper und Fähigkeiten. Menschen denken unterschiedlich. Und sie haben verschiedene Meinungen. Diese Unterschiede sind für uns eine Stärke. Wir möchten einander kennenlernen und verstehen. So können wir uns verbunden fühlen. Und neue Wege finden, miteinander zu leben.',
    'Unser angestrebtes Miteinander gründet auf achtsamer Kommunikation, gegenseitiger Unterstützung, solidarischem Handeln und konstruktiver Konfliktlösung. Wir leben und lernen in Co-Kreation und möchten gemeinsam Methoden nutzen und entwickeln, die dieses Miteinander ermöglichen. Freude am gemeinsamen Lernen und Gestalten gehört für uns ebenfalls dazu.': 'Wir möchten gut miteinander umgehen. Wir hören einander zu. Wir unterstützen uns gegenseitig. Und wir helfen einander. Bei Streit suchen wir gemeinsam nach einer Lösung. Wir lernen zusammen. Und wir entwickeln zusammen neue Ideen. Das nennen wir Co-Kreation. Wir möchten Wege finden, damit unser Zusammenleben gelingt. Das gemeinsame Lernen und Gestalten soll auch Freude machen.',
    'Lebensraum WIRKraft · Gemeinschaft in Brandenburg gestalten': 'Lebensraum WIRKraft · Gemeinsam leben in Brandenburg',
    'Ein Ort für viele Lebensentwürfe.': 'Ein Ort für unterschiedliche Menschen.',
    'Einblicke in Natur und Miteinander · Bildauswahl aus unserer Materialsammlung. Die Fotos zeigen nicht den bestätigten Projektstandort.': 'Die Fotos zeigen Natur und Menschen. Sie kommen aus unserer Sammlung. Sie zeigen nicht den festgelegten Ort für WIRKraft.',
    'Gemeinschaft von Anfang an inklusiv denken.': 'Von Anfang an sollen alle dazugehören.',
    'Menschen sind unterschiedlich. Ein guter Lebensraum sollte das nicht als Ausnahme behandeln, sondern zum Ausgangspunkt machen.': 'Menschen sind unterschiedlich. Deshalb planen wir den Ort für Menschen mit unterschiedlichen Bedürfnissen.',
    'WIRKraft verbindet gemeinschaftliches Wohnen mit Barrierefreiheit, Selbstbestimmung, Begegnung, Natur und einem Miteinander verschiedener Generationen.': 'Bei WIRKraft möchten wir zusammen wohnen. Alle sollen die Räume nutzen können. Alle sollen über ihr eigenes Leben entscheiden können. Junge und alte Menschen sollen sich begegnen. Auch Natur soll es geben.',
    'Was wir gemeinsam entwickeln möchten': 'Das möchten wir zusammen aufbauen',
    'Individuelle Rückzugsräume und Orte für Begegnung – für Menschen unterschiedlichen Alters und mit verschiedenen Bedürfnissen.': 'Jeder Mensch braucht einen Platz für sich. Es soll auch Räume für alle geben. Junge und alte Menschen sollen dort leben können. Menschen brauchen unterschiedliche Dinge.',
    'Teilhabe ermöglichen': 'Alle sollen mitmachen können',
    'Barrierefreiheit, Assistenz und Mitbestimmung sollen von Beginn an mitgedacht werden.': 'Wir wollen von Anfang an planen: Alle sollen die Räume nutzen können. Wer Hilfe braucht, soll passende Hilfe bekommen. Alle sollen mitentscheiden können.',
    'Gemeinsam wirken': 'Zusammen etwas tun',
    'Raum für Bildung, Kultur, Arbeit, Natur und Angebote, die auch die Umgebung bereichern können.': 'Es soll Platz zum Lernen und Arbeiten geben. Auch für Kultur und Natur soll es Platz geben. Menschen aus der Nachbarschaft sollen ebenfalls etwas davon haben.',
    'Projekt und Bestandteile ansehen': 'Mehr über das Projekt lesen',
    'Ein Projekt in Entwicklung.': 'Wir arbeiten an dem Projekt.',
    'Die Grundlagen sind gelegt, die nächsten Schritte werden gemeinsam vorbereitet.': 'Wir haben mit der Arbeit begonnen. Nun planen wir gemeinsam die nächsten Schritte.',
    'Der 2026 gegründete Lebensraum WIRKraft e. V. bildet derzeit die organisatorische Basis. Die weitere Struktur und die Suche nach einem geeigneten Ort sind Teil der laufenden Projektarbeit.': 'Seit 2026 gibt es den Verein Lebensraum WIRKraft e. V. Der Verein kümmert sich um das Projekt. Wir überlegen, wie wir das Projekt organisieren. Und wir suchen einen passenden Ort.',
    'Aktueller Stand und Termine': 'Neuigkeiten und Termine',
    'Ein Lebensraum entsteht gemeinsam.': 'Zusammen schaffen wir einen Ort zum Leben.',
    'Ob mit einer Spende, einer Idee, fachlichem Wissen, Kontakten oder persönlichem Engagement: Unterstützung kann viele Formen haben.': 'Sie können auf verschiedene Arten helfen. Sie können Geld spenden. Sie können Ideen und Wissen teilen. Sie können uns mit anderen Menschen bekannt machen. Oder selbst mitarbeiten.',
    'Unterstützungsmöglichkeiten': 'So können Sie helfen',
    'Ein Lebensraum für Gemeinschaft, Vielfalt und Selbstbestimmung.': 'Ein Ort zum Zusammenleben. Jeder Mensch darf anders sein.',
    'WIRKraft möchte einen Ort schaffen, an dem Wohnen, Begegnung, Unterstützung und gemeinsames Gestalten zusammenkommen.': 'Wir möchten einen Ort aufbauen. Menschen sollen dort wohnen und sich begegnen. Sie sollen sich helfen. Und den Ort gemeinsam gestalten.',
    'Vision und Haltung': 'Unsere Idee und unsere Werte',
    'Gemeinschaft, die Unterschiede mitdenkt.': 'Eine Gemeinschaft für unterschiedliche Menschen.',
    'Inspiriert von gemeinschaftlichen Lebensformen entwickeln wir einen eigenen Ansatz: Inklusion, Barrierefreiheit und das Zusammenleben mehrerer Generationen sollen von Anfang an Bestandteil der Planung sein.': 'Wir lernen von anderen Gemeinschaften. Und wir entwickeln eigene Ideen. Von Anfang an soll gelten: Alle sollen dazugehören. Alle sollen die Räume nutzen können. Junge und alte Menschen sollen zusammenleben können.',
    'Jeder Mensch braucht sowohl Eigenständigkeit als auch Verbindung. Deshalb denken wir private Wohnräume, gemeinschaftliche Orte und passende Unterstützung zusammen.': 'Jeder Mensch braucht Zeit für sich. Und Kontakt zu anderen Menschen. Deshalb planen wir eigene Wohnräume. Und Räume für alle. Wer Hilfe braucht, soll passende Hilfe bekommen.',
    'Die Bestandteile': 'Die Bereiche',
    'Was am Ort zusammenkommen könnte': 'Das könnte es dort geben',
    'Die konkrete Ausgestaltung hängt vom späteren Standort und den Möglichkeiten vor Ort ab.': 'Noch steht nicht alles fest. Die Planung hängt davon ab, welchen Ort wir finden. Und was dort möglich ist.',
    'Wohnen & Gemeinschaft': 'Wohnen und Gemeinschaft',
    'Individuelle Wohnformen, gemeinsame Räume und ein lebendiger Alltag für unterschiedliche Generationen.': 'Es soll verschiedene Möglichkeiten zum Wohnen geben. Und Räume für alle. Junge und alte Menschen sollen ihren Alltag zusammen gestalten können.',
    'Inklusion & Assistenz': 'Dazugehören und Hilfe bekommen',
    'Zugängliche Gebäude und Angebote sowie bedarfsgerechte Unterstützung als Teil des Konzepts.': 'Alle sollen Gebäude und Angebote nutzen können. Menschen sollen die Hilfe bekommen, die sie brauchen. Das gehört zu unserer Planung.',
    'Bildung & Kultur': 'Lernen und Kultur',
    'Lernen, Veranstaltungen, kreative Angebote und Austausch – möglichst offen für die Nachbarschaft.': 'Menschen sollen lernen und Ideen austauschen können. Es soll Veranstaltungen geben. Und Möglichkeiten, kreativ zu sein. Auch die Nachbarschaft soll möglichst mitmachen können.',
    'Arbeit & Mitgestaltung': 'Arbeiten und mitentscheiden',
    'Raum für sinnvolle Tätigkeiten, gemeinsames Wirtschaften und Beteiligung an Entscheidungen.': 'Menschen sollen sinnvolle Aufgaben übernehmen können. Sie sollen gemeinsam arbeiten. Und bei Entscheidungen mitmachen.',
    'Natur & Nachhaltigkeit': 'Natur schützen',
    'Ein verantwortungsvoller Umgang mit Flächen, Ressourcen und dem Umfeld.': 'Wir möchten sorgsam mit der Natur umgehen. Auch mit dem Gelände, Wasser, Energie und anderen Dingen, die wir brauchen.',
    'Begegnung & Region': 'Kontakt zur Umgebung',
    'Ein Ort, der nicht für sich allein steht, sondern mit Menschen und Einrichtungen der Umgebung in Verbindung tritt.': 'Wir möchten Kontakt zu Menschen in der Umgebung haben. Auch zu Gruppen und Einrichtungen in der Nähe.',
    'Auf dem Weg zum Ort': 'Wir suchen einen Ort',
    'Eine mögliche Immobilie wird geprüft.': 'Wir prüfen ein mögliches Gebäude oder Gelände.',
    'Für das Projekt wird nach einem passenden Standort mit Entwicklungspotenzial gesucht. Nach Rückmeldung aus dem Kernteam befindet sich derzeit eine Immobilie im Blick, deren Eignung geprüft wird.': 'Wir suchen einen passenden Ort. Dort soll sich das Projekt entwickeln können. Die Gruppe, die das Projekt plant, sagt: Wir prüfen gerade ein mögliches Gebäude oder Gelände. Wir schauen, ob es zu unserem Projekt passt.',
    'Daraus ergibt sich noch keine Standortentscheidung, Zusage oder gesicherte Finanzierung. Details werden veröffentlicht, sobald sie abgestimmt und belastbar sind.': 'Der Ort steht noch nicht fest. Es gibt noch keine feste Zusage. Auch das Geld für das Vorhaben ist noch nicht gesichert. Wir veröffentlichen weitere Angaben, wenn sie geklärt sind.',
    'Zum aktuellen Stand': 'Zu den Neuigkeiten',
    'Die Idee spricht Sie an?': 'Gefällt Ihnen die Idee?',
    'Wir freuen uns über Menschen, die sie mitdenken, mittragen oder mitgestalten möchten.': 'Wir freuen uns, wenn Menschen mitdenken und mitmachen. Oder das Projekt unterstützen.',
    'Mit WIRKraft in Verbindung kommen': 'Kontakt zu WIRKraft',
    'Menschen, die gemeinsam etwas aufbauen.': 'Wir bauen zusammen etwas auf.',
    'Lebensraum WIRKraft wird von einer engagierten Kerngruppe entwickelt. Unterschiedliche Erfahrungen und Perspektiven fließen in die gemeinsame Arbeit ein.': 'Eine Gruppe arbeitet an WIRKraft. Die Menschen in der Gruppe haben unterschiedliche Erfahrungen. Und unterschiedliche Sichtweisen. Das hilft bei der gemeinsamen Arbeit.',
    'Die Kerngruppe': 'Die Gruppe hinter dem Projekt',
    'Hinter der Idee stehen Menschen.': 'Wer arbeitet an der Idee?',
    'Aus einer Initiative ist eine Gruppe geworden, die an der Vision und an den konkreten nächsten Schritten arbeitet. Die Gruppe organisiert sich ehrenamtlich und wird in unterschiedlichen Fachfragen begleitet.': 'Am Anfang stand eine Idee. Jetzt arbeitet eine Gruppe daran. Sie plant auch die nächsten Schritte. Die Menschen machen diese Arbeit freiwillig und ohne Bezahlung. Fachleute helfen ihnen bei verschiedenen Fragen.',
    'Hier sollen künftig die aktiven Menschen mit kurzen persönlichen Vorstellungen und echten Fotos sichtbar werden.': 'Später möchten wir die Menschen aus der Gruppe vorstellen. Mit kurzen Texten und Fotos.',
    'Namen, Rollen, kurze Texte und Fotos der Kerngruppe – jeweils nach persönlicher Freigabe.': 'Namen, Aufgaben, kurze Texte und Fotos der Menschen aus der Gruppe. Jede Person muss mit der Veröffentlichung ihrer Angaben einverstanden sein.',
    'Ein gemeinsames Projekt, verschiedene mögliche Strukturen.': 'Wie organisieren wir das Projekt?',
    'Der Verein Lebensraum WIRKraft e. V. ist die derzeit bestehende organisatorische Grundlage. Weitere Rechtsformen – darunter eine Genossenschaft – werden perspektivisch geprüft.': 'Es gibt den Verein Lebensraum WIRKraft e. V. Er kümmert sich um das Projekt. Wir prüfen weitere Möglichkeiten, das Projekt zu organisieren. Zum Beispiel eine Genossenschaft. Das ist eine Organisation, die ihren Mitgliedern gemeinsam gehört.',
    'Mehr zur Organisation': 'Mehr darüber lesen',
    'Das Projekt und seine Trägerstrukturen.': 'Wer kümmert sich um das Projekt?',
    'WIRKraft ist mehr als eine einzelne Rechtsform. Was bereits besteht und was erst geprüft wird, unterscheiden wir bewusst.': 'Wir überlegen, wie wir WIRKraft organisieren. Dabei zeigen wir klar: Das gibt es schon. Und das prüfen wir noch.',
    'Bestehende Struktur': 'Das gibt es schon',
    'besteht bereits': 'gibt es schon',
    'Der Verein wurde im Mai 2026 gegründet. Er bildet derzeit die organisatorische Basis für die Entwicklung und Unterstützung des Gesamtprojekts.': 'Seit Mai 2026 gibt es den Verein. Er kümmert sich darum, das Projekt zu entwickeln und zu unterstützen.',
    'Seine Aufgaben umfassen insbesondere den Aufbau der Gemeinschaft, die Weiterentwicklung des Konzepts sowie die Vernetzung und Gewinnung von Unterstützung.': 'Der Verein hilft, die Gemeinschaft aufzubauen. Er arbeitet an der Planung weiter. Er sucht Kontakte und Unterstützung.',
    'Satzung und Beitragsordnung:': 'Regeln des Vereins und Angaben zu Mitgliedsbeiträgen:',
    '[PDF-Dateien nach Freigabe verlinken]': '[Die geprüften Dateien fehlen noch.]',
    'Du kannst den Entwurf der Beitrittserklärung herunterladen und am Computer ausfüllen. Bitte sende das Formular noch nicht ein. Die freigegebene Fassung und weitere Unterlagen folgen.': 'Du kannst das Formular auf deinem Computer speichern und ausfüllen. Das Formular ist noch ein Entwurf. Bitte schicke es noch nicht ab. Das fertige Formular und weitere Unterlagen kommen später.',
    'Hier kannst du die Beitrittserklärung mit Datenschutzhinweisen herunterladen.': 'Hier kannst du das Formular herunterladen, um Mitglied zu werden. Im Formular steht auch, wie der Verein deine Daten schützt.',
    'Beitrittserklärung herunterladen (PDF)': 'Formular zum Mitglied-Werden herunterladen (PDF)',
    'Unsere Vision, Ausrichtung & Werte (PDF)': 'Unsere Ziele und was uns wichtig ist (PDF)',
    'Vereinssatzung (PDF)': 'Regeln des Vereins (PDF)',
    'Beitragsordnung (PDF)': 'Regeln für die Mitgliedsbeiträge (PDF)',
    'Beitrittserklärung herunterladen (PDF, Entwurf)': 'Formular zum Mitglied-Werden herunterladen (PDF, Entwurf)',
    'Die Beitrittserklärung steht als PDF-Entwurf zur Ansicht bereit. Bitte sende noch kein ausgefülltes Formular ein. Ein Online-Mitgliedsantrag ist geplant.': 'Du kannst den Entwurf vom Formular ansehen. Bitte schicke es noch nicht an uns. Ein Antrag direkt auf der Internet-Seite ist geplant.',
    'Beitrittserklärung:': 'Antrag, um Mitglied zu werden:',
    '[Beitrittsunterlagen bzw. Formular ergänzen]': '[Der Antrag fehlt noch.]',
    'Mitgliedschaft anfragen': 'Nach einer Mitgliedschaft fragen',
    'Mögliche künftige Struktur': 'Das könnte es später geben',
    'ist angedacht': 'ist eine Idee',
    'Genossenschaft': 'Genossenschaft',
    'Eine Genossenschaft ist als mögliche Organisations- und Beteiligungsform im Gespräch. Ob, wann und mit welchem konkreten Zweck sie gegründet wird, ist noch nicht entschieden.': 'Wir sprechen über eine Genossenschaft. Eine Genossenschaft gehört ihren Mitgliedern gemeinsam. So könnten Menschen am Projekt beteiligt sein. Noch steht nicht fest: Wird es eine Genossenschaft geben? Wann wird sie gegründet? Und welche Aufgaben hat sie?',
    'Auch weitere Rechtsformen können für bestimmte Aufgaben des Projekts sinnvoll werden. Die Website wird diese Strukturen erst dann als bestehend darstellen, wenn entsprechende Beschlüsse vorliegen.': 'Für manche Aufgaben könnten auch andere Arten von Organisationen sinnvoll sein. Wir schreiben erst, dass es sie gibt, wenn darüber entschieden wurde.',
    'Gemeinsam können wir mehr bewegen': 'Zusammen können wir mehr tun',
    'Lebensraum WIRKraft wächst durch Menschen, die unsere Vision teilen und etwas dazu beitragen möchten. Ob mit eigenen Ideen, tatkräftiger Unterstützung, Fachwissen oder finanziellen Mitteln – es gibt viele Möglichkeiten, gemeinsam etwas zu bewegen.': 'Lebensraum WIRKraft wächst, wenn Menschen mitmachen. Sie finden unsere Idee gut und möchten helfen. Du kannst zum Beispiel Ideen mitbringen, mitarbeiten oder dein Wissen teilen. Du kannst auch Geld spenden.',
    'Wir freuen uns über alle, die Lust haben, diesen Weg mit uns zu gehen.': 'Wir freuen uns über alle, die bei uns mitmachen möchten.',
    'Viele Wege, WIRKraft möglich zu machen.': 'Sie können auf viele Arten helfen.',
    'Ein neues Gemeinschaftsprojekt braucht Menschen, die Ideen teilen, Türen öffnen, Zeit schenken oder finanziell unterstützen.': 'Unser Projekt braucht Unterstützung. Menschen können Ideen teilen. Sie können Kontakte herstellen. Sie können Zeit schenken. Oder mit Geld helfen.',
    'So können Sie beitragen': 'So können Sie helfen',
    'Finanziell unterstützen': 'Mit Geld helfen',
    'Spenden helfen, die Entwicklung des Projekts zu ermöglichen. Konkrete Spendenwege und Kontodaten werden nach Freigabe ergänzt.': 'Spenden können dem Projekt helfen. Wie Sie spenden können, steht hier noch nicht. Diese Angaben werden erst nach einer Prüfung ergänzt.',
    '[Spendenkonto / Spendenanbieter ergänzen]': '[Die Angaben zum Spenden fehlen noch.]',
    'Wissen & Expertise': 'Wissen und Erfahrung teilen',
    'Erfahrungen in Bau und Planung, Finanzierung, Recht, Inklusion, Kommunikation oder Organisationsentwicklung sind wertvoll.': 'Sie können uns mit Ihrem Wissen helfen. Zum Beispiel über Bauen und Planen. Über Geld und rechtliche Fragen. Darüber, wie alle dazugehören können. Oder wie Menschen gut miteinander sprechen und zusammenarbeiten.',
    'Kontakte & Kooperationen': 'Kontakte und Zusammenarbeit',
    'Sie kennen geeignete Immobilien, mögliche Partner oder Förderwege? Auch Hinweise und Vernetzung können entscheidend sein.': 'Kennen Sie passende Gebäude oder Gelände? Kennen Sie Menschen oder Organisationen, die mitmachen könnten? Oder wissen Sie, wo das Projekt Geld zur Unterstützung bekommen kann? Ihre Hinweise und Kontakte können helfen.',
    'In Verbindung bleiben': 'In Kontakt bleiben',
    'Sie möchten sich einbringen?': 'Möchten Sie mitmachen?',
    'Ob als Unterstützerin, künftiges Mitglied, Kooperationspartner oder mit Interesse an einer möglichen finanziellen Beteiligung: Wir freuen uns über Ihre Nachricht.': 'Möchten Sie helfen? Möchten Sie Mitglied werden? Möchten Sie mit uns zusammenarbeiten? Oder sich vielleicht mit Geld am Projekt beteiligen? Wir freuen uns über Ihre Nachricht.',
    '[offizielle Projekt-E-Mail-Adresse nach Freigabe eintragen]': '[Die geprüfte E-Mail-Adresse des Projekts fehlt noch.]',
    'Der Prototyp versendet noch keine Nachrichten. Bitte vor dem öffentlichen Start einen datenschutzkonformen Kontaktweg ergänzen.': 'Diese Website ist ein Entwurf. Sie können hier noch keine Nachricht senden. Vor der Veröffentlichung muss geklärt werden, wie Sie Kontakt aufnehmen können. Ihre Daten müssen dabei geschützt sein.',
    'Was WIRKraft gerade bewegt.': 'Das passiert gerade bei WIRKraft.',
    'Ein möglicher Ort für Lebensraum WIRKraft': 'Ein Ort für Lebensraum WIRKraft?',
    'Aktuell setzen wir uns intensiver mit einer Immobilie auseinander, die Potenzial für die Verwirklichung unseres Projektes bietet.': 'Wir prüfen gerade einen Ort genauer. Vielleicht können wir unser Projekt dort verwirklichen.',
    'Um die Möglichkeiten und Voraussetzungen fundiert einschätzen zu können, benötigen wir ein fachliches Gutachten. Hierzu stehen wir derzeit mit Gutachtern im Austausch.': 'Wir möchten wissen: Was ist an diesem Ort möglich? Was brauchen wir dafür? Fachleute sollen das prüfen und einen Bericht schreiben. So einen Bericht nennt man Gutachten. Wir sprechen gerade mit Fachleuten darüber.',
    'Wenn Du uns auf diesem Weg begleiten und die nächsten Schritte auch finanziell unterstützen möchtest, freuen wir uns über eine Spende. Jeder Beitrag hilft uns dabei, unserer gemeinsamen Vision ein Stück näherzukommen.': 'Du kannst uns mit einer Spende helfen. Auch eine kleine Spende hilft uns. So können wir unsere gemeinsame Idee Schritt für Schritt umsetzen.',
    'Projekt unterstützen': 'Für das Projekt spenden',
    'Neuigkeiten, Entwicklungsschritte und künftig auch Termine finden hier ihren Platz.': 'Hier stehen Neuigkeiten über das Projekt. Später stehen hier auch Termine.',
    'Projektstand · Arbeitsfassung': 'Stand des Projekts · Entwurf',
    'Der nächste Schritt: Strukturen und Standort prüfen.': 'Als Nächstes: Organisation und möglichen Ort prüfen.',
    'Nach der Vereinsgründung 2026 geht die Arbeit am Gesamtprojekt weiter. Die zukünftige Organisationsstruktur wird diskutiert. Nach Rückmeldung aus dem Kernteam wird zudem eine mögliche Immobilie auf ihre Eignung geprüft.': 'Seit 2026 gibt es den Verein. Die Arbeit am Projekt geht weiter. Wir überlegen, wie wir das Projekt künftig organisieren. Die Gruppe, die das Projekt plant, sagt: Wir prüfen auch ein mögliches Gebäude oder Gelände. Wir schauen, ob es zum Projekt passt.',
    'Diese Meldung basiert auf dem bisherigen Projektstand und dem aktuellen Kernteam-Feedback; Details und Veröffentlichungsdatum bitte vor Freigabe bestätigen.': 'Diese Nachricht ist ein Entwurf. Sie beruht auf den bisherigen Angaben zum Projekt und den Angaben aus der Gruppe. Die Einzelheiten und das Datum müssen noch bestätigt werden.',
    '[Nächste öffentliche Termine und Veranstaltungsdetails ergänzen]': '[Öffentliche Termine und Angaben zu Veranstaltungen fehlen noch.]',
    'Eine zugängliche Website ist uns wichtig.': 'Alle sollen diese Website gut nutzen können.',
    'Dieser Prototyp wurde mit Blick auf gute Lesbarkeit, Tastaturbedienung und verständliche Navigation gestaltet.': 'Diese Website ist ein Entwurf. Die Texte sollen gut lesbar sein. Sie sollen die Website mit der Tastatur bedienen können. Und Sie sollen sich gut auf der Website zurechtfinden.',
    'Vor der Veröffentlichung sind unter anderem Tests mit Screenreader und Nutzerinnen und Nutzern mit unterschiedlichen Hilfsmitteln sowie die Prüfung der endgültigen Inhalte und Bilder vorgesehen.': 'Vor der Veröffentlichung wollen wir die Website weiter prüfen. Auch Menschen, die Hilfsmittel nutzen, sollen sie testen. Zum Beispiel mit einem Vorleseprogramm. Auch die fertigen Texte und Bilder müssen geprüft werden.',
    '[Kontakt für Hinweise auf Barrieren ergänzen]': '[Eine Kontaktmöglichkeit für Probleme mit der Website fehlt noch.]',
    'Datenschutzhinweise': 'Hinweise zum Schutz Ihrer Daten',
    'Diese Website ist eine lokale Entwurfsfassung und verarbeitet derzeit keine Formulardaten.': 'Diese Website ist ein örtlich gespeicherter Entwurf. Sie können hier keine Daten über ein Formular senden.',
    'Vor dem öffentlichen Start': 'Vor der Veröffentlichung',
    'Nach der Entscheidung über Hosting, Kontaktwege und weitere Dienste müssen die Datenschutzhinweise für den tatsächlichen Betrieb erstellt und geprüft werden.': 'Zuerst muss feststehen: Wo wird die Website im Internet gespeichert? Wie können Sie Kontakt aufnehmen? Welche weiteren Dienste werden genutzt? Danach müssen die passenden Hinweise zum Datenschutz geschrieben und geprüft werden.',
    '[rechtlich geprüfte Datenschutzerklärung ergänzen]': '[Die rechtlich geprüften Angaben zum Datenschutz fehlen noch.]',
    'Vorläufige Angaben – nicht zur öffentlichen Veröffentlichung freigegeben.': 'Diese Angaben sind noch nicht fertig. Sie sind noch nicht für die Veröffentlichung freigegeben.',
    'Verantwortliche Organisation': 'Diese Organisation ist verantwortlich',
    '[ladungsfähige Anschrift, Vorstand, Vereinsregister, Registernummer, E-Mail]': '[Diese Angaben fehlen noch: die vollständige Adresse, die Namen des Vorstands, das zuständige Vereinsregister, die Registernummer und die E-Mail-Adresse.]',
    'Das vollständige Impressum muss vor dem Livegang rechtlich geprüft werden.': 'Im Impressum steht, wer für die Website verantwortlich ist. Vor der Veröffentlichung muss geprüft werden, ob alle Angaben rechtlich richtig und vollständig sind.',
    'Informationen in einfacher Sprache – Entwurf': 'Informationen in Leichter Sprache – Entwurf',
    'Dieser Text ist noch nicht von einer Prüfgruppe für Leichte Sprache geprüft.': 'Eine Prüfgruppe für Leichte Sprache hat diesen Text noch nicht geprüft.',
    'Prototyp einer neuen Website – Inhalte, Bilder und Zahlen sind noch nicht freigegeben. Stand: November 2026.': 'Diese Website ist ein Entwurf. Texte, Bilder und Zahlen müssen noch geprüft werden. Stand: November 2026.',
    'Ein entstehender Lebensraum im Brandenburger Umland von Berlin, in dem sehr unterschiedliche Menschen selbstverständlich zusammenleben.': 'Wir planen einen Ort in Brandenburg in der Nähe von Berlin. Dort sollen unterschiedliche Menschen zusammenleben.',
    'Kontaktmöglichkeiten (in Vorbereitung)': 'Kontakt (Angaben fehlen noch)',
    'Aktuelles & Termine': 'Neuigkeiten und Termine',
    'Konzeptvisualisierung': 'Gezeichnete Idee',
    'Ideenbild – kein tatsächlicher Standort oder Bauentwurf.': 'Das Bild zeigt eine Idee. Es zeigt keinen echten Ort und keinen Bauplan.',
    'Konzeptvisualisierung – keine bestehende WIRKraft-Gemeinschaft.': 'Das Bild zeigt eine Idee. Es zeigt keine bestehende WIRKraft-Gemeinschaft.',
    'Symbolische Darstellung der Projektarbeit.': 'Das Bild zeigt eine Idee für die Arbeit am Projekt.',
    'Konzeptvisualisierung der Projektidee.': 'Das Bild zeigt eine Idee für das Projekt.',
    'Ideenbild – keine Darstellung der geprüften Immobilie.': 'Das Bild zeigt eine Idee. Es zeigt nicht das Gebäude oder Gelände, das wir prüfen.',
    'Konzeptvisualisierung – kein Foto der Kerngruppe.': 'Das Bild zeigt eine Idee. Es ist kein Foto von der Gruppe, die das Projekt plant.',
    'Symbolische Darstellung der Vereins- und Projektarbeit.': 'Das Bild zeigt eine Idee für die Arbeit im Verein und am Projekt.',
    'Konzeptvisualisierung – keine bestehende Genossenschaft.': 'Das Bild zeigt eine Idee. Es zeigt keine bestehende Genossenschaft.',
    'Konzeptvisualisierung – keine reale Veranstaltung.': 'Das Bild zeigt eine Idee. Es zeigt keine echte Veranstaltung.'
  };
  function normal(text) { return text.replace(/\s+/g, ' ').trim(); }
  var original = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style, noscript, .sprachleiste, [data-datenschutz-sprache]')) continue;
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
    original.forEach(function (item) { item.node.nodeValue = modus === 'leicht' ? item.leicht : item.text; });
    datenschutzFassungen.forEach(function (fassung) {
      fassung.hidden = fassung.dataset.datenschutzSprache !== modus;
    });
    document.documentElement.dataset.sprache = modus;
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.sprache === modus)); });
    var aktiv = auswahl && auswahl.querySelector('.sprachauswahl-aktiv');
    if (aktiv) aktiv.textContent = modus === 'leicht' ? 'Leichte Sprache' : 'Standardsprache';
    status.textContent = modus === 'leicht' ? 'Leichte Sprache: Entwurf. Noch nicht von einer Prüfgruppe geprüft. Viele Texte gibt es noch nicht in Leichter Sprache.' : '';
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
