'use strict';
const WK=(()=>{
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const feld=(id,l,h='',z=2)=>`<label class="fe" for="${id}"><b>${l}</b>${h?`<span>${h}</span>`:''}</label><textarea id="${id}" rows="${z}" autocomplete="off"></textarea>`;
const g=(r,i)=>r.querySelector('#'+i),wert=(r,i)=>g(r,i).value.trim(),ml=(x)=>[...new Set(x)].slice(0,8).map(y=>`<mark>${e(y)}</mark>`).join(' ');
const an=(r,f)=>{r.addEventListener('input',f);r.addEventListener('change',f);f()};
const zeig=(el,L)=>{el.innerHTML=L.length?'<ul>'+L.map(x=>`<li class="${x[0]}">${x[1]}</li>`).join('')+'</ul>':''};
const KNOPF=t=>`<div class="erg" aria-live="polite"></div><button type="button" class="gr kn">${t}</button>`;
// Wortlisten: Hinweise, keine Urteile
const PRT=new Set('war waren warst hatte hatten hattest wurde wurden kam kamen ging gingen sah sahen gab gaben sagte sagten stand standen lag lagen saß saßen ließ ließen nahm nahmen fand fanden hielt hielten blieb blieben schrieb schrieben rief riefen lief liefen fuhr fuhren stieg stiegen begann begannen dachte dachten wusste wussten brachte brachten trug trugen half halfen sprach sprachen zog zogen schloss schlossen traf trafen aß aßen trank tranken las lasen schlief schliefen fiel fielen spielte spielten machte machten wollte wollten konnte konnten musste mussten durfte durften fragte fragten antwortete erzählte erzählten erklärte erklärten zeigte zeigten wartete warteten lebte lebten kaufte kauften lernte lernten arbeitete arbeiteten gründete gründeten sammelte sammelten stellte stellten setzte setzten legte legten hörte hörten fühlte fühlten räumte räumten verkaufte verkauften weinte weinten lachte lachten startete starteten'.split(' '));
const WERT='super toll cool blöd doof langweilig spannend interessant schön gut schlecht schade leider zum_glück meiner_meinung ich_finde ich_denke ich_glaube gefällt_mir unglaublich wahnsinnig'.split(' ').map(x=>x.replace(/_/g,' '));
const UMG='hey hi hallo leute kriegen kriegt krass cool geil mega bock echt halt irgendwie voll labern chillen nix ne lg ok okay super'.split(' ');
const GEF='angst ängstlich wütend wut traurig trauer froh freude glücklich glück stolz einsam nervös aufgeregt erleichtert enttäuscht müde schämen scham schuld sehnsucht vermisse vermissen hoffe hoffnung fühle fühlt gefühl herz tränen weinen lachen schmerz weh mut mutig unsicher sicher überrascht verzweifelt ruhig zittern zittert kalt warm hasse liebe'.split(' ');
const wo=t=>t.match(/[\p{L}]+/gu)||[],finde=(t,L)=>{const k=' '+t.toLowerCase().replace(/[^\p{L}]+/gu,' ')+' ';return L.filter(x=>k.includes(' '+x+' '))},verg=t=>wo(t.replace(/„[^“]*“/g,' ')).filter(x=>PRT.has(x)),rede=t=>(t.match(/„[^“]{3,}“/g)||[]);
const kurz=x=>x.length>38?x.slice(0,36)+' …':x;
const W={};
W.arg={n:'Argument-Baukasten',o:'Baue ein Argument aus drei Teilen und lass prüfen, was noch fehlt.',
 h:()=>feld('a0','Worum geht es?','Zum Beispiel: Soll es einen Klassenhund geben?',2)+feld('a1','1. Behauptung','Was spricht dafür oder dagegen? Ein Satz.')+feld('a2','2. Begründung','Warum ist das so? Was folgt daraus?',3)+feld('a3','3. Beispiel','Wer, wo, was genau?',3)+KNOPF('Argument prüfen: Prompt kopieren')+'<button type="button" class="zwei ub">In meinen Text übernehmen</button>',
 i(r,c){const T=['Behauptung','Begründung','Beispiel'],w=()=>T.map((_,i)=>wert(r,'a'+(i+1)));const E=r.querySelector('.erg');
  an(r,()=>{const v=w(),L=[];if(v.some(x=>x)){v.forEach((x,i)=>{if(!x)L.push(['x',`<b>${T[i]}</b> fehlt noch.`])});
   if(v[0]&&/[.!?].+[.!?]/.test(v[0]))L.push(['h','Die Behauptung hat mehrere Sätze. Reicht einer?']);
   if(v[1]&&wo(v[1]).length<12)L.push(['h','Die Begründung ist kurz. Frage dich: Und was folgt daraus?']);
   if(v[2]&&wo(v[2]).length<10)L.push(['h','Das Beispiel ist kurz. Wer? Wo? Was genau?']);
   if(v[2]&&/\b(man|viele|manche|leute)\b/i.test(v[2])&&!/\b(mein|meine|meiner|meinem|unser|unsere|unserer)\b/i.test(v[2]))L.push(['h','Im Beispiel steht „man“, „viele“ oder „manche“. Geht es genauer?']);
   if(v.every(x=>x)&&!L.length)L.push(['g','Alle drei Teile sind da. Lass jetzt die Verbindung prüfen.'])}zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const v=w();if(!v[0]){c.sag('Schreibe zuerst mindestens die Behauptung.');g(r,'a1').focus();return}
   c.kop(c.rahmen(`Thema: ${wert(r,'a0')||(c.A?'siehe Aufgabe':'nicht angegeben')}\n`+T.map((x,i)=>`${x}: ${v[i]||'(noch leer)'}`).join('\n'),'MEIN ARGUMENT',`SO HILFST DU MIR
1. Sage mir, welcher der drei Teile (Behauptung, Begründung, Beispiel) am stärksten ist und woran du das merkst.
2. Sage mir, welche Teile noch fehlen oder dünn sind.
3. Stelle mir zu jedem fehlenden oder dünnen Teil genau eine Leitfrage.
4. Prüfe, ob die drei Teile zusammenpassen. Nenne höchstens eine Stelle, an der es hakt.
Liefere mir kein Argument, keine Begründung und kein Beispiel, auch nicht als Vorschlag.`),'Kopiert! Füge den Prompt in die KI ein.')};
  const u=r.querySelector('.ub');if(!c.add)u.remove();else u.onclick=()=>{const t=w().filter(x=>x).join(' ');if(t)c.add(t)}}};
W.eins={n:'Einleitung-und-Schluss-Werkstatt',o:'Baue deinen Anfang oder dein Ende in drei Schritten.',
 h:()=>'<fieldset class="ra"><legend class="sr">Was schreibst du?</legend><label><input type="radio" name="es" value="e" checked> Einleitung</label><label><input type="radio" name="es" value="s"> Schluss</label></fieldset><div class="ef"></div>'+KNOPF('Prüfen lassen: Prompt kopieren')+'<button type="button" class="zwei ub">In meinen Text übernehmen</button>',
 i(r,c){const F_={e:[['Einstieg','Erlebnis, Beobachtung oder aktuelles Beispiel'],['Hinführung','Was hat das mit dem Thema zu tun?'],['Themafrage','Frage nach beiden Seiten, mit Fragezeichen']],s:[['Abwägung','Was wiegt auf beiden Seiten am schwersten?'],['Eigene Position','Wofür bist du?'],['Ausblick','Wunsch, Tipp oder Blick zurück zum Anfang']]};
  const D_=r.querySelector('.ef'),E=r.querySelector('.erg'),mo=()=>r.querySelector('[name=es]:checked').value,m0={e:['','',''],s:['','','']};let akt;
  const bau=()=>{akt=mo();D_.innerHTML=F_[akt].map((x,i)=>feld('e'+i,`${i+1}. ${x[0]}`,x[1])).join('');m0[akt].forEach((x,i)=>g(r,'e'+i).value=x)};
  if(c.A&&/^Schluss|Aufsatzende/.test(c.A.t)||c.A&&/Aufsatzende/.test(c.A.t))r.querySelector('[value=s]').checked=true;bau();
  const f=()=>{if(mo()!==akt)bau();const v=[0,1,2].map(i=>wert(r,'e'+i));m0[akt]=v;const L=[];if(v.some(x=>x)){v.forEach((x,i)=>{if(!x)L.push(['x',`<b>${F_[akt][i][0]}</b> fehlt noch.`])});
    if(akt==='e'){if(v[2]&&!v[2].endsWith('?'))L.push(['h','Die Themafrage endet mit einem Fragezeichen.']);if(/ich finde|meiner meinung|ich bin (für|gegen|der)/i.test(v.join(' ')))L.push(['h','Deine Meinung gehört in den Schluss, nicht in die Einleitung.'])}
    else{if(/(außerdem|hinzu kommt|ein weiteres argument|ferner)/i.test(v.join(' ')))L.push(['h','Ist das ein neues Argument? Im Schluss kommt keines mehr dazu.']);if(v[1]&&/muss jeder selbst|muss jeder selber|kommt darauf an/i.test(v[1]))L.push(['h','Lege dich fest: Wofür bist du?'])}
    const n=wo(v.join(' ')).length;L.push(['g',`${n} Wörter. Gut sind etwa ${akt==='e'?60:70}.`])}zeig(E,L)};an(r,f);
  r.querySelector('.kn').onclick=()=>{const v=m0[akt];if(!v.some(x=>x)){c.sag('Schreibe zuerst mindestens einen Schritt.');return}const n=akt==='e'?'Einleitung':'Schluss';
   c.kop(c.rahmen(F_[akt].map((x,i)=>`${x[0]}: ${v[i]||'(noch leer)'}`).join('\n'),akt==='e'?'MEINE EINLEITUNG':'MEIN SCHLUSS',`SO HILFST DU MIR
1. Sage mir, welcher der drei Schritte schon gut gelungen ist und warum.
2. Sage mir, welcher Schritt fehlt oder noch schwach ist. Stelle mir dazu eine Leitfrage.
3. ${akt==='e'?'Prüfe: Weckt der Einstieg Interesse? Fragt die Themafrage nach beiden Seiten?':'Prüfe: Ist meine Position klar? Habe ich aus Versehen ein neues Argument genannt?'}
Schreibe mir keinen Einstieg, keine Themafrage und keinen Schlusssatz.`),'Kopiert! Füge den Prompt in die KI ein.')};
  const u=r.querySelector('.ub');if(!c.add)u.remove();else u.onclick=()=>{const t=m0[akt].filter(x=>x).join(' ');if(t)c.add(t)}}};
W.inhalt={n:'Zusammenfassungs-Check',o:'Sammle die W-Fragen und finde Stellen, die nicht in eine Zusammenfassung passen.',tx:1,
 h:()=>'<p class="o">Beantworte die Fragen in Stichwörtern. Dann schreibe deinen Text. Der Check läuft beim Schreiben mit.</p>'+feld('w0','Wer kommt vor?')+feld('w1','Was passiert? (höchstens fünf Schritte)','',3)+feld('w2','Warum passiert es?')+feld('w3','Welche Folgen hat es?')+'<h3>Check für deinen Text</h3>'+KNOPF('Zusammenfassung prüfen: Prompt kopieren'),
 i(r,c){const E=r.querySelector('.erg');c.up(r,()=>{const t=c.text(),L=[];if(!t){zeig(E,[['h','Noch kein Text da.']]);return}
   const v=verg(t),z=rede(t).filter(x=>wo(x).length>4),w=finde(t.replace(/„[^“]*“/g,' '),WERT);
   if(v.length)L.push(['h',`Vielleicht Vergangenheit: ${ml(v)} Eine Zusammenfassung steht im Präsens.`]);if(z.length)L.push(['h',`Vielleicht wörtliche Rede: ${ml(z.map(kurz))} Gib den Inhalt mit eigenen Worten wieder. (Titel dürfen in Anführungszeichen stehen.)`]);if(w.length)L.push(['h',`Vielleicht eine Wertung: ${ml(w)} Deine Meinung gehört nicht hinein.`]);
   if(!/„[^“]+“/.test(t))L.push(['x','Der Titel in Anführungszeichen fehlt.']);{const n=(t.match(/[.!?](\s|$)/g)||[]).length;if(n<6)L.push(['h',`${n} ${n===1?'Satz':'Sätze'}. Gefordert sind sechs bis acht.`]);if(n>8)L.push(['h',`${n} Sätze. Gefordert sind sechs bis acht. Was ist nur eine Einzelheit?`])}
   if(!v.length&&!z.length&&!w.length)L.push(['g','Keine auffälligen Stellen gefunden. Lies trotzdem selbst noch einmal.']);zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const t=c.text();if(!t){c.sag('Schreibe zuerst deinen Text.');return}const n=['Wer','Was','Warum','Folgen'].map((x,i)=>wert(r,'w'+i)?`${x}: ${wert(r,'w'+i)}`:'').filter(x=>x).join('\n');
   c.kop(c.rahmen((n?'Meine Stichwörter:\n'+n+'\n\n':'')+t,'MEINE ZUSAMMENFASSUNG',`SO HILFST DU MIR
1. Prüfe den ersten Satz: Sind Titel und Thema genannt? Sage nur, was fehlt, nicht die Lösung.
2. Frage mich nach einem wichtigen Schritt, der fehlt, oder nenne eine Einzelheit, die ich weglassen könnte.
3. Zeige mir Stellen mit Vergangenheit, wörtlicher Rede oder eigener Meinung. Verbessern soll ich selbst.
4. Stelle mir eine Rückfrage zum Zusammenhang (Warum passiert das?).`),'Kopiert! Füge den Prompt in die KI ein.')}}};
W.zitat={n:'Zitat-Helfer',o:'Baue ein Zitat mit Zeilenangabe richtig in deinen Satz ein.',
 h:()=>feld('z0','Dein Satz vor dem Zitat','Zum Beispiel: Im Text heißt es:')+feld('z1','Zitat','Schreibe genau ab, Wort für Wort. Ausgelassenes ersetzt du durch […].',3)+'<div class="zz"><label class="fe" for="z2"><b>von Zeile</b></label><input id="z2" type="number" min="1" inputmode="numeric"><label class="fe" for="z3"><b>bis Zeile</b></label><input id="z3" type="number" min="1" inputmode="numeric"></div><h3>So sieht es aus</h3><p class="aus" id="z4">…</p>'+KNOPF('Passt mein Zitat? Prompt kopieren'),
 i(r,c){const E=r.querySelector('.erg'),A=r.querySelector('#z4'),tx=c.A?(c.A.m.find(x=>x.k==='text')||{z:[]}).z.map(z=>z[1]).join(' '):'';const nor=s=>s.replace(/[„“”"‚‘’']/g,'').replace(/\s+/g,' ').trim();
  const b=()=>{let s=wert(r,'z0'),z=wert(r,'z1').replace(/^[„"“”]([\s\S]*)["“”]$/,'$1'),v=+g(r,'z2').value,n=+g(r,'z3').value;const end='.';z=z.replace(/\.$/,'').replace(/["„]([^"“”]*)["“”]/g,'‚$1‘');
   const zl=!v?'(Z. ?)':!n||n===v?`(Z. ${v})`:n===v+1?`(Z. ${v} f.)`:`(Z. ${v}–${n})`;return{s,z,v,n,t:z?`${s?s+' ':''}„${z}“ ${zl}${end}`:''}};
  an(r,()=>{const x=b(),L=[];A.textContent=x.t||'…';if(x.z){if(!x.v)L.push(['x','Die Zeile fehlt noch.']);if(x.n&&x.n<x.v)L.push(['x','Die zweite Zeile muss größer sein als die erste.']);
    if(!x.s)L.push(['h','Ein Zitat steht nie allein. Schreibe einen Satz davor.']);else if(!/[:,]$/.test(x.s)&&!/\b(dass|wie|als)$/.test(x.s))L.push(['h','Fehlt vor dem Zitat ein Doppelpunkt?']);
    if(tx){const T=x.z.split(/\[…\]|\[\.\.\.\]|…/).map(nor).filter(y=>y);L.push(T.every(y=>nor(tx).includes(y))?['g','Das Zitat steht genau so im Text.']:['x','So steht es nicht im Text. Vergleiche Wort für Wort.'])}
    if(wo(x.z).length>25)L.push(['h','Das Zitat ist lang. Reicht ein Teil mit […]?'])}zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const x=b();if(!x.z){c.sag('Schreibe zuerst dein Zitat.');return}c.kop(c.rahmen(x.t,'MEIN SATZ MIT ZITAT',`SO HILFST DU MIR
1. Sage mir, ob das Zitat zu meinem Satz davor passt und ihn wirklich belegt. Begründe kurz.
2. Wenn es nicht passt, frage mich, wonach ich im Text suchen könnte. Nenne mir kein anderes Zitat.
3. Stelle mir eine Frage, mit der ich das Zitat erklären kann (Was zeigt es?).`),'Kopiert! Füge den Prompt in die KI ein.')}}};
W.adressat={n:'Adressaten-Check',o:'Passen Anrede, Ton und Schluss zu den Menschen, für die du schreibst?',tx:1,
 h:()=>'<fieldset class="ra"><legend>Was schreibst du?</legend><label><input type="radio" name="ad" value="m" checked> Brief, E-Mail</label><label><input type="radio" name="ad" value="l"> Leserbrief</label><label><input type="radio" name="ad" value="r"> Rede</label><label><input type="radio" name="ad" value="a"> Aufruf</label></fieldset>'+feld('d0','An wen schreibst du?','Rolle genügt, zum Beispiel: Besitzerin eines Bauernhofs. Keine echten Namen.')+feld('d1','Was soll der Leser danach tun oder denken?')+'<h3>Check für deinen Text</h3>'+KNOPF('Adressaten prüfen: Prompt kopieren'),
 i(r,c){const E=r.querySelector('.erg'),mo=()=>r.querySelector('[name=ad]:checked').value;if(c.A)r.querySelector(`[value=${/Rede/.test(c.A.t)?'r':/Aufruf/.test(c.A.t)?'a':'m'}]`).checked=true;
  c.up(r,()=>{const t=c.text(),k=mo(),L=[];if(!t){zeig(E,[['h','Noch kein Text da.']]);return}const z=t.split(/\n+/).map(x=>x.trim()).filter(x=>x),anr=z.slice(0,4).find(x=>/^(sehr geehrte|liebe|lieber|guten tag|hallo)/i.test(x));
   if(k!=='a'){if(anr){L.push(['g',`Anrede gefunden: ${ml([kurz(anr)])}`]);if(k!=='r'&&!/,$/.test(anr))L.push(['h','Nach der Anrede steht ein Komma. Danach geht es in einer neuen Zeile klein weiter.'])}else L.push(['x','Am Anfang fehlt eine Anrede.'])}
   if(k==='m'&&!/betreff/i.test(z[0]||''))L.push(['h','E-Mail: Steht am Anfang ein Betreff?']);
   if(k==='m'||k==='l'){const gr=z.slice(-4).find(x=>/(grüße|grüßen|gruß)/i.test(x));if(!gr)L.push(['x','Am Ende fehlt eine Grußformel.']);else L.push(/,$/.test(gr)?['h','Nach der Grußformel steht kein Komma.']:['g','Grußformel gefunden.'])}
   const sie=/(^|[^.!?„\s]\s+)(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/m.test(t),du=/\b(du|dich|dir|dein|deine|deinen|euch|euer|eure)\b/i.test(t);if(sie&&du&&k!=='r')L.push(['h','Du mischst „du/ihr“ und „Sie“. Entscheide dich.']);if(k==='m'&&/\b(können|könnten|würden|haben|möchten) sie\b/.test(t))L.push(['h','Meinst du die Höflichkeitsform? Dann schreibst du „Sie“ groß.']);
   const u=finde(t.replace(anr||'\u0000',' '),UMG);if(u.length)L.push(['h',`Klingt nach Umgangssprache: ${ml(u)} Passt das zu deinen Lesern?`]);
   if((k==='a'||k==='r')&&!/!/.test(t))L.push(['h','Es gibt keinen Ausruf. Wo forderst du auf oder machst Mut?']);if(k==='r'&&!/\?/.test(t))L.push(['h','Eine Frage an die Zuhörer macht die Rede lebendiger.']);
   if(k==='a'&&!/\d/.test(t))L.push(['x','Es steht keine Zahl im Text. Weiß man, wann es losgeht?']);zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const t=c.text();if(!t){c.sag('Schreibe zuerst deinen Text.');return}c.kop(c.rahmen(`Textart: ${({m:'Brief oder E-Mail',l:'Leserbrief',r:'Rede',a:'Aufruf'})[mo()]}\nLeser oder Zuhörer: ${wert(r,'d0')||'siehe Aufgabe'}\nMein Ziel: ${wert(r,'d1')||'siehe Aufgabe'}\n\n${t}`,'MEIN TEXT',`SO HILFST DU MIR
Lies den Text so, als wärst du der Leser oder Zuhörer.
1. Sage mir, wie der Text auf dich wirkt (Ton, Höflichkeit) und an welcher Stelle du das merkst.
2. Prüfe Anrede und ${mo()==='m'||mo()==='l'?'Grußformel':'Appell am Schluss'}: Was passt, was fehlt?
3. Nenne eine Stelle, an der ein Leser noch eine Frage hätte. Stelle mir diese Frage.`),'Kopiert! Füge den Prompt in die KI ein.')}}};
W.gefuehl={n:'Perspektive-und-Gefühle-Check',o:'Bleibst du in der Figur? Für Tagebuch und Fortsetzung.',tx:1,
 h:()=>feld('f0','Was fühlt die Figur gerade?')+feld('f1','Was weiß sie, was weiß sie nicht?')+feld('f2','Was wünscht oder fürchtet sie?')+'<h3>Check für deinen Text</h3>'+KNOPF('Perspektive prüfen: Prompt kopieren'),
 i(r,c){const E=r.querySelector('.erg');c.up(r,()=>{const t=c.text(),L=[];if(!t){zeig(E,[['h','Noch kein Text da.']]);return}const ich=wo(t).filter(x=>/^(ich|mich|mir|mein|meine|meinen|meinem|meiner)$/i.test(x)).length,v=verg(t),ge=finde(t,GEF),fr=(t.match(/\?/g)||[]).length,au=(t.match(/!/g)||[]).length;
   L.push(ich?['g',`Ich-Form gefunden (${ich}-mal).`]:['x','Die Ich-Form fehlt. Die Figur denkt selbst.']);L.push(fr+au?['g',`${fr} ${fr===1?'Frage':'Fragen'} und ${au} ${au===1?'Ausruf':'Ausrufe'} gefunden.`]:['h','Gedanken springen. Gibt es eine Frage oder einen Ausruf?']);
   L.push(ge.length?['g',`Gefühlswörter: ${ml(ge)}`]:['h','Kein Gefühlswort gefunden. Woran merkt man, was die Figur fühlt?']);if(v.length)L.push(['h',`Vergangenheit: ${ml(v)} Was heute passiert ist, steht in der Vergangenheit. Was die Figur jetzt denkt, darf im Präsens stehen.`]);zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const t=c.text();if(!t){c.sag('Schreibe zuerst deinen Text.');return}const n=['Gefühle','Wissen','Wunsch oder Angst'].map((x,i)=>wert(r,'f'+i)?`${x}: ${wert(r,'f'+i)}`:'').filter(x=>x).join('\n');c.kop(c.rahmen((n?'Meine Notizen zur Figur:\n'+n+'\n\n':'')+t,'MEIN TEXT',`SO HILFST DU MIR
1. Nenne eine Stelle, an der man die Figur besonders gut spürt, und sage, warum.
2. Zeige mir eine Stelle, an der die Perspektive verrutscht oder ein Gedanke nicht zur Geschichte passt. Wenn es keine gibt, sage das.
3. Zeige mir einen Gedanken, bei dem das Gefühl noch versteckt ist, und stelle mir dazu eine Frage.`),'Kopiert! Füge den Prompt in die KI ein.')}}};
const UE=[['Ein Nebenjob bringt eigenes Geld.','Man sammelt dabei Erfahrung für den Beruf.','zweites Argument auf derselben Seite',['Hinzu kommt, dass','Trotzdem','Deshalb'],0,'Beide Gedanken sprechen dafür. Du reihst sie aneinander.'],
['Ein Nebenjob bringt viele Vorteile.','Die Schule kann darunter leiden.','Wechsel zur anderen Seite',['Außerdem','Dem steht jedoch gegenüber, dass','Aus diesem Grund'],1,'Hier wechselt die Seite. Du brauchst einen Gegensatz.'],
['Kleidung aus zweiter Hand ist günstig.','Vor allem schont sie die Umwelt.','stärkstes Argument am Ende',['Zunächst','Am wichtigsten ist jedoch, dass','Zum Beispiel'],1,'Das letzte Argument ist das stärkste. Das soll man hören.'],
['Im Internet kann man nichts anprobieren.','Viele Pakete gehen zurück.','Folge',['Obwohl','Hinzu kommt, dass','Deshalb'],2,'Das Zweite ist eine Folge des Ersten.'],
['Tiere brauchen jeden Tag Pflege.','Meine Nachbarin geht auch bei Regen dreimal mit dem Hund hinaus.','Beispiel',['Dagegen','So geht zum Beispiel','Zusammenfassend'],1,'Der zweite Satz ist ein Beispiel für den ersten.'],
['Ein Urlaub am Meer ist schön.','Die Anreise dauert lange.','Einschränkung',['Allerdings','Ebenso','Folglich'],0,'Der zweite Gedanke schränkt den ersten ein.']];
W.ueberl={n:'Überleitungs-Trainer',o:'Übe Verbindungen zwischen Gedanken. Dann prüfe deine eigene.',
 h:()=>'<div class="ue"></div><h3>Deine eigene Überleitung</h3>'+feld('u0','Darum ging es vorher (Stichwort)')+feld('u1','Darum geht es danach (Stichwort)')+feld('u2','Deine Überleitung','Ein ganzer Satz')+KNOPF('Überleitung prüfen: Prompt kopieren'),
 i(r,c){let n=0,p=0;const U=r.querySelector('.ue'),E=r.querySelector('.erg');const zei=()=>{if(n>=UE.length){U.innerHTML=`<p class="aus">${p} von ${UE.length} richtig.</p><button type="button" class="zwei no">Noch einmal</button>`;U.querySelector('.no').onclick=()=>{n=p=0;zei()};return}const x=UE[n];
   U.innerHTML=`<p class="o">Aufgabe ${n+1} von ${UE.length}: ${x[2]}</p><p><b>1</b> ${x[0]}<br><b>2</b> ${x[1]}</p><p>Welche Verbindung passt am Anfang von Satz 2?</p><div class="sa">${x[3].map((y,i)=>`<button type="button" data-i="${i}">${y} …</button>`).join('')}</div><div class="ur" role="status"></div>`;
   U.querySelectorAll('.sa button').forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===x[4];if(ok)p++;U.querySelectorAll('.sa button').forEach((y,i)=>{y.disabled=true;if(i===x[4])y.classList.add('ok')});U.querySelector('.ur').innerHTML=`<p><b>${ok?'Richtig.':'Nicht ganz.'}</b> ${x[5]}</p><button type="button" class="zwei we">Weiter</button>`;const w=U.querySelector('.we');w.onclick=()=>{n++;zei();const q=U.querySelector('button');if(q)q.focus()};w.focus()})};zei();
  an(r,()=>{const t=wert(r,'u2'),L=[];if(t){if(!/[.!?:]$/.test(t))L.push(['h','Fehlt das Satzzeichen am Ende?']);if(/^(und|dann|und dann|auch)\b/i.test(t))L.push(['h','„Und“, „dann“ und „auch“ verbinden nur schwach. Geht es genauer?']);if(!L.length)L.push(['g','Lies die Überleitung laut zwischen den beiden Absätzen.'])}zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const t=wert(r,'u2');if(!t){c.sag('Schreibe zuerst deine Überleitung.');return}c.kop(c.rahmen(`Vorher: ${wert(r,'u0')||'(keine Angabe)'}\nDanach: ${wert(r,'u1')||'(keine Angabe)'}\nÜberleitung: ${t}`,'MEINE ÜBERLEITUNG',`SO HILFST DU MIR
1. Sage mir, welche Beziehung meine Überleitung ausdrückt (Aufzählung, Steigerung, Gegensatz, Folge).
2. Sage mir, ob diese Beziehung zu den beiden Gedanken passt.
3. Wenn nicht, stelle mir eine Frage, mit der ich die richtige Beziehung finde. Nenne mir keine fertige Überleitung.`),'Kopiert! Füge den Prompt in die KI ein.')}}};
delete W.eins;
W.erz={n:'Spannungs-Check',o:'Hat deine Geschichte wörtliche Rede, Gedanken und starke Verben?',tx:1,
 h:()=>feld('s0','Wer erzählt oder erlebt die Geschichte?')+feld('s1','Was ist das Problem?')+feld('s2','Was passiert am Höhepunkt?')+'<h3>Check für deinen Text</h3>'+KNOPF('Spannung prüfen: Prompt kopieren'),
 i(r,c){const E=r.querySelector('.erg');c.up(r,()=>{const t=c.text(),L=[];if(!t){zeig(E,[['h','Noch kein Text da.']]);return}const n=rede(t).length,sg=(t.match(/\b(sagte|sagt|sagten)\b/g)||[]).length,mu=finde(t,['ging','gingen','war','waren','machte','machten','hatte','tat']),ab=t.split(/\n+/).filter(x=>x.trim()).length,kz=t.split(/[.!?]+/).map(x=>wo(x).length).filter(x=>x>0&&x<5).length;
   L.push(n?['g',`Wörtliche Rede: ${n}-mal gefunden.`]:['x','Noch keine wörtliche Rede. Was könnte jemand rufen oder flüstern?']);if(sg>1)L.push(['h',`„sagte“ kommt ${sg}-mal vor. Welches Verb passt genauer?`]);if(mu.length>3)L.push(['h',`Müde Verben: ${ml(mu)} Kannst du eines davon wecken?`]);
   L.push(/\b(dachte|denke|fragte ich mich|überlegte|spürte|fühlte|hoffte)\b/i.test(t)?['g','Gedanken oder Gefühle gefunden.']:['h','Was denkt oder spürt deine Figur gerade?']);L.push(kz?['g',`${kz} sehr ${kz===1?'kurzer Satz':'kurze Sätze'}. Kurze Sätze machen Tempo.`]:['h','Am Höhepunkt helfen kurze Sätze.']);if(wo(t).length>120&&ab<3)L.push(['h','Gliedere deine Geschichte in Absätze.']);zeig(E,L)});
  r.querySelector('.kn').onclick=()=>{const t=c.text();if(!t){c.sag('Schreibe zuerst deinen Text.');return}const n=['Figur','Problem','Höhepunkt'].map((x,i)=>wert(r,'s'+i)?`${x}: ${wert(r,'s'+i)}`:'').filter(x=>x).join('\n');c.kop(c.rahmen((n?'Meine Notizen:\n'+n+'\n\n':'')+t,'MEINE GESCHICHTE',`SO HILFST DU MIR
1. Nenne die Stelle, an der du am meisten mitgefiebert hast, und sage, warum.
2. Nenne eine Stelle, die zu schnell vorbei ist. Stelle mir dazu eine Frage (Was sieht, hört, denkt die Figur?).
3. Prüfe, ob die Handlung logisch ist und der Schluss passt. Stelle mir eine Rückfrage.
Erfinde keine Handlung für mich und schreibe keinen Satz der Geschichte.`),'Kopiert! Füge den Prompt in die KI ein.')}}};
return W})();
