/* ===== EDIT THIS PART ===== */
const C = {
  name: "Jumanah",
  from: "Your best friend",
  gate: "Something for you, Jumanah. Tap to open.",
  hero: "I’m sorry, Jumanah.",
  sub: "You deserve more than a text. So I made you this.",
  letter: [
    "I didn’t mean to be mean to you. I just felt like you wouldn’t care about me, since we’re friends.",
    "But I shouldn’t have reacted so fast, and it was my mistake.",
    "You didn’t deserve that. You deserve the best of everything.",
    "And I’m truly sorry."
  ],
  promises: [
    { t: "I’ll listen first", d: "When something feels off, I’ll ask and actually hear you out before I react." },
    { t: "I’ll own my mistakes", d: "No defending, no deflecting. If I mess up, you’ll hear it from me first." },
    { t: "I’ll show up", d: "Not just with words. On the boring days and the good ones." }
  ],
  moments: [
    { d: "The beginning", t: "The day we became friends", n: "Still one of the best things that ever happened to me." },
    { d: "Our inside jokes", t: "Nobody else gets them", n: "And I wouldn’t want anyone else to." },
    { d: "Today", t: "I miss my best friend", n: "That’s the whole reason this exists." }
  ],
  ask: "Can we be okay again?",
  win: ["Thank you.", "I’m so glad to have you as my best friend. Now come here, you’re getting the biggest hug."]
};
/* ========================== */
const $=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const smooth=el=>el.scrollIntoView({behavior:'smooth',block:'center'});
$('#gateTxt').textContent=C.gate;$('#sub').textContent=C.sub;$('#askH').textContent=C.ask;
$('#letter').innerHTML=C.letter.map(p=>`<p>${p}</p>`).join('')+`<p class="sign">— ${C.from}</p>`;

$('#giftTxt').textContent='For you, '+C.name;
const petals=Array.from({length:12},(_,i)=>`<ellipse class="pt" style="--r:${i*30}deg;--d:${i*.09}s" cx="100" cy="58" rx="20" ry="42" fill="url(#pg)"/>`).join('');
$('#flower').innerHTML=`<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9d7a"/><stop offset="1" stop-color="#e0557f"/></linearGradient><radialGradient id="cg"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffb347"/></radialGradient></defs><path class="stem" d="M100 100 C96 180 106 230 100 292" fill="none" stroke="#4caf7d" stroke-width="7" stroke-linecap="round"/><path class="leaf" d="M100 230 C60 220 45 190 48 178 C82 182 98 205 100 230Z" fill="#4caf7d"/><path class="leaf" style="animation-delay:.9s" d="M101 200 C140 192 156 164 152 152 C118 158 102 178 101 200Z" fill="#3f9d6e"/>${petals}<circle class="ctr" cx="100" cy="100" r="22" fill="url(#cg)"/>`;
$('#promises').innerHTML=C.promises.map(p=>`<button class="card"><div class="in"><div class="face front"><b>${p.t}</b><small>Tap to read</small></div><div class="face back">${p.d}</div></div></button>`).join('');
$('#tl').innerHTML=C.moments.map(m=>`<div class="ev"><span>${m.d}</span><h3>${m.t}</h3><p style="color:var(--soft)">${m.n}</p></div>`).join('');
document.querySelectorAll('.card').forEach(c=>c.onclick=()=>c.classList.toggle('flip'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.ev').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});

/* floating hearts: cached colour, DPR-aware, paused when hidden */
const fx=$('#fx'),f=fx.getContext('2d'),boom=$('#boom'),g=boom.getContext('2d');
let W,H,D,rose,hearts=[],raf;
const col=()=>rose=getComputedStyle(document.documentElement).getPropertyValue('--rose').trim();
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;for(const c of [fx,boom]){c.width=W*D;c.height=H*D}f.setTransform(D,0,0,D,0,0);g.setTransform(D,0,0,D,0,0);col()}
size();addEventListener('resize',size);
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',col);
const N=innerWidth<600?14:24;
for(let i=0;i<N;i++)hearts.push({x:Math.random()*W,y:Math.random()*H,s:10+Math.random()*20,v:.25+Math.random()*.45,p:Math.random()*6,a:.15+Math.random()*.3,e:['♥','✦','♡'][i%3]});
function loop(t){f.clearRect(0,0,W,H);f.fillStyle=rose;
  for(const h of hearts){h.y-=h.v;h.x+=Math.sin(t/1600+h.p)*.35;if(h.y<-40){h.y=H+40;h.x=Math.random()*W}f.globalAlpha=h.a;f.font=h.s+'px serif';f.fillText(h.e,h.x,h.y)}
  raf=requestAnimationFrame(loop)}
raf=requestAnimationFrame(loop);
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden)raf=requestAnimationFrame(loop)});

