'use strict';
let iv=null,ab=null;
const halt=()=>{clearInterval(iv);if(ab)ab.abort();document.querySelectorAll('audio').forEach(a=>a.pause());document.querySelectorAll('.msg').forEach(m=>m.textContent='')};
document.querySelectorAll('button[data-n]').forEach(b=>b.onclick=()=>{halt();const s=b.closest('section'),a=s.querySelector('audio'),m=s.querySelector('.msg');ab=new AbortController();let mal=1;a.currentTime=0;m.textContent='Erstes Hören';a.play();
 a.addEventListener('ended',()=>{if(mal===2){m.textContent='Fertig. Prüfe deine Antworten.';ab.abort();return}mal=2;let t=30;m.textContent='Pause: '+t+' s. Lies deine Notizen.';iv=setInterval(()=>{t--;m.textContent='Pause: '+t+' s. Lies deine Notizen.';if(t<=0){clearInterval(iv);m.textContent='Zweites Hören';a.currentTime=0;a.play()}},1000)},{signal:ab.signal})});
document.querySelectorAll('audio').forEach(a=>a.addEventListener('play',()=>document.querySelectorAll('audio').forEach(x=>{if(x!==a)x.pause()})));
document.getElementById('licht').onclick=()=>{const r=document.documentElement,d=r.dataset.t?r.dataset.t==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.t=d?'light':'dark'};

/* Vom QR-Code aus nur den gesuchten Hörtext zeigen */
const ziel=document.getElementById(location.hash.slice(1));
if(ziel&&ziel.tagName==='SECTION'){const weg=[...document.querySelectorAll('section[id]')].filter(x=>x!==ziel);weg.forEach(x=>x.style.display='none');
const k=document.createElement('button');k.textContent='Alle Hörtexte zeigen';k.onclick=()=>{weg.forEach(x=>x.style.display='');k.remove()};ziel.after(k)}
