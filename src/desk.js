const desk = document.getElementById('stage');
const state = Object.create(BootScene.prototype);
const audio = window.AudioContext || window.webkitAudioContext;
let context;
try { if(audio) context=new audio(); } catch {}
const radio=score({sound:{context}});
setInterval(()=>radio.tick(),75);
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
function poster(){return `<svg viewBox="0 0 600 380" aria-hidden="true">
<defs><pattern id="windows" width="12" height="17" patternUnits="userSpaceOnUse"><path fill="#d48b42" d="M2 2h4v9H2z"/></pattern></defs>
<path fill="#c82c18" d="M0 0H600V380H0z"/>
${repeat(25,i=>`<path transform="rotate(${i*14.4} 320 285)" fill="#922316" d="M320 285L270 -300H370Z"/>`)}
<circle cx="323" cy="211" r="151" fill="#ffb638"/><circle cx="323" cy="211" r="160" stroke="#ffe4a1" fill="none"/>
<g stroke="#fff0bb" fill="none" stroke-width="2" transform="rotate(-18 300 200)"><ellipse cx="300" cy="200" rx="320" ry="68"/><ellipse cx="300" cy="200" rx="340" ry="93"/><circle cx="485" cy="122" r="8" fill="#191913"/></g>
<g transform="translate(380 130) rotate(41)"><path fill="#fff2c8" d="M-18 60L-90 450H85L18 60Z"/><path fill="#ef5619" d="M-13 62L0 370L14 62Z"/><path fill="#211f18" d="M-22 35L-51 95L0 69L51 95L22 35L18 -42L0 -125L-18 -42Z"/><path fill="#fff1c0" d="M-17 60L-14 -40L0 -103L14 -40L17 60Z"/><path fill="#ba3019" d="M0 -102L14 -40L17 60H0Z"/><circle r="10" fill="#211f18" stroke="#ffbc43" stroke-width="3"/><path stroke="#211f18" stroke-width="6" d="M-18 42H18M-18 54H18"/></g>
<g fill="#211f18">${repeat(19,i=>`<rect x="${i*33}" y="${295-i*43%63}" width="37" height="150"/><rect x="${i*33+5}" y="${303-i*43%63}" width="22" height="90" fill="url(#windows)"/>`)}
<path d="M24 380V240H52V218H68V176L94 70L120 176V218H136V240H164V380Z"/><path d="M422 380V254H452V220H470V195H480L490 106L500 195H510V220H528V254H558V380Z"/>
<path fill="url(#windows)" d="M453 228H526V356H453zM474 200H506V221H474z"/>
<path fill="#ffd078" d="M94 49L99 63H114L102 72L107 87L94 78L81 87L86 72L74 63H89Z"/><circle cx="94" cy="263" r="27" stroke="#ffe7a4" stroke-width="5"/><path stroke="#ffe7a4" stroke-width="4" d="M94 242V263L109 273M61 223H127M76 180H112"/>
<path d="M0 375L600 318V380H0Z"/></g></svg>`}
function draw(){
 const s=state,e=EPISODES[Math.min(s.turn,11)],save=s.savedCampaign;
 const stats=s.stats?`<aside>${STAT_META.map(({key,label})=>`<div>${label}<strong>${s.stats[key]}</strong><meter min="0" max="100" value="${s.stats[key]}"></meter></div>`).join('')}</aside>`:'';
 let html=`<header>СССР &nbsp; / &nbsp; ${s.screen==='title'?'1991 — 2040':e.year}<button data-do="music" aria-pressed="${radio.on}">♫ MUSIC ${radio.on?'ON':'OFF'}</button>${s.screen==='campaign'?`<button data-do="pause">${s.paused?'RESUME':'PAUSE'}</button>`:''}</header>`;
 if(s.screen==='title') html+=`<section>${poster()}<h1>UNION<br><em>ETERNAL</em></h1><article><small>MOSCOW &nbsp; / &nbsp; AUGUST 1991</small><p>The coup has failed. Fifteen republics are deciding whether to stay. Keep the Soviet Union together through 2040.</p><button class="go" data-do="play">${save?'Continue • '+EPISODES[save.turn].year:'Begin campaign'} →</button>${save?'<button data-do="new">New timeline</button>':''}</article></section>`;
 else if(s.paused||s.screen==='ended') html+=`${poster()}<article><small>STATE RECORD / ${e.year}</small><h2>${s.paused?'Session paused':s.victory?'The Union survives':'The Union dissolves'}</h2><p>${s.paused?'Keep Stability and Union above zero.':s.victory?s.victoryStory():s.stats.unity?'The government lost control.':'The republics walked away.'}</p>${stats}${s.paused?'<button class="go" data-do="pause">Resume</button>':''}<button data-do="new">Restart timeline</button></article>`;
 else html+=`${stats}<main><article><small>MOSCOW • DISPATCH ${s.turn+1} / 12</small><h2>${e.title}</h2><p>${e.body}</p><div id="receipt"></div></article><section><footer>CHOOSE A DIRECTIVE / NET EFFECTS</footer>${CHOICES_BY_YEAR[s.turn].map((id,i)=>{
 const p=POLICIES[id];return `<button class="vote" data-do="${i}"><b>0${i+1}</b><strong>${p.name}</strong>${p.body}<span>${STAT_META.map(({key,label})=>{const n=s.stats[key],d=Math.min(100,Math.max(0,n+(p.effects[key]||0)+(e.pressure[key]||0)+({stability:-1,unity:-1,reserve:-2}[key]||0)))-n;return d?`<i class="${d<0?'loss':''}">${label.slice(0,3)} ${d>0?'+':''}${d}</i>`:''}).join('')}</span></button>`}).join('')}<footer>${save?'AUTOSAVED':'SAVE UNAVAILABLE'} / KEEP STABILITY AND UNION ABOVE ZERO</footer></section></main>`;
 desk.innerHTML=html;
 const receipt=document.querySelector('#receipt');if(receipt&&s.lastReport)receipt.textContent=s.lastReport.split('  /')[0];
 window.scrollTo(0,0);
}
Object.assign(state,{screen:'title',turn:0,savedCampaign:state.readCampaignSave(),renderScreen:draw});
function act(a){
 if(a==='music'){radio.toggle();const btn=desk.querySelector('[data-do=music]');btn.textContent='♫ MUSIC '+(radio.on?'ON':'OFF');btn.setAttribute('aria-pressed',radio.on);return;}
 if(radio.on)radio.sync();
 if(a==='new'&&(!state.savedCampaign||confirm('Replace your saved timeline?')))state.startCampaign();
 if(a==='play')state.savedCampaign?state.continueCampaign():state.startCampaign();
 if(a==='pause'&&state.screen==='campaign'){state.paused=!state.paused;draw()}
 if(/^[012]$/.test(a))state.choosePolicy(+a);
}
desk.onclick=ev=>{const btn=ev.target.closest('button');if(btn)act(btn.dataset.do)};
window.onkeydown=ev=>{if(ev.repeat)return;const k=ev.key.toLowerCase();if(k==='m')act('music');if(k==='p'||k==='escape')act('pause');if(/^[123]$/.test(k))act(String(+k-1));if(k==='enter'&&ev.target===document.body)desk.querySelector('.go,.vote,[data-do=new]')?.click()};
draw();