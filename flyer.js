// Flyer downloads in every language (A1 2026-12-14: "auf allen Sprachen, sehr deutlich").
// Adds a highlighted "Flyer" entry to the menus on every page, a gold button in the start-page hero
// and a flyer section right below the hero. Texts follow the language switch of ct.js (html lang).
(function(){
const F=[['de','Deutsch','1,8'],['en','English','1,9'],['el','Ελληνικά','2,1'],['ro','Română','2,5']];
const T={
de:{nav:'Flyer',eye:'Flyer zum Herunterladen',title:'Career Tower auf sechs Seiten – <em>in vier Sprachen</em>',
text:'Leistungen, Ablauf, Stellenanzeige mit einem Klick übernehmen, Statistik & Nachweis, Datenschutz. Zum Weitergeben an Kolleginnen und Kollegen, Träger und Partner.',
btn:'PDF herunterladen',pages:'6 Seiten · PDF',yours:'Ihre Sprache',hero:'Flyer herunterladen'},
en:{nav:'Flyer',eye:'Flyer to download',title:'Career Tower on six pages – <em>in four languages</em>',
text:'Services, workflow, taking over a job ad in one click, statistics & proof of activity, data protection. Share it with colleagues, providers and partners.',
btn:'Download PDF',pages:'6 pages · PDF',yours:'Your language',hero:'Download flyer'},
el:{nav:'Φυλλάδιο',eye:'Φυλλάδιο για λήψη',title:'Το Career Tower σε έξι σελίδες – <em>σε τέσσερις γλώσσες</em>',
text:'Υπηρεσίες, διαδικασία, εισαγωγή αγγελίας με ένα κλικ, στατιστικά και τεκμηρίωση, προστασία δεδομένων. Για να το μοιραστείτε με συναδέλφους, φορείς και συνεργάτες.',
btn:'Λήψη PDF',pages:'6 σελίδες · PDF',yours:'Η γλώσσα σας',hero:'Λήψη φυλλαδίου'}};
const isStart=document.body.dataset.page==='pStart';
const href=isStart?'#flyer':'index.html#flyer';
const url=l=>'assets/flyer/careertower-flyer-'+l+'.pdf';
document.querySelectorAll('.mobile-nav').forEach(n=>{const a=document.createElement('a');a.href=href;a.className='fl-nav';a.dataset.fl='nav';n.appendChild(a)});
const na=document.querySelector('.nav-actions');if(na){const a=document.createElement('a');a.href=href;a.className='fl-pill';a.dataset.fl='nav';na.prepend(a)}
let sec=null;
if(isStart){
  const btns=document.querySelector('.ct-hero-btns');
  if(btns){const a=document.createElement('a');a.className='btn fl-hero-btn';a.href='#flyer';a.innerHTML='<span data-fl="hero"></span><span>↓</span>';btns.prepend(a)}
  const hero=document.querySelector('.ct-hero');
  if(hero){sec=document.createElement('section');sec.className='fl-band';sec.id='flyer';hero.after(sec)}
}
function draw(){
  const lang=(document.documentElement.lang||'de').slice(0,2);const c=T[lang]||T.de;
  document.querySelectorAll('[data-fl="nav"]').forEach(a=>a.textContent='⬇ '+c.nav);
  document.querySelectorAll('[data-fl="hero"]').forEach(s=>s.textContent=c.hero);
  if(!sec)return;
  const order=[...F].sort((a,b)=>(b[0]===lang)-(a[0]===lang));
  sec.innerHTML=`<div class="ct-wrap"><div class="fl-head"><p class="eyebrow">${c.eye}</p><h2>${c.title}</h2><p>${c.text}</p></div>
<div class="fl-grid">${order.map(([l,name,mb])=>`<a class="fl-card${l===lang?' mine':''}" href="${url(l)}" target="_blank" rel="noopener" download="Career-Tower-Flyer-${l.toUpperCase()}.pdf" lang="${l}">
<img src="assets/flyer/${l}.jpg" alt="Career Tower Flyer – ${name}" width="420" height="595" loading="lazy">
<span class="fl-lang">${name}${l===lang?`<small>${c.yours}</small>`:''}</span><span class="fl-meta">${c.pages} · ${mb} MB</span>
<span class="fl-btn">${c.btn} <b>⬇</b></span></a>`).join('')}</div></div>`;
}
draw();
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
