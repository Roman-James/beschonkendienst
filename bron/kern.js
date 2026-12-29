const $=(s,e=document)=>e.querySelector(s),app=$('#app');
const TC=['#c8102e','#1f4fd0','#00705f','#8a1a72','#a34a00','#39444d'],TN=['Team Oliebol','Team Appelflap','Team Kniepertje','Team Bubbels','Team Gourmet','Team Rotje'],KEYS=['A','L','F','J','V','N'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},nl=(v,d=1)=>v.toLocaleString('nl-NL',{minimumFractionDigits:d,maximumFractionDigits:d});
const lin=(v,a,b)=>cl((v-a)/(b-a))*100,pct=v=>Math.round(v*100)+'%';
const KEY='beschonkendienst-1',OPT={rounds:5,streng:1,rnd:true,afl:true,cam:false,mic:false,off:[],straf:'een glas water en een ronde oliebollen halen voor iedereen'};
let S={ph:'setup',teams:[0,1].map(i=>({name:TN[i],who:''})),match:0,opt:{...OPT}},mute=false,shown=0,stop=null,ac=null,msg='',playing=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

// geluid
const wake=()=>{try{ac??=new AudioContext();ac.resume()}catch{}};
function beep(f,d=.12,type='triangle',v=.2,to=f){if(mute||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const tune=a=>a.forEach((f,i)=>setTimeout(()=>beep(f,.22),i*130));
const knor=()=>{for(let i=0;i<5;i++)setTimeout(()=>beep(105+i*9,.05,'sawtooth',.22,70),i*42);setTimeout(()=>beep(130,.16,'sawtooth',.2,240),260)};
const goed=()=>beep(740,.08),fout=()=>beep(140,.25,'sawtooth');
function lees(){try{const u=new SpeechSynthesisUtterance([...app.querySelectorAll('[data-lees]')].map(e=>e.innerText).join('. '));u.lang='nl-NL';u.rate=.95;u.pitch=.7;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}}

const LOGO='<div class="lint"><svg viewBox="0 0 48 40" fill="#fff" aria-hidden="true"><path d="M8 3 16 12 6 16ZM40 3 32 12 42 16Z"/><ellipse cx="24" cy="24" rx="20" ry="14"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#154273"/><ellipse cx="31" cy="24" rx="4" ry="6" fill="#154273"/></svg></div><span>Beschonkendienst</span>';
const names=t=>S.teams[t].who.split(',').map(s=>s.trim()).filter(Boolean);
const player=(t,q)=>{const a=names(t);return a.length?a[(q.r+S.match)%a.length]:S.teams[t].name};
const total=t=>S.sc[t].reduce((a,b)=>a+(b??0),0);
const roast=p=>p<15?'Verdacht nuchter':p<35?'Lichte onregelmatigheden':p<60?'Aantoonbaar wazig':p<85?'Ernstig beschonken':'Volledig naar de klote';
const chip=t=>`<span class="chip" style="background:${TC[t]}">${esc(S.teams[t].name)}</span>`;
const pool=()=>Object.keys(G).filter(k=>!S.opt.off.includes(k)&&(!G[k].s||S.opt[G[k].s]));
const est=()=>{const p=pool(),n=S.teams.length;if(!p.length)return 0;return S.opt.rounds*(p.reduce((a,k)=>a+(G[k].all?G[k].d+12:n*(G[k].d+9)),0)/p.length+5)/60};
const put=(h,play)=>{playing=!!play;const b=S.ph==='setup'?'':`<div class="bar">${LOGO}<i></i>${S.plan&&S.ph!=='end'?`<strong>${S.q[S.i]?.sd?'Bezwaarprocedure':`Ronde ${Math.min(S.plan.length,(S.q[S.i]??S.q.at(-1)).r+1)} van ${S.plan.length}`}</strong>`:''}${play?'':`<button type="button" data-a="lees">Lees voor</button><button type="button" data-a="mute">Geluid ${mute?'uit':'aan'}</button><button type="button" data-a="full">Volledig scherm</button><button type="button" data-a="quit">Stoppen</button>`}</div>`;app.innerHTML=b+h;shown=performance.now()};
const vel=(brief,pig,extra='')=>put(`<main class="vel"><div class="brief">${brief}</div><img class="big" src="${IMG[pig]}" alt="">${extra}</main>`);
const PIGS=['peppa','papa','pluis','peppa'],pigFor=i=>PIGS[i%PIGS.length];
const GO=(a,t)=>`<button class="knop" type="button" data-go data-a="${a}">${t}<small>spatiebalk</small></button>`;

const V={
setup(){const y=scrollY,o=S.opt,m=est(),P=(k,v,t)=>`<button type="button" data-a="opt" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${o[k]===v}">${t}</button>`;
 put(`<div class="strip">Dit is een feestspel. Wij zijn geen overheid, wij zijn varkens.</div><header><div class="top">${LOGO}</div><div class="nav in"><a href="#teams">Partijen</a><a href="#regels">Instellingen</a><a href="#games">Minigames</a><i></i><button type="button" data-a="mute">Geluid ${mute?'uit':'aan'}</button><button type="button" data-a="full">Volledig scherm</button></div></header>
 <div class="hero"><img class="pl" src="${IMG.pluis}" alt="Levensgroot pluizig roze varken kijkt u aan"><div class="in"><h1 data-lees>Beschonkendienst</h1><p data-lees>Onze varkens wensen u een wazige jaarwisseling. Wie is het meest fucked up? Dat stellen wij officieel vast.</p><div class="rij"><button class="knop" type="button" data-a="start">Start aangifte</button><p id="est">${estTxt(m)}</p></div></div></div>
 <div class="in cards"><a href="#teams"><b>Wie doet er aangifte?</b>${S.teams.length} teams, 1 tegen 1 of met meer.<u>Partijen invullen</u></a><a href="#regels"><b>Uw voorlopige aanslag</b>Kies het aantal rondes en hoe streng wij zijn.<u>Instellingen wijzigen</u></a><a href="#games"><b>${pool().length} minigames actief</b>Zet aan of uit wat u wilt spelen.<u>Alle minigames</u></a><a href="#regels"><b>Camera en microfoon</b>Het varken kijkt en luistert graag mee.<u>Toestemming geven</u></a></div>
 <section class="grijs" id="teams"><div class="in"><h2>Wie doet er aangifte?</h2><div class="teams">${S.teams.map((t,i)=>`<div><h3 style="background:${TC[i]}">Partij ${i+1}${S.teams.length>2?`<button type="button" data-a="del" data-i="${i}" aria-label="Partij ${i+1} weghalen">×</button>`:''}</h3><label>Teamnaam<input type="text" id="n${i}" data-f="name" data-i="${i}" maxlength="22" value="${esc(t.name)}"></label><label>Spelers, met komma ertussen<input type="text" id="w${i}" data-f="who" data-i="${i}" maxlength="140" placeholder="Mag ook leeg blijven" value="${esc(t.who)}"></label></div>`).join('')}</div>${S.teams.length<6?'<p style="margin-top:16px"><button class="wit" type="button" data-a="add">Partij toevoegen</button></p>':''}</div></section>
 <section id="regels"><div class="in"><h2>Instellingen</h2><div class="set">
 <div><span>Aantal rondes<small>Elke ronde is één minigame voor alle teams</small></span><span class="seg"><button type="button" data-a="rd" data-i="-1" aria-label="Minder rondes">−</button><output>${o.rounds}</output><button type="button" data-a="rd" data-i="1" aria-label="Meer rondes">+</button></span></div>
 <div><span>Controle<small>Hoe snel u strafpunten krijgt</small></span><span class="seg">${P('streng',.7,'Coulant')}${P('streng',1,'Normaal')}${P('streng',1.4,'Streng')}</span></div>
 <div><span>Volgorde<small>Van de minigames</small></span><span class="seg">${P('rnd',true,'Willekeurig')}${P('rnd',false,'Vast')}</span></div>
 <div><span>Afleiding<small>Varkens lopen tijdens het spelen door beeld</small></span><span class="seg">${P('afl',true,'Aan')}${P('afl',false,'Uit')}</span></div>
 <div><span>Camera<small id="camx">${G_n('cam')} minigames. Beelden worden niet opgeslagen.</small></span><span class="seg">${P('cam',true,'Aan')}${P('cam',false,'Uit')}</span></div>
 <div><span>Microfoon<small id="micx">${G_n('mic')} minigames. Geluid wordt niet opgeslagen.</small></span><span class="seg">${P('mic',true,'Aan')}${P('mic',false,'Uit')}</span></div>
 <div style="grid-column:1/-1;grid-template-columns:1fr"><label>Boete voor het meest beschonken team<input type="text" id="straf" data-o="straf" maxlength="90" value="${esc(o.straf)}"></label></div></div><p id="msg" role="status" style="margin-top:14px;font-weight:700;color:var(--red)">${esc(msg)}</p></div></section>
 <section class="grijs" id="games" style="margin:0"><div class="in"><h2>Belangrijke minigames</h2><div class="tiles">${Object.entries(G).map(([k,g])=>`<button type="button" data-a="tog" data-k="${k}" aria-pressed="${!o.off.includes(k)&&(!g.s||o[g.s])}"><svg viewBox="0 0 48 48" aria-hidden="true">${g.i}</svg><span>${g.n}</span><small>${g.s?(g.s==='cam'?'met camera':'met microfoon'):g.all?'allemaal tegelijk':'om de beurt'}</small></button>`).join('')}</div></div></section>
 <footer><div class="in">De Beschonkendienst bestaat niet. Dit is een parodie voor een huisfeestje en geen alcoholtest. Als er gedronken is, rijdt niemand, ook de winnaar niet.</div></footer>`);scrollTo(0,y)},
hand(){const q=S.q[S.i],g=G[q.g],ts=q.teams;
 vel(`${msg?`<p style="color:var(--red);font-weight:700">${esc(msg)}</p>`:''}<dl><dt>Betreft</dt><dd data-lees>${q.sd?'Gelijkspel, beslissende ronde':g.n}</dd>${q.all?'':`<dt>Namens</dt><dd>${chip(q.t)}</dd>`}</dl><h1 data-lees>${q.all?'Iedereen naar het toetsenbord':esc(player(q.t,q))+', u bent geselecteerd'}</h1><p data-lees>${g.u}</p>${q.all?`<div class="keys">${ts.map(t=>`<span class="key" style="background:${TC[t]}"><kbd>${KEYS[t]}</kbd>${esc(player(t,q))}</span>`).join('')}</div>`:''}<div class="rij">${GO('play','Beginnen')}${q.sd?'':'<button class="wit" type="button" data-a="ander">Andere minigame</button>'}</div>`,pigFor(S.i));msg='';if(S.i%2===0)knor()},
turn(){const q=S.q[S.i],L=S.last,nx=S.q[S.i+1],same=nx&&nx.r===q.r&&!nx.sd&&!q.sd,lb=same?'Volgende: '+esc(player(nx.t,nx)):nx?'Bekijk de tussenstand':'Naar de uitslag';
 if(q.all)return vel(`<h2 data-lees>${q.sd?'Uitspraak op bezwaar':'Voorlopige aanslag'}</h2><div class="st">${[...L].sort((a,b)=>b.p-a.p||b.raw-a.raw).map(l=>`<div><b>${chip(l.t)}<span>${q.sd?'':'+'+l.p}</span></b><small>${esc(player(l.t,q))}: ${l.x}</small></div>`).join('')}</div>${GO('next',lb)}`,pigFor(S.i+1));
 const l=L[0];vel(`<h2>Voorlopige aanslag voor ${esc(player(q.t,q))}</h2><div class="cijfer" style="color:${TC[q.t]}" data-lees>${l.p}</div><p data-lees><strong>strafpunten van de 100. ${roast(l.p)}.</strong></p><p data-lees>${l.x}</p>${GO('next',lb)}`,l.p>50?'papa':'peppa',l.p>=85?'<div class="stempel">Beschonken</div>':l.p<15?'<div class="stempel" style="border-color:var(--l);color:var(--l)">Verdacht</div>':'')},
board(){const o=rank(),d=total(o[0])-total(o[1]);vel(`<h2>Tussenstand</h2><h1 data-lees>${d?esc(S.teams[o[0]].name)+' is het wazigst':'Nog helemaal gelijk'}</h1>${bars(o)}${GO('hand','Volgende ronde')}`,pigFor(S.i+2))},
end(){const o=rank(),w=S.win;vel(`<h2>Definitieve aanslag ${new Date().getFullYear()}</h2><h1 data-lees>${esc(S.teams[w].name)} is het meest fucked up</h1>${bars(o)}<p data-lees>${S.sdn?'Vastgesteld na bezwaar. ':''}Boete: ${esc(S.opt.straf.trim()||'geen')}. Bezwaar maken kan niet.</p><div class="rij">${GO('again','Revanche')}<button class="wit" type="button" data-a="home">Naar de startpagina</button></div>`,'papa','<div class="stempel">Naar de klote</div>')}
};
const G_n=s=>Object.values(G).filter(g=>g.s===s).length;
const estTxt=m=>m?`${S.opt.rounds} ${S.opt.rounds===1?'ronde':'rondes'}, ongeveer ${Math.max(1,Math.round(m))} ${Math.round(m)<=1?'minuut':'minuten'}`:'Zet eerst minstens één minigame aan';
const rank=()=>S.teams.map((_,t)=>t).sort((a,b)=>(b===S.win)-(a===S.win)||total(b)-total(a));
const bars=o=>{const mx=Math.max(1,...o.map(total));return `<div class="st">${o.map(t=>`<div><b><span>${esc(S.teams[t].name)}</span><span>${total(t)}</span></b><div class="balk">${S.sc[t].map(p=>p?`<i style="width:${p/mx*100}%;background:${TC[t]}"></i>`:'').join('')}</div></div>`).join('')}</div>`};
function go(ph){stop?.();stop=null;S.ph=ph;save();V[ph]();if(ph!=='setup')scrollTo(0,0)}

// spelverloop
const order=r=>S.teams.map((_,k)=>(k+r+S.match)%S.teams.length);
function buildQ(){S.q=S.plan.flatMap((g,r)=>G[g].all?[{r,g,all:true,teams:S.teams.map((_,t)=>t)}]:order(r).map(t=>({r,g,t,teams:[t]})))}
function begin(){const p=pool();if(!p.length){msg='Zet eerst minstens één minigame aan.';return go('setup')}
 S.plan=[];while(S.plan.length<S.opt.rounds){let b=S.opt.rnd?shuf(p):p;if(b.length>1&&b[0]===S.plan.at(-1))b=[...b.slice(1),b[0]];S.plan.push(...b)}S.plan.length=S.opt.rounds;
 S.sc=S.teams.map(()=>[]);S.i=0;S.sdn=0;S.win=null;buildQ();go('hand')}
// vervang deze ronde (en bij een kapotte camera/microfoon ook de latere rondes ermee) door iets anders
function swap(r,sensor){const used=new Set(S.plan),alt=()=>{const p=pool().filter(k=>k!==S.plan[r]&&(!sensor||G[k].s!==sensor)),f=p.filter(k=>!used.has(k));const k=shuf(f.length?f:p.length?p:['volg','tik','kleur'].filter(k=>k!==S.plan[r]))[0];used.add(k);return k};
 S.plan=S.plan.map((g,j)=>j===r||(sensor&&j>r&&G[g].s===sensor)?alt():g);S.sc.forEach(s=>s.length=Math.min(s.length,r));buildQ();S.i=S.q.findIndex(q=>q.r===r);go('hand')}
function finish(res){const q=S.q[S.i];res.forEach(l=>{l.p=Math.round(cl(l.p*S.opt.streng,0,100));l.raw??=0;if(!q.sd)S.sc[l.t][q.r]=l.p});S.last=res;Math.max(...res.map(l=>l.p))<40?tune([520,660,880]):tune([400,330,220]);go('turn')}
function next(){const q=S.q[S.i++],nx=S.q[S.i];if(nx)return go(nx.r===q.r?'hand':'board');
 let tied;if(q.sd){const m=Math.max(...S.last.map(l=>l.raw));tied=S.last.filter(l=>l.raw===m).map(l=>l.t)}else{const m=Math.max(...S.teams.map((_,t)=>total(t)));tied=S.teams.map((_,t)=>t).filter(t=>total(t)===m)}
 if(tied.length>1){S.q.push({r:S.plan.length-1,g:'af',all:true,teams:tied,sd:++S.sdn});return go('hand')}
 S.win=tied[0];go('end');tune([392,523,659,784,1047]);setTimeout(knor,900)}

async function media(kind){return navigator.mediaDevices.getUserMedia(kind==='cam'?{video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}}:{audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
const WHY=e=>e?.name==='NotFoundError'?'Er is geen apparaat gevonden.':'Geef toestemming in de browser. Werkt het niet, probeer het dan in Chrome.';
async function play(){const q=S.q[S.i],g=G[q.g];let st=null,dead=false;
 const offs=[],x={q,later(f,ms){const h=setTimeout(f,ms);offs.push(()=>clearTimeout(h));return h},loop(f){let h;const k=n=>{if(dead)return;h=requestAnimationFrame(k);f(n)};h=requestAnimationFrame(k);offs.push(()=>cancelAnimationFrame(h))},on(t,e,f){t.addEventListener(e,f);offs.push(()=>t.removeEventListener(e,f))},
  key(f){x.on(window,'keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey)return;f(e.key.length===1?e.key.toUpperCase():e.key,e)})},off(f){offs.push(f)},
  done(p,t,raw){if(!dead)finish([{t:q.t,p,x:t,raw}])},all(r){if(!dead)finish(r)},
  html(h,c=''){put(`<main class="stage ${c}">${h}</main>`,1);return $('.stage')}};
 stop=()=>{dead=true;offs.forEach(f=>f());st?.getTracks().forEach(t=>t.stop())};
 if(g.s){x.html(`<div class="mid"><h1>${g.s==='cam'?'Camera':'Microfoon'} wordt gestart</h1><p>Vraagt de browser om toestemming? Klik op toestaan.</p></div>`);
  try{st=await media(g.s)}catch(e){if(dead)return;S.opt[g.s]=false;msg=(g.s==='cam'?'De camera':'De microfoon')+' doet het niet, dus u krijgt een andere minigame.';return swap(q.r,g.s)}
  if(dead)return st.getTracks().forEach(t=>t.stop())}
 g.f(x,st)}

// camera of microfoon aanzetten; na toestemming kan de pagina herladen
async function sensor(k,then){S.opt[k]=true;then?.();save();try{localStorage.setItem(KEY+'-vraag',JSON.stringify([k,Date.now()]))}catch{}msg='';go('setup');
 try{(await media(k)).getTracks().forEach(t=>t.stop())}catch(e){setTimeout(()=>{S.opt[k]=false;msg=(k==='cam'?'Camera':'Microfoon')+' staat uit. '+WHY(e);if(S.ph==='setup')go('setup');else save()},1500)}}

let sure=0;
const A={start(){S.teams.forEach((t,i)=>t.name=t.name.trim()||TN[i]);msg='';begin()},play,next,hand:()=>go('hand'),again(){S.match++;begin()},home(){go('setup');scrollTo(0,0)},ander(){swap(S.q[S.i].r)},lees,
 quit(b){if(performance.now()-sure<3000){A.home();return}sure=performance.now();b.textContent='Echt stoppen?'},
 mute(b){mute=!mute;b.textContent='Geluid '+(mute?'uit':'aan')},full(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})},
 add(){const i=S.teams.length;S.teams.push({name:TN.find(x=>!S.teams.some(t=>t.name===x))||'Team '+(i+1),who:''});go('setup')},del(b){S.teams.splice(+b.dataset.i,1);go('setup')},
 rd(b){S.opt.rounds=cl(S.opt.rounds+ +b.dataset.i,1,20);go('setup')},
 opt(b){const k=b.dataset.k,v=JSON.parse(b.dataset.v);if((k==='cam'||k==='mic')&&v)return S.opt[k]||sensor(k);S.opt[k]=v;go('setup')},
 tog(b){const k=b.dataset.k,s=G[k].s,o=S.opt;if(s&&!o[s])return sensor(s,()=>{o.off=o.off.filter(j=>j!==k)});o.off=o.off.includes(k)?o.off.filter(j=>j!==k):[...o.off,k];go('setup')}};
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;wake();const a=b.dataset.a;if('go' in b.dataset&&performance.now()-shown<450)return;
 const id=['rd','opt','tog'].includes(a)?`[data-a="${a}"]${b.dataset.k?`[data-k="${b.dataset.k}"]`:''}${b.dataset.v?`[data-v='${b.dataset.v}']`:''}${b.dataset.i?`[data-i="${b.dataset.i}"]`:''}`:'';A[a](b);if(id&&S.ph==='setup')$(id)?.focus({preventScroll:true})});
addEventListener('keydown',e=>{if(playing||e.repeat||S.ph==='setup'||(e.key!==' '&&e.key!=='Enter')||e.target.closest?.('button,input'))return;e.preventDefault();$('[data-go]')?.click()});
addEventListener('input',e=>{const d=e.target.dataset;if(d.f){S.teams[d.i][d.f]=e.target.value;save()}if(d.o){S.opt[d.o]=e.target.value;save()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stop)go('hand')});

// varkens die door beeld lopen
function gast(){setTimeout(gast,R(5000,11000));if(document.hidden||S.ph==='setup'||matchMedia('(prefers-reduced-motion:reduce)').matches||(playing&&!S.opt.afl)||(playing&&G[S.q[S.i].g].s==='cam'))return;
 const i=new Image();i.src=IMG[['peppa','kop','george','papa'][RI(0,3)]];i.className='gast';i.style.zIndex=playing?50:1;i.alt='';const h=R(18,playing?30:42);i.style.height=h+'vh';document.body.append(i);
 const L=Math.random()<.5,m=L?1:-1,y=R(20,70);i.style.top=y+'vh';i.style[L?'left':'right']='0';
 const w=innerWidth*1.1+innerHeight*.5,off=-h*1.1;
 const a=i.animate(Array.from({length:13},(_,k)=>({transform:`translate(calc(${m*off}vh + ${m*w*k/12}px),${k%2?-3:0}vh) rotate(${k%2?9:-9}deg)`})),{duration:R(4500,8000)});a.onfinish=()=>i.remove();if(Math.random()<.5)knor()}
