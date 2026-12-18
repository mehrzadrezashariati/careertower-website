// 35-second demo video on the start page (A1 2026-12-17: "Video einbauen", link to send everywhere: careertower.ai/#video).
// Adds a section right below the hero and a hero button. Texts follow the language switch of ct.js (html lang).
(function(){
const T={
de:{eye:'Career Tower in 35 Sekunden',title:'Von der Stellenanzeige zur fertigen Bewerbung',text:'Ein Klick übernimmt die Anzeige. Career Tower schreibt Lebenslauf und Anschreiben passend zur Stelle. Der Mensch prüft und sendet selbst.',note:'Alle Personen, Firmen und Stellen im Video sind frei erfunden.',btn:'Demo anfragen',hero:'Video · 35 Sek.'},
en:{eye:'Career Tower in 5 steps',title:'From job ad to finished application',text:'One click takes over the ad. Career Tower writes a CV and cover letter that fit the job. People review and send it themselves.',note:'Every person, company and job in the video is invented.',btn:'Request a demo',hero:'Video · 47 sec.',src:'assets/video/career-tower-how-it-works-en.mp4',poster:'assets/video/career-tower-how-it-works-en-poster.jpg'},
el:{eye:'Το Career Tower σε 35 δευτερόλεπτα',title:'Από την αγγελία στην έτοιμη αίτηση',text:'Ένα κλικ μεταφέρει την αγγελία. Το Career Tower γράφει βιογραφικό και συνοδευτική επιστολή για τη συγκεκριμένη θέση. Ο άνθρωπος ελέγχει και στέλνει ο ίδιος.',note:'Βίντεο στα γερμανικά. Όλα τα πρόσωπα, οι εταιρείες και οι θέσεις είναι φανταστικά.',btn:'Ζητήστε demo',hero:'Βίντεο · 35 δευτ.'}};
if(document.body.dataset.page!=='pStart')return;
const st=document.createElement('style');st.textContent=`
.vd-band{background:#0b2235;color:#fff;padding:64px 0}
.vd-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:48px;align-items:center}
.vd-band h2{color:#fff;margin:.2em 0 .4em;font-size:clamp(1.9rem,3.2vw,2.8rem);line-height:1.12}#video{scroll-margin-top:80px}.vd-band .eyebrow{color:#d1a654}.vd-band p{color:#c9d3d8;font-size:1.08rem;line-height:1.6}
.vd-band small{display:block;color:#9fb0bb;margin:14px 0 22px}
.vd-band video.wide{aspect-ratio:16/9}
.vd-band video{width:100%;height:auto;aspect-ratio:1/1;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.35);background:#10263a;display:block}
@media(max-width:860px){.vd-grid{grid-template-columns:1fr;gap:28px}.vd-grid video{order:-1}.vd-band{padding:44px 0}}`;
document.head.appendChild(st);
const btns=document.querySelector('.ct-hero-btns');
if(btns){const a=document.createElement('a');a.className='btn btn-light';a.href='#video';a.innerHTML='<span>▶</span><span data-vd="hero"></span>';btns.prepend(a)}
const hero=document.querySelector('.ct-hero');if(!hero)return;
const sec=document.createElement('section');sec.className='vd-band';sec.id='video';hero.after(sec);
sec.innerHTML=`<div class="ct-wrap vd-grid"><div><p class="eyebrow" data-vd="eye"></p><h2 data-vd="title"></h2><p data-vd="text"></p><small data-vd="note"></small><a class="btn btn-light" href="demo.html"><span data-vd="btn"></span><span>↗</span></a></div>
<video controls playsinline preload="metadata" poster="assets/video/career-tower-demo-poster.jpg" width="1080" height="1080"><source src="assets/video/career-tower-demo.mp4" type="video/mp4"></video></div>`;
function draw(){const lang=(document.documentElement.lang||'de').slice(0,2);const c=T[lang]||T.de;
document.querySelectorAll('[data-vd]').forEach(e=>{e.textContent=c[e.dataset.vd]});
const v=sec.querySelector('video'),src=c.src||'assets/video/career-tower-demo.mp4',po=c.poster||'assets/video/career-tower-demo-poster.jpg';
if(v.getAttribute('src')!==src){v.querySelectorAll('source').forEach(x=>x.remove());v.setAttribute('src',src);v.setAttribute('poster',po);v.classList.toggle('wide',!!c.src);v.load()}}
draw();
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if(location.hash==='#video')setTimeout(()=>sec.scrollIntoView(),300);
})();
