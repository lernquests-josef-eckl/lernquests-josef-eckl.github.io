// Hör mal nach! und Erklärvideos. Text: Josef Eckl, Stimmen: KI (ElevenLabs)
window.POD={
"10": {
"1": {
"titel": "Doppelt gespeichert, doppelt sicher?",
"he": [
3
],
"auftrag": "Achte darauf, was beim Ändern doppelter Daten schiefgehen kann.",
"dialog": [
[
"T",
"Ich speichere Adressen immer in mehreren Listen. Doppelt hält besser!"
],
[
"R",
"Bei Klebeband vielleicht. Bei Daten wird es schnell gefährlich."
],
[
"T",
"Warum? Wenn eine Liste weg ist, habe ich noch die andere."
],
[
"R",
"Du denkst an eine Sicherungskopie. Die ist sinnvoll. Ich meine etwas anderes."
],
[
"T",
"Dann bin ich gespannt."
],
[
"R",
"Du verschiebst ein Treffen von fünf auf sechs Uhr. Du hast es aber in drei Gruppen geschrieben."
],
[
"T",
"Und eine Gruppe vergesse ich garantiert. Das ist mir schon passiert."
],
[
"R",
"Jetzt stell dir das mit tausend Kunden vor."
],
[
"T",
"Frage an alle: Was passiert, wenn man beim Ändern eine Stelle vergisst? Was meinst du?"
],
[
"R",
"Dann stehen verschiedene Angaben da. Niemand weiß, welche stimmt. Die Daten sind falsch."
],
[
"T",
"Hat dieses doppelte Speichern einen Namen?"
],
[
"R",
"Ja, es heißt Redundanz. Die Lösung: Man verteilt die Daten auf mehrere Tabellen."
],
[
"T",
"Dann steht jede Adresse nur noch einmal da?"
],
[
"R",
"Genau. Du änderst eine Stelle und alles stimmt wieder."
],
[
"T",
"Mein Merksatz: Speichere jede Angabe nur an einer Stelle. Dann kann beim Ändern keine zweite vergessen werden."
]
],
"fragen": [
[
"Was bedeutet Redundanz?",
[
"Dieselbe Angabe ist mehrfach gespeichert.",
"Die Daten sind besonders sicher.",
"Eine Tabelle ist leer."
]
],
[
"Was ist das Problem beim Ändern?",
[
"Man vergisst leicht eine Stelle.",
"Man darf Daten nie ändern.",
"Die Liste wird automatisch gelöscht."
]
],
[
"Wie löst eine Datenbank das Problem?",
[
"Sie verteilt die Daten auf mehrere Tabellen.",
"Sie speichert alles dreimal.",
"Sie verbietet neue Adressen."
]
]
],
"min": "1:19 min"
},
"2": {
"titel": "Montag und Dienstag: Wo ist der Kurs?",
"he": [
7
],
"auftrag": "Finde heraus, warum die Datenbank erst nichts findet.",
"dialog": [
[
"T",
"Die Datenbank ist kaputt! Ich suche Kurse am Montag und am Dienstag. Ergebnis: nichts."
],
[
"R",
"Lass mich raten: Hast du zwischen die beiden Tage das Wort AND geschrieben?"
],
[
"T",
"Klar. AND heißt doch und."
],
[
"R",
"Dann ist die Datenbank gesund. Sie nimmt dich nur sehr wörtlich."
],
[
"T",
"Wie meine kleine Schwester."
],
[
"R",
"Stell dir einen Türsteher vor. Er prüft jeden Kurs einzeln und lässt nur passende hinein."
],
[
"T",
"Gut. Zuerst kommt der Kurs Klettern. Der ist am Montag."
],
[
"R",
"Der Türsteher fragt: Bist du am Montag und zugleich am Dienstag?"
],
[
"T",
"Jetzt überlegen alle: Welcher Kurs darf hinein? Was meinst du?"
],
[
"R",
"Keiner. In der Spalte steht für jeden Kurs nur ein Tag. Beides zusammen kann nie stimmen."
],
[
"T",
"Oh! Und wie sage ich es richtig?"
],
[
"R",
"Mit OR, also oder. Dann reicht es, wenn eine der beiden Bedingungen stimmt."
],
[
"T",
"Aber wann brauche ich dann AND?"
],
[
"R",
"Wenn beides für dieselbe Zeile gelten muss. Zum Beispiel: am Freitag und billiger als zehn Euro."
],
[
"T",
"Mein Merksatz: Bei AND muss beides in einer Zeile stimmen. Bei OR reicht eines von beiden."
]
],
"fragen": [
[
"Warum findet Toni zuerst keinen Kurs?",
[
"Kein Kurs hat zwei Tage zugleich.",
"Die Datenbank ist kaputt.",
"Es gibt keine Kurse am Montag."
]
],
[
"Welches Wort hilft bei Montag und Dienstag?",
[
"OR",
"AND",
"FROM"
]
],
[
"Wann passt AND?",
[
"wenn beide Bedingungen in einer Zeile stimmen müssen",
"wenn eine Bedingung genügt",
"wenn man alle Zeilen sehen will"
]
]
],
"min": "1:24 min"
},
"f5": {
"film": 1,
"titel": "Wie verbindet ein Fremdschlüssel zwei Tabellen?",
"he": [
5
],
"auftrag": "Verfolge die Nummern: Zu welcher Tabelle führt jeder Fremdschlüssel?",
"fragen": [
[
"Worauf zeigt ein Fremdschlüssel?",
[
"auf den Primärschlüssel einer anderen Tabelle",
"auf die erste Zeile der eigenen Tabelle",
"auf den Namen der Datenbank"
]
],
[
"Wofür braucht man eine Zwischentabelle?",
[
"für eine Beziehung n : m",
"für eine Beziehung 1 : 1",
"für jede Sortierung"
]
]
],
"min": "0:59 min"
},
"f9": {
"film": 1,
"titel": "Wie verknüpft JOIN zwei Tabellen?",
"he": [
9
],
"auftrag": "Achte darauf, welche Nummern zusammenpassen und wann eine Ergebniszeile entsteht.",
"fragen": [
[
"Was steht hinter ON?",
[
"Fremdschlüssel = Primärschlüssel",
"nur der Vorname",
"die Zahl der Zeilen"
]
],
[
"Warum steht Lena zweimal im Ergebnis?",
[
"Sie hat zwei Kurse gebucht.",
"Die Datenbank hat einen Fehler.",
"Es gibt zwei Mitglieder mit der Nummer 1."
]
]
],
"min": "0:59 min"
}
},
"5": {
"1": {
"titel": "Wo ist mein Foto geblieben?",
"he": [
3
],
"auftrag": "Finde den Unterschied zwischen Verschieben und Kopieren.",
"dialog": [
[
"T",
"Hilfe, Rocco! Mein Foto ist verschwunden! Gestern lag es noch im Ordner Bilder."
],
[
"R",
"Ganz ruhig. Was hast du denn damit gemacht?"
],
[
"T",
"Ich habe es in den Ordner Urlaub verschoben. Jetzt liegt es nicht mehr bei den Bildern."
],
[
"R",
"Dann ist alles in Ordnung! Beim Verschieben zieht die Datei um."
],
[
"T",
"Ich dachte, sie bleibt trotzdem am alten Platz."
],
[
"R",
"Denk an deine Lieblingsjacke. Du nimmst sie vom Haken und legst sie in den Koffer."
],
[
"T",
"Dann hängt sie nicht mehr am Haken. Logisch!"
],
[
"R",
"Kopieren ist anders. Da bekommst du eine zweite Jacke dazu. Eine hängt, eine liegt im Koffer."
],
[
"T",
"Das wünsche ich mir auch für Pizza! Jetzt eine Frage an euch."
],
[
"R",
"Oh ja, lass hören!"
],
[
"T",
"Ich verschiebe ein Foto. Danach kopiere ich es einmal. Wie oft gibt es das Foto? Was meinst du?"
],
[
"R",
"Zweimal! Das Verschieben ändert die Zahl nicht. Erst das Kopieren macht aus eins zwei."
],
[
"T",
"Und wenn ich ein Foto gar nicht mehr finde?"
],
[
"R",
"Dann hilft die Suche mit der Lupe. Tippe den Namen ein."
],
[
"T",
"Ich merke mir: Verschieben heißt umziehen. Kopieren heißt verdoppeln."
]
],
"fragen": [
[
"Was passiert beim Verschieben?",
[
"Die Datei zieht um.",
"Die Datei gibt es zweimal.",
"Die Datei wird gelöscht."
]
],
[
"Tonis Foto wird verschoben und einmal kopiert. Wie oft gibt es das Foto?",
[
"zweimal",
"einmal",
"dreimal"
]
],
[
"Was hilft, wenn du eine Datei nicht findest?",
[
"die Suche mit der Lupe",
"die Datei noch einmal kopieren",
"einen neuen Ordner anlegen"
]
]
],
"min": "1:17 min"
},
"2": {
"titel": "Stimmt alles, was im Internet steht?",
"he": [
7
],
"auftrag": "Merke dir, wie du eine Webseite prüfen kannst.",
"dialog": [
[
"T",
"Rocco, ich weiß etwas Neues! Igel lieben Milch. Das steht im Internet, also stimmt es."
],
[
"R",
"Vorsicht! Im Internet kann fast jeder etwas schreiben. Auch falsche Sachen."
],
[
"T",
"Aber die Seite sieht richtig schön aus. Mit bunten Bildern!"
],
[
"R",
"Schön heißt nicht richtig. Stell dir den Pausenhof vor. Einer ruft: Morgen ist schulfrei!"
],
[
"T",
"Da würde ich jubeln! Und dann lieber noch jemanden fragen."
],
[
"R",
"Genau so machst du es im Internet. Frag zuerst: Wer hat das geschrieben? Und wann?"
],
[
"T",
"Einen Namen finde ich nicht. Aber unten steht: Jetzt Igelmilch kaufen!"
],
[
"R",
"Aha! Dann frag auch: Warum gibt es diese Seite?"
],
[
"T",
"Das fragen wir gleich euch. Warum gibt es die Seite wohl? Was meinst du?"
],
[
"R",
"Sie will etwas verkaufen! Darum schreibt sie, dass Igel Milch lieben."
],
[
"T",
"Wie gemein! Und was stimmt jetzt wirklich?"
],
[
"R",
"Schau auf einer zweiten Seite nach. Eine Tierärztin schreibt: Von Milch werden Igel krank."
],
[
"T",
"Gut, dass ich gefragt habe. Der Igel sagt bestimmt Danke!"
],
[
"R",
"Und mit der zweiten Quelle bist du viel sicherer."
],
[
"T",
"Ich merke mir: Nicht alles glauben. Immer mit einer zweiten Quelle vergleichen!"
]
],
"fragen": [
[
"Warum schreibt die erste Seite, dass Igel Milch lieben?",
[
"Sie will Igelmilch verkaufen.",
"Eine Tierärztin hat es geprüft.",
"Sie will Igel schützen."
]
],
[
"Was hilft am besten beim Prüfen?",
[
"eine zweite Quelle",
"schöne Bilder",
"eine große Schrift"
]
],
[
"Was macht Milch mit Igeln?",
[
"Sie macht Igel krank.",
"Sie macht Igel stark.",
"Sie macht Igel müde."
]
]
],
"min": "1:25 min"
},
"3": {
"titel": "Denkt ein Roboter mit?",
"he": [
8
],
"auftrag": "Achte darauf: Warum macht der Roboter Unsinn?",
"dialog": [
[
"T",
"Rocco, mein Roboter ist kaputt! Er sollte sich anziehen. Jetzt trägt er die Socken über den Schuhen."
],
[
"R",
"Das klingt schick! Was hast du ihm denn gesagt?"
],
[
"T",
"Zieh die Schuhe an. Zieh die Socken an. Er weiß doch, was ich meine!"
],
[
"R",
"Nein, das weiß er nicht. Ein Roboter denkt nicht mit. Er macht genau, was du sagst."
],
[
"T",
"Dann ist er gar nicht kaputt?"
],
[
"R",
"Nein. Nur deine Reihenfolge war falsch. Es ist wie bei einem Kochrezept."
],
[
"T",
"Stimmt. Erst backen und dann rühren, das wird kein Kuchen."
],
[
"R",
"Und jeder Schritt muss genau sein. Sonst versteht ihn jeder anders."
],
[
"T",
"Dazu eine Frage an euch. Ich sage: Geh ein bisschen vor. Ist das ein guter Befehl? Was meinst du?"
],
[
"R",
"Nein, denn niemand weiß, wie weit das ist. Besser ist: Geh drei Schritte vor."
],
[
"T",
"Das ist genau. Gibt es noch etwas Wichtiges?"
],
[
"R",
"Ja, ein Ende. Sonst weiß er nicht, wann er fertig ist."
],
[
"T",
"Und dann zieht er bis heute Abend Socken an!"
],
[
"R",
"Genaue Schritte, richtige Reihenfolge und ein Ende: Das ist ein guter Algorithmus."
],
[
"T",
"Ich merke mir: Der Roboter denkt nicht mit. Ich muss genau sein!"
]
],
"fragen": [
[
"Warum trägt der Roboter die Socken über den Schuhen?",
[
"Die Reihenfolge der Befehle war falsch.",
"Der Roboter ist kaputt.",
"Der Roboter wollte lustig sein."
]
],
[
"Welcher Befehl ist genau?",
[
"Geh drei Schritte vor.",
"Geh ein bisschen vor.",
"Geh ungefähr zur Tür."
]
],
[
"Was braucht ein guter Algorithmus noch?",
[
"ein Ende",
"einen Namen",
"viele Bilder"
]
]
],
"min": "1:22 min"
},
"f10": {
"film": 1,
"titel": "Wie macht eine Wiederholung ein Skript kurz?",
"he": [
10
],
"auftrag": "Zähle mit: Wie oft laufen die Blöcke im Bauch?",
"fragen": [
[
"Was sagt die Zahl im Block Wiederholung?",
[
"wie oft die Blöcke im Bauch laufen",
"wie weit Tiko geht",
"wie viele Blöcke im Bauch sind"
]
],
[
"Welche Zahl brauchst du für ein Dreieck?",
[
"3",
"4",
"8"
]
]
],
"min": "0:47 min"
}
},
"6": {
"1": {
"titel": "Darf ich jedes Bild aus dem Netz nehmen?",
"he": [
3
],
"auftrag": "Hör zu: Was musst du bei einem fremden Bild beachten?",
"dialog": [
[
"T",
"Rocco, ich brauche ein Fuchsbild für mein Referat. Ich nehme einfach eins aus dem Netz."
],
[
"R",
"Moment! Wem gehört das Bild denn?"
],
[
"T",
"Na, allen. Es steht doch im Internet!"
],
[
"R",
"Das glauben viele. Stell dir ein Fahrrad auf dem Gehweg vor. Gehört das auch allen?"
],
[
"T",
"Nein. Das hat ja jemand nur dort abgestellt."
],
[
"R",
"Genau so ist es mit Bildern. Wer es gemacht hat, ist der Urheber."
],
[
"T",
"Also muss ich ihn um Erlaubnis fragen?"
],
[
"R",
"Ja. Oder er hat es schon mit Regeln erlaubt. Das heißt Creative Commons."
],
[
"T",
"Jetzt eine Frage an dich. Beim Fuchsbild stehen die Buchstaben B und Y. Was muss ich dann tun? Was meinst du?"
],
[
"R",
"Du musst den Namen nennen. Dann darfst du das Bild benutzen."
],
[
"T",
"Das ist ja leicht! Reicht der Name allein?"
],
[
"R",
"Noch nicht ganz. Zur Quellenangabe gehören vier Teile: Titel, Name, Regel und Adresse."
],
[
"T",
"Und wenn ich den Fuchs einfach selbst male?"
],
[
"R",
"Dann bist du selbst der Urheber. Und der Fuchs darf aussehen wie eine Kartoffel."
],
[
"T",
"Mein Merksatz: Im Netz heißt nicht frei für alle. Ich prüfe die Regel und nenne die Quelle."
]
],
"fragen": [
[
"Wem gehört ein Foto im Netz?",
[
"dem Urheber",
"allen im Internet",
"der Suchmaschine"
]
],
[
"Was musst du bei den Buchstaben B und Y tun?",
[
"den Namen nennen",
"das Bild bunt färben",
"Geld bezahlen"
]
],
[
"Welche vier Teile hat die Quellenangabe?",
[
"Titel, Name, Regel, Adresse",
"Name, Farbe, Größe, Datum",
"Titel, Preis, Name, Ort"
]
]
],
"min": "1:23 min"
},
"2": {
"titel": "Ist dein Passwort leicht zu erraten?",
"he": [
7
],
"auftrag": "Hör zu: Wie baut man aus einem Satz ein sicheres Passwort?",
"dialog": [
[
"T",
"Rocco, mein neues Passwort ist super. Mein Name und mein Geburtsjahr!"
],
[
"R",
"Oh nein. Das errät man in einer Minute."
],
[
"T",
"Aber es hat doch Buchstaben und Ziffern!"
],
[
"R",
"Das reicht nicht. Deinen Namen kennt jeder. Das ist wie ein Schlüssel unter der Fußmatte."
],
[
"T",
"Da schaut wirklich jeder zuerst nach. Was ist denn besser?"
],
[
"R",
"Mindestens zwölf Zeichen. Große und kleine Buchstaben, Ziffern und Sonderzeichen. Und kein normales Wort."
],
[
"T",
"Zwölf? Das merke ich mir nie!"
],
[
"R",
"Doch, mit einem Merksatz. Nimm von jedem Wort den ersten Buchstaben."
],
[
"T",
"Jetzt eine Frage an dich. Der Satz beginnt so: Mein Hund Bello frisst. Welche vier Buchstaben kommen ins Passwort? Was meinst du?"
],
[
"R",
"Großes M, großes H, großes B und kleines f. Ziffern und Satzzeichen nimmst du auch mit."
],
[
"T",
"Das sieht aus, als wäre Bello über die Tastatur gelaufen!"
],
[
"R",
"Genau das ist gut. Keiner errät es, aber du kennst den Satz."
],
[
"T",
"Und das nehme ich dann für alle meine Konten?"
],
[
"R",
"Nein. Jedes Konto bekommt sein eigenes. Und es bleibt geheim."
],
[
"T",
"Mein Merksatz: Kein Name, kein Geburtstag. Ein langer Satz macht mein Passwort stark."
]
],
"fragen": [
[
"Warum ist der eigene Name ein schlechtes Passwort?",
[
"Man kann ihn leicht erraten.",
"Er hat zu viele Zeichen.",
"Man vergisst ihn schnell."
]
],
[
"Wie viele Zeichen soll ein Passwort mindestens haben?",
[
"zwölf",
"vier",
"acht"
]
],
[
"Was nimmst du beim Merksatz von jedem Wort?",
[
"den ersten Buchstaben",
"den letzten Buchstaben",
"das ganze Wort"
]
]
],
"min": "1:28 min"
},
"3": {
"titel": "Woher weiß die Schleife, wann Schluss ist?",
"he": [
11
],
"auftrag": "Hör zu: Bei welcher Antwort hört die Schleife auf?",
"dialog": [
[
"T",
"Rocco, meine Figur soll zum Rand laufen. Wie viele Schritte sind das?"
],
[
"R",
"Das musst du gar nicht wissen. Nimm eine Schleife."
],
[
"T",
"Aber ohne Zahl läuft sie doch ewig weiter!"
],
[
"R",
"Das denken viele. Wie rührst du deinen Kakao um?"
],
[
"T",
"Ich rühre, bis das Pulver weg ist."
],
[
"R",
"Zählst du vorher, wie oft du rührst?"
],
[
"T",
"Nein. Ich gucke immer wieder in die Tasse. Und nasche ein bisschen."
],
[
"R",
"Genau das macht die Schleife auch. In jeder Runde prüft sie eine Bedingung."
],
[
"T",
"Jetzt bist du dran! Die Bedingung heißt: Rand berührt? Die Antwort ist nein. Hört die Figur auf? Was meinst du?"
],
[
"R",
"Nein, sie geht weiter. Bei nein kommt noch eine Runde. Erst bei ja ist Schluss."
],
[
"T",
"Ach so! Ich dachte, nein heißt Stopp."
],
[
"R",
"Das verwechselt man leicht. Denk an das kleine Wort bis. Die Schleife wiederholt alles, bis die Antwort ja heißt."
],
[
"T",
"Und wenn ich in der Schleife das Gehen vergesse?"
],
[
"R",
"Dann kommt die Figur nie zum Rand. Sie bleibt stehen und die Schleife hört nie auf."
],
[
"T",
"Wie Kakao ohne Löffel! Mein Merksatz: Bei nein noch eine Runde. Bei ja ist Schluss."
]
],
"fragen": [
[
"Die Antwort auf die Bedingung ist nein. Was passiert?",
[
"Es kommt noch eine Runde.",
"Die Schleife ist zu Ende.",
"Das Programm beginnt ganz von vorn."
]
],
[
"Wann nimmst du eine Schleife mit bis?",
[
"wenn ich die Anzahl vorher nicht weiß",
"wenn etwas genau einmal passiert",
"wenn nichts passieren soll"
]
],
[
"Das Gehen fehlt in der Schleife. Was passiert?",
[
"Sie hört nie auf.",
"Sie ist sofort zu Ende.",
"Die Figur geht schneller."
]
]
],
"min": "1:22 min"
},
"f5": {
"film": 1,
"titel": "Wie verschlüsselt die Cäsar-Scheibe ein Wort?",
"he": [
5
],
"auftrag": "Achte auf die Ringe: Wo suchst du den Buchstaben, wo liest du ihn ab?",
"fragen": [
[
"Wie verschlüsselst du mit der Cäsar-Scheibe?",
[
"außen suchen, innen ablesen",
"innen suchen, außen ablesen",
"nur außen ablesen"
]
],
[
"Der Schlüssel ist 3. Was wird aus A?",
[
"D",
"C",
"X"
]
]
],
"min": "0:53 min"
},
"f10": {
"film": 1,
"titel": "Wie kann sich ein Programm entscheiden?",
"he": [
10
],
"auftrag": "Verfolge die Wege: Was passiert bei ja, was bei nein?",
"fragen": [
[
"Was ist eine Bedingung?",
[
"eine Frage mit der Antwort ja oder nein",
"ein Befehl an den Computer",
"das Ende vom Programm"
]
],
[
"Was passiert bei einer zweiseitigen Alternative, wenn die Antwort nein heißt?",
[
"Es passiert etwas anderes.",
"Es passiert nichts.",
"Das Programm stürzt ab."
]
]
],
"min": "0:54 min"
}
},
"7": {
"1": {
"titel": "Zeigt mir meine App alles Wichtige?",
"he": [
4
],
"auftrag": "Höre zu und finde heraus, was der Kellner mit der App zu tun hat.",
"dialog": [
[
"T",
"Rocco, alle reden von einer Sturmwarnung. In meiner App stand nichts davon!"
],
[
"R",
"Das ist seltsam. Was zeigt dir deine App denn so den ganzen Tag?"
],
[
"T",
"Fußball. Danach Fußball. Und dann noch das Wichtigste: Fußball!"
],
[
"R",
"Aha. Zeigt sie dir wirklich alles Wichtige? Oder nur, was du magst?"
],
[
"T",
"Ist das denn nicht dasselbe?"
],
[
"R",
"Nein. Stell dir einen Kellner im Gasthaus vor. Du bestellst bei ihm dreimal Pommes."
],
[
"T",
"Lecker! Das würde ich sofort machen. Wo ist das Problem?"
],
[
"R",
"Beim vierten Mal bringt er nur noch Pommes. Die Speisekarte zeigt er kaum noch."
],
[
"T",
"Was hat das mit meiner App zu tun? Was meinst du?"
],
[
"R",
"Die App macht es wie der Kellner. Sie merkt sich, was du magst. Davon zeigt sie dir immer mehr."
],
[
"T",
"Und der Rest der Speisekarte verschwindet einfach!"
],
[
"R",
"Du siehst ihn kaum noch. Das nennt man Filterblase."
],
[
"T",
"Oh nein! Und wie komme ich aus der Blase wieder heraus?"
],
[
"R",
"Such selbst nach neuen Themen. Und vergleiche immer mehrere Quellen miteinander."
],
[
"T",
"Ich merke mir: Meine App zeigt mir, was ich mag. Das ist nicht alles."
]
],
"fragen": [
[
"Warum sah Toni die Sturmwarnung nicht?",
[
"Die App zeigt vor allem, was Toni mag.",
"Die Warnung war geheim.",
"Toni hatte kein Internet."
]
],
[
"Wie heißt das Fachwort dafür?",
[
"Filterblase",
"Speisekarte",
"Sturmwarnung"
]
],
[
"Was hilft dagegen?",
[
"selbst nach neuen Themen suchen",
"noch mehr Fußball anschauen",
"nur eine einzige Quelle nutzen"
]
]
],
"min": "1:18 min"
},
"2": {
"titel": "Warum wird das Logo auf dem Bus unscharf?",
"he": [
6
],
"auftrag": "Höre zu und finde heraus, was mit den Fliesen beim Vergrößern passiert.",
"dialog": [
[
"T",
"Rocco, unser Vereinslogo klebt jetzt auf einem Bus! Aber es sieht schlimm aus."
],
[
"R",
"Lass mich raten: Am Rand sind lauter kleine Stufen zu sehen?"
],
[
"T",
"Genau! Am Handy war es scharf. Bestimmt ist der Drucker kaputt."
],
[
"R",
"Der Drucker kann nichts dafür. Euer Logo besteht aus Pixeln."
],
[
"T",
"Also aus vielen winzigen Bildpunkten, Reihe für Reihe?"
],
[
"R",
"Ja. Das ist wie ein Bild aus bunten Fliesen an der Wand."
],
[
"T",
"Und beim Vergrößern? Kommen da neue Fliesen dazu? Was meinst du?"
],
[
"R",
"Nein. Es bleiben gleich viele. Aber jede einzelne Fliese wird größer."
],
[
"T",
"Darum sehe ich plötzlich die Kästchen. Unser Adler sieht aus wie ein Toaster!"
],
[
"R",
"Für den Bus braucht ihr eine Vektorgrafik. Sie besteht aus Formen und Zahlen."
],
[
"T",
"Und die wird beim Vergrößern nicht unscharf?"
],
[
"R",
"Nein. Sie bleibt immer scharf, egal wie groß ihr sie macht."
],
[
"T",
"Super! Dann nehme ich das auch für meine Urlaubsfotos."
],
[
"R",
"Lieber nicht. Für Fotos passt die Rastergrafik mit ihren Pixeln."
],
[
"T",
"Ich merke mir: Eine Rastergrafik wird groß unscharf. Eine Vektorgrafik bleibt scharf."
]
],
"fragen": [
[
"Was passiert mit den Pixeln beim Vergrößern?",
[
"Es bleiben gleich viele, aber sie werden größer.",
"Es kommen viele neue Pixel dazu.",
"Die Pixel verwandeln sich in Formen."
]
],
[
"Was passt für ein Logo auf einem Bus?",
[
"eine Vektorgrafik",
"eine Rastergrafik",
"ein Foto vom Logo"
]
],
[
"Wofür ist eine Rastergrafik gut?",
[
"für Urlaubsfotos",
"für riesige Logos",
"für Bilder ohne Pixel"
]
]
],
"min": "1:22 min"
},
"3": {
"titel": "Warum bleibt mein Spiel bei einem Punkt?",
"he": [
12
],
"auftrag": "Höre zu und achte auf den Unterschied: setze und ändere.",
"dialog": [
[
"T",
"Rocco, mein Spiel ist kaputt! Ich fange zehn Sterne und habe einen Punkt."
],
[
"R",
"Nur einen? Das ist wenig. Welchen Block benutzt du beim Fangen?"
],
[
"T",
"Setze Punkte auf eins. Ich bekomme ja auch einen Punkt."
],
[
"R",
"Da steckt der Fehler. Denk an einen Becher mit einem Zettel darin."
],
[
"T",
"Und auf dem Zettel im Becher steht mein Punktestand?"
],
[
"R",
"Genau. Der Becher ist die Variable. Er heißt Punkte. Darin liegt immer nur ein Zettel."
],
[
"T",
"Was macht der Block setze mit dem alten Zettel? Was meinst du?"
],
[
"R",
"Er wirft ihn weg. Dann legt er einen neuen Zettel hinein."
],
[
"T",
"Also steht da jedes Mal wieder eine Eins. Mein armer Daumen!"
],
[
"R",
"Du brauchst den Block ändere. Er rechnet zum alten Wert etwas dazu."
],
[
"T",
"Ich nehme also: Ändere Punkte um eins. Dann wird aus sieben eine Acht?"
],
[
"R",
"Richtig. Und beim nächsten Stern wird daraus eine Neun."
],
[
"T",
"Wofür brauche ich dann überhaupt setze?"
],
[
"R",
"Für den Start. Da setzt du die Punkte auf null. Sonst zählt der alte Stand weiter."
],
[
"T",
"Ich merke mir: Setze ersetzt den alten Wert. Ändere rechnet dazu."
]
],
"fragen": [
[
"Was macht der Block setze?",
[
"Er ersetzt den alten Wert.",
"Er zählt immer eins dazu.",
"Er löscht die ganze Variable."
]
],
[
"Welcher Block gehört zum Fangen eines Sterns?",
[
"ändere Punkte um eins",
"setze Punkte auf eins",
"setze Punkte auf null"
]
],
[
"Wofür ist setze am Anfang gut?",
[
"Das Spiel beginnt mit null Punkten.",
"Das Spiel läuft schneller.",
"Der Stern wird größer."
]
]
],
"min": "1:19 min"
},
"f6": {
"film": 1,
"titel": "Warum wird nur eine Grafik beim Vergrößern unscharf?",
"he": [
6
],
"auftrag": "Vergleiche die Ränder: Was passiert beim Vergrößern?",
"fragen": [
[
"Woraus besteht eine Rastergrafik?",
[
"aus vielen Pixeln",
"aus Formeln für Kreise",
"aus Ebenen"
]
],
[
"Welche Grafik passt für ein Logo auf einem großen Plakat?",
[
"die Vektorgrafik",
"die Rastergrafik",
"ein kleines Foto"
]
]
],
"min": "1:00 min"
}
},
"8": {
"1": {
"titel": "Muss die App alles über dich wissen?",
"he": [
2
],
"auftrag": "Achte auf die Frage, mit der du unnötige Daten erkennst.",
"dialog": [
[
"T",
"Rocco, ich melde mich gerade bei einer App für Pausenbrote an."
],
[
"R",
"Lecker! Was will sie denn von dir wissen?"
],
[
"T",
"Vorname, Bestellung, Adresse und Geburtstag. Ich fülle schnell alles aus."
],
[
"R",
"Moment! Warum denn alles?"
],
[
"T",
"Na, die App fragt danach. Dann braucht sie es doch auch."
],
[
"R",
"Das glauben viele. Stell dir vor, du kaufst eine Breze beim Bäcker."
],
[
"T",
"Mit viel Salz, bitte!"
],
[
"R",
"Und der Bäcker fragt: Wo wohnst du, und wann hast du Geburtstag?"
],
[
"T",
"Das wäre komisch. Welche Angaben braucht die App wirklich? Was meinst du?"
],
[
"R",
"Vorname und Bestellung sind nötig. Adresse und Geburtstag sind es nicht."
],
[
"T",
"Weil ich mein Brot in der Schule abhole. Sie muss nicht zu mir kommen."
],
[
"R",
"Genau. Frag immer: Klappt es auch ohne diese Angabe?"
],
[
"T",
"Und wenn die App bei einem Feld nicht lockerlässt?"
],
[
"R",
"Dann überleg dir gut, ob du diese App wirklich brauchst."
],
[
"T",
"Und wenn ich schon zu viel verraten habe?"
],
[
"R",
"Dann hast du Rechte. Du kannst zum Beispiel verlangen, dass deine Daten gelöscht werden."
],
[
"T",
"Ich merke mir: Ich gebe so wenig Daten wie möglich an."
]
],
"fragen": [
[
"Welche Angabe braucht die App für Pausenbrote wirklich?",
[
"die Bestellung",
"die Adresse",
"den Geburtstag"
]
],
[
"Welche Frage hilft dir bei jeder Angabe?",
[
"Klappt es auch ohne diese Angabe?",
"Geben die anderen das auch an?",
"Ist das Feld groß genug?"
]
],
[
"Du hast zu viel verraten. Was kannst du tun?",
[
"die Löschung verlangen",
"noch mehr Daten angeben",
"gar nichts mehr"
]
]
],
"min": "1:19 min"
},
"2": {
"titel": "Was macht das Dollarzeichen in der Formel?",
"he": [
6
],
"auftrag": "Achte darauf, was das Dollarzeichen beim Kopieren bewirkt.",
"dialog": [
[
"T",
"Rocco, in meiner Formel steht ein Dollarzeichen. Rechnet die Tabelle jetzt in Dollar?"
],
[
"R",
"Nein, reich wirst du davon leider nicht."
],
[
"T",
"Schade! Aber wozu ist das Zeichen dann da?"
],
[
"R",
"Es hält einen Zellbezug fest, wenn du die Formel kopierst."
],
[
"T",
"Festhalten? Eine Formel kann doch gar nicht weglaufen!"
],
[
"R",
"Stell dir das Klassenzimmer vor. Ich sage: Schau zu deinem linken Nachbarn."
],
[
"T",
"Setze ich mich um, ist das jemand anderes."
],
[
"R",
"Genau. So ist ein relativer Bezug. Er passt sich an. Nun sage ich: Schau zur Tafel."
],
[
"T",
"Und wenn ich mich jetzt umsetze? Wohin schaue ich dann? Was meinst du?"
],
[
"R",
"Immer noch zur selben Tafel. So ist ein absoluter Bezug. Er bleibt gleich."
],
[
"T",
"Das Dollarzeichen macht also aus dem Nachbarn eine Tafel?"
],
[
"R",
"So kannst du es dir merken. Und die Tafel läuft dir nie davon. Wann brauchst du das?"
],
[
"T",
"Vielleicht beim Pfand? Das ist für jede Flasche gleich."
],
[
"R",
"Perfekt. Es steht nur in einer Zelle. Alle Formeln sollen genau dorthin schauen."
],
[
"T",
"Ich merke mir: Das Dollarzeichen hält den Bezug beim Kopieren fest."
]
],
"fragen": [
[
"Was macht das Dollarzeichen in einer Formel?",
[
"Es hält den Bezug beim Kopieren fest.",
"Es rechnet in Dollar um.",
"Es löscht die Formel."
]
],
[
"Wofür steht der linke Nachbar?",
[
"für einen relativen Bezug",
"für einen absoluten Bezug",
"für ein Währungsformat"
]
],
[
"Warum braucht man beim Pfand einen festen Bezug?",
[
"Alle Formeln brauchen denselben Wert.",
"Das Pfand ist in jeder Zeile anders.",
"Das Pfand ist ein Text."
]
]
],
"min": "1:18 min"
},
"3": {
"titel": "Setze oder ändere: Was passt?",
"he": [
9
],
"auftrag": "Rechne mit: Welcher Wert steht am Ende in der Variable?",
"dialog": [
[
"T",
"Rocco, mein Spiel spinnt. Ich fange neu an und habe schon sieben Punkte."
],
[
"R",
"Praktisch! So gewinnst du immer. Welchen Block hast du am Anfang?"
],
[
"T",
"Ändere Punkte um null. Ich dachte, dann sind die Punkte wieder null."
],
[
"R",
"Das verwechseln viele. Denk an einen Becher mit genau einem Zettel."
],
[
"T",
"Auf dem Zettel steht die Sieben. Das ist mein Punktestand."
],
[
"R",
"Bei ändere rechnest du mit dieser Zahl weiter. Um null heißt: nichts dazu."
],
[
"T",
"Dann bleibt die Sieben ja stehen!"
],
[
"R",
"Genau. Bei setze wirfst du den alten Zettel weg. Du legst einen neuen hinein."
],
[
"T",
"Rechnet mal mit: Sieben Punkte. Erst setze auf zwei, dann ändere um drei. Was meinst du?"
],
[
"R",
"Am Ende sind es fünf. Die Sieben ist weg. Zwei plus drei ist fünf."
],
[
"T",
"Ich hatte fast zwölf gesagt. Aber der alte Zettel liegt ja im Müll."
],
[
"R",
"Richtig. Welcher Block gehört also an den Anfang deines Spiels?"
],
[
"T",
"Setze Punkte auf null! Und für jeden Treffer: Ändere Punkte um eins."
],
[
"R",
"Jetzt ist dein Spiel fair. Leider auch für deine Gegner."
],
[
"T",
"Ich merke mir: Setze macht den Wert neu. Ändere rechnet mit ihm weiter."
]
],
"fragen": [
[
"Es sind sieben Punkte. Was macht: setze auf zwei?",
[
"Der neue Wert ist zwei.",
"Der neue Wert ist neun.",
"Der Wert bleibt sieben."
]
],
[
"Welcher Block gehört an den Anfang des Spiels?",
[
"setze Punkte auf null",
"ändere Punkte um null",
"ändere Punkte um eins"
]
],
[
"Was passiert bei ändere mit dem alten Wert?",
[
"Es wird mit ihm weitergerechnet.",
"Er wird weggeworfen.",
"Er wird immer null."
]
]
],
"min": "1:24 min"
},
"f6": {
"film": 1,
"titel": "Warum rechnet eine kopierte Formel plötzlich falsch?",
"he": [
6
],
"auftrag": "Achte auf den blauen und den roten Bezug: Welcher wandert beim Kopieren mit?",
"fragen": [
[
"Welcher Bezug bleibt beim Kopieren immer gleich?",
[
"$B$1",
"B1",
"B2"
]
],
[
"Du kopierst =B2+$B$1 eine Zeile nach unten. Was steht dort?",
[
"=B3+$B$1",
"=B3+$B$2",
"=B2+$B$1"
]
]
],
"min": "1:02 min"
},
"f10": {
"film": 1,
"titel": "Was passiert, wenn in einer Liste etwas gelöscht wird?",
"he": [
10
],
"auftrag": "Achte auf die Nummern: Was ändert sich beim Löschen?",
"fragen": [
[
"Welche Nummer hat das erste Element einer Liste?",
[
"1",
"0",
"2"
]
],
[
"Du löschst Element 2. Was passiert mit Element 3?",
[
"Es bekommt die Nummer 2.",
"Es behält die Nummer 3.",
"Es wird auch gelöscht."
]
]
],
"min": "0:53 min"
}
},
"9": {
"1": {
"titel": "Volles WLAN, aber kein Internet?",
"he": [
1
],
"auftrag": "Finde heraus, welches Gerät für das WLAN sorgt und welches für das Internet.",
"dialog": [
[
"T",
"Rocco, mein Handy zeigt volles WLAN. Trotzdem lädt keine Seite. Das kann doch gar nicht sein!"
],
[
"R",
"Doch. WLAN und Internet sind nämlich nicht dasselbe."
],
[
"T",
"Nicht? Ich sage immer: Ich habe WLAN, also bin ich im Internet."
],
[
"R",
"Stell dir dein Haus vor. Drinnen gehst du von Zimmer zu Zimmer. Das ist euer eigenes Netz."
],
[
"T",
"Und das WLAN?"
],
[
"R",
"Das ist nur der Weg durch die Luft im Haus. Dafür sorgt der Accesspoint. Er verbindet Geräte per Funk."
],
[
"T",
"Frage an alle: Welches Gerät ist dann die Haustür nach draußen? Was meinst du?"
],
[
"R",
"Der Router. Er verbindet euer Netz mit dem Internet."
],
[
"T",
"Aha! Mein Handy kommt also bis zur Haustür, aber die klemmt."
],
[
"R",
"Genau so kann es sein. Der Funk im Haus klappt, aber die Verbindung nach draußen fehlt."
],
[
"T",
"Bei uns steht aber nur ein einziger Kasten."
],
[
"R",
"Zu Hause stecken Router, Switch und Accesspoint oft in einem Gerät. Darum verwechselt man sie so leicht."
],
[
"T",
"Und der Switch? Der klingt wie ein Lichtschalter."
],
[
"R",
"Er verbindet Geräte im Haus mit Kabel. Licht macht er leider keines."
],
[
"T",
"Ich merke mir: Der Accesspoint macht WLAN. Erst der Router bringt mich ins Internet."
]
],
"fragen": [
[
"Was macht der Accesspoint?",
[
"Er verbindet Geräte per Funk.",
"Er verbindet das Haus mit dem Internet.",
"Er speichert Webseiten."
]
],
[
"Welches Bauteil ist die Haustür nach draußen?",
[
"der Router",
"der Switch",
"das Handy"
]
],
[
"Warum verwechselt man die Geräte zu Hause leicht?",
[
"Sie stecken oft in einem Kasten.",
"Sie haben alle eine Antenne.",
"Sie heißen alle WLAN."
]
]
],
"min": "1:26 min"
},
"2": {
"titel": "Warum rechnet meine Tabelle plötzlich falsch?",
"he": [
6
],
"auftrag": "Achte darauf, was das Dollarzeichen in einer Formel bewirkt.",
"dialog": [
[
"T",
"Rocco, meine Tabelle spinnt. Die erste Zeile stimmt. Danach kommt nur noch Quatsch."
],
[
"R",
"Was rechnest du denn aus?"
],
[
"T",
"Den Lohn. Stunden mal Lohn pro Stunde. Der Stundenlohn steht oben in B vier."
],
[
"R",
"Und dann hast du die Formel nach unten gezogen?"
],
[
"T",
"Klar, ich tippe doch nicht jede Formel zehnmal ab."
],
[
"R",
"Gute Idee. Aber beim Ziehen wandert jeder normale Bezug mit. Aus B sieben wird B acht."
],
[
"T",
"Das will ich ja auch. Jede Person hat ihre eigenen Stunden."
],
[
"R",
"Bei den Stunden passt es. Aber was macht B vier?"
],
[
"T",
"Jetzt ihr: Was steht eine Zeile tiefer statt B vier? Was meinst du?"
],
[
"R",
"B fünf. Dort steht aber gar kein Stundenlohn mehr. Darum kommt Quatsch heraus."
],
[
"T",
"Also muss ich B vier irgendwie festnageln."
],
[
"R",
"Genau, und der Nagel ist das Dollarzeichen. Eines vor das B und eines vor die Vier."
],
[
"T",
"Ein Dollar als Nagel. Das ist aber ein teurer Nagel."
],
[
"R",
"Er kostet nichts und hält. So ein Bezug heißt absolut. Der andere heißt relativ, er wandert mit."
],
[
"T",
"Ich merke mir: Gilt eine Zelle für alle Zeilen, braucht sie Dollarzeichen."
]
],
"fragen": [
[
"Was passiert mit einem normalen Bezug beim Ziehen nach unten?",
[
"Er wandert mit.",
"Er bleibt gleich.",
"Er wird gelöscht."
]
],
[
"Wie heißt ein Bezug mit Dollarzeichen?",
[
"absolut",
"relativ",
"doppelt"
]
],
[
"Warum braucht der Stundenlohn Dollarzeichen?",
[
"Er steht in einer Zelle und gilt für alle.",
"Er ist ein Geldbetrag.",
"Er ist in jeder Zeile anders."
]
]
],
"min": "1:20 min"
},
"3": {
"titel": "Warum bleibt mein Spiel bei einem Punkt?",
"he": [
11
],
"auftrag": "Finde heraus, was „setze“ und „ändere“ mit den Punkten machen.",
"dialog": [
[
"T",
"Mein Quiz ist fertig! Nur eines ist komisch. Ich beantworte fünf Fragen richtig und bekomme einen Punkt."
],
[
"R",
"Einen von fünf? Das ist hart. Wie zählst du die Punkte?"
],
[
"T",
"Mit einer Variablen. Ich setze die Punkte auf null. Bei jeder richtigen Antwort ändere ich sie um eins."
],
[
"R",
"Beides ist richtig. Stell dir die Variable als Sparschwein vor."
],
[
"T",
"Und ändere wirft eine Münze hinein?"
],
[
"R",
"Genau. Setze ist anders. Es leert das Schwein und legt einen neuen Wert hinein."
],
[
"T",
"Bei null ist es also einfach leer."
],
[
"R",
"Und wo steht dein Setze-Block? Vor der Wiederholung oder darin?"
],
[
"T",
"Darin, ganz oben. Jetzt überlegt mit: Was passiert dann bei jeder neuen Frage? Was meinst du?"
],
[
"R",
"Das Sparschwein wird jedes Mal geleert. Am Ende zählt nur die letzte Runde."
],
[
"T",
"Oh nein. Ich habe mein eigenes Schwein ausgeraubt!"
],
[
"R",
"Zum Glück ist es leicht zu reparieren. Schieb den Block vor die Wiederholung."
],
[
"T",
"Dann setzt das Programm einmal auf null und zählt danach immer weiter."
],
[
"R",
"Richtig. Die Reihenfolge entscheidet. Teste es gleich noch einmal."
],
[
"T",
"Ich merke mir: Setze gibt einen neuen Wert. Ändere zählt dazu. Und auf null kommt es vor die Wiederholung."
]
],
"fragen": [
[
"Was macht „ändere Punkte um 1“?",
[
"Es zählt einen Punkt dazu.",
"Es setzt die Punkte auf eins.",
"Es löscht alle Punkte."
]
],
[
"Wo stand der Fehler in Tonis Programm?",
[
"„setze auf 0“ stand in der Wiederholung.",
"„ändere“ stand vor der Wiederholung.",
"Es gab keine Variable."
]
],
[
"Wofür steht das Sparschwein?",
[
"für die Variable",
"für die Wiederholung",
"für die Frage"
]
]
],
"min": "1:28 min"
},
"f4": {
"film": 1,
"titel": "Was passiert zwischen Adresse und Webseite?",
"he": [
4
],
"auftrag": "Notiere die Reihenfolge: Wen fragt der Browser zuerst, wen danach?",
"fragen": [
[
"Was schickt der DNS-Server zurück?",
[
"die IP-Adresse",
"die fertige Webseite",
"das Passwort"
]
],
[
"Wer liefert die Webseite?",
[
"der Webserver",
"der DNS-Server",
"der Router"
]
]
],
"min": "1:01 min"
}
}
};
