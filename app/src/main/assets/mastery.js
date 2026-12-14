/* Pro Path: fundamentals in order. Each step: why it works, the method, worked examples,
   a common mistake, a mastery test (9 of 10) and a 60-second speed round. */
const two=(f)=>()=>{const [q,a,hint,sol]=f();return N(q,a,hint,sol)};
const PRO=[
{id:'bonds',n:'Number bonds',i:'🔗',
 why:'Every sum is built from pairs that make 10. Know them without counting and all later adding gets faster.',
 how:['Learn the pairs: 1+9, 2+8, 3+7, 4+6, 5+5.','To reach 100, make the tens add to 90 and the ones add to 10.'],
 eg:['7 + ? = 10. The partner of 7 is <b>3</b>.','64 + ? = 100. 4 needs 6, then 70 needs 30. Answer <b>36</b>.'],
 trap:'64 + 46 is 110, not 100. The tens must make 90, not 100.',
 g:two(()=>{const t=P([10,20,100]),a=R(1,t-1);return [`${a} + ? = ${t}`,t-a,'Fill up to the next ten first.',`${t} − ${a} = ${t-a}`]})},
{id:'place',n:'Place value',i:'🏛️',
 why:'A digit is worth more or less depending on where it stands. All written methods rest on this.',
 how:['Read from the left: thousands, hundreds, tens, ones.','Multiplying by 10 moves every digit one place left.'],
 eg:['In 4,725 the 7 is worth <b>700</b>.','36 × 100 = <b>3600</b>: each digit moves two places.'],
 trap:'The digit 7 and the value of 7 are different things.',
 g:two(()=>{if(R(0,1)){const d=shuf([1,2,3,4,5,6,7,8,9]).slice(0,4),k=R(0,3),n=+d.join(''),v=d[k]*10**(3-k);return [`What is the value of the digit ${d[k]} in ${n}?`,v,'Which column is it in?',`It stands in the ${['thousands','hundreds','tens','ones'][k]} column: ${v}`]}const a=R(2,99),m=P([10,100,1000]);return [`${a} × ${m}`,a*m,'Move the digits left.',`${a} × ${m} = ${a*m}`]})},
{id:'add',n:'Mental addition',i:'➕',
 why:'Numbers can be split and added in any order, so choose the easy order.',
 how:['Add the tens, then the ones.','Near a round number? Add the round number and adjust.'],
 eg:['47 + 35: 47 + 30 = 77, then 77 + 5 = <b>82</b>.','56 + 29: 56 + 30 = 86, then take 1: <b>85</b>.'],
 trap:'After adding 30 instead of 29, subtract the extra 1. Do not add it.',
 g:two(()=>{const a=R(14,89),b=R(13,89),t=Math.floor(b/10)*10;return [`${a} + ${b}`,a+b,'Tens first, then ones.',`${a} + ${t} = ${a+t}<br>${a+t} + ${b-t} = ${a+b}`]})},
{id:'sub',n:'Mental subtraction',i:'➖',
 why:'Subtraction is the distance between two numbers. You can count up as well as take away.',
 how:['Take away the tens, then the ones.','Close numbers? Count up from the smaller one.'],
 eg:['83 − 47: 83 − 40 = 43, then 43 − 7 = <b>36</b>.','201 − 196: from 196 up to 201 is <b>5</b>.'],
 trap:'In 83 − 47 do not do 7 − 3 just because it is easier. Order matters.',
 g:two(()=>{const a=R(40,150),b=R(11,a-5),t=Math.floor(b/10)*10;return [`${a} − ${b}`,a-b,'Tens first, then ones.',`${a} − ${t} = ${a-t}<br>${a-t} − ${b-t} = ${a-b}`]})},
{id:'tables',n:'Times tables',i:'✖️',
 why:'6 × 4 means six groups of four. Instant tables free your mind for harder thinking.',
 how:['Turn it round: 4 × 7 is the same as 7 × 4.','×4 is double, double. ×5 is half of ×10. ×9 is ×10 minus one group.'],
 eg:['9 × 7 = 70 − 7 = <b>63</b>','4 × 8: double 8 is 16, double again is <b>32</b>.'],
 trap:'Adding instead of multiplying: 6 × 4 is 24, not 10.',
 g:two(()=>{const a=R(2,12),b=R(2,12);return [`${a} × ${b}`,a*b,`${a} groups of ${b}.`,`${a} × ${b} = ${a*b}`]})},
{id:'div',n:'Division facts',i:'➗',
 why:'Division undoes multiplication. 56 ÷ 8 asks: eight times what makes 56?',
 how:['Think of the matching times table.','A remainder is what is left over and is smaller than the divisor.'],
 eg:['56 ÷ 8 = <b>7</b> because 8 × 7 = 56.','29 ÷ 4 = 7 remainder <b>1</b>.'],
 trap:'12 ÷ 3 and 3 ÷ 12 are not the same.',
 g:two(()=>{const a=R(2,12),b=R(2,12);if(R(0,2))return [`${a*b} ÷ ${a}`,b,`${a} × ? = ${a*b}`,`${a} × ${b} = ${a*b}, so the answer is ${b}`];const r=R(1,a-1);return [`What is the remainder of ${a*b+r} ÷ ${a}?`,r,'Find the nearest fact below.',`${a} × ${b} = ${a*b}, and ${a*b+r} − ${a*b} = ${r}`]})},
{id:'bigmul',n:'Multiplying larger numbers',i:'🧮',
 why:'Break one number into parts, multiply each part, then add. This is the idea behind long multiplication.',
 how:['Split into tens and ones.','Estimate first so a wrong answer looks wrong.'],
 eg:['23 × 6 = 20×6 + 3×6 = 120 + 18 = <b>138</b>','14 × 12 = 14×10 + 14×2 = <b>168</b>'],
 trap:'Multiply every part. 23 × 6 is not 20×6 + 3.',
 g:two(()=>{const a=R(12,99),b=R(3,12),t=Math.floor(a/10)*10;return [`${a} × ${b}`,a*b,`Split ${a} into ${t} and ${a-t}.`,`${t}×${b} = ${t*b}<br>${a-t}×${b} = ${(a-t)*b}<br>Total ${a*b}`]})},
{id:'order',n:'Order of operations',i:'🪜',
 why:'Everyone must read a sum the same way, so there is an agreed order.',
 how:['Brackets first.','Then × and ÷, left to right.','Then + and −, left to right.'],
 eg:['3 + 4 × 5 = 3 + 20 = <b>23</b>','(3 + 4) × 5 = <b>35</b>'],
 trap:'Working straight from left to right gives 35 for 3 + 4 × 5. That is wrong.',
 g:two(()=>{const a=R(2,12),b=R(2,9),c=R(2,9);return P([[`${a} + ${b} × ${c}`,a+b*c,'Multiply first.',`${b}×${c} = ${b*c}, then add ${a}`],[`(${a} + ${b}) × ${c}`,(a+b)*c,'Brackets first.',`${a+b} × ${c} = ${(a+b)*c}`],[`${b*c} − ${b} × ${a}`,b*c-b*a,'Multiply first.',`${b*c} − ${b*a} = ${sg(b*c-b*a)}`]])})},
{id:'factors',n:'Factors and multiples',i:'🧩',
 why:'Factors are the building blocks of a number. They make fractions much easier.',
 how:['Highest common factor: the biggest number that divides both.','Lowest common multiple: the first number in both tables.'],
 eg:['HCF of 12 and 18 is <b>6</b>.','LCM of 4 and 6 is <b>12</b>.'],
 trap:'A factor is never bigger than the number. A multiple is never smaller.',
 g:two(()=>{const k=R(2,9),a=k*R(2,6),b=k*R(2,6);if(R(0,1))return [`Highest common factor of ${a} and ${b}`,gcd(a,b),'List the factors of each.',`The biggest factor they share is ${gcd(a,b)}`];const c=R(2,12),d=R(2,12);return [`Lowest common multiple of ${c} and ${d}`,lcm(c,d),'Count up in the bigger table.',`The first shared multiple is ${lcm(c,d)}`]})},
{id:'negative',n:'Negative numbers',i:'🌡️',
 why:'Think of a thermometer. Adding moves up, subtracting moves down.',
 how:['Subtracting a negative is the same as adding.','Same signs multiply to positive; different signs to negative.'],
 eg:['3 − 8 = <b>−5</b>','4 − (−2) = <b>6</b>','−3 × −5 = <b>15</b>'],
 trap:'−8 is smaller than −3, although 8 is bigger than 3.',
 g:two(()=>{const a=R(-12,12),b=R(-12,-2),c=R(2,12);return P([[`${br(a)} + ${br(b)}`,a+b,'Move down the line.',`${sg(a+b)}`],[`${br(a)} − ${br(b)}`,a-b,'Subtracting a negative adds.',`${br(a)} + ${-b} = ${sg(a-b)}`],[`${br(b)} × ${c}`,b*c,'Different signs give negative.',`${sg(b*c)}`]])})},
{id:'fracof',n:'Fractions of amounts',i:'🍕',
 why:'The bottom number says how many equal parts; the top says how many you take.',
 how:['Divide by the bottom.','Multiply by the top.'],
 eg:['3/4 of 20: 20 ÷ 4 = 5, then 5 × 3 = <b>15</b>'],
 trap:'The parts must be equal.',
 g:two(()=>{const d=R(2,10),n=R(1,d-1),k=R(2,12);return [`${FR(n,d)} of ${d*k}`,n*k,'Divide by the bottom first.',`${d*k} ÷ ${d} = ${k}<br>${k} × ${n} = ${n*k}`]})},
{id:'fracadd',n:'Adding fractions',i:'🍰',
 why:'You can only add pieces of the same size. So first make the bottoms equal.',
 how:['Find a common bottom number.','Change both fractions, then add the tops only.','Simplify.'],
 eg:['1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>'],
 trap:'Never add the bottom numbers: 1/2 + 1/3 is not 2/5.',
 g:()=>{const b=R(2,6),d=R(2,8),a=R(1,b-1),c=R(1,d-1),m=lcm(b,d),n=a*m/b+c*m/d;return N(`${FR(a,b)} + ${FR(c,d)} <div class="note">Type like 5/6</div>`,n/m,`Use ${m} as the bottom number.`,`${a*m/b}/${m} + ${c*m/d}/${m} = ${n}/${m}`,{disp:frs(n,m)})}},
{id:'decimal',n:'Decimals',i:'🔹',
 why:'Decimals carry place value to the right: tenths, then hundredths.',
 how:['Line up the decimal points.','Fill gaps with zeros.'],
 eg:['2.5 + 0.75 = 2.50 + 0.75 = <b>3.25</b>','0.3 × 10 = <b>3</b>'],
 trap:'0.5 is bigger than 0.45.',
 g:two(()=>{const a=R(5,95)/10,b=R(5,95)/100;return P([[`${a} + ${b}`,rnd(a+b,2),'Line up the points.',`${a.toFixed(2)} + ${b.toFixed(2)} = ${rnd(a+b,2)}`],[`${a} × 10`,rnd(a*10,2),'Digits move one place left.',`${rnd(a*10,2)}`],[`${a} − ${b}`,rnd(a-b,2),'Write both with two decimal places.',`${rnd(a-b,2)}`]])})},
{id:'percent',n:'Percentages',i:'💯',
 why:'Per cent means "out of a hundred".',
 how:['10% is one tenth. 1% is one hundredth.','Build other percentages from these.'],
 eg:['35% of 80: 10% is 8, so 30% is 24; 5% is 4; total <b>28</b>'],
 trap:'A 10% rise then a 10% fall does not bring you back.',
 g:two(()=>{const p=P([5,10,20,25,30,35,40,50,75]),n=R(2,30)*20;return [`${p}% of ${n}`,p*n/100,'Find 10% first.',`${n} × ${p} ÷ 100 = ${p*n/100}`]})},
{id:'ratio',n:'Ratio and sharing',i:'⚖️',
 why:'A ratio compares parts. 2 : 3 means 2 parts for one and 3 for the other.',
 how:['Add the parts.','Divide the total to find one part.','Multiply.'],
 eg:['Share 40 in 2 : 3. Five parts, one part is 8, shares are <b>16</b> and <b>24</b>.'],
 trap:'2 : 3 is not the fraction 2/3 of the total. It is 2/5.',
 g:two(()=>{const a=R(1,6),b=R(1,6),k=R(2,12);return [`Share ${(a+b)*k} in the ratio ${a} : ${b}. How much is the first share?`,a*k,'How many parts in all?',`${a+b} parts, one part = ${k}, first share = ${a*k}`]})},
{id:'powers',n:'Squares and roots',i:'🟦',
 why:'A square number is the area of a square. A root asks for its side.',
 how:['Know squares up to 15 × 15.','A cube uses the number three times.'],
 eg:['7² = <b>49</b>, so √49 = <b>7</b>','2³ = <b>8</b>'],
 trap:'7² is 7 × 7, not 7 × 2.',
 g:two(()=>{const a=R(2,15),c=R(2,5);return P([[sup(a,2),a*a,'Multiply it by itself.',`${a}×${a} = ${a*a}`],[`√${a*a}`,a,'Which number times itself?',`${a}×${a} = ${a*a}`],[sup(c,3),c**3,'Three copies multiplied.',`${c}×${c}×${c} = ${c**3}`]])})},
{id:'equation',n:'Equations',i:'🟰',
 why:'An equation is a balanced scale. Do the same to both sides and it stays balanced.',
 how:['Undo + or − first.','Then undo × or ÷.','Put your answer back to check.'],
 eg:['3x + 5 = 20 → 3x = 15 → x = <b>5</b>'],
 trap:'Whatever you do to one side, do to the other.',
 g:two(()=>{const m=R(2,9),x=R(-6,12),c=R(1,20);return [`Find x:  ${m}x + ${c} = ${m*x+c}`,x,`Take ${c} from both sides.`,`${m}x = ${m*x}<br>x = ${sg(x)}`]})},
{id:'word',n:'Word problems',i:'📖',
 why:'Maths is for real questions. The skill is turning words into a sum.',
 how:['What is asked?','What do I know?','Which operation? Estimate, solve, check.'],
 eg:['6 boxes of 12 apples, 15 eaten: 6 × 12 = 72, 72 − 15 = <b>57</b>'],
 trap:'Do not just grab the numbers. Picture what happens.',
 g:two(()=>{const a=R(3,9),b=R(6,15),c=R(2,a*b-1),p=R(3,20),n=R(2,9);return P([[`A farmer has ${a} boxes with ${b} apples each. ${c} apples are sold. How many are left?`,a*b-c,'Multiply, then subtract.',`${a}×${b} = ${a*b}<br>${a*b} − ${c} = ${a*b-c}`],[`A pen costs ₹${p}. You buy ${n} and pay with ₹500. How much change?`,500-p*n,'Find the cost first.',`${p}×${n} = ${p*n}<br>500 − ${p*n} = ${500-p*n}`],[`${a*b} walnuts are shared equally among ${a} children. Each then eats 2. How many does each have?`,b-2,'Share first.',`${a*b} ÷ ${a} = ${b}<br>${b} − 2 = ${b-2}`]])})}
];

