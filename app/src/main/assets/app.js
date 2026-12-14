/* Hisaab app — profiles, lessons, practice, parent dashboard. All data stays on the device. */
const KEY='hisaab.v1';
const AV=['🦁','🐯','🐼','🦊','🐨','🐸','🦄','🐧','🦉','🐬','🚀','⭐','🌙','🌷'];
const STRAND_COL={'Number':'#4ea8de','Geometry & Measure':'#06d6a0','Statistics & Probability':'#f4a261','Algebra':'#b388eb','Pure Mathematics':'#b388eb','Probability & Statistics':'#f4a261'};
const TOPICS={};for(const c in CURRICULUM)for(const t of CURRICULUM[c].topics)TOPICS[t.id]=Object.assign({cls:+c},t);
const SESSION=10;

function blank(){return {profiles:[],prog:{},days:{},pin:null,goal:20,lessons:{},read:true}}
function load(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(KEY))||{})}catch(e){return blank()}}
let S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function today(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function dayKey(off){const d=new Date();d.setDate(d.getDate()-off);return today(d)}
const prof=id=>S.profiles.find(p=>p.id===id);

/* ---------- progress ---------- */
function tp(pid,tid){const p=S.prog[pid]||(S.prog[pid]={});return p[tid]||(p[tid]={att:0,cor:0,rec:[],time:0,last:0})}
function record(pid,tid,ok,secs){const t=tp(pid,tid);t.att++;if(ok)t.cor++;t.rec.push(ok?1:0);if(t.rec.length>20)t.rec.shift();t.time+=Math.min(secs,180);t.last=Date.now();
 const d=S.days[pid]||(S.days[pid]={});d[today()]=(d[today()]||0)+1;save()}
const acc=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0;
function level(pid,tid){const r=tp(pid,tid).rec.slice(-10),a=acc(r);if(r.length>=8&&a>=0.85)return 3;if(r.length>=4&&a>=0.7)return 2;return 1}
function stars(pid,tid){const t=(S.prog[pid]||{})[tid];if(!t||t.att<5)return 0;const a=acc(t.rec);return a>=0.9?3:a>=0.75?2:a>=0.5?1:0}
function starStr(n){return '<span class="stars">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>'}
function todayCount(pid){return (S.days[pid]||{})[today()]||0}
function streak(pid){const d=S.days[pid]||{};let s=0,off=d[today()]?0:1;while(d[dayKey(off)]){s++;off++}return s}

/* ---------- sound ---------- */
let AC=null;function beep(ok){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const notes=ok?[523,659,784]:[311,247];notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,AC.currentTime+i*0.09);g.gain.exponentialRampToValueAtTime(0.18,AC.currentTime+i*0.09+0.02);g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+i*0.09+0.22);o.connect(g).connect(AC.destination);o.start(AC.currentTime+i*0.09);o.stop(AC.currentTime+i*0.09+0.25)})}catch(e){}}

/* ---------- read aloud ---------- */
function speakText(h){return String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<div class="objs[^"]*">[\s\S]*?<\/div>/g,' ').replace(/<div class="nl">[\s\S]*?<\/div>/g,' ').replace(/<table[\s\S]*?<\/table>/g,' ')
 .replace(/<span class="fr"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,' $1 over $2 ').replace(/<sup>2<\/sup>/g,' squared ').replace(/<sup>3<\/sup>/g,' cubed ').replace(/<[^>]+>/g,' ')
 .replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/½/g,' one half ').replace(/¼/g,' one quarter ').replace(/¾/g,' three quarters ')
 .replace(/(\d)\s*\/\s*(\d)/g,'$1 over $2').replace(/°/g,' degrees').replace(/→/g,', so ').replace(/[✓✅·]/g,' ').replace(/\s+/g,' ').trim()}
function speak(h){const t=speakText(h);if(!t)return;try{if(window.Speaker){Speaker.speak(t);return}}catch(e){}
 try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.9;u.lang='en-IN';ss.speak(u)}catch(e){}}
