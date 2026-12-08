/* v3: files at repo root, falls back to assets/ folders */
/* ========= EDIT ME ========= */
const CFG={
  unlock:'2026-12-10T00:00:00+05:30',            // birthday unlock moment (IST). Change this line to unlock earlier/later.
  musicFile:'music.mp3',            // put your legally owned audio here
  photos:[
    {src:'photo1.jpg',cap:'My favourite smile in the entire world.'},
    {src:'photo2.jpg',cap:'Madam Ji, aap itni pyaari kyun ho?'},
    {src:'photo3.jpg',cap:'How can someone be this beautiful?'}],
  reasons:['Your beautiful smile.','The happiness your messages bring me.','The way you make ordinary moments special.','Your beautiful eyes.','Your presence in my life.','The excitement of talking to you.','The little things that remind me of you.','Our journey since Class 9.','The day you said YES.','The comfort of knowing you are there.','Your dreams and ambitions.','Your uniqueness.','The memories we already share.','The memories we have yet to create.','The way distance makes me value our time.','The happiness I feel when you are happy.','The future moments I look forward to.','The person you are.','Simply because you are Abhilasha — my Kuchu Puchu.'],
  infinite:'Infinite reasons. I could never finish this list.',
  dreams:[['🌙','Meeting after being apart'],['🤗','A long-awaited hug'],['🤝','Walking hand in hand'],['🎂','Birthdays together'],['🌇','Watching a sunset'],['✈️','Travelling together'],['📸','Our first couple photo'],['💞','Making beautiful memories']]
};
/* =========================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3200)}

/* photos with graceful fallback */
const ph=i=>CFG.photos[i%CFG.photos.length].src;
const fallback="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a1d7a"/><stop offset="1" stop-color="#c9376f"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/><circle cx="150" cy="150" r="52" fill="#ffffff33"/><path d="M60 360q90-170 180 0z" fill="#ffffff33"/><text x="150" y="388" text-anchor="middle" font-size="16" fill="#fff" font-family="Georgia">Add her photo here</text></svg>');
function bindImg(img,src){let t=0;img.onerror=()=>{if(!t++){img.src=src.includes('/')?src.split('/').pop():'assets/images/'+src}else{img.onerror=null;img.src=fallback}};img.loading='lazy';img.decoding='async';img.src=src}
$$('img[data-photo]').forEach(i=>bindImg(i,ph(+i.dataset.photo)));
const ring=$('#ring');CFG.photos.forEach((p,i)=>{const d=document.createElement('div');d.className='pol';d.style.setProperty('--a',i*360/CFG.photos.length+'deg');d.innerHTML='<img alt="Abhilasha"><span></span>';d.querySelector('span').textContent=p.cap;bindImg(d.querySelector('img'),p.src);ring.append(d)});
ring.onclick=()=>ring.classList.toggle('pause');

/* sky */
const sky=$('#sky'),sc=sky.getContext('2d');let stars=[];
function sizeSky(){sky.width=innerWidth;sky.height=innerHeight;stars=Array.from({length:Math.min(170,innerWidth/5)},()=>({x:Math.random()*sky.width,y:Math.random()*sky.height,r:Math.random()*1.4+.2,p:Math.random()*6}))}
function drawSky(t){sc.clearRect(0,0,sky.width,sky.height);const g=sc.createRadialGradient(sky.width*.8,sky.height*.15,0,sky.width*.8,sky.height*.15,160);g.addColorStop(0,'rgba(255,240,200,.35)');g.addColorStop(1,'rgba(255,240,200,0)');sc.fillStyle=g;sc.fillRect(0,0,sky.width,sky.height);stars.forEach(s=>{sc.globalAlpha=.4+.6*Math.abs(Math.sin(t/1400+s.p));sc.fillStyle='#fff';sc.beginPath();sc.arc(s.x,s.y,s.r,0,7);sc.fill()});sc.globalAlpha=1;if(!RM)requestAnimationFrame(drawSky)}
sizeSky();addEventListener('resize',()=>{sizeSky();fx.width=innerWidth;fx.height=innerHeight});requestAnimationFrame(drawSky);