function proData(pid){S.pro=S.pro||{};return S.pro[pid]||(S.pro[pid]={sk:{},book:[]})}
function proSkill(pid,id){const d=proData(pid);return d.sk[id]||(d.sk[id]={best:0,passed:false,speed:0})}
const proCount=pid=>PRO.filter(k=>proSkill(pid,k.id).passed).length;

function ProHome(pid){const d=proData(pid),next=PRO.find(k=>!proSkill(pid,k.id).passed);
 view(`${bar('🥋 Pro Path')}<p class="stage">${proCount(pid)} of ${PRO.length} steps mastered · 9 out of 10 masters a step</p>
 ${d.book.length?`<button class="btn mix wide" onclick="go(ProRun,'${pid}',null,'book')">📕 My mistake book (${d.book.length})</button>`:''}
 ${PRO.map((k,n)=>{const s=proSkill(pid,k.id);return `<button class="topic" style="--c:${s.passed?'#06d6a0':k===next?'#ff9f1c':'#c5d0e0'}" onclick="go(ProSkill,'${pid}','${k.id}')"><span class="ti">${k.i}</span><span class="tn">${n+1}. ${k.n}<small>${s.passed?'✅ Mastered':k===next?'👉 Your next step':'Not yet mastered'}${s.best?` · best ${s.best}/10`:''}${s.speed?` · ⚡ ${s.speed}`:''}</small></span></button>`}).join('')}`)}