function hush(){try{if(window.Speaker)Speaker.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function tick(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.12);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+.13)}catch(e){}}
// Tap pictures to count them: each one gets a number
document.addEventListener('click',e=>{const s=e.target.closest('.objs span');if(!s||s.classList.contains('c'))return;const n=s.closest('.objs').querySelectorAll('span.c').length+1;s.classList.add('c','pop');s.dataset.n=n;tick();speak(String(n))});
const lessonDone=(pid,tid)=>!!((S.lessons||{})[pid]||{})[tid];

/* ---------- navigation ---------- */
const stack=[];
function go(fn,...a){hush();stack.push([fn,a]);fn(...a);window.scrollTo(0,0)}
function replace(fn,...a){stack.pop();go(fn,...a)}
function back(){hush();if(stack.length<=1)return false;stack.pop();const [fn,a]=stack[stack.length-1];fn(...a);window.scrollTo(0,0);return true}
window.appBack=()=>back();
function home(){stack.length=0;go(Home)}
function view(html){$('#app').innerHTML=html}
function bar(title,opts={}){return `<header class="bar">${opts.noBack?'<span></span>':'<button class="icon" onclick="back()" aria-label="Back">‹</button>'}<h1>${title}</h1>${opts.right||'<span></span>'}</header>`}

/* ---------- Home ---------- */
function Home(){
 const cards=S.profiles.map(p=>{const n=todayCount(p.id),st=streak(p.id),pct=Math.min(100,Math.round(n/S.goal*100));
  return `<button class="kid" onclick="go(Child,'${p.id}')"><div class="av" style="--p:${pct}"><span>${p.av}</span></div><b>${esc(p.name)}</b><small>Class ${p.cls}</small><small class="today">${n}/${S.goal} today${st?` · 🔥 ${st}`:''}</small></button>`}).join('');
 view(`<div class="hero"><div class="logo">∑</div><h1>Hisaab</h1><p>Maths from Class 1 to 12 · Cambridge pathway</p></div>
 <div class="kids">${cards}<button class="kid add" onclick="go(EditProfile,null)"><div class="av"><span>＋</span></div><b>Add child</b></button></div>
 ${S.profiles.length?'':'<p class="center muted">Start by adding a profile for each child.</p>'}
 <button class="btn ghost wide" onclick="go(ParentGate)">👨‍👩‍👧 Parent dashboard</button>`)}

