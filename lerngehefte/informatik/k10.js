const DBSQL=`
CREATE TABLE mitglied(id INTEGER PRIMARY KEY, vorname TEXT, nachname TEXT, klasse INTEGER, ort TEXT);
CREATE TABLE kurs(id INTEGER PRIMARY KEY, titel TEXT, tag TEXT, preis INTEGER);
CREATE TABLE buchung(id INTEGER PRIMARY KEY, mitglied_id INTEGER, kurs_id INTEGER, bezahlt TEXT, FOREIGN KEY(mitglied_id) REFERENCES mitglied(id), FOREIGN KEY(kurs_id) REFERENCES kurs(id));
INSERT INTO mitglied VALUES(1,'Lena','Huber',9,'Neustadt'),(2,'Emir','Kaya',10,'Seedorf'),(3,'Mia','Bauer',8,'Neustadt'),(4,'Jonas','Wolf',10,'Bergheim'),(5,'Sofia','Rossi',9,'Seedorf'),(6,'Ben','Fischer',10,'Neustadt'),(7,'Amira','Haddad',8,'Bergheim'),(8,'Luca','Maier',9,'Neustadt');
INSERT INTO kurs VALUES(1,'Klettern','Montag',12),(2,'Kochen','Dienstag',8),(3,'Gitarre','Mittwoch',15),(4,'Robotik','Donnerstag',10),(5,'Tanzen','Freitag',6),(6,'Foto','Montag',10);
INSERT INTO buchung VALUES(1,1,1,'ja'),(2,1,4,'nein'),(3,2,4,'ja'),(4,3,2,'ja'),(5,4,1,'ja'),(6,5,5,'nein'),(7,6,4,'ja'),(8,6,3,'nein'),(9,7,2,'ja'),(10,8,5,'ja'),(11,2,1,'nein'),(12,3,5,'ja');`;
// q: [Frage, richtige Antwort, falsche...]
window.KL=window.KL||{};
KL[10]={titel:"Daten-Profis",unter:"Datenbanken und SQL",sql:1,he:[
{n:1,t:'Daten und Datenbanksystem',q:[
['Was ist eine Datenbank?','eine geordnete Sammlung von Daten','ein Computer mit viel Speicher','ein Programm zum Schreiben von Texten'],
['Was macht das Datenbankmanagementsystem (DBMS)?','Es verwaltet die Daten in der Datenbank.','Es druckt die Daten aus.','Es ist ein anderes Wort für das Internet.'],
['Woraus besteht ein Datenbanksystem?','Datenbank und DBMS','Tastatur und Maus','Tabelle und Diagramm'],
['Was ist ein Datum in der Informatik?','eine einzelne Angabe, zum Beispiel 14','immer ein Kalendertag','ein Kabel'],
['Welches Beispiel nutzt sicher eine Datenbank?','ein Online-Shop','ein Taschenrechner ohne Internet','ein Bleistift'],
['Warum speichert man Daten geordnet?','Damit man sie schnell findet.','Damit sie bunter aussehen.','Damit niemand sie lesen kann.']],
p:[['Datenbank','geordnete Sammlung von Daten'],['DBMS','Programm, das die Daten verwaltet'],['Datenbanksystem','Datenbank und DBMS zusammen'],['Abfrage','Frage an die Datenbank'],['Datum','eine einzelne Angabe']],
l:{s:'Eine {0} ist eine geordnete Sammlung von Daten. Das {1} verwaltet diese Daten. Beides zusammen heißt {2}. Eine Frage an die Datenbank nennt man {3}.',w:['Datenbank','DBMS','Datenbanksystem','Abfrage'],x:['Tastatur']},
b:{t:'Steckt eine Datenbank dahinter?',c:['Ja, sehr wahrscheinlich','Nein'],i:[['Online-Shop',0],['Schulbücherei am PC',0],['Musik-Streaming',0],['Fahrplan-App',0],['Notizzettel',1],['Wanduhr',1],['Gedrucktes Plakat',1]]}},
{n:2,t:'Aufbau einer Tabelle',q:[
['Wie heißt eine Zeile in der Tabelle?','Datensatz','Attribut','Schlüssel'],
['Wie heißt eine Spalte in der Tabelle?','Attribut','Datensatz','Datenbank'],
['Was macht der Primärschlüssel?','Er macht jeden Datensatz eindeutig.','Er schließt die Datenbank ab.','Er sortiert nach dem Alphabet.'],
['Welcher Datentyp passt zu „Lena“?','TEXT','INTEGER','REAL'],
['Welcher Datentyp passt zu 12?','INTEGER','TEXT','REAL'],
['Welcher Datentyp passt zu 3,99?','REAL','INTEGER','TEXT'],
['Warum ist der Nachname kein guter Primärschlüssel?','Zwei Personen können gleich heißen.','Er ist zu lang.','Er ist kein Text.']],
p:[['Datensatz','eine Zeile'],['Attribut','eine Spalte'],['Attributwert','Inhalt einer Zelle'],['Primärschlüssel','macht den Datensatz eindeutig'],['INTEGER','ganze Zahl'],['TEXT','Wörter und Zeichen'],['REAL','Kommazahl']],
l:{s:'Eine Zeile heißt {0}. Eine Spalte heißt {1}. In jeder Zelle steht ein {2}. Der {3} kommt in jeder Tabelle nur einmal vor.',w:['Datensatz','Attribut','Attributwert','Primärschlüsselwert'],x:['DBMS']},
b:{t:'Welcher Datentyp passt?',c:['INTEGER','REAL','TEXT'],i:[['27',0],['1,75',1],['Seedorf',2],['0',0],['09972 12345 (Telefon)',2],['19,99',1],['Montag',2],['150',0]]}},
{n:3,t:'Datenbank oder Tabellenkalkulation?',q:[
['Was bedeutet Redundanz?','Dieselbe Angabe ist mehrfach gespeichert.','Die Daten sind verschlüsselt.','Eine Angabe fehlt.'],
['Warum ist Redundanz ein Problem?','Bei Änderungen vergisst man leicht eine Stelle.','Die Schrift wird kleiner.','Man kann nicht mehr drucken.'],
['Du willst schnell 10 Zahlen addieren. Was passt besser?','Tabellenkalkulation','Datenbank','keines von beiden'],
['50 Personen bearbeiten gleichzeitig Tausende Daten. Was passt besser?','Datenbank','Tabellenkalkulation','Textverarbeitung'],
['Was kann eine Datenbank besonders gut?','Tabellen miteinander verknüpfen','Bilder malen','Texte vorlesen'],
['Was kann eine Tabellenkalkulation besonders gut?','rechnen und Diagramme erstellen','viele Tabellen verknüpfen','Passwörter knacken']],
p:[['Redundanz','Daten sind mehrfach gespeichert'],['Tabellenkalkulation','gut zum Rechnen und für Diagramme'],['Datenbank','gut für viele verknüpfte Daten'],['Abfrage','holt genau die passenden Daten']],
l:{s:'Zum Rechnen und für Diagramme nehme ich eine {0}. Für viele verknüpfte Daten nehme ich eine {1}. Sind Daten mehrfach gespeichert, heißt das {2}. Das führt leicht zu {3}.',w:['Tabellenkalkulation','Datenbank','Redundanz','Fehlern'],x:['Abfragen']},
b:{t:'Was passt besser?',c:['Datenbank','Tabellenkalkulation'],i:[['Kosten der Klassenfahrt ausrechnen',1],['Alle Bücher und Ausleihen der Bücherei',0],['Diagramm zur Handynutzung',1],['Kunden und Bestellungen im Online-Shop',0],['Notendurchschnitt berechnen',1],['Fahrplan für ganz Bayern',0]]}},
{n:4,t:'Das ER-Diagramm',q:[
['Wofür zeichnet man ein ER-Diagramm?','um eine Datenbank zu planen','um Zahlen zu addieren','um ein Netzwerk zu verkabeln'],
['Welche Form hat ein Entitätstyp?','Rechteck','Ellipse','Raute'],
['Welche Form hat ein Attribut?','Ellipse','Rechteck','Raute'],
['Welche Form hat eine Beziehung?','Raute','Ellipse','Rechteck'],
['Wie zeigt man den Primärschlüssel im ER-Diagramm?','Er ist unterstrichen.','Er ist rot.','Er steht in Klammern.'],
['Schüler leiht Buch. Was ist die Beziehung?','leiht','Schüler','Buch']],
p:[['Rechteck','Entitätstyp'],['Ellipse','Attribut'],['Raute','Beziehung'],['unterstrichen','Primärschlüssel'],['ER-Diagramm','Bauplan der Datenbank']],
l:{s:'Das ER-Diagramm ist der {0} einer Datenbank. Ein {1} steht für einen Entitätstyp. Eine {2} steht für ein Attribut. Eine {3} steht für eine Beziehung.',w:['Bauplan','Rechteck','Ellipse','Raute'],x:['Linie']},
b:{t:'Entitätstyp, Attribut oder Beziehung?',c:['Entitätstyp','Attribut','Beziehung'],i:[['Buch',0],['Titel',1],['leiht',2],['Schüler',0],['Klasse des Schülers',1],['bucht',2],['Kurs',0],['Preis',1]]}},
{n:5,t:'Beziehungen und Fremdschlüssel',q:[
['Eine Klasse hat viele Schüler. Jeder Schüler ist in einer Klasse. Welche Beziehung?','1:n','1:1','n:m'],
['Mitglieder buchen viele Kurse. Kurse haben viele Mitglieder. Welche Beziehung?','n:m','1:n','1:1'],
['Ein Mensch hat einen Personalausweis. Welche Beziehung?','1:1','1:n','n:m'],
['Was ist ein Fremdschlüssel?','Er verweist auf den Primärschlüssel einer anderen Tabelle.','Er gehört einer fremden Person.','Er ist ein Passwort.'],
['Was braucht eine n:m-Beziehung?','eine Zwischentabelle','ein zweites Passwort','eine leere Tabelle'],
['In „buchung“ steht mitglied_id = 3. Was bedeutet das?','Die Buchung gehört zu Mitglied Nummer 3.','Es gibt 3 Mitglieder.','Der Kurs kostet 3 €.']],
p:[['1:1','ein Mensch, ein Ausweis'],['1:n','eine Klasse, viele Schüler'],['n:m','viele Mitglieder, viele Kurse'],['Fremdschlüssel','verweist auf eine andere Tabelle'],['Zwischentabelle','löst eine n:m-Beziehung auf']],
l:{s:'Ein {0} verweist auf den {1} einer anderen Tabelle. Bei 1:n steht er auf der {2}-Seite. Bei n:m braucht man eine {3}.',w:['Fremdschlüssel','Primärschlüssel','n','Zwischentabelle'],x:['Raute']},
b:{t:'Welche Beziehung?',c:['1:1','1:n','n:m'],i:[['Mensch – Fingerabdruck-Satz',0],['Verein – Mitglieder (jeder nur in einem)',1],['Schüler – Lehrkräfte',2],['Auto – Kennzeichen',0],['Regal – Bücher',1],['Filme – Schauspieler',2]]}},
{n:6,t:'SELECT … FROM',q:[
['Was steht hinter SELECT?','die Spalten','die Tabelle','die Bedingung'],
['Was steht hinter FROM?','die Tabelle','die Spalten','die Zahl der Zeilen'],
['Was bedeutet der Stern *?','alle Spalten','alle Tabellen','mal rechnen'],
['Womit trennt man mehrere Spalten?','mit einem Komma','mit einem Punkt','mit und'],
['SELECT ort FROM mitglied: Was kommt heraus?','alle Orte','alle Mitglieder mit allen Daten','nur ein Ort']],
p:[['SELECT','Welche Spalten?'],['FROM','Aus welcher Tabelle?'],['*','alle Spalten'],['Komma','trennt mehrere Spalten']],
o:[['Zeige alle Titel der Kurse.',['SELECT','titel','FROM','kurs']],['Zeige Vorname und Ort aller Mitglieder.',['SELECT','vorname',',','ort','FROM','mitglied']],['Zeige alles aus der Tabelle buchung.',['SELECT','*','FROM','buchung']]],
a:[['Zeige alle Vornamen der Mitglieder.','SELECT vorname FROM mitglied'],['Zeige Titel und Preis aller Kurse.','SELECT titel, preis FROM kurs'],['Zeige alle Spalten der Tabelle kurs.','SELECT * FROM kurs'],['Zeige Vorname, Nachname und Klasse aller Mitglieder.','SELECT vorname, nachname, klasse FROM mitglied']]},
{n:7,t:'WHERE: Daten filtern',q:[
['Was macht WHERE?','Es filtert Zeilen.','Es sortiert Zeilen.','Es löscht Spalten.'],
['Wie schreibt man Text in einer Bedingung?',"in Hochkommas: 'Cham'",'ohne Zeichen: Cham','in Klammern: (Cham)'],
['Was bedeutet <> ?','ungleich','größer','gleich'],
["Was findet LIKE 'M%'?",'alles, was mit M beginnt','alles, was mit M endet','genau den Text M%'],
['Beide Bedingungen müssen stimmen. Was nimmst du?','AND','OR','LIKE'],
['Eine von zwei Bedingungen reicht. Was nimmst du?','OR','AND','<>']],
p:[['WHERE','filtert Zeilen'],['=','gleich'],['<>','ungleich'],['>=','größer oder gleich'],['AND','beides muss stimmen'],['OR','eines reicht'],["LIKE 'M%'",'beginnt mit M']],
o:[['Zeige alle Mitglieder aus Neustadt.',['SELECT','*','FROM','mitglied','WHERE','ort','=',"'Neustadt'"]],['Zeige die Titel der Kurse unter 10 €.',['SELECT','titel','FROM','kurs','WHERE','preis','<','10']],['Mitglieder aus Klasse 10 und aus Seedorf.',['SELECT','*','FROM','mitglied','WHERE','klasse','=','10','AND','ort','=',"'Seedorf'"]]],
a:[['Zeige alle Daten der Mitglieder aus Neustadt.',"SELECT * FROM mitglied WHERE ort = 'Neustadt'"],['Zeige die Titel der Kurse, die mehr als 10 € kosten.','SELECT titel FROM kurs WHERE preis > 10'],['Zeige Vornamen aus Klasse 9 und aus Neustadt.',"SELECT vorname FROM mitglied WHERE klasse = 9 AND ort = 'Neustadt'"],['Zeige alle Kurse (alle Spalten) am Montag oder am Freitag.',"SELECT * FROM kurs WHERE tag = 'Montag' OR tag = 'Freitag'"],['Zeige alle Vornamen, die mit L beginnen.',"SELECT vorname FROM mitglied WHERE vorname LIKE 'L%'"]]},
{n:8,t:'Sortieren und auswerten',q:[
['Was macht ORDER BY?','Es sortiert das Ergebnis.','Es filtert das Ergebnis.','Es bestellt etwas.'],
['Was bedeutet DESC?','absteigend','aufsteigend','löschen'],
['Was macht COUNT?','Es zählt.','Es addiert.','Es sucht den größten Wert.'],
['Welche Funktion berechnet den Durchschnitt?','AVG','SUM','MAX'],
['Welche Funktion findet den kleinsten Wert?','MIN','MAX','COUNT'],
['Was macht GROUP BY ort?','Es fasst gleiche Orte zusammen.','Es sortiert die Orte.','Es löscht doppelte Orte.']],
p:[['COUNT','zählen'],['SUM','addieren'],['AVG','Durchschnitt'],['MAX','größter Wert'],['MIN','kleinster Wert'],['ASC','aufsteigend'],['DESC','absteigend'],['GROUP BY','zusammenfassen']],
o:[['Kurse sortiert nach Preis, der teuerste zuerst.',['SELECT','*','FROM','kurs','ORDER BY','preis','DESC']],['Wie viele Mitglieder gibt es?',['SELECT','COUNT(*)','FROM','mitglied']],['Wie viele Mitglieder wohnen in jedem Ort?',['SELECT','ort',',','COUNT(*)','FROM','mitglied','GROUP BY','ort']]],
a:[['Zeige alle Kurse. Der billigste Kurs steht oben.','SELECT * FROM kurs ORDER BY preis ASC'],['Zeige alle Nachnamen von A bis Z.','SELECT nachname FROM mitglied ORDER BY nachname ASC'],['Wie viele Kurse gibt es? Zähle mit COUNT.','SELECT COUNT(*) FROM kurs'],['Wie teuer ist der teuerste Kurs?','SELECT MAX(preis) FROM kurs'],['Zeige jede Klasse und wie viele Mitglieder sie hat.','SELECT klasse, COUNT(*) FROM mitglied GROUP BY klasse']]},
{n:9,t:'JOIN: Tabellen verknüpfen',q:[
['Wofür braucht man JOIN?','um Daten aus mehreren Tabellen zu zeigen','um Tabellen zu löschen','um schneller zu tippen'],
['Was steht hinter ON?','welche Spalten zusammengehören','die Sortierung','der Name der Datenbank'],
['Was verbindet ON meistens?','Fremdschlüssel und Primärschlüssel','zwei Vornamen','zwei Preise'],
['Was bedeutet mitglied.id?','Spalte id aus der Tabelle mitglied','Tabelle id aus der Spalte mitglied','eine Internetadresse'],
['Warum schreibt man den Tabellennamen davor?','Weil es id in mehreren Tabellen gibt.','Weil es schöner aussieht.','Weil SQL nur lange Namen kann.']],
p:[['JOIN','zweite Tabelle dazunehmen'],['ON','was gehört zusammen?'],['mitglied.id','Primärschlüssel'],['buchung.mitglied_id','Fremdschlüssel']],
o:[['Verknüpfe buchung mit kurs.',['SELECT','*','FROM','buchung','JOIN','kurs','ON','buchung.kurs_id','=','kurs.id']],['Zeige die Vornamen und ob bezahlt wurde.',['SELECT','mitglied.vorname',',','buchung.bezahlt','FROM','buchung','JOIN','mitglied','ON','buchung.mitglied_id','=','mitglied.id']]],
a:[['Zeige zu jeder Buchung den Titel des Kurses und ob bezahlt wurde.','SELECT kurs.titel, buchung.bezahlt FROM buchung JOIN kurs ON buchung.kurs_id = kurs.id'],['Zeige zu jeder Buchung den Vornamen und die kurs_id.','SELECT mitglied.vorname, buchung.kurs_id FROM buchung JOIN mitglied ON buchung.mitglied_id = mitglied.id'],['Wer hat noch nicht bezahlt? Zeige Vorname und Nachname.',"SELECT mitglied.vorname, mitglied.nachname FROM buchung JOIN mitglied ON buchung.mitglied_id = mitglied.id WHERE buchung.bezahlt = 'nein'"],['Profi: Zeige Vorname und Kurstitel zu jeder Buchung. Du brauchst zwei JOINs.','SELECT mitglied.vorname, kurs.titel FROM buchung JOIN mitglied ON buchung.mitglied_id = mitglied.id JOIN kurs ON buchung.kurs_id = kurs.id']]},
{n:10,t:'Formulare mit Parameter',q:[
['Wofür gibt es Formulare?','Man kann suchen, ohne SQL zu kennen.','Man kann damit Bilder malen.','Man kann damit drucken.'],
['Was ist ein Parameter?','ein Platzhalter für eine Eingabe','ein fester Wert','eine Tabelle'],
['Was passiert beim Ausführen mit param01?','Die Eingabe wird eingesetzt.','Es wird gelöscht.','Es bleibt immer leer.'],
['Welche Beschriftung hilft am meisten?','Ort eingeben, z. B. Seedorf','Feld 1','param01'],
['Wo findest du Formulare im Alltag?','Suchfeld im Online-Shop','auf der Tastatur','im Diagramm']],
p:[['Formular','Eingabemaske für alle'],['Parameter','Platzhalter'],['Beschriftung','sagt, was man eingeben soll'],['Ausführen','setzt die Eingabe ein']],
l:{s:'Mit einem {0} kann jeder die Datenbank benutzen. Der {1} ist ein Platzhalter. Beim Ausführen wird die {2} eingesetzt. Die {3} erklärt, was man eintippen soll.',w:['Formular','Parameter','Eingabe','Beschriftung'],x:['Raute']},f:1},
{n:11,t:'Eigene Tabellen anlegen',q:[
['Welcher Befehl legt eine Tabelle an?','CREATE TABLE','INSERT INTO','SELECT'],
['Welcher Befehl fügt einen Datensatz ein?','INSERT INTO','CREATE TABLE','WHERE'],
['Was macht PRIMARY KEY?','legt den Primärschlüssel fest','löscht die Tabelle','sortiert die Tabelle'],
['Welcher Datentyp passt zu einem Titel?','TEXT','INTEGER','REAL'],
['Was machst du zuerst?','mit einem ER-Diagramm planen','sofort Daten eintippen','die Datenbank löschen']],
p:[['CREATE TABLE','Tabelle anlegen'],['INSERT INTO','Datensatz einfügen'],['VALUES','die Werte'],['PRIMARY KEY','Primärschlüssel']],
o:[['Lege eine Tabelle snack mit id und name an.',['CREATE TABLE','snack','(','id','INTEGER PRIMARY KEY',',','name','TEXT',')']],['Füge den Snack Apfel mit der id 1 ein.',['INSERT INTO','snack','VALUES','(','1',',',"'Apfel'",')']]],
b:{t:'Bringe Ordnung hinein: Planung, Anlegen oder Füllen?',c:['Planen','Anlegen','Füllen'],i:[['ER-Diagramm zeichnen',0],['CREATE TABLE',1],['INSERT INTO',2],['Attribute sammeln',0],['Datentypen festlegen',0],['Beispieldaten eintragen',2]]},free:1}
]};

// iPad: typografische Anfuehrungszeichen beim Tippen sofort in gerade umwandeln (SQL braucht ')
document.addEventListener('input',e=>{const t=e.target;if(t.tagName!=='TEXTAREA'||!/[\u2018-\u201F]/.test(t.value))return;const a=t.selectionStart;t.value=t.value.replace(/[\u2018-\u201B]/g,"'").replace(/[\u201C-\u201F]/g,'"');t.setSelectionRange(a,a)},true);