function ProSkill(pid,id){const k=PRO.find(x=>x.id===id),s=proSkill(pid,id);
 view(`${bar(`${k.i} ${k.n}`)}<div class="card lesson" id="why"><h2>Why it works</h2><p>${k.why}</p></div>
 <div class="card lesson"><h2>The method</h2>${k.how.map((x,i)=>`<div class="step"><b>${i+1}</b><span>${x}</span></div>`).join('')}</div>
 <div class="card lesson"><h2>Worked examples</h2>${k.eg.map(x=>`<div class="sol">${x}</div>`).join('')}</div>
 <div class="fb hint">⚠️ Watch out: ${k.trap}</div>
 <button class="btn wide" id="say">🔊 Read to me</button>
 <button class="btn go wide" onclick="go(ProRun,'${pid}','${id}','test')">🎯 Mastery test · 10 questions</button>
 <button class="btn ghost wide" onclick="go(ProRun,'${pid}','${id}','speed')">⚡ 60-second speed round${s.speed?` · best ${s.speed}`:''}</button>`);
 $('#say').onclick=()=>speak(`${k.why} ${k.how.join(' ')} ${k.eg.join('. ')} Watch out. ${k.trap}`)}

let proTimer=null;
/* mode: test (10, one try each) · speed (60 seconds) · book (retry mistakes until right twice) */
function ProRun(pid,id,mode){clearInterval(proTimer);
 const k=PRO.find(x=>x.id===id),d=proData(pid),queue=mode==='book'?shuf(d.book).slice(0,10):null;
 const st={i:0,score:0,q:null,input:'',done:false,end:Date.now()+60000,start:0,last:''};
 const total=mode==='test'?10:mode==='book'?queue.length:0;
 function next(){if(mode!=='speed'&&st.i>=total)return finish();
  if(queue)st.q=queue[st.i].q;else{let n=0;do{st.q=k.g()}while(st.q.q===st.last&&++n<10)}
  st.last=st.q.q;st.input='';st.done=false;st.start=Date.now();
  view(`<header class="bar" id="run"><button class="icon" onclick="back()" aria-label="Stop">✕</button><h1>${mode==='speed'?`⚡ <span id="left">${Math.max(0,Math.ceil((st.end-Date.now())/1000))}</span>s · ${st.score} right`:`${mode==='book'?'📕':'🎯'} ${st.i+1} of ${total}`}</h1><button class="icon spk" id="spk">🔊</button></header>
  <div class="qbox">${st.q.q}</div><div id="fb"></div><div class="disp" id="disp"><span class="muted">Your answer</span></div>
  <div class="pad">${['7','8','9','⌫','4','5','6','/','1','2','3','−','0','.'].map(x=>`<button data-k="${x}"${x==='⌫'?' class="del"':''}>${x}</button>`).join('')}<button class="check" data-k="ok">Check ✓</button></div>`);
  $('#spk').onclick=()=>speak(st.q.q);
  document.querySelector('.pad').onclick=e=>{const b=e.target.closest('button');if(b)key(b.dataset.k)}}
 function key(x){if(st.done){if(x==='ok'){st.i++;next()}return}
  if(x==='ok'){if(st.input)check();return}
  if(x==='⌫')st.input=st.input.slice(0,-1);else if(st.input.length<14)st.input+=x==='−'?'-':x;
  $('#disp').innerHTML=st.input?esc(st.input.replace(/-/g,'−')):'<span class="muted">Your answer</span>'}
 function check(){const q=st.q,v=parseAns(st.input);if(isNaN(v))return;const ok=Math.abs(v-q.a)<=1e-6;
  if(ok)st.score++;beep(ok);record(pid,'pro-'+(id||queue[st.i].id),ok,(Date.now()-st.start)/1000);
  if(mode==='book'){const e=queue[st.i];e.n=ok?(e.n||0)+1:0;if(e.n>=2)d.book.splice(d.book.indexOf(e),1)}
  else if(!ok&&!d.book.some(e=>e.q.q===q.q)){d.book.push({id,q,n:0});if(d.book.length>60)d.book.shift()}
  save();
  if(mode==='speed'&&ok){st.i++;return next()}
  st.done=true;document.querySelector('.check').textContent='Next ›';
  $('#fb').innerHTML=ok?`<div class="fb ok">✅ ${P(PRAISE)}</div>`:`<div class="fb no">The answer is <b>${showAns(q)}</b>.<div class="sol">${q.sol}</div></div>`}
 function finish(){clearInterval(proTimer);let head,msg;
  if(mode==='test'){const s=proSkill(pid,id);s.best=Math.max(s.best,st.score);const pass=st.score>=9;if(pass)s.passed=true;head=`${st.score} / 10`;msg=pass?'Mastered! On to the next step.':'Read the method again, check your mistake book, then try once more. 9 masters it.';if(pass)confetti()}
  else if(mode==='speed'){const s=proSkill(pid,id),best=st.score>s.speed;if(best)s.speed=st.score;head=`${st.score} right`;msg=best&&st.score?'A new personal best!':`Your best is ${s.speed}. Beat yourself, not others.`}
  else{head=`${st.score} / ${total}`;msg='A mistake leaves the book after two right answers.'}
  save();view(`${bar('Results')}<div class="card center res"><h2>${head}</h2><p>${msg}</p><button class="btn wide" onclick="replace(ProHome,'${pid}')">Back to Pro Path</button></div>`);
  stack.splice(-2,2,[ProHome,[pid]])}
 if(mode==='speed')proTimer=setInterval(()=>{const el=$('#left');if(!el||!$('#run'))return clearInterval(proTimer);const t=Math.ceil((st.end-Date.now())/1000);el.textContent=Math.max(0,t);if(t<=0)finish()},250);
 if(mode==='book'&&!total)return replace(ProHome,pid);
 next()}