/* ---------- Add / edit profile ---------- */
function EditProfile(id){const p=id?prof(id):{name:'',cls:1,av:P(AV)};let sel={cls:p.cls,av:p.av};
 view(`${bar(id?'Edit profile':'New profile')}<div class="card"><label>Name</label><input id="nm" maxlength="20" value="${esc(p.name)}" placeholder="Child's name">
 <label>Class</label><div class="chips" id="cls">${Array.from({length:12},(_,i)=>`<button data-v="${i+1}" class="${i+1===sel.cls?'on':''}">${i+1}</button>`).join('')}</div>
 <label>Picture</label><div class="chips big" id="avs">${AV.map(a=>`<button data-v="${a}" class="${a===sel.av?'on':''}">${a}</button>`).join('')}</div>
 <button class="btn wide" id="sv">Save</button></div>`);
 const pickers=[['#cls','cls',v=>+v],['#avs','av',v=>v]];for(const [q,k,f] of pickers)$(q).onclick=e=>{const b=e.target.closest('button');if(!b)return;sel[k]=f(b.dataset.v);$(q).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
 $('#sv').onclick=()=>{const name=$('#nm').value.trim();if(!name){$('#nm').focus();$('#nm').classList.add('err');return}
  if(id){Object.assign(p,{name,cls:sel.cls,av:sel.av})}else S.profiles.push({id:'k'+Date.now().toString(36),name,cls:sel.cls,av:sel.av,created:Date.now()});save();back()}}

/* ---------- Child home ---------- */
function Child(pid,cls){const p=prof(pid);if(!p)return home();cls=cls||p.cls;const C=CURRICULUM[cls],n=todayCount(pid),st=streak(pid),pct=Math.min(100,Math.round(n/S.goal*100));
 const groups={};for(const t of C.topics)(groups[t.s]=groups[t.s]||[]).push(t);
 const list=Object.entries(groups).map(([s,ts])=>`<h3 class="strand" style="--c:${STRAND_COL[s]||'#888'}">${s}</h3>`+ts.map(t=>{const pr=(S.prog[pid]||{})[t.id],sr=stars(pid,t.id);
  return `<button class="topic" style="--c:${STRAND_COL[t.s]||'#888'}" onclick="go(Topic,'${pid}','${t.id}')"><span class="ti">${t.i}</span><span class="tn">${t.n}<small>${lessonDone(pid,t.id)?'✅ Lesson done':'📖 New lesson'}${pr?` · ${pr.att} questions · ${Math.round(acc(pr.rec)*100)}% right`:''}</small></span>${starStr(sr)}</button>`}).join('')).join('');
 view(`${bar(`${p.av} ${esc(p.name)}`,{right:`<button class="icon" onclick="home()" aria-label="Home">⌂</button>`})}
 <div class="goal"><div class="ring" style="--p:${pct}"><span>${n}</span></div><div><b>${n>=S.goal?'Daily goal done! 🎉':`Today: ${n} of ${S.goal} questions`}</b><small>${st?`🔥 ${st}-day streak`:'Practise today to start a streak'}</small></div></div>
 <div class="chips scroll" id="cl">${Array.from({length:12},(_,i)=>`<button class="${i+1===cls?'on':''}" onclick="replace(Child,'${pid}',${i+1})">Class ${i+1}</button>`).join('')}</div>
 <p class="stage">${C.stage}</p>
 <button class="btn go wide" onclick="go(ProHome,'${pid}')">🥋 Pro Path — master the fundamentals</button>
 <button class="btn mix wide" onclick="go(Practice,'${pid}',null,${cls})">⚡ Daily mix — Class ${cls}</button>${list}`);
 const on=document.querySelector('#cl .on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})}

/* ---------- Topic hub ---------- */
function Topic(pid,tid){const t=TOPICS[tid],done=lessonDone(pid,tid),pr=(S.prog[pid]||{})[tid];
 view(`${bar(`${t.i} ${t.n}`)}<p class="stage">Class ${t.cls} · ${t.s}</p>
 <div class="card center thub"><div class="ticon">${t.i}</div><h2>${t.n}</h2>${starStr(stars(pid,tid))}
 <p class="muted">${done?'✅ You have finished this lesson.':'Start with the lesson: Dana the owl will explain it with pictures and examples.'}${pr?`<br>${pr.att} questions practised · ${Math.round(acc(pr.rec)*100)}% right recently`:''}</p></div>
 <button class="btn wide ${done?'ghost':'go'}" onclick="go(Lesson,'${pid}','${tid}')">📖 ${done?'Read the lesson again':'Start the lesson'}</button>
 <button class="btn wide ${done?'go':'ghost'}" onclick="go(Practice,'${pid}','${tid}')">✏️ ${done?'Practise':'Skip to practice'} · ${SESSION} questions</button>`)}

/* ---------- Lesson: learn → watch me → your turn → done ---------- */
function steps(sol){let p=sol.split(/<br\s*\/?>/).map(x=>x.trim()).filter(Boolean);if(p.length<2)p=sol.split(/(?<=[.!;])\s+(?=\S)/).map(x=>x.trim()).filter(Boolean);return p}
function Lesson(pid,tid){const t=TOPICS[tid],L=Math.min(2,level(pid,tid));
 const deck=[...lessonSlides(t).map(x=>({k:'teach',...x})),{k:'ex',q:t.g(1)},{k:'ex',q:t.g(L)},{k:'try',q:t.g(1)},{k:'try',q:t.g(1)},{k:'try',q:t.g(L)},{k:'done'}];
 let i=0;const st={};
 const nTeach=deck.filter(d=>d.k==='teach').length;
 function owl(label,text){return `<div class="owl"><div class="bird">🦉</div><div class="bubble"><small>${label}</small><div>${text}</div></div></div>`}
 function draw(){hush();const d=deck[i],prog=deck.map((x,j)=>`<i class="${j<i?'ok':j===i?'cur':''}"></i>`).join('');
  let body='',nav=true,say='';
  if(d.k==='teach'){const n=deck.slice(0,i+1).filter(x=>x.k==='teach').length;body=owl(`Let's learn · ${n} of ${nTeach}`,d.say)+(d.show?`<div class="card show">${d.show}</div>`:'');say=d.say}
  if(d.k==='ex'){const sp=steps(d.q.sol),r=st[i]||0,all=r>=sp.length;
   body=owl(i===deck.findIndex(x=>x.k==='ex')?'Watch me solve one':'Here is another one',all?'That is how we do it! 🎉':'Tap <b>Show next step</b> to see how I work it out.')+`<div class="qbox">${d.q.q}</div>
   <div class="stepsbox">${sp.slice(0,r).map((x,j)=>`<div class="step"><b>${j+1}</b><span>${x}</span></div>`).join('')}</div>
   ${all?'':`<button class="btn wide" id="nextStep">Show next step ▸</button>`}`;say=r?sp[r-1]:'Watch me. '+d.q.q}
  if(d.k==='try'){const s=st[i]||(st[i]={tries:0,done:false,input:''}),q=d.q,n=deck.slice(0,i+1).filter(x=>x.k==='try').length;
   const ans=q.type==='choice'?`<div class="opts">${q.options.map(o=>`<button class="opt" data-v="${esc(o)}">${o}</button>`).join('')}</div>`:
    `<div class="disp" id="disp">${s.input?esc(s.input):'<span class="muted">Your answer</span>'}</div><div class="pad">${['7','8','9','⌫','4','5','6','/','1','2','3','−','0','.'].map(k=>`<button data-k="${k}"${k==='⌫'?' class="del"':''}>${k}</button>`).join('')}<button class="check" data-k="ok">Check ✓</button></div>`;
   body=owl(`Your turn · ${n} of 3`,s.msg||'Now you try! Tap 💡 if you need a little help.')+`<div class="qbox">${q.q}</div><div id="fb">${s.fb||''}</div>${s.done?'':ans+'<button class="btn ghost hintb" id="hint">💡 Help me</button>'}`;nav=s.done;say=s.done?'':q.q}
  if(d.k==='done'){body=`<div class="card center res"><div class="big">🏆</div><h2>Lesson complete!</h2><p>Well done! You learned <b>${t.n}</b>. Now let's practise to earn stars.</p>
   <button class="btn wide go" onclick="replace(Practice,'${pid}','${tid}')">✏️ Start practice</button><button class="btn ghost wide" onclick="back()">Back to the topic</button></div>`;nav=false;say='Lesson complete! Well done! Now let us practise to earn stars.';
   S.lessons=S.lessons||{};(S.lessons[pid]=S.lessons[pid]||{})[tid]=1;save();confetti()}
  view(`<header class="bar"><button class="icon" onclick="back()" aria-label="Close">✕</button><div class="dots">${prog}</div><button class="icon spk" id="spk" aria-label="Read aloud">🔊</button></header>${body}
  ${d.k==='done'?'':`<div class="lnav"><button class="btn ghost" id="prev" ${i===0?'disabled':''}>‹ Back</button><button class="btn" id="next" ${nav?'':'disabled'}>Next ›</button></div>`}`);
  $('#spk').onclick=()=>speak(say||speakText(document.querySelector('.bubble div')?.innerHTML||''));
  if($('#prev'))$('#prev').onclick=()=>{if(i>0){i--;draw()}};
  if($('#next'))$('#next').onclick=()=>{if(i<deck.length-1){i++;draw();window.scrollTo(0,0)}};
  if($('#nextStep'))$('#nextStep').onclick=()=>{st[i]=(st[i]||0)+1;draw();const all=document.querySelectorAll('.step');if(all.length)all[all.length-1].scrollIntoView({behavior:'smooth',block:'center'})};
  if(d.k==='try'&&!st[i].done)wireTry(d.q,st[i]);
  if(d.k==='ex'&&(st[i]||0)>=steps(d.q.sol).length)document.querySelectorAll('.qbox .objs span').forEach((x,j)=>{x.classList.add('c');x.dataset.n=j+1});
  if(S.read!==false&&say)setTimeout(()=>speak(say),250)}
 function wireTry(q,s){
  $('#hint').onclick=()=>{s.msg='💡 '+q.hint;draw()};
  const judge=v=>{let ok;if(q.type==='choice')ok=v===q.a;else{const x=parseAns(v);if(isNaN(x)){s.msg='Type a number, like 12, 0.5 or 3/4.';return draw()}ok=Math.abs(x-q.a)<=(q.tol??1e-6)}
   s.tries++;if(ok){beep(true);s.done=true;s.msg=`✅ ${P(PRAISE)} You got it!`;s.fb=`<div class="fb ok">${showAns(q)} is right!<div class="sol">${q.sol}</div></div>`}
   else if(s.tries===1){beep(false);s.input='';s.msg=`Not quite — try again! 💡 ${q.hint}`}
   else{beep(false);s.done=true;s.msg="That's okay — mistakes help us learn. Let's see how it's done.";s.fb=`<div class="fb no">The answer is <b>${showAns(q)}</b>.<div class="sol">${q.sol}</div></div>`}
   draw()};
  if(q.type==='choice')document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>judge(b.dataset.v));
  else document.querySelector('.pad').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
   if(k==='ok'){if(s.input)judge(s.input);return}if(k==='⌫')s.input=s.input.slice(0,-1);else if(s.input.length<14)s.input+=k==='−'?'-':k;
   $('#disp').innerHTML=s.input?esc(s.input.replace(/-/g,'−')):'<span class="muted">Your answer</span>'}}
 draw()}

/* ---------- Practice ---------- */
function pickMix(pid,cls){const ts=CURRICULUM[cls].topics;const w=ts.map(t=>{const pr=(S.prog[pid]||{})[t.id];if(!pr)return 2;const a=acc(pr.rec);return a<0.6?4:a<0.85?2:1});let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<ts.length;i++){r-=w[i];if(r<=0)return TOPICS[ts[i].id]}return TOPICS[ts[ts.length-1].id]}
function parseAns(s){s=s.trim().replace(/,/g,'').replace(/−/g,'-').replace(/\s+/g,' ');let m;
 if((m=s.match(/^(-?)(\d+) (\d+)\/(\d+)$/)))return (m[1]?-1:1)*(+m[2]+m[3]/m[4]);
 if((m=s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/)))return +m[2]===0?NaN:m[1]/m[2];
 if(/^-?\d*\.?\d+$/.test(s))return +s;return NaN}
