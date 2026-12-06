/* Funktionen: Scotti in the middle, the features float around him; he picks one and hands it to you. */
(function(){
const st=document.querySelector('.ob-stage');if(!st)return;
const ring=st.querySelector('.ob-ring'),card=st.querySelector('.ob-card'),owl=st.querySelector('.ob-owl');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let chips=[],ang=0,cur=-1,timer=null,vis=true,last=0,sig='';
const feats=()=>[...document.querySelectorAll('#ctFeats .ct-feat')].map(a=>[a.querySelector('h3').textContent,a.querySelector('p').textContent]);
function build(){const f=feats();const s=f.map(x=>x[0]).join('|');if(!f.length||s===sig)return;sig=s;
 ring.innerHTML=f.map((x,i)=>`<button type="button" class="ob-chip" data-i="${i}"><span>${String(i+1).padStart(2,'0')}</span>${x[0].replace(/</g,'&lt;')}</button>`).join('');
 chips=[...ring.children];chips.forEach(c=>c.addEventListener('click',()=>{pick(+c.dataset.i);restart()}));if(cur>=0)pick(cur)}
function place(){const W=st.clientWidth,H=st.clientHeight,n=chips.length,rx=W/2-175,ry=H/2-34;
 chips.forEach((c,i)=>{const a=ang+i*2*Math.PI/n,x=W/2+rx*Math.cos(a),y=H/2+ry*Math.sin(a)+6*Math.sin(ang*3+i);
  c.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${.86+.14*(Math.sin(a)+1)/2})`;c.style.zIndex=Math.round(10+10*Math.sin(a))})}
function frame(t){if(vis&&!reduce){const dt=Math.min(50,t-(last||t));ang+=dt*0.00006;place()}last=t;requestAnimationFrame(frame)}
function pick(i){const f=feats();if(!f[i])return;cur=i;chips.forEach((c,k)=>c.classList.toggle('on',k===i));
 const ch=chips[i],sr=st.getBoundingClientRect(),cr=ch.getBoundingClientRect();
 card.classList.remove('show');void card.offsetWidth;
 card.style.setProperty('--fx',(cr.left+cr.width/2-sr.left-sr.width/2)+'px');card.style.setProperty('--fy',(cr.top+cr.height/2-sr.top-sr.height/2)+'px');
 card.querySelector('small').textContent=String(i+1).padStart(2,'0')+' / '+String(f.length).padStart(2,'0');
 card.querySelector('h3').textContent=f[i][0];card.querySelector('p').textContent=f[i][1];
 card.classList.add('show');st.classList.add('talk');clearTimeout(pick.t);pick.t=setTimeout(()=>st.classList.remove('talk'),1600)}
function next(){if(!vis)return;build();pick((cur+1)%Math.max(1,chips.length))}
function restart(){clearInterval(timer);timer=setInterval(next,5200)}
build();place();new MutationObserver(build).observe(document.getElementById('ctFeats'),{childList:true});
if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting}),{threshold:0}).observe(st);
addEventListener('resize',place);requestAnimationFrame(frame);setTimeout(()=>{next();restart()},700);
})();