/* effects: confetti + fireworks */
const fx=$('#fx'),fc=fx.getContext('2d');fx.width=innerWidth;fx.height=innerHeight;let P=[],run=false;
function loop(){fc.clearRect(0,0,fx.width,fx.height);P=P.filter(p=>p.l>0);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=p.f||1;p.l--;p.rot+=p.vr;fc.globalAlpha=Math.min(1,p.l/30);fc.fillStyle=p.c;if(p.t==='c'){fc.save();fc.translate(p.x,p.y);fc.rotate(p.rot);fc.fillRect(-3,-5,6,10);fc.restore()}else{fc.beginPath();fc.arc(p.x,p.y,p.s,0,7);fc.fill()}});fc.globalAlpha=1;P.length?requestAnimationFrame(loop):run=false}
function add(a){P.push(...a);if(!run&&!RM){run=true;loop()}}
const GOLD=['#e8c27a','#ffd9ea','#e0457b','#cdb8ff','#fff7ec'];
function confetti(n=140){add(Array.from({length:n},()=>({t:'c',x:Math.random()*fx.width,y:-10,vx:Math.random()*4-2,vy:Math.random()*3+2,g:.05,l:200,c:GOLD[Math.random()*5|0],rot:0,vr:Math.random()*.3}))) }
function firework(x=Math.random()*fx.width,y=Math.random()*fx.height*.5){const c=GOLD[Math.random()*5|0];add(Array.from({length:55},(_,i)=>{const a=i/55*6.283,s=Math.random()*4+1.5;return{t:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.04,f:.985,l:70+Math.random()*30,s:2,c,rot:0,vr:0}}))}
async function show(n=6){for(let i=0;i<n;i++){firework();await wait(350)}}
function hearts(n=24){for(let i=0;i<n;i++)setTimeout(()=>{const h=document.createElement('span');h.className='fh';h.textContent='♥';h.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*22}px;--dx:${Math.random()*80-40}px;animation-duration:${6+Math.random()*6}s`;$('#hearts').append(h);setTimeout(()=>h.remove(),13000)},i*120)}
function balloons(){if(RM)return;for(let i=0;i<10;i++){const b=document.createElement('div');b.className='balloon';b.style.cssText=`left:${5+Math.random()*90}%;background:${GOLD[i%5]};--dx:${Math.random()*80-40}px;animation-duration:${6+Math.random()*4}s;animation-delay:${Math.random()}s`;document.body.append(b);setTimeout(()=>b.remove(),11000)}}
let ambient;function startAmbient(){if(!RM&&!ambient){hearts(8);ambient=setInterval(()=>hearts(2),2500)}}

/* music */
const aud=$('#aud');let fade;
aud.src=CFG.musicFile;
aud.addEventListener('error',()=>{if(!aud.dataset.t){aud.dataset.t=1;aud.src='assets/audio/music.mp3';play();return}$('#song').textContent='Add assets/audio/music.mp3'});
function play(){aud.volume=0;aud.play().then(()=>{$('#player').classList.add('playing');$('#pp').textContent='❚❚';clearInterval(fade);fade=setInterval(()=>{const v=+$('#vol').value;aud.volume=Math.min(v,aud.volume+.05);if(aud.volume>=v)clearInterval(fade)},150)}).catch(()=>{})}
function pause(){aud.pause();$('#player').classList.remove('playing');$('#pp').textContent='▶'}
$('#pp').onclick=()=>aud.paused?play():pause();$('#vol').oninput=e=>aud.volume=+e.target.value;
$('#fs').onclick=()=>{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.().catch(()=>{})};

/* opening */
$('#tap').onclick=async()=>{$('#tap').remove();document.body.classList.add('lit');play();startAmbient();const L=$$('#introLines p');for(const p of L){p.classList.add('on');await wait(RM?200:2600)}await wait(900);$('#introLines').style.display='none';const h=$('#hero');h.style.display='flex';await wait(50);h.classList.add('on')};
$('#begin').onclick=()=>{$('#intro').classList.add('hidden');if(Date.now()<new Date(CFG.unlock)&&!location.search.includes('preview'))showCountdown();else unlock()};

/* countdown (IST via fixed +05:30 offset) */
function showCountdown(){$('#countdown').classList.remove('hidden');scrollTo(0,0);const t=()=>{const d=new Date(CFG.unlock)-Date.now();if(d<=0){clearInterval(iv);$('#countdown').classList.add('hidden');unlock();return}const s=d/1000|0;$('#cd-d').textContent=s/86400|0;$('#cd-h').textContent=s%86400/3600|0;$('#cd-m').textContent=s%3600/60|0;$('#cd-s').textContent=s%60};const iv=setInterval(t,1000);t()}
function unlock(){$('#story').classList.remove('hidden');scrollTo(0,0);confetti();show(8);hearts(30);seqObs();play&&aud.paused&&aud.src&&0}

/* reveal on scroll */
function seqObs(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);if(el.classList.contains('seq'))[...el.children].forEach((c,i)=>setTimeout(()=>c.classList.add('in'),RM?0:i*1300));else if(el.classList.contains('paper'))[...el.children].forEach((c,i)=>setTimeout(()=>c.classList.add('in'),RM?0:i*1500));else el.classList.add('in')}),{threshold:.35});$$('.rv,.seq').forEach(e=>io.observe(e));window._io=io}

/* hug */
$('#hug').onclick=()=>{$('#hugMsg').classList.remove('hidden');hearts(30);confetti(40);$('#hugMsg').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})};

/* reasons */
const cards=$('#cards');let opened=0;[...CFG.reasons,CFG.infinite].forEach((r,i)=>{const b=document.createElement('button');b.className='card';b.setAttribute('aria-label','Reason '+(i+1));b.innerHTML=`<i><span class="f">${i<19?'♡':'∞'}</span><span class="b"></span></i>`;b.querySelector('.b').textContent=r;b.onclick=()=>{if(b.classList.contains('open'))return;b.classList.add('open');opened++;$('#rcount').textContent=opened>=20?'19 reasons unlocked… and infinite more ♡':`${Math.min(opened,19)} of 19 unlocked`;if(opened===19)confetti(80)};cards.append(b)});

/* cake */
$('#blow').onclick=()=>{$('#cakeSvg').classList.add('out');$('#blow').classList.add('hidden');$('#cut').classList.remove('hidden');$('#wishTxt').textContent='Your wish is on its way ✨';$('#hbd').classList.remove('hidden');chime();confetti(200);show(7);balloons();hearts(20)};
$('#cut').onclick=()=>{$('#cut').classList.add('hidden');const s=$('#cakeSvg');s.style.transition='transform .6s';s.style.transform='rotate(-3deg) scale(1.03)';setTimeout(()=>{s.style.transform='';$('#slice').classList.remove('hidden');confetti(80);hearts(18);$('#slice').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})},700)};
function chime(){try{const c=new(window.AudioContext||window.webkitAudioContext)();[523,659,784,1047].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.type='sine';o.connect(g);g.connect(c.destination);const t=c.currentTime+i*.18;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.start(t);o.stop(t+1)})}catch(e){}}

/* future dreams */
$('#dreams').innerHTML=CFG.dreams.map(d=>`<div class="dream"><b>${d[0]}</b>${d[1]}</div>`).join('');

/* letter, gift */
$('#env').onclick=()=>{$('#env').classList.add('hidden');const p=$('#paper');p.classList.remove('hidden');hearts(14);window._io&&window._io.observe(p);p.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
$('#box').onclick=e=>{const b=e.currentTarget;if(b.classList.contains('open'))return;b.classList.add('open');setTimeout(()=>{$('#giftOut').classList.remove('hidden');confetti(120);hearts(24);show(4)},700)};

/* easter eggs */
$$('.egg[data-msg]').forEach(e=>e.onclick=()=>{toast(e.dataset.msg);hearts(8)});
$('#goldEgg').onclick=()=>{toast('Whatever the distance, my heart will always find its way to you.');confetti(100);hearts(26)};
$('#replay').onclick=()=>{scrollTo(0,0);setTimeout(()=>location.reload(),300)};

/* finale ambience: fireworks while finale is visible */
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(10);hearts(30);const t=setInterval(()=>{if(!document.querySelector('#finale:hover')&&scrollY<0)clearInterval(t);firework()},2200);setTimeout(()=>clearInterval(t),30000)}}),{threshold:.5}).observe($('#finale'));