function showAns(q){if(q.type==='choice')return q.a;if(q.disp!==undefined)return q.disp;return Number.isInteger(q.a)?fmt(q.a):sg(+q.a.toFixed(4))}
const PRAISE=['Great job!','Brilliant!','Well done!','Excellent!','Super!','Shabash!','Perfect!'];

function Practice(pid,tid,cls){
 const st={i:0,score:0,tries:0,q:null,t:null,input:'',done:false,start:Date.now(),last:'',log:[]};
 const nextQ=()=>{const topic=tid?TOPICS[tid]:pickMix(pid,cls);let q,n=0;do{q=topic.g(level(pid,topic.id));n++}while(q.q===st.last&&n<10);st.last=q.q;st.q=q;st.t=topic;st.tries=0;st.input='';st.done=false;st.qStart=Date.now();draw()};
 const dots=()=>Array.from({length:SESSION},(_,i)=>`<i class="${i<st.log.length?(st.log[i]?'ok':'no'):i===st.i?'cur':''}"></i>`).join('');
 function draw(){const q=st.q,lv=level(pid,st.t.id);
  const ans=q.type==='choice'?`<div class="opts">${q.options.map(o=>`<button class="opt" data-v="${esc(o)}">${o}</button>`).join('')}</div>`:
   `<div class="disp" id="disp">${st.input?esc(st.input):'<span class="muted">Your answer</span>'}</div><div class="pad">${['7','8','9','⌫','4','5','6','/','1','2','3','−','0','.'].map(k=>`<button data-k="${k}"${k==='⌫'?' class="del"':''}>${k}</button>`).join('')}<button class="check" data-k="ok">Check ✓</button></div>`;
  view(`<header class="bar"><button class="icon" onclick="back()" aria-label="Stop">✕</button><div class="dots">${dots()}</div><button class="icon spk" id="spk" aria-label="Read aloud">🔊</button></header>
  ${tid?'':`<p class="stage">${st.t.i} ${st.t.n}</p>`}
  <div class="qbox">${q.q}</div><div id="fb"></div>${ans}<button class="btn ghost hintb" id="hint">💡 Hint</button>`);
  $('#hint').onclick=()=>feedback('hint');$('#spk').onclick=()=>speak(q.q);if(S.read!==false&&st.t.cls<=3)setTimeout(()=>speak(q.q),250);
  if(q.type==='choice')document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(st.done)return;check(b.dataset.v,b)});
  else document.querySelector('.pad').onclick=e=>{const b=e.target.closest('button');if(b)key(b.dataset.k)}}
 function key(k){if(st.done){if(k==='ok')advance();return}
  if(k==='ok'){if(st.input)check(st.input);return}
  if(k==='⌫')st.input=st.input.slice(0,-1);else if(st.input.length<14)st.input+=k==='−'?'-':k;
  const d=$('#disp');if(d)d.innerHTML=st.input?esc(st.input.replace(/-/g,'−')):'<span class="muted">Your answer</span>'}
 function check(v,btn){const q=st.q;let ok;if(q.type==='choice')ok=v===q.a;else{const x=parseAns(v);if(isNaN(x)){feedback('bad');return}ok=Math.abs(x-q.a)<=(q.tol??1e-6)}
  st.tries++;
  if(ok){if(st.tries===1){st.score++}finish(true);beep(true);if(btn)btn.classList.add('right');feedback('right')}
  else if(st.tries===1){beep(false);if(btn){btn.classList.add('wrong');btn.disabled=true}feedback('again')}
  else{beep(false);finish(false);if(btn)btn.classList.add('wrong');document.querySelectorAll('.opt').forEach(b=>{if(b.dataset.v===q.a)b.classList.add('right')});feedback('show')}}
 function finish(ok){st.done=true;const firstTry=ok&&st.tries===1;st.log.push(firstTry);record(pid,st.t.id,firstTry,(Date.now()-st.qStart)/1000);
  const c=document.querySelector('.check');if(c)c.textContent='Next ›';document.querySelectorAll('.opt').forEach(b=>b.disabled=true);$('#hint').style.display='none'}
 function feedback(kind){const q=st.q,fb=$('#fb');
  if(kind==='hint'){fb.innerHTML=`<div class="fb hint">💡 ${q.hint}</div>`;return}
  if(kind==='bad'){fb.innerHTML=`<div class="fb hint">Type a number, like 12, −3, 0.5 or 3/4.</div>`;return}
  if(kind==='again'){fb.innerHTML=`<div class="fb no">Not quite — try once more!<br><small>💡 ${q.hint}</small></div>`;if(q.type==='num'){st.input='';key('')}return}
  const nextBtn=`<button class="btn wide" id="nx">${st.i+1>=SESSION?'See results':'Next question ›'}</button>`;
  if(kind==='right')fb.innerHTML=`<div class="fb ok">✅ ${P(PRAISE)}${st.tries>1?' You got it on the second try.':''}<details><summary>See how</summary><div class="sol">${q.sol}</div></details></div>${nextBtn}`;
  else fb.innerHTML=`<div class="fb no">The answer is <b>${showAns(q)}</b>.<div class="sol">${q.sol}</div></div>${nextBtn}`;
  $('#nx').onclick=advance;fb.scrollIntoView({behavior:'smooth',block:'nearest'})}
 function advance(){st.i++;if(st.i>=SESSION)return replace(Results,pid,tid,cls,st.score);nextQ()}
 nextQ()}
