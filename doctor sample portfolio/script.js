
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const end=()=>$('#intro').classList.add('off');$('#skip').onclick=end;setTimeout(end,calm?0:3200);
all('.slot[data-src]').forEach(e=>{e.style.backgroundImage=`url("${e.dataset.src}")`;e.textContent=''});
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});all('.rv').forEach(e=>io.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const b=e.target,n=+b.dataset.n,dp=n%1?1:0;let t0;const step=t=>{t0??=t;const p=calm?1:Math.min((t-t0)/1500,1);b.textContent=(n*p).toFixed(dp);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}));all('[data-n]').forEach(e=>co.observe(e))}
const scroll=()=>{const p=scrollY/(document.body.scrollHeight-innerHeight||1);$('#mark').style.transform=`translateY(${p*(innerHeight-3)}px)`;const r=$('.tl').getBoundingClientRect();$('#prog').style.transform=`scaleY(${Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height))})`};addEventListener('scroll',scroll,{passive:true});scroll();
all('[data-s]').forEach(b=>b.onclick=()=>$('#car').scrollBy({left:b.dataset.s*($('#car').clientWidth+20),behavior:calm?'auto':'smooth'}));
all('[data-f]').forEach(b=>b.onclick=()=>{all('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-t]').forEach(c=>c.hidden=b.dataset.f!='all'&&c.dataset.t!=b.dataset.f)});
const Q=[['He explained every option until I understood it.','Sample patient quote'],['A thoughtful colleague who puts evidence first.','Sample colleague quote']];let i=0;
$('#nq').onclick=()=>{const q=$('#q');q.style.opacity=0;setTimeout(()=>{i=(i+1)%Q.length;q.textContent=`“${Q[i][0]}”`;$('#who').textContent=Q[i][1];q.style.opacity=1},calm?0:350)};
$('#f').onsubmit=e=>{e.preventDefault();$('#ok').textContent='Demo only: nothing was sent. Connect a form service before going live.'};
all('.copy').forEach(b=>b.onclick=()=>navigator.clipboard.writeText(b.previousElementSibling.textContent).then(()=>b.textContent='Copied',()=>b.textContent='Select and copy'));
let mx=0,my=0;addEventListener('pointermove',e=>{if(calm)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;$('#portrait').style.transform=`perspective(900px) rotateY(${mx*7}deg) rotateX(${-my*5}deg)`});
const draw2=()=>all('.ecg path').forEach(p=>{const t=p.parentNode.getBoundingClientRect().top;p.style.strokeDashoffset=calm?0:1-Math.max(0,Math.min(1,(innerHeight-t)/(innerHeight*.5)))});addEventListener('scroll',draw2,{passive:true});draw2();
all('.flip').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);const [m,f]=b.firstElementChild.children;m.setAttribute('aria-hidden',on);f.setAttribute('aria-hidden',!on)});
all('[data-m]').forEach(b=>b.onclick=()=>{all('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#mode').textContent=b.dataset.m==='1'?'Video consultation by appointment. A link is shared after booking (sample).':'Sample Heart Clinic, Example Road, Pune. Mon to Sat, by appointment.';$('#f').querySelectorAll('select')[1].selectedIndex=+b.dataset.m});
/* 3D double helix */
try{const c=$('#bg'),R=new THREE.WebGLRenderer({canvas:c,alpha:true}),S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,1,100),g=new THREE.Group(),pts=[];cam.position.z=18;
for(let k=0;k<70;k++){const a=k*.3,y=k*.24-8.4,x=Math.cos(a)*3,z=Math.sin(a)*3;pts.push(new THREE.Vector3(x,y,z),new THREE.Vector3(-x,y,-z))}
const geo=new THREE.BufferGeometry().setFromPoints(pts);g.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0x14b8a6,size:.25})),new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0x3b7a9c})));g.rotation.z=.5;S.add(g);
const draw=()=>{const w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}R.render(S,cam)};
const loop=()=>{g.rotation.y+=.003;g.rotation.x+=(my*.4-g.rotation.x)*.04;g.position.x+=(mx*2-g.position.x)*.04;draw();requestAnimationFrame(loop)};calm?draw():loop()}catch(e){}
