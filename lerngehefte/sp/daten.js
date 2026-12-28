/* Lernspiele Deutsch 10. Alle Texte und Aufgaben selbst verfasst. © 2026 Josef Eckl
   HEFT[h] = [Titel, Farbe hell, Farbe dunkel]; SP[h] = Spiele in Reihenfolge s=1,2,3,4. f = Spielform. Bei Auswahlfragen ist die erste Antwort richtig. */
const HEFT={1:['Sachtexte knacken','#12456B','#8CC0F0'],2:['Geschichten verstehen','#5A2A5E','#DDA5E2'],3:['Erörtern I','#0F5A4C','#7ED3BF'],4:['Erörtern II','#7A2E1D','#F2A58F'],5:['Texte mit Wirkung','#8A1F4B','#F39ABD'],6:['Sprache und Rechtschreibung','#2B3A7A','#A9B8FF'],7:['Prüfungstraining','#1E3D2F','#92D3B0']};
const STIL=['Ich-Erzähler','personaler Erzähler','auktorialer Erzähler','neutraler Erzähler'];
const SP={
1:[
{n:'Operatoren-Memory',f:'memory',k:'Finde zu jedem Auftragsverb die passende Erklärung.',d:[['nennen','knapp aufzählen, ohne Erklärung'],['beschreiben','genau darstellen, wie etwas aussieht oder abläuft'],['begründen','sagen, warum etwas so ist'],['vergleichen','Gemeinsamkeiten und Unterschiede zeigen'],['belegen','eine passende Textstelle anführen'],['zusammenfassen','nur das Wichtigste kurz wiedergeben'],['Stellung nehmen','die eigene Meinung mit Gründen vertreten'],['erläutern','verständlich machen, auch mit Beispielen']]},
{n:'Akte Textsorte',f:'hinweis',k:'Löse sechs Fälle mit möglichst wenigen Hinweisen.',o:['Bericht','Reportage','Interview','Kommentar','Glosse','Aufruf'],d:[
['Bericht',['Der Text nennt gleich zu Beginn einen Ort.','Kein Satz verrät, was der Verfasser selbst denkt.','Nach dem ersten Absatz sind fast alle W-Fragen beantwortet.','„Ein Kurzschluss hat am Montag die Straßenbahn in Kassel zwei Stunden lang lahmgelegt.“']],
['Reportage',['Im Text stehen Fakten und Zahlen.','Mehrere Menschen kommen wörtlich zu Wort.','Beim Lesen riecht, hört und sieht man mit.','„Halb fünf, Fischmarkt. Vor mir wuchtet Birte Kisten voller Eis auf den Tresen.“']],
['Kommentar',['Es geht um ein aktuelles Thema.','Der Text nennt Gründe.','Wörter wie „leider“ und „höchste Zeit“ fallen auf.','„Die Stadt spart an der falschen Stelle. Wer Büchereien schließt, schadet allen.“']],
['Glosse',['Der Text ist kurz und handelt vom Alltag.','Vieles ist maßlos übertrieben.','Am Ende sitzt eine Pointe.','„Mein Drucker und ich führen eine Beziehung: Ich bitte, er schweigt.“']],
['Interview',['Vor dem Text wird eine Person kurz vorgestellt.','Zwei Stimmen wechseln sich ab.','Eine der beiden Stimmen stellt nur Fragen.','„Was war Ihr kältester Arbeitstag?“ – „Minus 31 Grad, auf einem Forschungsschiff.“']],
['Aufruf',['Der Text ist kurz.','Du wirst direkt angesprochen.','Es gibt einen Treffpunkt und mehrere Befehlsformen.','„Schnapp dir einen Spaten und komm am Samstag in den Schulgarten!“']]]},
{n:'Zitat-Labor',f:'jagd',k:'Vergleiche mit dem Original und tippe den Fehler an.',d:[
{o:'Zeile 12: Auf altem Kaffeesatz wachsen Speisepilze besonders gut.',t:['Die Methode klappt:','„Auf altem Kaffeesatz wachsen','*Pilze|Speisepilze','besonders gut“','(Z. 12).'],e:'Ein Zitat ist wörtlich. Kein Wort darf sich ändern.'},
{o:'Zeile 4: Die Werkstatt öffnet nur am Freitag.',t:['Man kann nicht jeden Tag kommen:','„Die Werkstatt öffnet','nur am Freitag“','*(Seite 4).|(Z. 4).'],e:'Belegt wird mit der Zeile, abgekürzt „Z.“.'},
{o:'Zeile 8: Nach zehn Minuten war das Regal leer.',t:['Die Nachfrage ist groß:','„Nach zehn Minuten','war das Regal leer“','(Z. 8).'],e:'Wörtlich, Anführungszeichen, Zeile, Punkt am Ende: Alles stimmt.'},
{o:'Zeile 20: Der Chor, der seit 1998 besteht, probt in einer alten Fabrik.',t:['Der Ort ist ungewöhnlich:','„Der Chor','*(usw.)|[…]','probt in einer alten Fabrik“','(Z. 20).'],e:'Auslassungen stehen in eckigen Klammern mit drei Punkten.'},
{o:'Zeile 9: Der Kurs ist nicht für Anfänger geeignet.',t:['Der Text beschreibt den Kurs so:','„Der Kurs ist','*[…]|nicht','für Anfänger geeignet“','(Z. 9).'],e:'Ohne „nicht“ steht da das Gegenteil. Kürzen darf den Sinn nicht ändern.'},
{o:'Zeilen 30 und 31: Im Winter teilen sich drei Familien einen einzigen Schlitten.',t:['Alle halten zusammen:','„Im Winter teilen sich drei Familien','einen einzigen Schlitten“','*(Z. 30).|(Z. 30 f.).'],e:'Das Zitat reicht in die nächste Zeile, also „f.“ für „folgende“.'},
{o:'Zeile 2: Das Dorf hat mehr Schafe als Einwohner.',t:['Das Dorf ist klein:','*“Das Dorf|„Das Dorf','hat mehr Schafe','als Einwohner“','(Z. 2).'],e:'Am Anfang stehen die Anführungszeichen unten.'},
{o:'Zeile 15: „Ich repariere lieber, als dass ich wegwerfe“, sagt Tarek.',t:['Tarek handelt sparsam:','*„Ich repariere lieber, als dass ich wegwerfe“|„‚Ich repariere lieber, als dass ich wegwerfe‘“','(Z. 15).'],e:'Im Text spricht schon jemand. Innen stehen deshalb halbe Anführungszeichen.'}]},
{n:'Konjunktiv-Fluss',f:'fluss',k:'Nur der richtige Stein trägt dich in der indirekten Rede ans Ufer.',d:[
['Nele sagt: „Ich habe Hunger.“ → Nele sagt, sie ___ Hunger.',['habe','hat','hatte']],
['Der Wirt erklärt: „Das Lokal ist voll.“ → Der Wirt erklärt, das Lokal ___ voll.',['sei','ist','war']],
['Der Arzt meint: „Die Wunde heilt schnell.“ → Der Arzt meint, die Wunde ___ schnell.',['heile','heilt','geheilt'] ],
['Die Trainerin sagt: „Das Team kann gewinnen.“ → Die Trainerin sagt, das Team ___ gewinnen.',['könne','kann','konnte']],
['Die Gäste melden: „Wir finden den Weg.“ → Die Gäste melden, sie ___ den Weg.',['fänden','finden','fanden'],'„sie finden“ klingt wie der Indikativ. Deshalb Konjunktiv II.'],
['Ben behauptet: „Ich weiß von nichts.“ → Ben behauptet, er ___ von nichts.',['wisse','weiß','wusste']],
['Die Kinder rufen: „Wir kommen gleich!“ → Die Kinder rufen, sie ___ gleich.',['kämen','kommen','kamen'],'„sie kommen“ klingt wie der Indikativ. Deshalb Konjunktiv II.'],
['Oma rät: „Nimm den Schirm mit!“ → Oma rät, den Schirm ___.',['mitzunehmen','mitgenommen','mitnehme'],'Eine Aufforderung wird zum Infinitiv mit „zu“.']]}
],
2:[
{n:'Stilmittel verbinden',f:'zuordnen',k:'Verbinde Fachwort und Beispiel, drei Runden lang.',d:[
[['Vergleich','Der Schrank stand da wie ein müder Elefant.'],['Personifikation','Der Wecker brüllte mich an.'],['Alliteration','kleine, krumme Kerzen'],['Ironie','„Toll, genau heute streikt die Bahn.“']],
[['Metapher','Der Flur war ein Eiskeller.'],['Anapher','Noch ein Schritt. Noch eine Tür. Noch ein Zögern.'],['rhetorische Frage','Wer räumt schon gern den Keller auf?'],['Hyperbel (Übertreibung)','Der Koffer wog mindestens zehn Tonnen.']],
[['Ellipse','Stille. Nur Regen.'],['Aufzählung','Schlüssel, Handy, Mut: alles weg.'],['Umgangssprache','Echt voll daneben, Mann.'],['Satzgefüge','Weil niemand antwortete, klopfte sie noch einmal, bevor sie ging.']]]},
{n:'Kopf oder Kamera?',f:'korb',k:'Kann eine Kamera es filmen oder steckt es im Kopf der Figur?',b:['Kamera: äußere Handlung','Kopf: innere Handlung'],d:[['Er schiebt den Stuhl zurück.',0],['Draußen schlägt eine Autotür zu.',0],['„Bleib doch noch“, sagt Tante Ruth.',0],['Sie zerreißt den Zettel in vier Teile.',0],['Der Bus hält, aber niemand steigt aus.',0],['Hoffentlich merkt sie nichts.',1],['Er schämt sich für seine Lüge.',1],['Warum hatte sie nur Ja gesagt?',1],['Plötzlich vermisst er den alten Hund.',1],['Sie weiß, dass es ein Abschied ist.',1]]},
{n:'Kreuzworträtsel: Kurzgeschichte',f:'kreuz',k:'Zehn Fachwörter rund um das Erzählen.',d:{"b":9,"h":14,"w":[["WENDEPUNKT","Stelle, an der sich etwas Entscheidendes ändert",7,3,1],["METAPHER","bildlicher Ausdruck ohne „wie“",1,4,0],["ELLIPSE","unvollständiger Satz",1,7,0],["KONFLIKT","Streit oder Zwiespalt, der die Handlung antreibt",1,11,0],["OFFEN","So ist der Schluss einer Kurzgeschichte oft.",4,9,1],["SYMBOL","Ding, das für etwas anderes steht",0,9,0],["IRONIE","Gemeint ist das Gegenteil.",1,13,0],["ALLTAG","Hier spielt die Kurzgeschichte meist.",4,0,1],["DIALOG","Gespräch zwischen Figuren",2,0,0],["MONOLOG","Selbstgespräch einer Figur",0,2,0]]}},
{n:'Wer erzählt hier?',f:'duell',k:'Zu zweit an einem Gerät: Wer erkennt den Erzähler schneller?',o:STIL,d:[['„Am Abend schrieb ich den Brief zum dritten Mal und zerriss ihn wieder.“',0],['„Damals hielten alle den Fremden für harmlos. Das sollte sich bald rächen.“',2],['„Er horchte. War das ihre Stimme? Nein, bestimmt nur der Fernseher.“',1],['„Der Mann stellt den Koffer ab. Die Frau sieht auf die Uhr. ‚Zu spät.‘ – ‚Ich weiß.‘“',3],['„Mir wurde kalt. Warum hatte ich bloß keine Jacke mitgenommen?“',0],['„Lena hoffte auf ein Lob. Herr Kunz wiederum suchte schon nach einer Ausrede.“',2],['„Sie zog die Decke hoch. Wenn er jetzt klopfte, würde sie schweigen.“',1],['„Ein Junge betritt den Laden. Er legt Geld hin. ‚Das Übliche.‘ Der Verkäufer nickt.“',3],['„Ihr werdet euch wundern, liebe Leser, wie dumm unser Held nun handelt.“',2],['„Das fremde Zimmer gefiel ihm nicht. Irgendetwas roch hier nach Abschied.“',1]]}
],
3:[
{n:'Bau die Sanduhr',f:'reihe',k:'Tippe die Teile in der richtigen Reihenfolge an.',d:[
['Baue ein Argument für einheitliche Schulkleidung.',['Ein Vorteil von Schulkleidung ist, dass man morgens Zeit spart.','Man muss nämlich nicht überlegen, was man anzieht.','Dadurch bleibt mehr Ruhe für das Frühstück.','Meine Cousine in England ist zum Beispiel in zehn Minuten fertig.','Einheitliche Kleidung macht den Schulmorgen also entspannter.']],
['Ordne die Gliederung nach der Sanduhr. Du bist für Schulkleidung.',['Viele Schulen denken über einheitliche Kleidung nach.','Welche Vor- und Nachteile hat Schulkleidung?','Nachteil: Einschränkung der persönlichen Freiheit (stark)','Nachteil: Langeweile durch gleiches Aussehen (schwach)','Vorteil: Zeitersparnis am Morgen (schwach)','Vorteil: Stärkung der Gemeinschaft (stark)','Schulkleidung lohnt sich, wenn alle mitbestimmen dürfen.']],
['Bilde eine Und-dann-Kette.',['Der einzige Laden im Dorf schließt.','Wer kein Auto hat, muss nun mit dem Bus in die Stadt.','Schwere Einkäufe werden dadurch zur Last.','Manche verzichten deshalb auf frisches Obst und Gemüse.','Auf Dauer leidet darunter ihre Gesundheit.']]]},
{n:'Nominal-Blitz',f:'blitz',k:'60 Sekunden: Ist das Nominalstil oder nicht?',b:['Nominalstil','kein Nominalstil'],d:[['Stärkung der Abwehrkräfte',0],['Gefahr von Verletzungen',0],['Steigerung der Konzentration',0],['Mangel an Bewegung',0],['Entlastung der Eltern',0],['Verlust der Privatsphäre',0],['Schutz vor Einbrüchen',0],['Man bleibt länger gesund',1],['weil es Geld spart',1],['Eltern haben weniger Arbeit',1],['Kinder lernen schneller',1],['dass man sich verletzt',1],['Es gibt zu wenig Platz',1],['Tiere werden geschützt',1]]},
{n:'Der Argument-Tresor',f:'tresor',k:'Sechs Rätsel, sechs Ziffern. Knackst du den Code?',z:'Im Tresor liegt ein Zettel: „Wer begründen kann, braucht nicht laut zu werden.“',d:[
['Welcher Baustein ist das? „Ein Instrument zu lernen fördert die Ausdauer.“',['Behauptung','Begründung','Beispiel']],
['Welcher Baustein ist das? „Meine Schwester übte ein Stück auf der Trompete vier Wochen lang, bis jeder Ton saß.“',['Beispiel','Behauptung','Begründung']],
['Welcher Baustein ist das? „Denn Fortschritte hört man erst, wenn man über Monate dranbleibt.“',['Begründung','Behauptung','Beispiel']],
['Was fehlt? „Musik verbindet, weil man in einer Band aufeinander hören muss.“',['das Beispiel','die Behauptung','die Begründung']],
['Welche Begründung geht am tiefsten?',['Beim Vorspielen überwindet man seine Angst. Dadurch tritt man auch in anderen Situationen sicherer auf.','Weil Musik einfach schön ist.','Weil das schon immer so war.']],
['Welches Beispiel überzeugt am meisten?',['Mein Freund Ole sprach nie vor der Klasse. Seit er in der Schulband singt, meldet er sich täglich.','Alle Musiker sind mutig.','Irgendjemand hatte mal eine Gitarre.']]]},
{n:'Brücken-Rennen',f:'luecke',k:'Setze die Überleitungen ein. Die Uhr läuft, Fehler kosten zehn Sekunden.',d:[
['Autofreier Sonntag','{Zunächst} ist zu bedenken, dass viele Dörfer keine Busverbindung haben. {Hinzu} kommt, dass Familien sonntags oft Verwandte besuchen. {Trotz} dieser Nachteile spricht einiges für einen autofreien Sonntag. Die Luft wird sauberer, {weil} weniger Abgase entstehen. Am {wichtigsten} erscheint mir jedoch die Sicherheit. Kinder können {zum Beispiel} gefahrlos auf der Straße spielen, {obwohl} dort sonst viel Verkehr herrscht.',['trotzdem']],
['Ein Klavier im Bahnhof','Ein Klavier im Bahnhof kann stören, {denn} nicht alle mögen Musik. {Außerdem} muss es jemand regelmäßig stimmen. {Diesen} Nachteilen stehen {jedoch} Vorteile gegenüber. {Zum einen} verkürzt Musik die Wartezeit, {zum anderen} kommen Fremde ins Gespräch. {So} spielten neulich eine Schülerin und ein Rentner spontan vierhändig.',['obwohl']]]}
],
4:[
{n:'Wohin mit dem Satz?',f:'korb',k:'Sortiere zehn Sätze zum Thema Zoo in den richtigen Teil des Aufsatzes.',b:['Einleitung','Wendepunkt','Schluss'],d:[['Letzten Sonntag stand ich lange vor dem leeren Eisbärengehege.',0],['Kaum ein Ausflugsziel ist bei Familien so beliebt wie der Tierpark.',0],['Welche Gründe sprechen für und welche gegen Zoos?',0],['Haben Sie schon einmal einem Gorilla in die Augen gesehen?',0],['Trotz dieser Bedenken lohnt sich ein Blick auf die andere Seite.',1],['So schwer diese Einwände wiegen, es gibt auch gute Gründe für Zoos.',1],['Diesen Nachteilen stehen allerdings wichtige Aufgaben gegenüber.',1],['Wägt man beides ab, überwiegt für mich der Artenschutz.',2],['Deshalb befürworte ich Zoos, sofern die Gehege groß genug sind.',2],['Ich wünsche mir, dass der Eisbär bald mehr Platz bekommt.',2]]},
{n:'Drei Leben für guten Stil',f:'leben',k:'Wähle die beste Formulierung. Nach drei Fehlern ist Schluss.',d:[
['Welcher Satz passt in eine Erörterung?',['Zoos bieten bedrohten Arten Schutz.','Zoos sind mega wichtig.','Zoos sind halt irgendwie gut.']],
['Welcher Satz ist am genauesten?',['Viele Pendler verlieren täglich eine Stunde.','Man hat da Schwierigkeiten.','Die Leute haben so ihre Sachen.']],
['Drei Sätze beginnen mit „Die Stadt“. Was hilft?',['Sätze umstellen und „sie“ verwenden','alle drei Sätze streichen','„Die Stadt“ unterstreichen']],
['Welches Verb passt? „Lärm ___ die Gesundheit.“',['gefährdet','macht','tut']],
['Was passt? „Der Eintritt ist hoch, ___ kommen viele Besucher.“',['dennoch','folglich','nämlich'],'„dennoch“ zeigt den Gegensatz.'],
['Wie weist du Kritik sachlich zurück?',['Dieser Einwand lässt sich entkräften.','Das ist doch Blödsinn!','Wer so denkt, hat keine Ahnung.']],
['Was passt am besten? „Die Zahlen ___, dass der Park beliebt ist.“',['belegen','reden','glauben']],
['Welcher Satz gehört nicht in die Einleitung?',['Zoos gehören endlich verboten.','Über Zoos wird viel diskutiert.','Viele Familien besuchen am Wochenende einen Zoo.'],'Die eigene Meinung kommt erst später.'],
['Welcher Satz gehört nicht in den Schluss?',['Ein weiterer Nachteil sind die Eintrittspreise.','Ich wünsche mir größere Gehege.','Für mich wiegt der Artenschutz schwerer.'],'Im Schluss steht kein neues Argument.'],
['Womit ersetzt du „voll viele“?',['zahlreiche','mega viele','ganz arg viele']]]},
{n:'Satz-Puzzle',f:'puzzle',k:'Setze Schlüsselsätze für deinen Aufsatz zusammen.',d:[['Vor Kurzem','las ich','in der Zeitung,','dass unser Tierpark','erweitert wird.'],['So berechtigt','diese Einwände','auch sind,','es gibt','gute Gründe dafür.'],['Wägt man','beide Seiten','gründlich ab,','so überwiegen','die Vorteile.'],['Auch wenn','der Umbau','viel Geld kostet,','sollte die Stadt','ihn wagen.'],['Ob sich','der Aufwand lohnt,','hängt davon ab,','wie viele','mitmachen.'],['Deshalb bin ich','der Meinung,','dass Zoos','mehr Platz','schaffen sollten.']]},
{n:'Buchstabengitter: Aufsatz',f:'suchsel',k:'Sieben Fachwörter sind versteckt: waagrecht, senkrecht, schräg.',d:[['EINLEITUNG','weckt das Interesse'],['THEMAFRAGE','Auf sie antwortet der ganze Aufsatz.'],['WENDEPUNKT','führt zur eigenen Seite'],['POSITION','deine klare Meinung'],['AUSBLICK','ein letzter Wunsch oder Vorschlag'],['MATERIAL','M1, M2 und M3'],['ABSATZ','macht den Aufbau sichtbar']]}
],
5:[
{n:'Setz auf dein Wissen',f:'risiko',k:'Formelle E-Mail: Wie viele Punkte riskierst du?',d:[
['Wie geht es nach „Sehr geehrter Herr Wolf,“ weiter?',['wir planen einen Ausflug in Ihr Museum.','Wir planen einen Ausflug in Ihr Museum.','WIR PLANEN EINEN AUSFLUG!'],'Nach dem Komma geht der Satz weiter, also klein.'],
['Welcher Betreff hilft dem Empfänger am meisten?',['Anfrage: Führung für 22 Personen am 8. Mai','Hallo!','Eine wichtige Frage']],
['Welche Schreibweise stimmt?',['Ich danke Ihnen für Ihre Mühe.','Ich danke ihnen für ihre Mühe.','Ich danke Ihnen für ihre Mühe.'],'Die höfliche Anrede steht immer groß.'],
['Welcher Gruß ist richtig?',['Mit freundlichen Grüßen','Mit freundlichen Grüßen,','Mit freundlichen Grüssen!'],'Nach dem Gruß steht kein Satzzeichen.'],
['Du kennst keinen Namen. Welche Anrede passt?',['Sehr geehrte Damen und Herren,','Liebe Firma,','Hallo an alle da!']],
['Welche Bitte ist am höflichsten?',['Könnten Sie uns bitte einen Termin nennen?','Nennen Sie uns einen Termin!','Wir brauchen sofort einen Termin.']],
['Welcher Satz passt nicht in eine formelle E-Mail?',['Schreib schnell zurück, okay?','Für eine Rückmeldung wäre ich dankbar.','Gern sende ich Ihnen weitere Unterlagen.']],
['Wo stimmt das Komma?',['Bitte teilen Sie uns mit, ob der Termin passt.','Bitte teilen Sie uns, mit ob der Termin passt.','Bitte teilen Sie uns mit ob der Termin passt.'],'Vor dem Nebensatz mit „ob“ steht ein Komma.']]},
{n:'Text-Baustelle',f:'reihe',k:'Aufruf, Rede, Erzählung: Bringe die Sätze in Ordnung.',d:[
['Aufruf: Was steht zuerst, was zuletzt?',['Tauschen statt kaufen!','Kennt ihr das: Der Schrank platzt, aber nichts gefällt?','So landen jedes Jahr gute Kleider im Müll.','Darum öffnen wir am 12. März eine Tauschbörse.','Dort spart ihr Geld und findet Einzelstücke.','Bringt dafür einfach drei saubere Teile mit.','Also: Schrank auf und hin zur Tauschbörse!']],
['Rede: Ordne die Sätze.',['Liebe Eltern, liebe Lehrkräfte, liebe Mitschüler!','Wer hätte vor fünf Jahren gedacht, dass wir heute hier stehen?','Damals kannten wir nicht einmal den Weg zur Turnhalle.','Heute kennen wir ihn im Schlaf.','Dafür danken wir allen, die uns begleitet haben.','Und jetzt lasst uns feiern!']],
['Fantasietext: Was geschieht der Reihe nach?',['Am Montag lag ein Schlüssel in meiner Brotdose.','Auf ihm stand in winziger Schrift: Keller, dritte Tür.','Unser Keller hat aber nur zwei Türen.','Trotzdem stieg ich die Treppe hinunter.','Unten leuchtete hinter dem Regal ein schmales Schlüsselloch.','Ich steckte den Schlüssel hinein, und es klickte.']]]},
{n:'Welche Textsorte bin ich?',f:'hinweis',k:'Rate mit so wenigen Hinweisen wie möglich.',o:['Blogbeitrag','Rede','Aufruf','Artikel','formelle E-Mail','Fantasietext'],d:[
['Blogbeitrag',['Ich stehe in der Ich-Form.','Mein Ton ist locker, meine Rechtschreibung stimmt trotzdem.','Am Ende bitte ich um Kommentare.','„Hallo zusammen, heute erzähle ich euch von meinem ersten Tag ohne Handy.“']],
['Rede',['Ich mag kurze Sätze.','Ich wirke erst richtig, wenn man mich hört.','Ich begrüße mehrere Gruppen der Reihe nach.','„Liebe Gäste, liebe Vereinsmitglieder, heute ist ein besonderer Abend!“']],
['Aufruf',['Ich spreche dich direkt an.','Ich nenne einen Ort und eine Zeit.','Ich will, dass du etwas tust.','„Rettet die Kröten! Kommt am Freitag um 19 Uhr zum Weiher!“']],
['Artikel',['Ich bin für viele Leser gedacht.','Meine Verfasserin behält ihre Meinung für sich.','In meinem Vorspann steht, wer was wann und wo getan hat.','„Seit März betreibt die Klasse 9b ein eigenes Wetterstudio.“']],
['formelle E-Mail',['Ich gehe an eine bestimmte Person oder Stelle.','Ein „du“ findest du bei mir nicht.','Ich habe einen Betreff.','„Sehr geehrte Frau Sommer, wir bitten Sie um einen Termin.“']],
['Fantasietext',['In mir geschieht etwas.','Fast alles könnte wirklich passieren.','Nur eine einzige Sache ist unmöglich.','„Als ich den Kühlschrank öffnete, grüßte mich die Milch.“']]]},
{n:'Viererbande: Verben',f:'vierer',k:'16 Wörter, vier Gruppen. Was gehört zusammen?',d:[['genauer als „gehen“',['schlendern','hasten','stapfen','humpeln']],['genauer als „sagen“',['murmeln','stottern','brüllen','tuscheln']],['genauer als „sehen“',['spähen','starren','blinzeln','mustern']],['genauer als „essen“',['schlingen','knabbern','naschen','schmausen']]]}
],
6:[
{n:'Über den Wildbach',f:'fluss',k:'Zehn Steine, zehn Wörter: Nur die richtige Schreibung hält.',d:[
['Der Igel ___ am liebsten nachts.',['frisst','frißt','friest'],'Kurzer Vokal: ss.'],
['Der Ausflug machte allen ___.',['Spaß','Spass','Spas'],'Langer Vokal: ß.'],
['Er ___ die Stille am See.',['genoss','genoß','genos'],'Kurzer Vokal: ss.'],
['Die Bienen sind sehr ___.',['fleißig','fleissig','fleisig'],'Nach Doppellaut: ß.'],
['Sie verrät mir ihr ___.',['Geheimnis','Geheimniss','Geheimniß'],'-nis hat im Singular nur ein s.'],
['Das Buch ist ___.',['interessant','interresant','intressant'],'Merkwort: inter-essant.'],
['Morgen kommen die ___.',['Ergebnisse','Ergebnise','Ergebniße'],'Im Plural wird aus -nis -nisse.'],
['Wir einigten uns auf einen ___.',['Kompromiss','Kompromiß','Kompromis'],'Kurzer Vokal: ss.'],
['Um die Erde kreist ein ___.',['Satellit','Sattelit','Satelit'],'Merkwort: ein t, zwei l, ein t.'],
['Er will mir immer ___.',['widersprechen','wiedersprechen','widersprächen'],'wider = gegen, wieder = noch einmal']]},
{n:'das/dass-Duell',f:'duell',k:'Zu zweit: Wer zieht das Seil auf seine Seite?',o:['das','dass'],d:[['Ich hoffe, ___ du pünktlich bist.',1],['Das Eis, ___ ich bestellt habe, schmilzt.',0],['Gut, ___ der Regen aufhört.',1],['Hast du ___ gehört?',0],['Es war so still, ___ man die Uhr ticken hörte.',1],['Hier wohnt das Mädchen, ___ Geige spielt.',0],['Sie behauptet, ___ das Rad ihr gehört.',1],['Glaubst du ___ wirklich?',0],['Er ging, ohne ___ es jemand merkte.',1],['Nimm das Buch, ___ oben liegt.',0],['Schön, ___ ihr da seid!',1],['Leider weiß ich ___ nicht mehr.',0]]},
{n:'Komma-Angler',f:'komma',k:'Tippe in die Lücken, in die ein Komma gehört. Vorsicht, eine Falle!',d:[
['Der Kater, der nie Mäuse fängt, schläft auf dem Klavier.','Der eingeschobene Relativsatz braucht zwei Kommas.'],['Er lief los, ohne sich umzudrehen.','Infinitivgruppe mit „ohne … zu“.'],['Frau Adler, unsere Nachbarin, züchtet Kakteen.','Der Einschub steht zwischen zwei Kommas.'],['Er öffnete das Fenster und atmete tief durch.','Vor „und“ steht hier kein Komma.'],['Wenn der Strom ausfällt, zündet Opa Kerzen an.','Zwischen Nebensatz und Hauptsatz steht ein Komma.'],['Wir packten Brote, Decken und Taschenlampen ein.','Aufzählung: Komma, aber nicht vor „und“.'],['Nein, das war nicht geplant.','Ein Ausruf am Anfang wird abgetrennt.'],['Obwohl es spät war, wusste sie, dass er noch wach lag.','Zwei Nebensätze, zwei Kommas.']]},
{n:'Satzglieder sortieren',f:'korb',k:'Welches Satzglied ist markiert? Frage nach und sortiere.',b:['Subjekt','Akkusativobjekt','Dativobjekt','Adverbiale'],d:[['**Der Briefträger** pfeift.',0],['Morgens öffnet **ein alter Mann** das Café.',0],['Heute fehlen **drei Schüler**.',0],['Tom sucht **seinen linken Handschuh**.',1],['**Den Kuchen** hat der Hund gefressen.',1],['Am Abend reparierte sie **die Lampe**.',1],['Das Geschenk gefällt **meiner Oma**.',2],['Ich glaube **dir**.',2],['Sie leiht **ihrem Bruder** das Zelt.',2],['**Im Keller** brennt noch Licht.',3],['Wir treffen uns **nach dem Training**.',3],['**Wegen des Nebels** landete kein Flugzeug.',3]]}
],
7:[
{n:'Escape: Der Prüfungsraum',f:'tresor',k:'Die Tür ist zu. Sechs Aufgaben aus allen Heften führen zum Code.',z:'Die Tür springt auf. An der Tafel steht: „Du kannst mehr, als du denkst.“',d:[
['Der Auftrag verlangt drei Gründe. Du findest fünf. Was tust du?',['die drei besten aufschreiben','alle fünf aufschreiben','nur einen aufschreiben']],
['Welches Zitat ist richtig belegt?',['„Der Weg war weit“ (Z. 6).','„Der Weg war weit (Z. 6)“.','Der Weg war weit, Z. 6.']],
['Welches Stilmittel ist das? „Der Herbst malt die Blätter an.“',['Personifikation','Vergleich','Anapher']],
['Wie heißt „Man schläft besser“ im Nominalstil?',['Verbesserung des Schlafs','Besser schlafen können','Man hat besseren Schlaf']],
['Was passt? „Er sagte, er ___ krank.“',['sei','seie','ist'],'Konjunktiv I von „sein“: er sei.'],
['Was gehört in den Schluss einer Erörterung?',['ein klares, begründetes Ergebnis','ein neues Argument','die Gliederung']]]},
{n:'Kühler Kopf',f:'leben',k:'Zehn Situationen aus der Prüfung, drei Leben. Wie reagierst du?',d:[
['Zu Aufgabe 3 fällt dir seit zwei Minuten nichts ein.',['Platz lassen und später zurückkommen','so lange warten, bis etwas kommt','aufgeben']],
['Ein wichtiges Wort im Text ist dir fremd.',['Zusammenhang nutzen, sonst nachschlagen','Text wechseln','das Wort weglassen und raten']],
['Ein Argument in deinem Schreibplan passt nicht zur Themafrage.',['ersetzen oder streichen','trotzdem verwenden','die Themafrage umschreiben']],
['Dir fehlt mitten im Aufsatz ein Satz.',['Sternchen setzen und den Satz unten ergänzen','die ganze Seite neu schreiben','zwischen die Zeilen quetschen']],
['Du bist zehn Minuten früher fertig.',['gezielt nach eigenen Fehlern suchen','sofort abgeben','eine zweite Einleitung schreiben']],
['Im Auftrag steht „in eigenen Worten“.',['umformulieren','den Satz abschreiben','ein Zitat angeben']],
['Ein Diagramm zeigt 48 Prozent. Welche Umschreibung passt?',['fast die Hälfte','mehr als die Hälfte','ein Viertel']],
['Deine E-Mail geht an die Bürgermeisterin.',['„Sie“ und „Ihnen“ großschreiben','„du“ verwenden','ohne Anrede beginnen']],
['In der Inhaltsangabe willst du einen witzigen Wortwechsel wiedergeben.',['knapp und sachlich zusammenfassen','wörtlich abschreiben','eigene Witze ergänzen']],
['Vor dir liegen zwei Aufgabengruppen.',['beide ansehen, dann eine ganze Gruppe wählen','sofort die erste nehmen','aus beiden Gruppen mischen']]]},
{n:'Viererbande: Fachwörter',f:'vierer',k:'16 Fachwörter, vier Gruppen. Beim vierten Fehler ist Schluss.',d:[['Stilmittel',['Metapher','Ironie','Anapher','Alliteration']],['Zeitungstexte',['Glosse','Bericht','Reportage','Kommentar']],['Satzglieder',['Subjekt','Prädikat','Dativobjekt','Adverbiale']],['Teile der Erörterung',['Einleitung','Themafrage','Wendepunkt','Schluss']]]},
{n:'Das letzte Rätsel',f:'kreuz',k:'Kreuzworträtsel quer durch alle sieben Hefte.',d:{"b":9,"h":15,"w":[["BASISSATZ","erster Satz der Inhaltsangabe",1,3,1],["KARIKATUR","Zeichnung, die übertreibt und kritisiert",0,4,0],["ARGUMENT","besteht aus Behauptung, Begründung und Beispiel",1,9,0],["BETREFF","nennt in der E-Mail das Anliegen",8,7,1],["APPELL","fordert am Ende einer Rede zum Handeln auf",6,6,1],["ZITAT","wörtlich übernommene Textstelle",3,3,1],["GLOSSE","kurzer, spöttischer Zeitungstext",3,9,1],["KOMMA","Zeichen vor „weil“ und „dass“",5,0,1],["SYNONYM","Wort mit fast gleicher Bedeutung",2,1,0],["PRÄSENS","Zeitform der Inhaltsangabe",0,13,0]]}}
]};
if(typeof module!=='undefined')module.exports={SP,HEFT};
