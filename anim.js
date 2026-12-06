/* Career Tower start page: self-running product walk-throughs (fictional data). */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const src=(m,k)=>{const e=m.querySelector('.mk-src [data-k="'+k+'"]');return e?e.textContent:''};
function cursor(m){let c=m.querySelector('.mk-cur');if(!c){c=document.createElement('span');c.className='mk-cur';c.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 2.5l14 8.6-6.4 1.6-3.2 6.3z" fill="#0e2a3b" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';m.appendChild(c)}return c}
function at(m,el,fx=.55,fy=.6){const r=m.getBoundingClientRect(),e=el.getBoundingClientRect();return[e.left-r.left+e.width*fx,e.top-r.top+e.height*fy]}
function stop(m,run){if(m._run!==run)throw 'stop'}
async function move(m,run,el,fx,fy){const c=cursor(m),[x,y]=at(m,el,fx,fy);c.style.opacity=1;c.style.transform=`translate(${x}px,${y}px)`;await sleep(800);stop(m,run)}
async function click(m,run,el){await move(m,run,el);const c=cursor(m);c.classList.add('down');el.classList.add('press');await sleep(200);c.classList.remove('down');el.classList.remove('press');await sleep(250);stop(m,run)}
async function type(m,run,el,txt,ms=22){el.textContent='';for(const ch of txt){el.textContent+=ch;await sleep(ms);stop(m,run)}}
async function cap(m,run,k){const c=m.querySelector('.mk-capt');c.classList.remove('in');await sleep(180);c.textContent=src(m,k);c.classList.add('in');stop(m,run)}
const S={
1:async(m,run)=>{const rows=[...m.querySelectorAll('.mk-row')],b=m.querySelector('[data-a=go]'),t=m.querySelector('[data-a=take]');
 rows.forEach(r=>r.classList.remove('show'));t.classList.remove('done');await cap(m,run,'c1a');await sleep(600);
 await click(m,run,b);b.classList.add('busy');await sleep(700);b.classList.remove('busy');
 for(const r of rows){r.classList.add('show');await sleep(450);stop(m,run)}
 await cap(m,run,'c1b');await click(m,run,t);t.classList.add('done');await sleep(2600)},
2:async(m,run)=>{const rq=[...m.querySelectorAll('.mk-req')],b=m.querySelector('[data-a=go]'),bar=m.querySelector('.mk-bar span'),sc=m.querySelector('.mk-score');
 rq.forEach(r=>r.classList.remove('show','hl'));bar.style.width='0';sc.classList.remove('show');await cap(m,run,'c2a');await sleep(600);
 await click(m,run,b);for(const r of rq){r.classList.add('show');await sleep(520);stop(m,run)}
 bar.style.width='75%';await sleep(700);sc.classList.add('show');await cap(m,run,'c2b');await move(m,run,rq[3],.8,.5);rq[3].classList.add('hl');await sleep(2600)},
3:async(m,run)=>{const f=m.querySelector('.mk-file'),dr=m.querySelector('.mk-drop'),b=m.querySelector('[data-a=go]'),doc=m.querySelector('.mk-doc'),ty=[...doc.querySelectorAll('.ty')],mk=doc.querySelector('mark'),note=doc.querySelector('.mk-note'),acc=m.querySelector('[data-a=acc]');
 f.style.transform='';f.classList.remove('gone');dr.classList.remove('ok','over');doc.classList.remove('show');note.classList.remove('show');mk.classList.remove('flag','fixed');ty.forEach(e=>e.textContent='');b.classList.remove('show');
 await cap(m,run,'c3a');await sleep(500);await move(m,run,f,.5,.5);const c=cursor(m);c.classList.add('down');
 const fr=f.getBoundingClientRect(),dd=dr.getBoundingClientRect();f.style.transform=`translate(${dd.left-fr.left+dd.width/2-fr.width/2}px,${dd.top-fr.top+dd.height/2-fr.height/2}px)`;
 await move(m,run,dr,.5,.55);dr.classList.add('over');c.classList.remove('down');await sleep(350);f.classList.add('gone');dr.classList.remove('over');
 await cap(m,run,'c3b');await sleep(300);dr.classList.add('ok');await sleep(1100);
 b.classList.add('show');await cap(m,run,'c3c');await click(m,run,b);doc.classList.add('show');
 await type(m,run,ty[0],src(m,'m3a'));await type(m,run,ty[1],src(m,'m3b'),14);await type(m,run,ty[2],src(m,'m3c'),22);
 await sleep(300);mk.classList.add('flag');await cap(m,run,'c3d');note.classList.add('show');await sleep(1300);
 await cap(m,run,'c3e');await click(m,run,acc);mk.classList.remove('flag');mk.classList.add('fixed');note.classList.remove('show');await type(m,run,ty[2],src(m,'m3d'),16);await sleep(2800)},
4:async(m,run)=>{const cb=m.querySelector('.c-b'),cc=m.querySelector('.c-c'),it=m.querySelector('[data-id=k2]'),tip=m.querySelector('.mk-tip'),fu=m.querySelector('[data-a=fu]'),p=tip.querySelector('.ty');
 cb.insertBefore(it,cb.querySelector('[data-id=k3]'));it.style.transform='';cb.querySelector('.n').textContent='3';cc.querySelector('.n').textContent='0';tip.classList.remove('show');p.textContent='';
 await cap(m,run,'c4a');await sleep(600);await move(m,run,it,.5,.5);const c=cursor(m);c.classList.add('down');it.classList.add('lift');
 const a=it.getBoundingClientRect(),t=cc.querySelector('p').getBoundingClientRect();it.style.transform=`translate(${t.left-a.left}px,${t.bottom+6-a.top}px)`;
 await move(m,run,cc,.5,.32);c.classList.remove('down');await sleep(300);it.classList.remove('lift');it.style.transition='none';it.style.transform='';cc.appendChild(it);void it.offsetWidth;it.style.transition='';
 cb.querySelector('.n').textContent='2';cc.querySelector('.n').textContent='1';await sleep(700);
 await cap(m,run,'c4b');tip.classList.add('show');await sleep(900);await click(m,run,fu);await type(m,run,p,src(m,'m4f'),18);await sleep(2800)},5:async(m,run)=>{const f=m.querySelector('.mk-file'),dr=m.querySelector('.mk-drop'),secs=[...m.querySelectorAll('.mk-sec')],b=m.querySelector('[data-a=rel]'),ok=m.querySelector('.mk-badge');
 f.style.transform='';f.classList.remove('gone');dr.classList.remove('ok','over','read');secs.forEach(x=>x.classList.remove('show'));b.classList.remove('show');ok.classList.remove('show');
 await cap(m,run,'q1a');await sleep(400);await move(m,run,f,.5,.5);const c=cursor(m);c.classList.add('down');
 const fr=f.getBoundingClientRect(),dd=dr.getBoundingClientRect();f.style.transform=`translate(${dd.left-fr.left+dd.width/2-fr.width/2}px,${dd.top-fr.top+dd.height/2-fr.height/2}px)`;
 await move(m,run,dr,.5,.55);dr.classList.add('over');c.classList.remove('down');await sleep(300);f.classList.add('gone');dr.classList.remove('over');dr.classList.add('ok','read');
 await cap(m,run,'q1b');for(const x of secs){await sleep(650);x.classList.add('show');stop(m,run)}
 await sleep(500);b.classList.add('show');await cap(m,run,'q1c');await click(m,run,b);ok.classList.add('show');await sleep(2200)},
6:async(m,run)=>{const bm=m.querySelector('[data-a=bm]'),toast=m.querySelector('.mk-toast'),fl=[...m.querySelectorAll('.mk-fld')],ty=[...m.querySelectorAll('.mk-fld .ty')];
 toast.classList.remove('show');fl.forEach(x=>x.classList.remove('show'));ty.forEach(e=>e.textContent='');
 await cap(m,run,'q2a');await sleep(900);await cap(m,run,'q2b');await click(m,run,bm);toast.classList.add('show');await sleep(700);
 await cap(m,run,'q2c');for(let i=0;i<fl.length;i++){fl[i].classList.add('show');await type(m,run,ty[i],src(m,ty[i].dataset.src),20)}
 await sleep(400);toast.classList.remove('show');await sleep(2200)},
7:async(m,run)=>{const b=m.querySelector('[data-a=go]'),tabs=m.querySelector('.mk-tabs'),doc=m.querySelector('.mk-doc'),ty=[...doc.querySelectorAll('.ty')],mk=doc.querySelector('mark'),op=m.querySelector('.mk-opts'),o1=m.querySelector('[data-a=o1]');
 tabs.classList.remove('show');doc.classList.remove('show');op.classList.remove('show');mk.classList.remove('flag','fixed');o1.classList.remove('pick');ty.forEach(e=>e.textContent='');
 await cap(m,run,'q4a');await sleep(400);await click(m,run,b);tabs.classList.add('show');doc.classList.add('show');
 await type(m,run,ty[0],src(m,'m3a'));await type(m,run,ty[1],src(m,'m3b'),13);await type(m,run,ty[2],src(m,'m3c'),20);
 mk.classList.add('flag');await cap(m,run,'q4b');await sleep(900);op.classList.add('show');await sleep(900);
 await cap(m,run,'q4c');await click(m,run,o1);o1.classList.add('pick');mk.classList.remove('flag');mk.classList.add('fixed');await type(m,run,ty[2],src(m,'p4o1'),15);await sleep(500);op.classList.remove('show');await sleep(2200)},
8:async(m,run)=>{const pk=m.querySelector('.mk-pkg'),rel=m.querySelector('[data-a=rel]'),op=m.querySelector('[data-a=open]'),win=m.querySelector('.mk-win'),se=m.querySelector('[data-a=sent]'),done=m.querySelector('.mk-badge');
 pk.classList.remove('rel');op.classList.remove('show');win.classList.remove('show');se.classList.remove('show');done.classList.remove('show');
 await cap(m,run,'q5a');await sleep(500);await click(m,run,rel);pk.classList.add('rel');await sleep(600);op.classList.add('show');
 await cap(m,run,'q5b');await click(m,run,op);win.classList.add('show');await sleep(1600);se.classList.add('show');
 await cap(m,run,'q5c');await click(m,run,se);done.classList.add('show');await sleep(2400)},
9:async(m,run)=>{const log=m.querySelector('.sc-log'),bs=[...log.children],dots=m.querySelector('.sc-dots'),wave=m.querySelector('.sc-wave'),mic=m.querySelector('[data-a=mic]'),rd=m.querySelector('[data-a=read]'),ty=b=>b.querySelector('.ty');
 const down=()=>{log.scrollTop=log.scrollHeight};m.classList.remove('talk');bs.forEach(b=>{b.classList.remove('show','speak');const t=ty(b);if(t)t.textContent=''});log.scrollTop=0;dots.classList.remove('show');wave.classList.remove('show');mic.classList.remove('rec');
 const say=async(b,k,ms)=>{dots.classList.add('show');await sleep(1000);stop(m,run);dots.classList.remove('show');b.classList.add('show');down();m.classList.add('talk');const t=ty(b),s=src(m,k);t.textContent='';for(const ch of s){t.textContent+=ch;if(t.textContent.length%12===0)down();await sleep(ms);if(m._run!==run){m.classList.remove('talk');throw 'stop'}}m.classList.remove('talk');down()};
 await sleep(500);await say(bs[0],'sg1',14);await sleep(900);
 await click(m,run,mic);mic.classList.add('rec');wave.classList.add('show');await sleep(900);bs[1].classList.add('show');down();await type(m,run,ty(bs[1]),src(m,'scQ'),34);await sleep(300);wave.classList.remove('show');mic.classList.remove('rec');
 await say(bs[2],'scA',11);await sleep(500);await click(m,run,rd);bs[2].classList.add('speak');m.classList.add('talk');await sleep(2600);m.classList.remove('talk');bs[2].classList.remove('speak');
 await sleep(500);bs[3].classList.add('show');down();await sleep(900);await say(bs[4],'sg2',13);await sleep(3200)}};
async function loop(m){const run={};m._run=run;const n=+m.dataset.anim;
 try{while(m._run===run){await S[n](m,run);cursor(m).style.opacity=0;await sleep(500)}}catch(e){if(e!=='stop')console.error(e)}}
function still(m){m.classList.add('still');m.querySelectorAll('.sc-log>*').forEach(b=>b.classList.add('show'));m.querySelectorAll('.ty[data-src]').forEach(e=>e.textContent=src(m,e.dataset.src));m.querySelectorAll('.mk-drop').forEach(d=>d.classList.add('ok'));m.querySelectorAll('.mk-file').forEach(f=>f.classList.add('gone'))}
const ms=[...document.querySelectorAll('.fl-mock[data-anim]:not(.hw-pane),.ct-chat[data-anim]')];
if(reduce||!('IntersectionObserver' in window)){ms.forEach(still)}else{
const io=new IntersectionObserver(es=>es.forEach(e=>{const m=e.target;if(e.isIntersecting&&e.intersectionRatio>.45){if(!m._run)loop(m)}else if(!e.isIntersecting||e.intersectionRatio<.2){m._run=null}}),{threshold:[0,.2,.45,.7]});
ms.forEach(m=>io.observe(m));}

document.querySelectorAll('.hw-player').forEach(P=>{const panes=[...P.querySelectorAll('.hw-pane')],tabs=[...P.querySelectorAll('[data-step]')];let idx=0,vis=false,cur=null;
 function show(i){panes.forEach((p,k)=>p.classList.toggle('on',k===i));tabs.forEach((t,k)=>{t.classList.toggle('on',k===i);t.classList.toggle('seen',k<i)})}
 async function play(i){if(cur)cur._run=null;idx=i;show(i);const m=panes[i];cursor(m).style.opacity=0;const run={};m._run=run;cur=m;
  try{await sleep(300);await S[+m.dataset.anim](m,run);cursor(m).style.opacity=0;if(m._run===run&&vis)play((i+1)%panes.length)}catch(e){if(e!=='stop')console.error(e)}}
 tabs.forEach((t,k)=>t.addEventListener('click',()=>{vis=true;play(k)}));
 if(reduce||!('IntersectionObserver' in window)){panes.forEach(still);show(0);tabs.forEach((t,k)=>t.addEventListener('click',()=>show(k)));return}
 show(0);new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.4){if(!vis){vis=true;play(idx)}}else if(!e.isIntersecting){vis=false;if(cur)cur._run=null}}),{threshold:[0,.4,.7]}).observe(P)});
// language switch: restart so typed texts follow the new language
document.getElementById('ctLang')&&document.getElementById('ctLang').addEventListener('click',()=>setTimeout(()=>ms.forEach(m=>{if(m._run){m._run=null;setTimeout(()=>loop(m),400)}}),50));
})();
