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
}
}
};