document.addEventListener('keydown',e=>{const pad=document.querySelector('.pad');if(!pad)return;const m={Enter:'ok',Backspace:'⌫','-':'−'};const k=m[e.key]||(/^[0-9./]$/.test(e.key)?e.key:null);if(k){const b=[...pad.querySelectorAll('button')].find(b=>b.dataset.k===k);if(b){e.preventDefault();b.click()}}});

function Results(pid,tid,cls,score){const s=score>=10?3:score>=8?2:score>=6?1:0;const msg=['Keep practising — you are learning!','Good effort!','Great work!','Perfect score! Amazing!'][s];
 view(`${bar('Results')}<div class="card center res"><div class="big">${s===3?'🏆':s===2?'🌟':s===1?'👍':'💪'}</div><h2>${score} / ${SESSION}</h2><div class="bigstars">${starStr(s)}</div><p>${msg}</p>
 <p class="muted">Today: ${todayCount(pid)} of ${S.goal} questions</p>
 <button class="btn wide" onclick="replace(Practice,'${pid}',${tid?`'${tid}'`:'null'},${cls||'null'})">Practise again</button>
 <button class="btn ghost wide" onclick="back()">Back</button></div>`);if(s>=2)confetti()}
function confetti(){const box=document.createElement('div');box.className='confetti';for(let i=0;i<40;i++){const s=document.createElement('i');s.textContent=P(['⭐','🎉','✨','🌟','🎈']);s.style.left=Math.random()*100+'%';s.style.animationDelay=Math.random()*0.8+'s';box.appendChild(s)}document.body.appendChild(box);setTimeout(()=>box.remove(),3200)}