/* open, type, then guide her down */
function burst(x,y,n){const ps=[];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=4+Math.random()*13;ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,s:16+Math.random()*30,e:['♥','💖','💗','🌸','✨'][i%5],l:1})}
  (function go(){g.clearRect(0,0,W,H);g.fillStyle=rose;let live=0;for(const p of ps){p.vy+=.22;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.l-=.006;if(p.l>0){live++;g.globalAlpha=p.l;g.font=p.s+'px serif';g.fillText(p.e,p.x,p.y)}}live?requestAnimationFrame(go):g.clearRect(0,0,W,H)})()}
/* music: starts on her first tap (browsers require a tap), fades in, loops */
const bgm=$('#bgm');let muted=false,started=false;
function playMusic(){bgm.volume=0;bgm.play().then(()=>{started=true;$('#mute').classList.add('show');let v=0;const t=setInterval(()=>{v=Math.min(v+.02,.7);bgm.volume=v;if(v>=.7)clearInterval(t)},120)}).catch(()=>{})}
$('#mute').onclick=()=>{muted=!muted;bgm.muted=muted;$('#mute').textContent=muted?'🔇':'🔊'};
document.addEventListener('visibilitychange',()=>{if(!started)return;document.hidden?bgm.pause():bgm.play().catch(()=>{})});

$('#env').onclick=async()=>{
  playMusic();
  $('#env').classList.add('open');await sleep(850);$('#gate').classList.add('gone');
  $('#gift').classList.add('show');await sleep(1500);burst(W/2,H*.45,130);await sleep(600);burst(W*.2,H*.6,50);burst(W*.8,H*.6,50);await sleep(3200);
  $('#gift').classList.remove('show');document.body.classList.remove('locked');
  await sleep(900);const el=$('#typed');
  for(const ch of C.hero){el.textContent+=ch;await sleep(/[,.]/.test(ch)?380:80)}
  $('#sub').classList.add('show');await sleep(900);$('#hint').classList.add('show');
};
$('#hint').onclick=()=>$('#letterSec').scrollIntoView({behavior:'smooth'});

/* tap-to-read letter */
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('#more').classList.add('show');o.disconnect()}}),{threshold:.6}).observe($('#letter'));
$('#go').onclick=()=>$('#go').closest('section').nextElementSibling.scrollIntoView({behavior:'smooth'});

/* runaway No (moves with transform, not layout) */
const no=$('#no'),yes=$('#yes');let tries=0;
const nos=["No","Are you sure?","Really?","Think again…","Pretty please?","Last chance!","Okay, that’s just rude"];
function dodge(e){e.preventDefault();tries++;no.textContent=nos[Math.min(tries,nos.length-1)];no.classList.add('run');
  const x=8+Math.random()*(innerWidth-no.offsetWidth-16),y=8+Math.random()*(innerHeight-no.offsetHeight-16);
  no.style.transform=`translate3d(${x}px,${y}px,0)`;yes.style.transform=`scale(${Math.min(1+tries*.1,1.8)})`}
no.addEventListener('pointerenter',dodge);no.addEventListener('touchstart',dodge,{passive:false});no.addEventListener('click',dodge);

/* yes: heart burst */
yes.onclick=()=>{
  $('#btns').style.display='none';no.remove();$('#after').innerHTML=`<b>${C.win[0]}</b>${C.win[1]}`;$('#after').classList.add('show');
  const ps=[];for(let i=0;i<110;i++){const a=Math.random()*6.28,v=4+Math.random()*12;ps.push({x:W/2,y:H*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,s:14+Math.random()*26,e:['♥','💖','✨','🌸'][i%4],l:1})}
  (function go(){g.clearRect(0,0,W,H);let live=0;
    for(const p of ps){p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.l-=.007;if(p.l>0){live++;g.globalAlpha=p.l;g.font=p.s+'px serif';g.fillText(p.e,p.x,p.y)}}
    live?requestAnimationFrame(go):g.clearRect(0,0,W,H)})();
};