/* ---------- Parent ---------- */
function ParentGate(){const setting=!S.pin;let pin='',first=null;
 const draw=msg=>{view(`${bar('Parent')}<div class="card center"><h2>${setting?(first?'Enter the PIN again':'Create a 4-digit parent PIN'):'Enter parent PIN'}</h2><p class="muted">${msg||'Keeps the dashboard private from the children.'}</p>
  <div class="pins">${[0,1,2,3].map(i=>`<i class="${i<pin.length?'on':''}"></i>`).join('')}</div>
  <div class="pad pinpad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k=>k?`<button data-k="${k}">${k}</button>`:'<span></span>').join('')}</div></div>`);
  document.querySelector('.pinpad').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;
   if(pin.length===4){if(setting){if(!first){first=pin;pin='';return draw()}if(pin===first){S.pin=pin;save();return replace(Parent)}first=null;pin='';return draw('PINs did not match. Start again.')}
    if(pin===S.pin)return replace(Parent);pin='';return draw('Wrong PIN. Try again.')}draw(msg)}};draw()}
function mins(s){s=Math.round(s/60);return s<60?`${s} min`:`${Math.floor(s/60)} h ${s%60} min`}
function Parent(){
 const kids=S.profiles.map(p=>{const pr=S.prog[p.id]||{},ids=Object.keys(pr).filter(id=>TOPICS[id]);
  const att=ids.reduce((s,id)=>s+pr[id].att,0),cor=ids.reduce((s,id)=>s+pr[id].cor,0),time=ids.reduce((s,id)=>s+pr[id].time,0);
  const week=Array.from({length:7},(_,i)=>{const k=dayKey(6-i);return [k,(S.days[p.id]||{})[k]||0]}),mx=Math.max(S.goal,...week.map(w=>w[1]));
  const weak=ids.filter(id=>pr[id].att>=5&&acc(pr[id].rec)<0.6).sort((a,b)=>acc(pr[a].rec)-acc(pr[b].rec));
  const strong=ids.filter(id=>stars(p.id,id)===3);
  const rows=ids.sort((a,b)=>pr[b].last-pr[a].last).map(id=>{const t=TOPICS[id],a=Math.round(acc(pr[id].rec)*100);return `<tr><td><small>C${t.cls}</small> ${t.n}</td><td>${pr[id].att}</td><td><div class="meter"><i style="width:${a}%;background:${a>=75?'#06d6a0':a>=50?'#ffd166':'#ff6b6b'}"></i></div>${a}%</td><td><small>${new Date(pr[id].last).toLocaleDateString()}</small></td></tr>`}).join('');
  const wd=['S','M','T','W','T','F','S'];
  return `<div class="card kidcard"><div class="kh"><span class="av sm">${p.av}</span><div><b>${esc(p.name)}</b><small>Class ${p.cls} · ${CURRICULUM[p.cls].stage}</small></div></div>
  <div class="tiles"><div><b>${att}</b><small>questions</small></div><div><b>${att?Math.round(cor/att*100):0}%</b><small>right first time</small></div><div><b>${mins(time)}</b><small>practising</small></div><div><b>${streak(p.id)}🔥</b><small>day streak</small></div></div>
  <p class="muted">🥋 Pro Path: ${proCount(p.id)} of ${PRO.length} fundamentals mastered</p>
  <h4>Last 7 days</h4><div class="week">${week.map(([k,v])=>`<div><i style="height:${Math.round(v/mx*100)}%" class="${v>=S.goal?'met':''}"></i><small>${wd[new Date(k+'T12:00').getDay()]}</small><em>${v||''}</em></div>`).join('')}</div>
  <h4>⚠️ Needs practice</h4>${weak.length?weak.map(id=>`<span class="tag bad">C${TOPICS[id].cls} ${TOPICS[id].n} · ${Math.round(acc(pr[id].rec)*100)}%</span>`).join(''):'<p class="muted">Nothing flagged yet (needs at least 5 questions on a topic).</p>'}
  <h4>⭐ Mastered</h4>${strong.length?strong.map(id=>`<span class="tag good">C${TOPICS[id].cls} ${TOPICS[id].n}</span>`).join(''):'<p class="muted">No 3-star topics yet.</p>'}
  ${rows?`<h4>All topics practised</h4><table><tr><th>Topic</th><th>Qs</th><th>Recent accuracy</th><th>Last</th></tr>${rows}</table>`:''}
  <div class="row"><button class="btn ghost" onclick="go(EditProfile,'${p.id}')">Edit</button><button class="btn ghost" onclick="resetKid('${p.id}')">Reset progress</button><button class="btn ghost danger" onclick="delKid('${p.id}')">Delete</button></div></div>`}).join('');
 view(`${bar('Parent dashboard',{right:`<button class="icon" onclick="home()" aria-label="Home">⌂</button>`})}${kids||'<p class="center muted">No children added yet.</p>'}
 <div class="card"><h2>Settings</h2><label>Daily goal (questions per child)</label><div class="chips" id="goal">${[10,20,30,40].map(g=>`<button class="${g===S.goal?'on':''}" data-v="${g}">${g}</button>`).join('')}</div>
 <label>Read lessons and questions aloud</label><div class="chips" id="rdl"><button class="${S.read!==false?'on':''}" data-v="1">On</button><button class="${S.read===false?'on':''}" data-v="0">Off</button></div>
 <button class="btn ghost" onclick="S.pin=null;save();replace(ParentGate)">Change PIN</button>
 <h2 style="margin-top:18px">Curriculum map</h2><p class="muted small">Class 1–6: Cambridge Primary Stages 1–6 · Class 7–9: Cambridge Lower Secondary · Class 10–11: Cambridge IGCSE · Class 12: Cambridge International AS Level. ${Object.keys(TOPICS).length} topics, each with an illustrated lesson, step-by-step examples, guided tries and unlimited practice that gets harder as your child improves (L1 → L3).</p></div>`);
 $('#rdl').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.read=b.dataset.v==='1';save();Parent()};
 $('#goal').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.goal=+b.dataset.v;save();Parent()}}
function confirmBox(msg,yes){const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="card center"><p>${msg}</p><div class="row"><button class="btn ghost" id="mn">Cancel</button><button class="btn danger" id="my">Yes</button></div></div>`;document.body.appendChild(d);d.querySelector('#mn').onclick=()=>d.remove();d.querySelector('#my').onclick=()=>{d.remove();yes()}}
function resetKid(id){confirmBox(`Clear all progress for ${esc(prof(id).name)}?`,()=>{delete S.prog[id];delete S.days[id];if(S.pro)delete S.pro[id];save();Parent()})}
function delKid(id){confirmBox(`Delete ${esc(prof(id).name)}'s profile and progress?`,()=>{S.profiles=S.profiles.filter(p=>p.id!==id);delete S.prog[id];delete S.days[id];if(S.pro)delete S.pro[id];save();Parent()})}

home();
