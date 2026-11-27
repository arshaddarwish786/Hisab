/* Hisaab — Class 1–12 maths following the Cambridge pathway
   Class 1–6: Cambridge Primary Stages 1–6
   Class 7–9: Cambridge Lower Secondary Stages 7–9
   Class 10–11: Cambridge IGCSE (Core + Extended)
   Class 12: Cambridge International AS Level (Pure 1, Probability & Statistics 1)
   Each topic: id, n (name), i (icon), s (strand), l (lesson), g(level) -> question
   Question: {type:'num'|'choice', q, a, hint, sol, options?, tol?, disp?} */

const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const P=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const rnd=(x,dp)=>Math.round(x*10**dp)/10**dp;
const sg=n=>n<0?`−${-n}`:`${n}`;
const br=n=>n<0?`(−${-n})`:`${n}`;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const fmt=n=>Math.abs(n)>=10000?sg(n).replace(/\B(?=(\d{3})+(?!\d))/g,','):sg(n);
const pad=m=>String(m).padStart(2,'0');
const fx=(x,dp)=>sg(+x.toFixed(dp)).replace(/^(−?\d+)$/,'$1'+(dp?'.'+'0'.repeat(dp):''));
function frs(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?sg(n):`${n<0?'−':''}${Math.abs(n)}/${d}`}
function FR(n,d){return `<span class="fr"><span>${n}</span><span>${d}</span></span>`}
function FRs(n,d){if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?sg(n):(n<0?'−':'')+FR(Math.abs(n),d)}
function fixM(s){return String(s).split(/(<svg[\s\S]*?<\/svg>)/).map(p=>p.startsWith('<svg')?p:p.replace(/(^|[\s(=:;,>\[])-(\d)/g,'$1−$2')).join('')}
function N(q,a,hint,sol,o={}){return Object.assign({type:'num',q:fixM(q),a,hint:fixM(hint),sol:fixM(sol)},o)}
function C(q,ans,wrong,hint,sol){ans=String(ans);const opts=[ans];for(const w of wrong){const s=String(w);if(!opts.includes(s)&&opts.length<4)opts.push(s)}return {type:'choice',q:fixM(q),a:ans,options:shuf(opts),hint:fixM(hint),sol:fixM(sol)}}
function ex(terms){let s='';for(const [c,v] of terms){if(!c)continue;const a=Math.abs(c),t=(a===1&&v?'':a)+v;s+=s?(c<0?' − ':' + ')+t:(c<0?'−':'')+t}return s||'0'}
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const EM=['🍎','⭐','🐟','🌸','🚗','🎈','🐥','🍌','⚽','🦋','🍓','🐞'];
const COL=['#ff6b6b','#4ea8de','#ffd166','#06d6a0','#b388eb','#f4a261'];
function objs(e,n,x=0){let h='<div class="objs">';for(let i=0;i<n;i++){h+=`<span${i>=n-x?' class="x"':''}>${e}</span>`;if(i%5===4&&i<n-1)h+='<i></i>'}return h+'</div>'}
function clock(h,m){const ma=m*6,ha=(h%12)*30+m*0.5,r=Math.PI/180;let t='';for(let i=1;i<=12;i++){const a=i*30*r;t+=`<text x="${(50+34*Math.sin(a)).toFixed(1)}" y="${(53.5-34*Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#334">${i}</text>`}
 for(let i=0;i<60;i++){const a=i*6*r,l=i%5?44:41;t+=`<line x1="${(50+46*Math.sin(a)).toFixed(1)}" y1="${(50-46*Math.cos(a)).toFixed(1)}" x2="${(50+l*Math.sin(a)).toFixed(1)}" y2="${(50-l*Math.cos(a)).toFixed(1)}" stroke="#99a" stroke-width="${i%5?0.6:1.4}"/>`}
 return `<svg viewBox="0 0 100 100" class="pic"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#334" stroke-width="3"/>${t}<line x1="50" y1="50" x2="${(50+23*Math.sin(ha*r)).toFixed(1)}" y2="${(50-23*Math.cos(ha*r)).toFixed(1)}" stroke="#e4572e" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${(50+35*Math.sin(ma*r)).toFixed(1)}" y2="${(50-35*Math.cos(ma*r)).toFixed(1)}" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#334"/></svg>`}
function tw(h,m){h=((h-1)%12+12)%12+1;if(m===0)return `${h} o'clock`;if(m===30)return `half past ${h}`;if(m===15)return `quarter past ${h}`;return `quarter to ${h%12+1}`}
function poly(n){let p=[];for(let i=0;i<n;i++){const a=Math.PI*2*i/n-Math.PI/2;p.push(`${(50+42*Math.cos(a)).toFixed(1)},${(54+42*Math.sin(a)).toFixed(1)}`)}return p.join(' ')}
const SH={circle:'<circle cx="50" cy="50" r="40"/>',triangle:`<polygon points="${poly(3)}"/>`,square:'<rect x="16" y="16" width="68" height="68"/>',rectangle:'<rect x="4" y="26" width="92" height="48"/>',pentagon:`<polygon points="${poly(5)}"/>`,hexagon:`<polygon points="${poly(6)}"/>`,octagon:`<polygon points="${poly(8)}"/>`};
const SIDES={circle:0,triangle:3,square:4,rectangle:4,pentagon:5,hexagon:6,octagon:8};
function shape(s,col){return `<svg viewBox="0 0 100 100" class="pic" fill="${col}" stroke="#334" stroke-width="3" stroke-linejoin="round">${SH[s]}</svg>`}
function fbar(n,d){let h='';const w=110/d;for(let i=0;i<d;i++)h+=`<rect x="${(5+i*w).toFixed(2)}" y="15" width="${w.toFixed(2)}" height="40" fill="${i<n?'#4ea8de':'#fff'}" stroke="#334" stroke-width="2"/>`;return `<svg viewBox="0 0 120 70" class="pic wide">${h}</svg>`}
function angle(deg){const a=deg*Math.PI/180,X=55,Y=58;return `<svg viewBox="0 0 110 70" class="pic wide"><path d="M${X+14},${Y} A14 14 0 0 0 ${(X+14*Math.cos(a)).toFixed(1)} ${(Y-14*Math.sin(a)).toFixed(1)}" stroke="#e4572e" stroke-width="2.5" fill="none"/><g stroke="#334" stroke-width="3" stroke-linecap="round"><line x1="${X}" y1="${Y}" x2="${X+48}" y2="${Y}"/><line x1="${X}" y1="${Y}" x2="${(X+48*Math.cos(a)).toFixed(1)}" y2="${(Y-48*Math.sin(a)).toFixed(1)}"/></g></svg>`}
function rectSvg(l,w,u='cm',grid=false){const s=Math.min(70/l,48/w),W=l*s,H=w*s,x=(120-W)/2,y=(80-H)/2+4;let g='';if(grid){for(let i=1;i<l;i++)g+=`<line x1="${x+i*s}" y1="${y}" x2="${x+i*s}" y2="${y+H}" stroke="#c9a227" stroke-width=".6"/>`;for(let j=1;j<w;j++)g+=`<line x1="${x}" y1="${y+j*s}" x2="${x+W}" y2="${y+j*s}" stroke="#c9a227" stroke-width=".6"/>`}
 return `<svg viewBox="0 0 120 84" class="pic wide"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#ffe08a" stroke="#334" stroke-width="1.5"/>${g}<text x="${x+W/2}" y="${y-2.5}" text-anchor="middle" font-size="7" fill="#334">${l} ${u}</text><text x="${x+W+2.5}" y="${y+H/2+2.5}" font-size="7" fill="#334">${w} ${u}</text></svg>`}
function triSvg(b,h){return `<svg viewBox="0 0 120 80" class="pic wide"><polygon points="20,70 100,70 70,12" fill="#b7e4c7" stroke="#334" stroke-width="1.5"/><line x1="70" y1="12" x2="70" y2="70" stroke="#e4572e" stroke-dasharray="3 2"/><rect x="70" y="65" width="5" height="5" fill="none" stroke="#e4572e" stroke-width=".8"/><text x="60" y="78" text-anchor="middle" font-size="7">base ${b} cm</text><text x="67" y="44" font-size="7" text-anchor="end" fill="#e4572e">height ${h} cm</text></svg>`}
function tables(list,L,allowDiv){const t=P(list),b=R(1,L===1?6:L===2?10:12),p=t*b;const k=allowDiv?R(0,L===1?0:2):0;
 if(k===1)return N(`${p} ÷ ${t} = ?`,b,`Think: what number × ${t} = ${p}?`,`${b} × ${t} = ${p}, so ${p} ÷ ${t} = <b>${b}</b>.`);
 if(k===2)return N(`? × ${t} = ${p}`,b,`Count in ${t}s until you reach ${p}.`,`${b} × ${t} = ${p}, so the missing number is <b>${b}</b>.`);
 const seq=[];for(let i=1;i<=b;i++)seq.push(t*i);
 return N(`${b} × ${t} = ?`,p,`Count in ${t}s, ${b} times. Or use a fact you know, like ${Math.min(b,5)} × ${t} = ${Math.min(b,5)*t}.`,`Counting in ${t}s: ${seq.join(', ')}. So ${b} × ${t} = <b>${p}</b>.`)}
function colAdd(a,b){const A=String(a).split('').reverse(),B=String(b).split('').reverse(),pl=['Ones','Tens','Hundreds','Thousands','Ten-thousands'];let c=0,st=[];for(let i=0;i<Math.max(A.length,B.length);i++){const x=+(A[i]||0),y=+(B[i]||0),s=x+y+c;st.push(`${pl[i]}: ${x} + ${y}${c?' + 1 carried':''} = ${s}${s>9?` → write ${s%10}, carry 1`:''}`);c=s>9?1:0}if(c)st.push('Write the carried 1 at the front.');return st.join('<br>')+`<br>Answer: <b>${a+b}</b>`}
function partSol(a,b){const s=String(a),parts=s.split('').map((d,i)=>+d*10**(s.length-1-i)).filter(x=>x);if(parts.length<2)return `${a} × ${b} = <b>${a*b}</b>`;return `Split ${a} = ${parts.join(' + ')}.<br>`+parts.map(p=>`${p} × ${b} = ${p*b}`).join('<br>')+`<br>Add: ${parts.map(p=>p*b).join(' + ')} = <b>${a*b}</b>`}
function nCr(n,r){let x=1;for(let i=1;i<=r;i++)x=x*(n-r+i)/i;return Math.round(x)}
function distinct(n,lo,hi){const s=new Set();while(s.size<n)s.add(R(lo,hi));return [...s]}
const DP1={tol:0.051},DP2={tol:0.0051},DP3={tol:0.00051};
const NOTE1='<div class="note">Round to 1 decimal place.</div>',NOTE2='<div class="note">Round to 2 decimal places.</div>',NOTE3='<div class="note">Round to 3 decimal places.</div>',NOTEF='<div class="note">Type a fraction like 3/4 if needed.</div>';
const PI_NOTE='<div class="note">Use π from your calculator (or 3.142). Round to 1 decimal place.</div>';
const piTol=a=>({tol:0.06+0.0005*Math.abs(a)});

const CURRICULUM={
1:{stage:'Cambridge Primary · Stage 1',topics:[
{id:'1-count',n:'Counting to 20',i:'🔢',s:'Number',l:'Point to each object and say one number for each one. The <b>last number</b> you say tells you how many there are. Rows of 5 help you count faster: 5, 10, then count on.',
 g:L=>{const n=R(L===1?1:5,[10,15,20][L-1]),e=P(EM);return N(`How many ${e} are there?${objs(e,n)}`,n,'Touch each one as you count. Each group is 5.',`Count them: 1, 2, 3 … ${n}. There are <b>${n}</b>.`)}},
{id:'1-order',n:'Before, after & between',i:'↔️',s:'Number',l:'Numbers go in order: 1, 2, 3, 4, 5… The number <b>after</b> is one more. The number <b>before</b> is one less. The number <b>between</b> sits in the middle.',
 g:L=>{const m=[10,20,50][L-1],n=R(2,m-1),k=R(0,L===1?1:2);
  if(k===0)return N(`What number comes just <b>after</b> ${n}?`,n+1,'After means one more.',`One more than ${n} is <b>${n+1}</b>.`);
  if(k===1)return N(`What number comes just <b>before</b> ${n}?`,n-1,'Before means one less.',`One less than ${n} is <b>${n-1}</b>.`);
  return N(`What number is <b>between</b> ${n-1} and ${n+1}?`,n,'Say the numbers in order.',`${n-1}, <b>${n}</b>, ${n+1}.`)}},
{id:'1-add',n:'Adding within 20',i:'➕',s:'Number',l:'Adding means putting together. Start with the <b>bigger</b> number in your head and <b>count on</b> the smaller one. Example: 6 + 3 → start at 6, count 7, 8, 9. So 6 + 3 = 9.',
 g:L=>{const m=[5,10,20][L-1],a=R(L===1?1:0,m-1),b=R(1,m-a);const pic=L<3&&a>0&&a+b<=10?`<div class="eq">${objs('🍎',a)}<b>+</b>${objs('🍊',b)}</div>`:'';const big=Math.max(a,b),sm=Math.min(a,b);
  return N(`${a} + ${b} = ?${pic}`,a+b,`Start at ${big} and count on ${sm} more.`,`Start at ${big}, count on ${sm}: ${Array.from({length:sm},(_,i)=>big+i+1).join(', ')||big}. So ${a} + ${b} = <b>${a+b}</b>.`)}},
{id:'1-sub',n:'Taking away within 20',i:'➖',s:'Number',l:'Subtracting means taking away. Start at the first number and <b>count back</b>. Example: 9 − 3 → count back 8, 7, 6. So 9 − 3 = 6.',
 g:L=>{const m=[5,10,20][L-1],a=R(2,m),b=R(1,Math.min(a,L===3?10:5));const pic=L<3&&a<=10?`${objs('🍪',a,b)}`:'';
  return N(`${a} − ${b} = ?${pic}`,a-b,`Start at ${a} and count back ${b}.`,`Count back ${b} from ${a}: ${Array.from({length:b},(_,i)=>a-i-1).join(', ')}. So ${a} − ${b} = <b>${a-b}</b>.`)}},
{id:'1-compare',n:'Bigger & smaller',i:'⚖️',s:'Number',l:'A <b>bigger</b> number means more. A <b>smaller</b> number means fewer. On a number line, bigger numbers are further along.',
 g:L=>{const m=[10,20,100][L-1];let a=R(0,m),b;do{b=R(0,m)}while(b===a);const big=R(0,1),ans=big?Math.max(a,b):Math.min(a,b);
  return C(`Which number is <b>${big?'bigger':'smaller'}</b>?`,ans,[a,b],big?'Bigger means more.':'Smaller means fewer.',`${Math.max(a,b)} is bigger than ${Math.min(a,b)}, so the answer is <b>${ans}</b>.`)}},
{id:'1-shapes',n:'2D shapes',i:'🔺',s:'Geometry & Measure',l:'Shapes have <b>sides</b> (straight edges) and <b>corners</b>. A triangle has 3 sides, a square has 4 equal sides, a rectangle has 4 sides (2 long, 2 short), a circle is round with no corners.',
 g:L=>{const names=L===1?['circle','triangle','square','rectangle']:['circle','triangle','square','rectangle','pentagon','hexagon'];const s=P(names);
  const d={circle:'no straight sides and no corners',triangle:'3 sides and 3 corners',square:'4 equal sides',rectangle:'4 sides — 2 long and 2 short',pentagon:'5 sides',hexagon:'6 sides'};
  if(L===3&&s!=='circle'&&R(0,1))return N(`How many sides does this shape have?${shape(s,P(COL))}`,SIDES[s],'Touch each straight side as you count.',`It is a ${s}: it has <b>${SIDES[s]}</b> sides.`);
  return C(`What is the name of this shape?${shape(s,P(COL))}`,cap(s),shuf(names.filter(x=>x!==s)).map(cap),'Count the sides and corners.',`It has ${d[s]}, so it is a <b>${cap(s)}</b>.`)}},
{id:'1-half',n:'Halves',i:'🍕',s:'Number',l:'A <b>half</b> means 2 equal parts. To find half of a group, share it into 2 equal groups. Half of 8 is 4, because 4 + 4 = 8.',
 g:L=>{const h=R(1,[5,10,15][L-1]),n=2*h,e=P(EM);return N(`What is half of ${n}?${n<=16?objs(e,n):''}`,h,'Share them into 2 equal groups. Think of a double.',`${h} + ${h} = ${n}, so half of ${n} is <b>${h}</b>.`)}},
{id:'1-time',n:'Telling the time',i:'🕒',s:'Geometry & Measure',l:'The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes. When the long hand points to 12 it is "o\'clock". When it points to 6 it is "half past".',
 g:L=>{const h=R(1,12),m=L===1?0:P([0,30]);const t=tw(h,m);
  return C(`What time does the clock show?${clock(h,m)}`,t,shuf([tw(h+1,m),tw(h,m?0:30),tw(h-1,m),tw(h+2,m)]),'Look at where the long hand points first.',m===0?`The long hand points to 12 and the short hand points to ${h}. It is <b>${t}</b>.`:`The long hand points to 6 (half way round) and the short hand is just past ${h}. It is <b>${t}</b>.`)}},
{id:'1-pattern',n:'Number patterns',i:'🧩',s:'Number',l:'In a pattern, the same thing happens each time. Look at how much the numbers go up (or down) each time, then do it again. 2, 4, 6, 8 goes up in 2s.',
 g:L=>{const st=P(L===1?[1,2]:L===2?[2,5,10]:[2,3,5,10]),dn=L===3&&R(0,1),s0=st===1?R(1,10):st*R(0,5);let seq=[0,1,2,3,4].map(i=>s0+i*st);if(dn)seq.reverse();const hide=L<3?4:R(1,4),ans=seq[hide];
  return N(`What is the missing number?<div class="seq">${seq.map((x,i)=>i===hide?'<u>?</u>':x).join(', ')}</div>`,ans,`How much does it go ${dn?'down':'up'} each time?`,`The numbers go ${dn?'down':'up'} by ${st} each time, so the missing number is <b>${ans}</b>.`)}},
]},
2:{stage:'Cambridge Primary · Stage 2',topics:[
{id:'2-pv',n:'Tens and ones',i:'🧱',s:'Number',l:'A 2-digit number is made of <b>tens</b> and <b>ones</b>. In 47, the 4 means 4 tens (40) and the 7 means 7 ones. 47 = 40 + 7.',
 g:L=>{const n=R(11,99),t=Math.floor(n/10),o=n%10,k=R(0,2);
  if(k===0)return N(`How many <b>tens</b> are in ${n}?`,t,'The tens digit is the one on the left.',`${n} = ${t} tens and ${o} ones. Answer: <b>${t}</b>.`);
  if(k===1)return N(`${t} tens and ${o} ones make what number?`,n,'Each ten is 10. Then add the ones.',`${t} tens = ${t*10}; ${t*10} + ${o} = <b>${n}</b>.`);
  return N(`${t*10} + ${o} = ?`,n,'Put the tens and the ones together.',`${t*10} and ${o} make <b>${n}</b>.`)}},
{id:'2-add',n:'Adding 2-digit numbers',i:'➕',s:'Number',l:'Add the <b>tens</b> first, then the <b>ones</b>, then put them together. 34 + 25 → 30 + 20 = 50, 4 + 5 = 9, so 59.',
 g:L=>{let a,b;do{a=R(10,80);b=R(L===1?10:2,99-a)}while(L===1&&(a%10)+(b%10)>9);
  if(L===3&&R(0,1))return N(`${a} + ? = ${a+b}`,b,`Count up from ${a} to ${a+b}, or work out ${a+b} − ${a}.`,`${a+b} − ${a} = <b>${b}</b>.`);
  const ta=a-a%10,tb=b-b%10;return N(`${a} + ${b} = ?`,a+b,'Add the tens first, then the ones.',`Tens: ${ta} + ${tb} = ${ta+tb}. Ones: ${a%10} + ${b%10} = ${a%10+b%10}.<br>${ta+tb} + ${a%10+b%10} = <b>${a+b}</b>.`)}},
{id:'2-sub',n:'Subtracting 2-digit numbers',i:'➖',s:'Number',l:'Take away the <b>tens</b> first, then the <b>ones</b>. 57 − 23 → 57 − 20 = 37, then 37 − 3 = 34.',
 g:L=>{let a,b;do{a=R(20,99);b=R(L===1?10:2,a-1)}while(L===1&&(b%10)>(a%10));const tb=b-b%10,ob=b%10;
  return N(`${a} − ${b} = ?`,a-b,'Take away the tens first, then the ones.',`${a} − ${tb} = ${a-tb}${ob?`, then ${a-tb} − ${ob} = ${a-b}`:''}. Answer: <b>${a-b}</b>.`)}},
{id:'2-tab',n:'2, 5 and 10 times tables',i:'✖️',s:'Number',l:'Multiplying is adding the same number again and again. 3 × 5 means 3 groups of 5: 5, 10, 15. Count in 2s, 5s and 10s to find the answer.',
 g:L=>tables([2,5,10],L,true)},
{id:'2-share',n:'Sharing equally',i:'🍬',s:'Number',l:'Dividing means sharing equally. 12 sweets shared between 3 children: give one each, again and again, until none are left. Each gets 4. We write 12 ÷ 3 = 4.',
 g:L=>{const d=P(L===1?[2]:[2,5,10]),q=R(1,L===3?12:10),n=d*q,e=P(EM);return N(`${n} ${e} are shared equally between ${d} children. How many does each child get?${n<=20?objs(e,n):''}`,q,`Share them one at a time, or think: what × ${d} = ${n}?`,`${n} ÷ ${d} = <b>${q}</b> because ${q} × ${d} = ${n}.`)}},
{id:'2-frac',n:'Halves and quarters',i:'🍰',s:'Number',l:'A <b>half</b> is 1 of 2 equal parts. A <b>quarter</b> is 1 of 4 equal parts. To find a quarter, halve and then halve again. A quarter of 12 is 3.',
 g:L=>{const d=P(L===1?[2,4]:[2,4,3]),q=R(1,[5,6,10][L-1]),n=d*q,nm=L>1&&d===4&&R(0,1)?3:1;const name={2:'half',3:'third',4:'quarter'}[d];
  if(nm===3)return N(`What is ${FR(3,4)} (three quarters) of ${n}?`,3*q,'Find one quarter first, then take 3 of them.',`One quarter of ${n} is ${q}. Three quarters is 3 × ${q} = <b>${3*q}</b>.`);
  return N(`What is ${FR(1,d)} (one ${name}) of ${n}?`,q,`Share ${n} into ${d} equal groups.`,`${n} ÷ ${d} = <b>${q}</b>.`)}},
{id:'2-time',n:'Quarter past & quarter to',i:'⏰',s:'Geometry & Measure',l:'The long hand at <b>3</b> means quarter past. At <b>6</b> means half past. At <b>9</b> means quarter to the next hour.',
 g:L=>{const h=R(1,12),m=P(L===1?[0,30,15]:[0,15,30,45]);const t=tw(h,m);const where={0:'12',15:'3',30:'6',45:'9'}[m];
  return C(`What time does the clock show?${clock(h,m)}`,t,shuf([tw(h,(m+15)%60),tw(h+1,m),tw(h,(m+30)%60),tw(h-1,m)]),'Where is the long hand pointing — 12, 3, 6 or 9?',`The long hand points to ${where}, so it is <b>${t}</b>.`)}},
{id:'2-oddeven',n:'Odd and even',i:'🎲',s:'Number',l:'<b>Even</b> numbers can be shared into 2 equal groups. They end in 0, 2, 4, 6 or 8. <b>Odd</b> numbers end in 1, 3, 5, 7 or 9.',
 g:L=>{const n=R(1,[20,50,100][L-1]),ans=n%2?'Odd':'Even';return C(`Is ${n} odd or even?`,ans,['Odd','Even'],'Look at the last digit.',`${n} ends in ${n%10}, so it is <b>${ans.toLowerCase()}</b>.`)}},
]},
3:{stage:'Cambridge Primary · Stage 3',topics:[
{id:'3-pv',n:'Place value to 1000',i:'🏛️',s:'Number',l:'In a 3-digit number each digit has a value: <b>hundreds</b>, <b>tens</b>, <b>ones</b>. In 472: 4 is 400, 7 is 70, 2 is 2.',
 g:L=>{let n;do{n=R(100,999)}while(new Set(String(n)).size<3);const s=String(n),k=R(0,2),d=s[k],v=+d*10**(2-k);
  if(L===3&&R(0,1)){const h=+s[0],t=+s[1],o=+s[2];return N(`${h*100} + ${t*10} + ${o} = ?`,n,'Put the hundreds, tens and ones together.',`${h} hundreds, ${t} tens, ${o} ones = <b>${n}</b>.`)}
  return N(`What is the value of the digit <b>${d}</b> in ${n}?`,v,'Is the digit in the hundreds, tens or ones place?',`${d} is in the ${['hundreds','tens','ones'][k]} place, so its value is <b>${v}</b>.`)}},
{id:'3-addsub',n:'Adding & subtracting 3-digit numbers',i:'🧮',s:'Number',l:'Use the <b>column method</b>: line the digits up (ones under ones). Start with the ones. If a column adds to 10 or more, carry 1 to the next column. When subtracting, exchange a ten for 10 ones if you need to.',
 g:L=>{if(R(0,1)){const a=R(100,L===1?500:700),b=R(L===1?11:100,Math.min(999-a,L===1?399:999));return N(`${a} + ${b} = ?`,a+b,'Line up the columns. Start with the ones.',colAdd(a,b))}
  const a=R(200,999),b=R(L===1?11:100,a-1);return N(`${a} − ${b} = ?`,a-b,'Line up the columns. If the top digit is smaller, exchange from the next column.',`Subtract ones, then tens, then hundreds (exchange 1 ten for 10 ones when needed).<br>${a} − ${b} = <b>${a-b}</b>.<br>Check: ${a-b} + ${b} = ${a} ✓`)}},
{id:'3-tab',n:'3, 4, 6 and 8 times tables',i:'✖️',s:'Number',l:'Learn tables by linking them: the 4 times table is double the 2s, the 8 times table is double the 4s, the 6 times table is double the 3s. So 7 × 8 = double (7 × 4) = double 28 = 56.',
 g:L=>tables([3,4,6,8],L,true)},
{id:'3-round',n:'Rounding to 10 and 100',i:'🎯',s:'Number',l:'To round to the nearest 10, look at the <b>ones</b> digit. 5 or more: round <b>up</b>. Less than 5: round <b>down</b>. 46 → 50, 43 → 40. For the nearest 100, look at the tens digit.',
 g:L=>{const to=L===1?10:P([10,100]);let n;do{n=to===10?R(11,L===1?99:999):R(101,999)}while(n%to===0);const r=Math.round(n/to)*to,dig=to===10?n%10:Math.floor(n/10)%10;
  return N(`Round ${n} to the nearest ${to}.`,r,`Look at the ${to===10?'ones':'tens'} digit.`,`The ${to===10?'ones':'tens'} digit is ${dig}: ${dig>=5?'5 or more, so round up':'less than 5, so round down'}. ${n} → <b>${r}</b>.`)}},
{id:'3-fracamt',n:'Fractions of amounts',i:'🧁',s:'Number',l:'To find a fraction of an amount, <b>divide by the bottom number</b> (denominator). To find more than one part, multiply by the top number. ¼ of 20 = 20 ÷ 4 = 5, so ¾ of 20 = 3 × 5 = 15.',
 g:L=>{const d=P([2,3,4,5,10]),q=R(2,10),n=d*q,m=L===3&&d>2?R(1,d-1):1;
  return N(`Find ${FR(m,d)} of ${n}.`,m*q,`Divide ${n} by ${d}${m>1?`, then multiply by ${m}`:''}.`,`${n} ÷ ${d} = ${q}${m>1?`; ${q} × ${m} = ${m*q}`:''}. Answer: <b>${m*q}</b>.`)}},
{id:'3-fracshape',n:'Fractions of shapes',i:'🟦',s:'Number',l:'A fraction has two numbers. The <b>bottom</b> number (denominator) is how many equal parts there are. The <b>top</b> number (numerator) is how many parts are shaded.',
 g:L=>{const d=R(2,[4,6,8][L-1]),n=R(1,d-1);return C(`What fraction is shaded?${fbar(n,d)}`,`${n}/${d}`,shuf([`${d-n}/${d}`,`${n}/${d+1}`,`${d}/${n}`,`1/${d}`,`${n+1}/${d}`]),'Count all the parts (bottom number) and the shaded parts (top number).',`There are ${d} equal parts and ${n} are shaded, so the fraction is <b>${n}/${d}</b>.`)}},
{id:'3-time',n:'Time to 5 minutes',i:'🕰️',s:'Geometry & Measure',l:'Each number on the clock is <b>5 minutes</b> for the long hand. Count in 5s from the 12. Long hand on 4 = 20 minutes past. Digital time 7:20 means 20 minutes past 7.',
 g:L=>{const h=R(1,12),m=R(L===1?0:1,11)*5,t=`${h}:${pad(m)}`;return C(`What time does the clock show?${clock(h,m)}`,t,shuf([`${(m/5)||12}:${pad((h*5)%60)}`,`${h%12+1}:${pad(m)}`,`${h}:${pad((m+5)%60)}`,`${h}:${pad((m+55)%60)}`,`${(h+10)%12+1}:${pad(m)}`]),'Short hand = hours. Long hand: count in 5s from 12.',`The short hand is ${m?'past':'on'} ${h}. The long hand points to ${(m/5)||12}: that is ${m} minutes. Time: <b>${t}</b>.`)}},
{id:'3-perim',n:'Perimeter',i:'📏',s:'Geometry & Measure',l:'The <b>perimeter</b> is the distance all the way around a shape. Add up the lengths of all the sides. A rectangle has 2 long and 2 short sides.',
 g:L=>{const l=R(2,[10,15,20][L-1]),w=R(1,l);return N(`Find the perimeter of this rectangle (in cm).${rectSvg(l,w)}`,2*(l+w),'Add all four sides — two of each length.',`${l} + ${w} + ${l} + ${w} = <b>${2*(l+w)} cm</b>.`)}},
]},
4:{stage:'Cambridge Primary · Stage 4',topics:[
{id:'4-x10',n:'× and ÷ by 10, 100, 1000',i:'🔟',s:'Number',l:'Multiplying by 10 moves every digit <b>one place left</b> (add a zero to whole numbers). × 100 moves two places, × 1000 three places. Dividing moves digits to the <b>right</b>.',
 g:L=>{const f=P(L===1?[10]:L===2?[10,100]:[10,100,1000]),z=String(f).length-1;if(R(0,1)){const n=R(2,[99,999,999][L-1]);return N(`${n} × ${f} = ?`,n*f,`Each digit moves ${z} place${z>1?'s':''} to the left.`,`${n} × ${f} = <b>${fmt(n*f)}</b>.`)}
  const q=R(2,[99,999,999][L-1]);return N(`${fmt(q*f)} ÷ ${f} = ?`,q,`Each digit moves ${z} place${z>1?'s':''} to the right.`,`${fmt(q*f)} ÷ ${f} = <b>${q}</b>.`)}},
{id:'4-mult',n:'Multiplying by a 1-digit number',i:'✖️',s:'Number',l:'<b>Partition</b> the big number into tens and ones, multiply each part, then add. 34 × 6 = (30 × 6) + (4 × 6) = 180 + 24 = 204.',
 g:L=>{const a=L===3?R(101,999):R(12,L===1?49:99),b=R(2,9);return N(`${a} × ${b} = ?`,a*b,'Split the number into hundreds, tens and ones. Multiply each part.',partSol(a,b))}},
{id:'4-div',n:'Division & remainders',i:'➗',s:'Number',l:'Sometimes things don\'t share exactly. 17 ÷ 5 = 3 remainder 2, because 3 × 5 = 15 and 2 is left over. The remainder is always smaller than the number you divide by.',
 g:L=>{const d=R(2,9),q=R(2,[9,12,25][L-1]),r=L===1?0:R(1,d-1),n=d*q+r;
  if(!r)return N(`${n} ÷ ${d} = ?`,q,`Which times table fact has ${n} in it?`,`${q} × ${d} = ${n}, so ${n} ÷ ${d} = <b>${q}</b>.`);
  if(R(0,1))return N(`What is the <b>remainder</b> when ${n} is divided by ${d}?`,r,`Find the biggest multiple of ${d} that is not more than ${n}.`,`${q} × ${d} = ${q*d}. ${n} − ${q*d} = <b>${r}</b> left over.`);
  return N(`${n} children make teams of ${d}. How many <b>full</b> teams can they make?`,q,`How many ${d}s fit into ${n}?`,`${q} × ${d} = ${q*d}, with ${r} left over. So <b>${q}</b> full teams.`)}},
{id:'4-tabmix',n:'Times tables to 12 × 12',i:'⚡',s:'Number',l:'Knowing all the times tables up to 12 × 12 makes every other topic easier. Tips: 9× → 10× minus one lot; 11× → 10× plus one lot; 12× → 10× plus 2×.',
 g:L=>tables([2,3,4,5,6,7,8,9,10,11,12],L,true)},
{id:'4-equiv',n:'Equivalent fractions',i:'🟰',s:'Number',l:'Equivalent fractions are equal in size. Multiply (or divide) the top and bottom by the <b>same number</b>. ½ = 2/4 = 3/6 = 5/10.',
 g:L=>{let n=R(1,5),d=R(n+1,[6,8,10][L-1]);const g=gcd(n,d);n/=g;d/=g;const k=R(2,L===1?3:6);
  if(R(0,1))return N(`${FR(n,d)} = ${FR('?',d*k)}`,n*k,`What was ${d} multiplied by to get ${d*k}? Do the same to the top.`,`${d} × ${k} = ${d*k}, so ${n} × ${k} = <b>${n*k}</b>. ${FR(n,d)} = ${FR(n*k,d*k)}`);
  return N(`${FR(n*k,d*k)} = ${FR(n,'?')}`,d,`What was ${n*k} divided by to get ${n}? Do the same to the bottom.`,`${n*k} ÷ ${k} = ${n}, so ${d*k} ÷ ${k} = <b>${d}</b>.`)}},
{id:'4-dec',n:'Decimals: tenths',i:'🔸',s:'Number',l:'One <b>tenth</b> (1/10) is written 0.1. The first digit after the decimal point is tenths. 0.7 means 7 tenths. Add decimals like whole numbers — keep the points lined up.',
 g:L=>{const k=R(0,2);if(k===0){const t=R(1,9);return N(`Write ${FR(t,10)} as a decimal.`,t/10,'Tenths go in the first place after the decimal point.',`${t} tenths = <b>0.${t}</b>.`)}
  let A=R(1,L===1?8:99),B=R(1,L===1?9-A:99);if(k===1)return N(`${(A/10).toFixed(1)} + ${(B/10).toFixed(1)} = ?`,(A+B)/10,'Add the tenths, then the ones. Keep the decimal points lined up.',`${A} tenths + ${B} tenths = ${A+B} tenths = <b>${((A+B)/10).toFixed(1)}</b>.`);
  if(B>A)[A,B]=[B,A];if(A===B)A++;return N(`${(A/10).toFixed(1)} − ${(B/10).toFixed(1)} = ?`,(A-B)/10,'Line up the decimal points and subtract.',`${A} tenths − ${B} tenths = ${A-B} tenths = <b>${((A-B)/10).toFixed(1)}</b>.`)}},
{id:'4-area',n:'Area of rectangles',i:'⬛',s:'Geometry & Measure',l:'<b>Area</b> is the space inside a shape, measured in squares (cm²). For a rectangle, area = <b>length × width</b>. A 5 cm by 3 cm rectangle has 15 squares: 15 cm².',
 g:L=>{const l=R(2,[6,10,15][L-1]),w=R(2,[5,9,12][L-1]);return N(`Find the area of this rectangle (in cm²).${rectSvg(l,w,'cm',L===1)}`,l*w,'Area = length × width.',`${l} × ${w} = <b>${l*w} cm²</b>.`)}},
{id:'4-angles',n:'Types of angle',i:'📐',s:'Geometry & Measure',l:'A <b>right angle</b> is a quarter turn (90°), like the corner of a book. <b>Acute</b> angles are smaller than a right angle. <b>Obtuse</b> angles are bigger than a right angle but less than a straight line (180°).',
 g:L=>{const t=P(['acute','right','obtuse','straight']),deg={acute:R(4,16)*5,right:90,obtuse:R(20,34)*5,straight:180}[t];
  if(L===3&&t!=='right'&&t!=='straight'&&R(0,1))return C(`An angle measures ${deg}°. What type of angle is it?`,cap(t),['Acute','Right','Obtuse','Straight'],'Compare it with 90°.',`${deg}° is ${deg<90?'less':'more'} than 90°, so it is <b>${t}</b>.`);
  return C(`What type of angle is this?${angle(deg)}`,cap(t),['Acute','Right','Obtuse','Straight'],'Compare it with the corner of a square (a right angle).',`This angle is ${deg}°. ${{acute:'Less than 90° → acute',right:'Exactly 90° → right angle',obtuse:'Between 90° and 180° → obtuse',straight:'Exactly 180° → straight'}[t]}. Answer: <b>${cap(t)}</b>.`)}},
{id:'4-neg',n:'Negative numbers',i:'🌡️',s:'Number',l:'Numbers below zero are <b>negative</b>, like −3 °C on a cold night. Use a number line: going up means adding, going down means subtracting. From 2, going down 5 lands on −3.',
 g:L=>{const c=R(2,[8,12,15][L-1]);if(R(0,1)){const s=R(0,9);return N(`The temperature is ${s} °C. It falls by ${c} °C. What is the new temperature?`,s-c,'Count down on a number line. Zero is half-way.',`${s} − ${c} = <b>${sg(s-c)} °C</b>.`)}
  const s=-R(1,10);return N(`The temperature is ${sg(s)} °C. It rises by ${c} °C. What is the new temperature?`,s+c,'Count up on a number line from the negative number.',`${sg(s)} + ${c} = <b>${sg(s+c)} °C</b>.`)}},
]},
5:{stage:'Cambridge Primary · Stage 5',topics:[
{id:'5-mult',n:'Long multiplication',i:'✖️',s:'Number',l:'To multiply by a 2-digit number, split it into tens and ones. 34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884. The grid method keeps each part tidy.',
 g:L=>{const a=R(12,[30,60,99][L-1]),b=R(11,[19,50,99][L-1]),bt=b-b%10,bo=b%10;return N(`${a} × ${b} = ?`,a*b,`Work out ${a} × ${bt} and ${a} × ${bo}, then add.`,`${a} × ${bt} = ${a*bt}<br>${a} × ${bo} = ${a*bo}<br>${a*bt} + ${a*bo} = <b>${fmt(a*b)}</b>`)}},
{id:'5-div',n:'Short division',i:'➗',s:'Number',l:'Divide a big number in chunks. 486 ÷ 6: 6 × 80 = 480, leaving 6; 6 × 1 = 6. So 486 ÷ 6 = 81. Use the times tables you know.',
 g:L=>{const d=R(2,9),q=R(12,Math.min([50,111,199][L-1],Math.floor(999/d))),n=d*q,H=q-q%10;return N(`${n} ÷ ${d} = ?`,q,`Find a big chunk: ${d} × ${H} = ${d*H}. What is left?`,`${n} = ${d*H} + ${d*(q-H)}.<br>${d*H} ÷ ${d} = ${H}, ${d*(q-H)} ÷ ${d} = ${q-H}.<br>Answer: <b>${q}</b>`)}},
{id:'5-factor',n:'Factors, multiples & primes',i:'🔍',s:'Number',l:'A <b>factor</b> divides a number exactly (3 is a factor of 12). A <b>multiple</b> is in its times table (24 is a multiple of 6). A <b>prime</b> has exactly two factors: 1 and itself (2, 3, 5, 7, 11, 13…).',
 g:L=>{const k=R(0,L===1?1:2);if(k===0){const n=P([12,18,20,24,30,36,40,42,48,56,60,72]);const fs=[];for(let i=2;i<n;i++)if(n%i===0)fs.push(i);const f=P(fs),non=[];for(let i=2;i<=15;i++)if(n%i)non.push(i);
  return C(`Which number is a <b>factor</b> of ${n}?`,f,shuf(non),`A factor divides into ${n} exactly, with no remainder.`,`${n} ÷ ${f} = ${n/f} exactly, so <b>${f}</b> is a factor.`)}
  if(k===1){const m=R(3,9),c=m*R(2,10),w=[];while(w.length<3){const x=R(10,90);if(x%m&&!w.includes(x))w.push(x)}return C(`Which number is a <b>multiple</b> of ${m}?`,c,w,`Which number is in the ${m} times table?`,`${c} = ${c/m} × ${m}, so <b>${c}</b> is a multiple of ${m}.`)}
  const n=R(2,60);let f=0;for(let i=2;i*i<=n;i++)if(n%i===0){f=i;break}return C(`Is ${n} a prime number?`,f?'No':'Yes',['Yes','No'],'Can you divide it exactly by any number other than 1 and itself?',f?`${n} = ${f} × ${n/f}, so it is <b>not prime</b>.`:`${n} has only the factors 1 and ${n}, so it <b>is prime</b>.`)}},
{id:'5-fracadd',n:'Adding & subtracting fractions',i:'🍫',s:'Number',l:'When the <b>denominators</b> (bottoms) are the same, just add or subtract the <b>numerators</b> (tops). 2/7 + 3/7 = 5/7. The bottom stays the same because the size of each part does not change.',
 g:L=>{const d=R(3,[8,10,12][L-1]);let a=R(1,d-1),b=R(1,d-1);const add=R(0,1);if(L===1&&add&&a+b>=d){b=Math.max(1,d-1-a);if(a+b>=d){a=1;b=1}}if(!add&&b>a)[a,b]=[b,a];if(!add&&a===b)a===d-1?b--:a++;const r=add?a+b:a-b;
  return N(`${FR(a,d)} ${add?'+':'−'} ${FR(b,d)} = ?${NOTEF}`,r/d,'Keep the bottom number. Work with the top numbers.',`${a} ${add?'+':'−'} ${b} = ${r}, so the answer is ${FR(r,d)}${gcd(r,d)>1?` = ${FRs(r,d)}`:''}.`,{disp:frs(r,d)})}},
{id:'5-dec',n:'Decimals: + and −',i:'💲',s:'Number',l:'Line up the <b>decimal points</b>, then add or subtract column by column as with whole numbers. 3.45 + 2.7 → write 2.7 as 2.70 → 6.15.',
 g:L=>{const dp=L===1?1:2,s=10**dp;let A=R(s+1,L===3?50*s:10*s),B=R(1,L===3?50*s:10*s);const add=R(0,1);if(!add&&B>A)[A,B]=[B,A];if(!add&&A===B)A++;const r=add?A+B:A-B;
  return N(`${(A/s).toFixed(dp)} ${add?'+':'−'} ${(B/s).toFixed(dp)} = ?`,r/s,'Line up the decimal points. Fill gaps with zeros.',`Line up the points: ${(A/s).toFixed(dp)} ${add?'+':'−'} ${(B/s).toFixed(dp)} = <b>${(r/s).toFixed(dp)}</b>.`)}},
{id:'5-pct',n:'Simple percentages',i:'💯',s:'Number',l:'<b>Per cent</b> means "out of 100". 50% = half, 25% = a quarter, 10% = divide by 10. Build others from these: 20% = 2 × 10%, 5% = half of 10%, 75% = 3 × 25%.',
 g:L=>{const p=P(L===1?[50,10]:L===2?[50,25,10]:[50,25,10,20,75,5]),u={50:2,25:4,10:10,20:5,75:4,5:20}[p],n=u*R(2,[10,20,30][L-1]),a=n*p/100;
  const how={50:`50% is half: ${n} ÷ 2`,25:`25% is a quarter: ${n} ÷ 4`,10:`10% means ÷ 10: ${n} ÷ 10`,20:`10% is ${n/10}, so 20% is 2 × ${n/10}`,75:`25% is ${n/4}, so 75% is 3 × ${n/4}`,5:`10% is ${n/10}, so 5% is half of that`}[p];
  return N(`What is ${p}% of ${n}?`,a,`${p}% — think of it as a fraction or use 10%.`,`${how} = <b>${a}</b>.`)}},
{id:'5-angline',n:'Angles on a line & at a point',i:'📐',s:'Geometry & Measure',l:'Angles on a <b>straight line</b> add up to <b>180°</b>. Angles all the way around a <b>point</b> add up to <b>360°</b>. To find a missing angle, subtract the ones you know.',
 g:L=>{if(L===1||R(0,1)){const a=R(4,32)*5;return N(`Two angles lie on a straight line. One is ${a}°. What is the other?`,180-a,'Angles on a straight line add to 180°.',`180° − ${a}° = <b>${180-a}°</b>.`)}
  const a=R(6,20)*5,b=R(6,20)*5;return N(`Three angles meet at a point. Two are ${a}° and ${b}°. What is the third?`,360-a-b,'Angles around a point add to 360°.',`360° − ${a}° − ${b}° = <b>${360-a-b}°</b>.`)}},
{id:'5-avg',n:'Mode, median & range',i:'📊',s:'Statistics & Probability',l:'<b>Mode</b> = the value that appears most often. <b>Median</b> = the middle value when the list is put in order. <b>Range</b> = biggest − smallest. It shows how spread out the data is.',
 g:L=>{const k=R(0,L===1?1:2);if(k===0){const m=R(1,20),o=distinct(3,1,20).filter(x=>x!==m).slice(0,3);while(o.length<3){const x=R(21,30);if(!o.includes(x))o.push(x)}const list=shuf([m,m,...o]);return N(`Find the <b>mode</b>:<div class="seq">${list.join(', ')}</div>`,m,'Which number appears more than once?',`${m} appears twice; the others once. Mode = <b>${m}</b>.`)}
  const n=L===3?P([5,7]):5,list=distinct(n,1,40),s=[...list].sort((a,b)=>a-b);if(k===1)return N(`Find the <b>median</b>:<div class="seq">${list.join(', ')}</div>`,s[(n-1)/2],'Put the numbers in order first.',`In order: ${s.join(', ')}. The middle one is <b>${s[(n-1)/2]}</b>.`);
  return N(`Find the <b>range</b>:<div class="seq">${list.join(', ')}</div>`,s[n-1]-s[0],'Biggest − smallest.',`${s[n-1]} − ${s[0]} = <b>${s[n-1]-s[0]}</b>.`)}},
{id:'5-areaper',n:'Area & perimeter problems',i:'🏡',s:'Geometry & Measure',l:'Rectangle: <b>area = length × width</b>, <b>perimeter = 2 × (length + width)</b>. If you know the area and one side, divide to find the other side.',
 g:L=>{const l=R(3,[10,15,25][L-1]),w=R(2,[8,12,20][L-1]),k=R(0,L===1?1:2);
  if(k===0)return N(`A garden is ${l} m long and ${w} m wide. What is its area (m²)?`,l*w,'Area = length × width.',`${l} × ${w} = <b>${l*w} m²</b>.`);
  if(k===1)return N(`A field is ${l} m long and ${w} m wide. How much fence goes all the way round (m)?`,2*(l+w),'Perimeter = all four sides added.',`2 × (${l} + ${w}) = <b>${2*(l+w)} m</b>.`);
  return N(`A rectangle has area ${l*w} cm² and length ${l} cm. What is its width (cm)?`,w,'Width = area ÷ length.',`${l*w} ÷ ${l} = <b>${w} cm</b>.`)}},
]},
6:{stage:'Cambridge Primary · Stage 6',topics:[
{id:'6-bodmas',n:'Order of operations',i:'🧠',s:'Number',l:'Work in this order: <b>Brackets</b> first, then <b>× and ÷</b>, then <b>+ and −</b>. So 3 + 4 × 2 = 3 + 8 = 11, but (3 + 4) × 2 = 14.',
 g:L=>{const a=R(2,12),b=R(2,9),c=R(2,9),k=R(0,L===1?1:L===2?3:4);
  if(k===0)return N(`${a} + ${b} × ${c} = ?`,a+b*c,'Multiply before you add.',`${b} × ${c} = ${b*c}; ${a} + ${b*c} = <b>${a+b*c}</b>.`);
  if(k===1)return N(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,'Brackets first.',`${a} + ${b} = ${a+b}; ${a+b} × ${c} = <b>${(a+b)*c}</b>.`);
  if(k===2){const big=b*c+R(1,20);return N(`${big} − ${b} × ${c} = ?`,big-b*c,'Multiply before you subtract.',`${b} × ${c} = ${b*c}; ${big} − ${b*c} = <b>${big-b*c}</b>.`)}
  if(k===3){const p=b*c;return N(`${a} + ${p} ÷ ${c} = ?`,a+b,'Divide before you add.',`${p} ÷ ${c} = ${b}; ${a} + ${b} = <b>${a+b}</b>.`)}
  return N(`${sup(b,2)} + ${a} × (${c} − 1) = ?`,b*b+a*(c-1),'Brackets, then powers, then ×, then +.',`(${c} − 1) = ${c-1}; ${sup(b,2)} = ${b*b}; ${a} × ${c-1} = ${a*(c-1)}; total = <b>${b*b+a*(c-1)}</b>.`)}},
{id:'6-fracadd',n:'Fractions with different denominators',i:'🥧',s:'Number',l:'First make the denominators the same using a <b>common multiple</b>. 1/3 + 1/4 → 4/12 + 3/12 = 7/12. Then simplify if you can.',
 g:L=>{const D=[2,3,4,5,6,8,10,12];let d1=P(D),d2;do{d2=P(D)}while(d2===d1);const a=R(1,d1-1),b=R(1,d2-1),M=lcm(d1,d2),A=a*M/d1,B=b*M/d2;const add=L===1||R(0,1)||A===B;const r=add?A+B:Math.abs(A-B);const [x,y,X,Y]=add||A>B?[a,d1,b,d2]:[b,d2,a,d1];const [AA,BB]=add||A>B?[A,B]:[B,A];
  return N(`${FR(x,y)} ${add?'+':'−'} ${FR(X,Y)} = ?${NOTEF}`,r/M,`Change both fractions to have denominator ${M}.`,`${FR(x,y)} = ${FR(AA,M)} and ${FR(X,Y)} = ${FR(BB,M)}.<br>${FR(AA,M)} ${add?'+':'−'} ${FR(BB,M)} = ${FR(r,M)}${gcd(r,M)>1?` = ${FRs(r,M)}`:''}`,{disp:frs(r,M)})}},
{id:'6-fracof',n:'Multiplying fractions',i:'🍩',s:'Number',l:'To find 3/5 of 40: divide by the bottom (40 ÷ 5 = 8), multiply by the top (8 × 3 = 24). To multiply a fraction by a whole number, multiply the top: 2/7 × 3 = 6/7.',
 g:L=>{const d=R(2,10),m=R(1,d-1);if(L===1||R(0,1)){const q=R(2,12),n=d*q;return N(`Find ${FR(m,d)} of ${n}.`,m*q,`Divide by ${d}, then multiply by ${m}.`,`${n} ÷ ${d} = ${q}; ${q} × ${m} = <b>${m*q}</b>.`)}
  const w=R(2,6);return N(`${FR(m,d)} × ${w} = ?${NOTEF}`,m*w/d,'Multiply the top number by the whole number.',`${m} × ${w} = ${m*w}, so ${FR(m*w,d)}${gcd(m*w,d)>1||m*w>d?` = ${frs(m*w,d)}`:''}.`,{disp:frs(m*w,d)})}},
{id:'6-decmul',n:'Multiplying decimals',i:'🔹',s:'Number',l:'Ignore the decimal point, multiply as whole numbers, then put the point back. The answer has the same number of decimal places as the question. 2.4 × 3 → 24 × 3 = 72 → 7.2.',
 g:L=>{if(L===3&&R(0,1)){const a=R(2,9),b=R(2,9);return N(`0.${a} × 0.${b} = ?`,a*b/100,'Multiply the digits, then count the decimal places (2 in total).',`${a} × ${b} = ${a*b}. Two decimal places → <b>${(a*b/100).toFixed(2)}</b>.`)}
  if(L>=2&&R(0,1)){const x=R(11,999)/100,f=P([10,100]);return N(`${x.toFixed(2)} × ${f} = ?`,rnd(x*f,4),`Move the digits ${f===10?1:2} place${f===10?'':'s'} left.`,`${x.toFixed(2)} × ${f} = <b>${+(x*f).toFixed(2)}</b>.`)}
  const A=R(11,99),b=R(2,9);return N(`${(A/10).toFixed(1)} × ${b} = ?`,A*b/10,`Work out ${A} × ${b}, then put back one decimal place.`,`${A} × ${b} = ${A*b} → <b>${(A*b/10).toFixed(1)}</b>.`)}},
{id:'6-pct',n:'Percentages of amounts',i:'🏷️',s:'Number',l:'Find <b>1%</b> by dividing by 100, or <b>10%</b> by dividing by 10, then build up. 35% of 80: 10% = 8, so 30% = 24, 5% = 4, total = 28.',
 g:L=>{const p=R(1,19)*5,n=R(1,[10,20,40][L-1])*20,a=p*n/100,t=n/10;return N(`What is ${p}% of ${n}?`,a,'Find 10% first (÷ 10), then build up.',`10% of ${n} = ${t}.${Math.floor(p/10)?` ${Math.floor(p/10)*10}% = ${Math.floor(p/10)} × ${t} = ${Math.floor(p/10)*t}.`:''}${p%10?` 5% = ${t/2}.`:''} Total: <b>${a}</b>.`)}},
{id:'6-ratio',n:'Ratio & sharing',i:'⚖️',s:'Number',l:'A ratio compares amounts. To share ₹40 in the ratio 3 : 5, add the parts (3 + 5 = 8), find one part (40 ÷ 8 = 5), then multiply: 3 × 5 = 15 and 5 × 5 = 25.',
 g:L=>{let a,b;do{a=R(1,5);b=R(1,7)}while(a===b||gcd(a,b)>1);const k=R(2,[6,10,15][L-1]),t=(a+b)*k,big=R(0,1);
  return N(`Share ₹${t} between Aisha and Bilal in the ratio ${a} : ${b}. How much does <b>${big?'Bilal':'Aisha'}</b> get?`,(big?b:a)*k,'Add the parts of the ratio. Find one part.',`${a} + ${b} = ${a+b} parts. One part = ${t} ÷ ${a+b} = ${k}.<br>${big?'Bilal':'Aisha'}: ${big?b:a} × ${k} = <b>₹${(big?b:a)*k}</b>.`)}},
{id:'6-tri',n:'Area of triangles',i:'🔺',s:'Geometry & Measure',l:'A triangle is half of a rectangle. <b>Area = ½ × base × height</b>. The height must be at right angles (perpendicular) to the base.',
 g:L=>{const b=R(2,[10,16,20][L-1]),h=R(2,12);return N(`Find the area of this triangle (in cm²).${triSvg(b,h)}`,b*h/2,'Area = base × height ÷ 2.',`${b} × ${h} = ${b*h}; ${b*h} ÷ 2 = <b>${b*h/2} cm²</b>.`)}},
{id:'6-mean',n:'The mean',i:'📈',s:'Statistics & Probability',l:'The <b>mean</b> is a fair-share average: <b>add all the values</b>, then <b>divide by how many</b> values there are. Mean of 4, 6, 8 = 18 ÷ 3 = 6.',
 g:L=>{const n=R(3,[4,5,6][L-1]),m=R(5,[15,30,60][L-1]);let v;do{v=Array.from({length:n-1},()=>R(-5,5));v.push(-v.reduce((s,x)=>s+x,0))}while(v.some(x=>m+x<1));v=v.map(x=>m+x);const s=v.reduce((a,b)=>a+b,0);
  return N(`Find the <b>mean</b>:<div class="seq">${v.join(', ')}</div>`,m,'Add them all up, then divide by how many there are.',`Total = ${s}. There are ${n} values. ${s} ÷ ${n} = <b>${m}</b>.`)}},
{id:'6-angtri',n:'Angles in a triangle',i:'📐',s:'Geometry & Measure',l:'The three angles in any triangle add up to <b>180°</b>. In an <b>isosceles</b> triangle, two angles are equal.',
 g:L=>{if(L===3&&R(0,1)){const top=R(10,40)*2;return N(`An isosceles triangle has a top angle of ${top}°. The other two angles are equal. What is one of them?`,(180-top)/2,'Subtract from 180°, then halve.',`180° − ${top}° = ${180-top}°; ${180-top}° ÷ 2 = <b>${(180-top)/2}°</b>.`)}
  const a=R(20,100),b=R(20,170-a),c=180-a-b;return N(`A triangle has angles of ${a}° and ${b}°. What is the third angle?`,c,'The angles in a triangle add to 180°.',`180° − ${a}° − ${b}° = <b>${c}°</b>.`)}},
{id:'6-alg',n:'First algebra',i:'🔤',s:'Number',l:'A letter can stand for a number. If n = 4, then 3n + 2 means 3 × 4 + 2 = 14. To find a missing number, work backwards: □ × 3 + 2 = 14 → 14 − 2 = 12 → 12 ÷ 3 = 4.',
 g:L=>{const a=R(2,9),b=R(1,15),n=R(2,[6,9,12][L-1]);if(R(0,1))return N(`If n = ${n}, what is ${a}n + ${b}?`,a*n+b,`${a}n means ${a} × n.`,`${a} × ${n} + ${b} = ${a*n} + ${b} = <b>${a*n+b}</b>.`);
  return N(`Find the missing number: ${a} × □ + ${b} = ${a*n+b}`,n,'Work backwards: undo the + first, then undo the ×.',`${a*n+b} − ${b} = ${a*n}; ${a*n} ÷ ${a} = <b>${n}</b>.`)}},
]},
7:{stage:'Cambridge Lower Secondary · Stage 7',topics:[
{id:'7-int',n:'Calculating with integers',i:'➕',s:'Number',l:'Adding a negative is the same as subtracting: 5 + (−3) = 2. Subtracting a negative is adding: 5 − (−3) = 8. For × and ÷: <b>same signs → positive</b>, <b>different signs → negative</b>.',
 g:L=>{let a=R(-12,12)||5,b=R(-9,9)||-3;const op=P(L===1?['+','−']:['+','−','×','÷']);if(op==='÷')a=b*(R(-9,9)||2);const v={'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[op];
  const rule=op==='×'||op==='÷'?`${(a<0)===(b<0)?'Same signs → positive':'Different signs → negative'}.`:op==='−'&&b<0?'Subtracting a negative is the same as adding.':'Use a number line.';
  return N(`${sg(a)} ${op} ${br(b)} = ?`,v,op==='×'||op==='÷'?'Work out the size first, then decide the sign.':'Think of a number line.',`${rule} ${sg(a)} ${op} ${br(b)} = <b>${sg(v)}</b>.`)}},
{id:'7-hcf',n:'HCF and LCM',i:'🔗',s:'Number',l:'<b>HCF</b> (highest common factor) is the biggest number that divides both. <b>LCM</b> (lowest common multiple) is the smallest number in both times tables. For 12 and 18: HCF = 6, LCM = 36.',
 g:L=>{const h=R(2,[6,10,12][L-1]);let x,y;do{x=R(1,6);y=R(2,7)}while(x===y||gcd(x,y)>1);const a=h*x,b=h*y;
  if(R(0,1))return N(`Find the HCF of ${a} and ${b}.`,h,'List the factors of each number. Which is the biggest one they share?',`${a} = ${h} × ${x} and ${b} = ${h} × ${y}. ${x} and ${y} share no factor, so HCF = <b>${h}</b>.`);
  return N(`Find the LCM of ${a} and ${b}.`,h*x*y,'List multiples of the bigger number until one divides by the other.',`HCF = ${h}. LCM = ${a} × ${b} ÷ ${h} = <b>${h*x*y}</b>.`)}},
{id:'7-like',n:'Collecting like terms',i:'🔤',s:'Algebra',l:'<b>Like terms</b> have exactly the same letter. You can add 3x and 5x to get 8x, but you cannot combine x and y. 4a + 2b + 3a − b = 7a + b.',
 g:L=>{const a=R(1,9),b=R(1,9),c=R(1,9),d=R(1,9)*(L===1?1:P([1,-1]));const ans=ex([[a+c,'x'],[b-d,'y']]);
  return C(`Simplify: ${ex([[a,'x'],[b,'y'],[c,'x'],[-d,'y']])}`,ans,shuf([ex([[a+c,'x'],[b+d,'y']]),`${a+b+c-d}xy`,ex([[a-c,'x'],[b-d,'y']]),ex([[a+c,'y'],[b-d,'x']]),ex([[a+c+1,'x'],[b-d,'y']])]),'Collect the x terms together, then the y terms.',`x terms: ${a} + ${c} = ${a+c}. y terms: ${b} − ${br(d)} = ${b-d}. Answer: <b>${ans}</b>.`)}},
{id:'7-eq',n:'Solving equations',i:'⚖️',s:'Algebra',l:'An equation is a balance. Do the <b>same thing to both sides</b> to get x on its own. 3x + 5 = 20 → subtract 5: 3x = 15 → divide by 3: x = 5.',
 g:L=>{const x=L===1?R(1,12):R(-6,12),a=R(2,9),b=(R(1,15))*(L===1?1:P([1,-1]));if(L===3&&R(0,1)){const c=R(1,a-1),d=a*x+b-c*x;return N(`Solve: ${ex([[a,'x'],[b,'']])} = ${ex([[c,'x'],[d,'']])}`,x,'Get all the x terms on one side first.',`Subtract ${ex([[c,'x']])}: ${ex([[a-c,'x'],[b,'']])} = ${d}.<br>${b<0?'Add':'Subtract'} ${Math.abs(b)}: ${a-c===1?'':a-c}x = ${d-b}.<br>x = <b>${x}</b>`)}
  const c=a*x+b;return N(`Solve: ${ex([[a,'x'],[b,'']])} = ${c}`,x,`${b>0?'Subtract':'Add'} ${Math.abs(b)} from both sides, then divide by ${a}.`,`${a}x = ${c} ${b>0?'−':'+'} ${Math.abs(b)} = ${c-b}.<br>x = ${c-b} ÷ ${a} = <b>${sg(x)}</b>`)}},
{id:'7-fracmd',n:'Multiplying & dividing fractions',i:'🔄',s:'Number',l:'<b>Multiply:</b> tops × tops, bottoms × bottoms. 2/3 × 3/5 = 6/15 = 2/5. <b>Divide:</b> flip the second fraction and multiply. 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.',
 g:L=>{const b=R(2,9),d=R(2,9),a=R(1,b-1),c=R(1,d-1);if(R(0,1))return N(`${FR(a,b)} × ${FR(c,d)} = ?${NOTEF}`,a*c/(b*d),'Multiply the tops together and the bottoms together.',`${FR(a+' × '+c,b+' × '+d)} = ${FR(a*c,b*d)}${gcd(a*c,b*d)>1?` = ${FRs(a*c,b*d)}`:''}`,{disp:frs(a*c,b*d)});
  return N(`${FR(a,b)} ÷ ${FR(c,d)} = ?${NOTEF}`,a*d/(b*c),'Flip the second fraction, then multiply.',`${FR(a,b)} × ${FR(d,c)} = ${FR(a*d,b*c)}${gcd(a*d,b*c)>1||a*d>b*c?` = ${frs(a*d,b*c)}`:''}`,{disp:frs(a*d,b*c)})}},
{id:'7-pctchange',n:'Percentage increase & decrease',i:'📉',s:'Number',l:'To increase ₹200 by 15%: find 15% (₹30) and add it → ₹230. Or use a <b>multiplier</b>: × 1.15. A 15% decrease uses × 0.85.',
 g:L=>{const n=R(2,[10,25,50][L-1])*20,p=P([5,10,15,20,25,30,40,50]),ch=n*p/100,up=R(0,1);
  return N(up?`A school had ${n} students. The number increased by ${p}%. How many students now?`:`A jacket costs ₹${n}. It is reduced by ${p}% in a sale. What is the sale price (₹)?`,up?n+ch:n-ch,`Find ${p}% of ${n} first.`,`${p}% of ${n} = ${ch}. ${n} ${up?'+':'−'} ${ch} = <b>${up?n+ch:n-ch}</b>. (Or ${n} × ${(1+(up?p:-p)/100).toFixed(2)}.)`)}},
{id:'7-prob',n:'Probability',i:'🎲',s:'Statistics & Probability',l:'Probability = <b>number of ways it can happen ÷ total number of outcomes</b>. A bag with 3 red and 5 blue balls: P(red) = 3/8. P(not red) = 1 − 3/8 = 5/8.',
 g:L=>{const r=R(1,8),b=R(1,8),g=R(0,6),t=r+b+g,not=L>1&&R(0,1);const bag=`A bag has ${r} red, ${b} blue${g?` and ${g} green`:''} balls. One ball is picked at random.`;
  if(not)return N(`${bag} What is the probability it is <b>not</b> red?${NOTEF}`,(t-r)/t,'Count the balls that are not red.',`There are ${t} balls and ${t-r} ${t-r===1?'is':'are'} not red. P(not red) = ${FRs(t-r,t)}.`,{disp:frs(t-r,t)});
  return N(`${bag} What is the probability it is blue?${NOTEF}`,b/t,'How many blue? How many balls in total?',`${b} blue out of ${t} balls. P(blue) = ${FR(b,t)}${gcd(b,t)>1?` = ${FRs(b,t)}`:''}.`,{disp:frs(b,t)})}},
{id:'7-sq',n:'Squares, cubes & roots',i:'🟩',s:'Number',l:'<b>Square</b>: n² = n × n (5² = 25). <b>Cube</b>: n³ = n × n × n (3³ = 27). <b>Square root</b> √ undoes squaring: √49 = 7. <b>Cube root</b> ∛ undoes cubing: ∛64 = 4.',
 g:L=>{const k=R(0,L===1?1:3),n=R(2,k>1?[5,6,10][L-1]:15);
  if(k===0)return N(`${sup(n,2)} = ?`,n*n,`${n}² means ${n} × ${n}.`,`${n} × ${n} = <b>${n*n}</b>.`);
  if(k===1)return N(`√${n*n} = ?`,n,`Which number times itself makes ${n*n}?`,`${n} × ${n} = ${n*n}, so √${n*n} = <b>${n}</b>.`);
  if(k===2)return N(`${sup(n,3)} = ?`,n**3,`${n}³ means ${n} × ${n} × ${n}.`,`${n} × ${n} = ${n*n}; × ${n} = <b>${n**3}</b>.`);
  return N(`∛${n**3} = ?`,n,`Which number cubed makes ${n**3}?`,`${n} × ${n} × ${n} = ${n**3}, so ∛${n**3} = <b>${n}</b>.`)}},
]},
8:{stage:'Cambridge Lower Secondary · Stage 8',topics:[
{id:'8-ind',n:'Laws of indices',i:'⚡',s:'Number',l:'When multiplying, <b>add</b> the powers: a³ × a⁴ = a⁷. When dividing, <b>subtract</b>: a⁶ ÷ a² = a⁴. Power of a power, <b>multiply</b>: (a²)³ = a⁶.',
 g:L=>{const v=P(['a','x','y','2','5']),m=R(2,9),n=R(2,8),k=R(0,L===1?1:L===2?2:3);
  if(k===0)return N(`${sup(v,m)} × ${sup(v,n)} = ${sup(v,'?')}`,m+n,'Same base, multiplying → add the powers.',`${m} + ${n} = ${m+n}, so ${sup(v,m+n)}. Power = <b>${m+n}</b>.`);
  if(k===1){const M=m+n;return N(`${sup(v,M)} ÷ ${sup(v,n)} = ${sup(v,'?')}`,m,'Same base, dividing → subtract the powers.',`${M} − ${n} = ${m}, so ${sup(v,m)}. Power = <b>${m}</b>.`)}
  if(k===2)return N(`(${sup(v,m)})<sup>${n}</sup> = ${sup(v,'?')}`,m*n,'Power of a power → multiply.',`${m} × ${n} = <b>${m*n}</b>.`);
  const b=P([2,3,10]),e=R(2,b===2?8:4);return N(`${sup(b,e)} = ?`,b**e,'Multiply the base by itself that many times.',`${Array(e).fill(b).join(' × ')} = <b>${fmt(b**e)}</b>.`)}},
{id:'8-expand',n:'Expanding brackets',i:'📦',s:'Algebra',l:'Multiply <b>everything</b> inside the bracket by the term outside: 3(x + 4) = 3x + 12. For two brackets, multiply each term by each term: (x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.',
 g:L=>{if(L===3&&R(0,1)){const p=R(-6,7)||1,q=R(-6,7)||2;const ans=ex([[1,'x²'],[p+q,'x'],[p*q,'']]);return C(`Expand: (${ex([[1,'x'],[p,'']])})(${ex([[1,'x'],[q,'']])})`,ans,shuf([ex([[1,'x²'],[p*q,'x'],[p+q,'']]),ex([[1,'x²'],[p*q,'']]),ex([[1,'x²'],[p+q,'x'],[-p*q,'']]),ex([[1,'x²'],[-(p+q),'x'],[p*q,'']])]),'Multiply each term in the first bracket by each in the second.',`x × x = x², x × ${br(q)} + ${br(p)} × x = ${sg(p+q)}x, ${br(p)} × ${br(q)} = ${sg(p*q)}. Answer: <b>${ans}</b>.`)}
  const a=R(2,9)*(L===1?1:P([1,-1])),b=R(-9,9)||4,v=P(['x','y','n']);const ans=ex([[a,v],[a*b,'']]);return C(`Expand: ${a===-1?'−':sg(a)}(${ex([[1,v],[b,'']])})`,ans,shuf([ex([[a,v],[b,'']]),ex([[a,v],[-a*b,'']]),ex([[a,v],[a+b,'']]),ex([[a+b,v]])]),`Multiply both terms inside by ${sg(a)}.`,`${sg(a)} × ${v} = ${ex([[a,v]])}, ${sg(a)} × ${br(b)} = ${sg(a*b)}. Answer: <b>${ans}</b>.`)}},
{id:'8-eqbr',n:'Equations with brackets',i:'🧷',s:'Algebra',l:'Either expand the bracket first, or divide both sides by the number outside. 4(x − 3) = 20 → x − 3 = 5 → x = 8.',
 g:L=>{const a=R(2,9),b=R(-9,9)||3,x=R(L===1?1:-5,12),c=a*(x+b);return N(`Solve: ${a}(${ex([[1,'x'],[b,'']])}) = ${c}`,x,`Divide both sides by ${a} first.`,`${ex([[1,'x'],[b,'']])} = ${c} ÷ ${a} = ${x+b}.<br>x = ${x+b} ${b>0?'−':'+'} ${Math.abs(b)} = <b>${sg(x)}</b>`)}},
{id:'8-prop',n:'Direct & inverse proportion',i:'🛒',s:'Number',l:'<b>Direct</b>: find the cost of <b>one</b>, then multiply (unitary method). <b>Inverse</b>: more workers → less time. Total work stays the same: 6 workers × 10 days = 60 worker-days, so 4 workers take 60 ÷ 4 = 15 days.',
 g:L=>{if(L===3&&R(0,1)){const D=P([12,24,36,48,60,72]),divs=[];for(let i=2;i<=12;i++)if(D%i===0)divs.push(i);const w1=P(divs);let w2;do{w2=P(divs)}while(w2===w1);return N(`${w1} workers can build a wall in ${D/w1} days. How many days would ${w2} workers take (same speed)?`,D/w2,'More workers → fewer days. Find the total worker-days.',`${w1} × ${D/w1} = ${D} worker-days. ${D} ÷ ${w2} = <b>${D/w2} days</b>.`)}
  const n=R(2,9),u=R(3,[20,50,120][L-1]);let m;do{m=R(2,15)}while(m===n);return N(`${n} notebooks cost ₹${n*u}. How much do ${m} notebooks cost (₹)?`,m*u,'Find the cost of one notebook first.',`One costs ₹${n*u} ÷ ${n} = ₹${u}. ${m} cost ${m} × ₹${u} = <b>₹${m*u}</b>.`)}},
{id:'8-circle',n:'Circles: circumference & area',i:'⭕',s:'Geometry & Measure',l:'<b>Circumference</b> (distance round) C = π × d = 2πr. <b>Area</b> A = πr². Remember: the diameter d is twice the radius r. π ≈ 3.142.',
 g:L=>{const r=R(2,[10,15,20][L-1]),useD=L>1&&R(0,1),area=R(0,1),a=area?Math.PI*r*r:2*Math.PI*r,gv=useD?`diameter ${2*r} cm`:`radius ${r} cm`;
  return N(`A circle has ${gv}. Find its ${area?'area (cm²)':'circumference (cm)'}.${PI_NOTE}`,rnd(a,1),area?`A = πr². ${useD?'Halve the diameter to get r first.':''}`:'C = 2πr or π × d.',area?`r = ${r}. A = π × ${r}² = π × ${r*r} = <b>${rnd(a,1)} cm²</b>`:`C = π × ${2*r} = <b>${rnd(a,1)} cm</b>`,piTol(a))}},
{id:'8-sdt',n:'Speed, distance & time',i:'🚗',s:'Number',l:'<b>Distance = Speed × Time</b>. So Speed = Distance ÷ Time and Time = Distance ÷ Speed. A car at 60 km/h for 3 hours travels 180 km.',
 g:L=>{const s=R(4,18)*5,t=R(2,[4,6,8][L-1]),d=s*t,k=R(0,L===1?0:2);
  if(k===0)return N(`A bus travels at ${s} km/h for ${t} hours. How far does it go (km)?`,d,'Distance = speed × time.',`${s} × ${t} = <b>${d} km</b>.`);
  if(k===1)return N(`A train travels ${d} km in ${t} hours. What is its average speed (km/h)?`,s,'Speed = distance ÷ time.',`${d} ÷ ${t} = <b>${s} km/h</b>.`);
  return N(`A cyclist rides ${d} km at ${s} km/h. How many hours does it take?`,t,'Time = distance ÷ speed.',`${d} ÷ ${s} = <b>${t} hours</b>.`)}},
{id:'8-seq',n:'Sequences & the nth term',i:'🔢',s:'Algebra',l:'For a sequence that goes up by the same amount (d) each time, the nth term is <b>dn + c</b>. For 5, 8, 11, 14: d = 3, and 3 × 1 + c = 5 gives c = 2. So nth term = 3n + 2.',
 g:L=>{const d=R(2,9)*(L===3&&R(0,1)?-1:1),c=R(-5,10),seq=[1,2,3,4].map(n=>d*n+c);
  if(L===1||R(0,1)){const n=P([10,20,50,100]);return N(`The nth term of a sequence is ${ex([[d,'n'],[c,'']])}. What is the ${n}th term?`,d*n+c,`Replace n with ${n}.`,`${d} × ${n} ${c<0?'−':'+'} ${Math.abs(c)} = <b>${d*n+c}</b>.`)}
  const ans=ex([[d,'n'],[c,'']]);return C(`Find the nth term:<div class="seq">${seq.map(sg).join(', ')}, …</div>`,ans,shuf([ex([[d,'n'],[c+d,'']]),ex([[c+d,'n'],[d,'']]),ex([[d,'n'],[-c,'']]),ex([[1,'n'],[d,'']])]),`The difference is ${sg(d)}, so it starts ${ex([[d,'n']])} …`,`Difference = ${sg(d)} → ${ex([[d,'n']])}. When n = 1: ${sg(d)} + c = ${sg(seq[0])}, so c = ${sg(c)}. Answer: <b>${ans}</b>.`)}},
{id:'8-poly',n:'Angles in polygons',i:'⬡',s:'Geometry & Measure',l:'Interior angles of an n-sided polygon add up to <b>(n − 2) × 180°</b>. Exterior angles always add up to <b>360°</b>. In a regular polygon each exterior angle is 360° ÷ n.',
 g:L=>{const names={5:'pentagon',6:'hexagon',8:'octagon',9:'nonagon',10:'decagon',12:'dodecagon'},n=P([5,6,8,9,10,12]),k=R(0,L===1?0:2);
  if(k===0)return N(`What is the sum of the interior angles of a ${names[n]} (${n} sides)?`,(n-2)*180,'Use (n − 2) × 180°.',`(${n} − 2) × 180° = ${n-2} × 180° = <b>${(n-2)*180}°</b>.`);
  if(k===1)return N(`What is each <b>exterior</b> angle of a regular ${names[n]}?`,360/n,'Exterior angles add to 360°.',`360° ÷ ${n} = <b>${360/n}°</b>.`);
  return N(`What is each <b>interior</b> angle of a regular ${names[n]}?`,180-360/n,'Find the exterior angle first, then subtract from 180°.',`Exterior = 360° ÷ ${n} = ${360/n}°. Interior = 180° − ${360/n}° = <b>${180-360/n}°</b>.`)}},
]},
9:{stage:'Cambridge Lower Secondary · Stage 9',topics:[
{id:'9-pyth',n:'Pythagoras\' theorem',i:'📐',s:'Geometry & Measure',l:'In a right-angled triangle, <b>a² + b² = c²</b>, where c is the longest side (hypotenuse, opposite the right angle). To find a shorter side: a² = c² − b².',
 g:L=>{const T=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]),k=R(1,L===1?2:3),[a,b,c]=T.map(x=>x*k);
  if(L===3&&R(0,1)){const p=R(3,15),q=R(3,15),h=Math.sqrt(p*p+q*q);return N(`A right-angled triangle has shorter sides ${p} cm and ${q} cm. Find the hypotenuse (cm).${NOTE1}`,rnd(h,1),'c² = a² + b², then square root.',`c² = ${p*p} + ${q*q} = ${p*p+q*q}. c = √${p*p+q*q} = <b>${rnd(h,1)} cm</b>`,DP1)}
  if(L===1||R(0,1))return N(`A right-angled triangle has shorter sides ${a} cm and ${b} cm. How long is the hypotenuse (cm)?`,c,'c² = a² + b².',`c² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}. c = √${c*c} = <b>${c} cm</b>`);
  return N(`A right-angled triangle has hypotenuse ${c} cm and one side ${b} cm. Find the other side (cm).`,a,'a² = c² − b².',`a² = ${c*c} − ${b*b} = ${a*a}. a = √${a*a} = <b>${a} cm</b>`)}},
{id:'9-sf',n:'Standard form',i:'🔬',s:'Number',l:'Standard form writes numbers as <b>A × 10ⁿ</b> with 1 ≤ A < 10. 45 000 = 4.5 × 10⁴. 0.0003 = 3 × 10⁻⁴. The power counts how many places the decimal point moves.',
 g:L=>{const a10=R(11,99),A=(a10/10).toFixed(1),n=R(2,[4,6,8][L-1]),k=R(0,L===1?1:2);
  if(k===0)return N(`Write ${A} × ${sup(10,n)} as an ordinary number.`,a10*10**(n-1),`Move the decimal point ${n} places to the right.`,`${A} × ${sup(10,n)} = <b>${fmt(a10*10**(n-1))}</b>.`);
  if(k===1){const v=a10*10**(n-1);return N(`${fmt(v)} = ${A} × ${sup(10,'?')}`,n,'Count how many places the point moves to get a number between 1 and 10.',`The point moves ${n} places, so the power is <b>${n}</b>.`)}
  const s=(a10/10**(n+1)).toFixed(n+1);return N(`${s} = ${A} × ${sup(10,'?')}`,-n,'For small numbers the power is negative.',`The point moves ${n} places to the right, so the power is <b>−${n}</b>.`)}},
{id:'9-grad',n:'Straight-line graphs',i:'📈',s:'Algebra',l:'A straight line is <b>y = mx + c</b>. <b>m</b> is the gradient (steepness), <b>c</b> is where it crosses the y-axis. Gradient between two points = (change in y) ÷ (change in x).',
 g:L=>{const m=(R(1,5))*P([1,-1]),k=R(0,L===1?1:2);if(k===0){const x1=R(-3,3),x2=x1+R(1,4),y1=R(-5,5),y2=y1+m*(x2-x1);return N(`Find the gradient of the line through (${sg(x1)}, ${sg(y1)}) and (${sg(x2)}, ${sg(y2)}).`,m,'Gradient = (y₂ − y₁) ÷ (x₂ − x₁).',`(${sg(y2)} − ${br(y1)}) ÷ (${sg(x2)} − ${br(x1)}) = ${sg(y2-y1)} ÷ ${x2-x1} = <b>${sg(m)}</b>`)}
  const c=R(-9,9);if(k===1)return N(`The line y = ${ex([[m,'x'],[c,'']])}. Where does it cross the y-axis? (Give the y value.)`,c,'In y = mx + c, the c tells you.',`c = <b>${sg(c)}</b>, so it crosses at (0, ${sg(c)}).`);
  const a=R(2,5);return N(`Find the gradient of the line ${a}y = ${ex([[a*m,'x'],[a*c,'']])}.`,m,`Divide everything by ${a} to get y = mx + c.`,`y = ${ex([[m,'x'],[c,'']])}, so the gradient is <b>${sg(m)}</b>.`)}},
{id:'9-ineq',n:'Inequalities',i:'↔️',s:'Algebra',l:'Solve inequalities like equations. 3x + 2 < 17 → 3x < 15 → x < 5. <b>Warning:</b> if you multiply or divide by a <b>negative</b> number, flip the sign.',
 g:L=>{const x=R(-4,10),a=R(2,7)*(L===3&&R(0,1)?-1:1),b=R(-9,12),s=P(['<','>','≤','≥']),c=a*x+b,flip={'<':'>','>':'<','≤':'≥','≥':'≤'},fs=a<0?flip[s]:s;const ans=`x ${fs} ${sg(x)}`;
  return C(`Solve: ${ex([[a,'x'],[b,'']])} ${s} ${c}`,ans,shuf([`x ${flip[fs]} ${sg(x)}`,`x ${fs} ${sg(x+1)}`,`x ${fs} ${sg(c+b)}`,`x ${fs} ${sg(-x)}`]),a<0?'Remember to flip the sign when dividing by a negative.':'Treat it like an equation.',`${ex([[a,'x']])} ${s} ${c} ${b<0?'+':'−'} ${Math.abs(b)} = ${c-b}. Divide by ${sg(a)}${a<0?' (flip the sign)':''}: <b>${ans}</b>.`)}},
{id:'9-vol',n:'Volume & surface area',i:'🧊',s:'Geometry & Measure',l:'<b>Cuboid</b>: volume = l × w × h; surface area = 2(lw + lh + wh). <b>Cylinder</b>: volume = πr²h. Volume is in cm³, area in cm².',
 g:L=>{const l=R(2,12),w=R(2,10),h=R(2,10),k=L===1?0:R(0,2);
  if(k===0)return N(`A box (cuboid) is ${l} cm × ${w} cm × ${h} cm. Find its volume (cm³).`,l*w*h,'Volume = length × width × height.',`${l} × ${w} × ${h} = <b>${l*w*h} cm³</b>.`);
  if(k===1)return N(`A cuboid is ${l} cm × ${w} cm × ${h} cm. Find its surface area (cm²).`,2*(l*w+l*h+w*h),'Add the areas of all 6 faces (3 pairs).',`2 × (${l*w} + ${l*h} + ${w*h}) = <b>${2*(l*w+l*h+w*h)} cm²</b>.`);
  const r=R(2,8),v=Math.PI*r*r*h;return N(`A cylinder has radius ${r} cm and height ${h} cm. Find its volume (cm³).${PI_NOTE}`,rnd(v,1),'V = πr²h.',`π × ${r}² × ${h} = π × ${r*r*h} = <b>${rnd(v,1)} cm³</b>`,piTol(v))}},
{id:'9-int',n:'Simple & compound interest',i:'🏦',s:'Number',l:'<b>Simple interest</b> = P × R × T ÷ 100 (the same each year). <b>Compound interest</b> grows on the new total each year: amount = P × (1 + R/100)ᵀ.',
 g:L=>{const Pn=R(1,[20,50,100][L-1])*1000,r=R(2,12),t=R(2,6);if(L===3&&R(0,1)){const A=Pn*(1+r/100)**t;return N(`₹${fmt(Pn)} is invested at ${r}% <b>compound</b> interest per year. What is it worth after ${t} years? (nearest rupee)`,Math.round(A),`Amount = P × (1 + ${r}/100)^${t}.`,`${fmt(Pn)} × ${(1+r/100).toFixed(2)}<sup>${t}</sup> = <b>₹${fmt(Math.round(A))}</b>`,{tol:1.01})}
  const I=Pn*r*t/100;if(R(0,1))return N(`Find the simple interest on ₹${fmt(Pn)} at ${r}% per year for ${t} years (₹).`,I,'I = P × R × T ÷ 100.',`${fmt(Pn)} × ${r} × ${t} ÷ 100 = <b>₹${fmt(I)}</b>.`);
  return N(`₹${fmt(Pn)} is saved at ${r}% simple interest per year. What is the total after ${t} years (₹)?`,Pn+I,'Find the interest, then add it to the starting amount.',`Interest = ${fmt(Pn)} × ${r} × ${t} ÷ 100 = ${fmt(I)}. Total = <b>₹${fmt(Pn+I)}</b>.`)}},
{id:'9-sim',n:'Simultaneous equations (intro)',i:'✌️',s:'Algebra',l:'Two equations, two unknowns. <b>Add or subtract</b> the equations to remove one letter. x + y = 10 and x − y = 4: adding gives 2x = 14, so x = 7 and y = 3.',
 g:L=>{const x=R(1,12),y=R(1,x-1>0?x-1:1),a=L===1?1:R(1,3);const e1=`${ex([[a,'x'],[1,'y']])} = ${a*x+y}`,e2=`${ex([[1,'x'],[-1,'y']])} = ${x-y}`,askX=R(0,1);
  return N(`Solve:<div class="seq">${e1}<br>${e2}</div>Find <b>${askX?'x':'y'}</b>.`,askX?x:y,'Add the two equations to remove y.',`Adding: ${a+1}x = ${a*x+y+x-y}, so x = ${x}. Then y = ${x} − ${x-y} = ${y}. Answer: <b>${askX?x:y}</b>.`)}},
{id:'9-prob',n:'Probability & expected frequency',i:'🎯',s:'Statistics & Probability',l:'Probabilities of all outcomes add up to <b>1</b>, so P(not A) = 1 − P(A). <b>Expected frequency</b> = probability × number of trials. A fair dice rolled 60 times: expect 60 × 1/6 = 10 sixes.',
 g:L=>{if(R(0,1)){const p=R(5,95)/100;return N(`The probability it rains tomorrow is ${p.toFixed(2)}. What is the probability it does <b>not</b> rain?`,rnd(1-p,2),'P(not A) = 1 − P(A).',`1 − ${p.toFixed(2)} = <b>${(1-p).toFixed(2)}</b>.`,{tol:0.001})}
  const d=P([2,4,5,6,8,10]),n=d*R(5,[10,20,50][L-1]),m=R(1,d-1);return N(`A spinner has ${d} equal sections; ${m} are red. It is spun ${n} times. How many times would you expect red?`,n*m/d,'Expected = probability × number of spins.',`P(red) = ${FR(m,d)}. ${FR(m,d)} × ${n} = <b>${n*m/d}</b>.`)}},
]},
10:{stage:'Cambridge IGCSE · Core & Extended (Year 1)',topics:[
{id:'10-quad',n:'Factorising quadratics',i:'🔣',s:'Algebra',l:'To factorise x² + bx + c, find two numbers that <b>multiply to c</b> and <b>add to b</b>. x² + 7x + 12 = (x + 3)(x + 4). If (x + 3)(x + 4) = 0, then x = −3 or x = −4.',
 g:L=>{let p,q;do{p=R(-9,9);q=R(-9,9)}while(!p||!q||p===q);const eq=ex([[1,'x²'],[-(p+q),'x'],[p*q,'']]),f=`(${ex([[1,'x'],[-p,'']])})(${ex([[1,'x'],[-q,'']])})`;
  if(L===1||R(0,1))return C(`Factorise: ${eq}`,f,shuf([`(${ex([[1,'x'],[p,'']])})(${ex([[1,'x'],[q,'']])})`,`(${ex([[1,'x'],[-p,'']])})(${ex([[1,'x'],[q,'']])})`,`(${ex([[1,'x'],[p,'']])})(${ex([[1,'x'],[-q,'']])})`,`(${ex([[1,'x'],[p*q,'']])})(x + 1)`]),`Find two numbers that multiply to ${sg(p*q)} and add to ${sg(-(p+q))}.`,`${sg(-p)} × ${br(-q)} = ${sg(p*q)} and ${sg(-p)} + ${br(-q)} = ${sg(-(p+q))}. So <b>${f}</b>.`);
  return N(`Solve ${eq} = 0. Enter the <b>larger</b> solution.`,Math.max(p,q),'Factorise first, then set each bracket to zero.',`${f} = 0, so x = ${sg(p)} or x = ${sg(q)}. Larger: <b>${sg(Math.max(p,q))}</b>.`)}},
{id:'10-trig',n:'Trigonometry (SOH CAH TOA)',i:'📐',s:'Geometry & Measure',l:'In a right-angled triangle: <b>sin θ = Opp/Hyp</b>, <b>cos θ = Adj/Hyp</b>, <b>tan θ = Opp/Adj</b>. Label the sides from the angle, choose the ratio that uses the two sides you have, then solve. Use your calculator in degrees.',
 g:L=>{const t=R(20,70),r=Math.PI/180,k=R(0,L===3?3:2);
  if(k===3){const o=R(3,15),a=R(3,15),ang=Math.atan(o/a)/r;return N(`A right-angled triangle has opposite = ${o} cm and adjacent = ${a} cm. Find the angle θ (degrees).${NOTE1}`,rnd(ang,1),'tan θ = opp/adj, then use tan⁻¹.',`tan θ = ${o}/${a}. θ = tan⁻¹(${(o/a).toFixed(3)}) = <b>${rnd(ang,1)}°</b>`,DP1)}
  const h=R(5,20);if(k===0){const v=h*Math.sin(t*r);return N(`Hypotenuse = ${h} cm, angle θ = ${t}°. Find the side <b>opposite</b> θ (cm).${NOTE1}`,rnd(v,1),'Opp and Hyp → use sin.',`opp = ${h} × sin ${t}° = <b>${rnd(v,1)} cm</b>`,DP1)}
  if(k===1){const v=h*Math.cos(t*r);return N(`Hypotenuse = ${h} cm, angle θ = ${t}°. Find the side <b>adjacent</b> to θ (cm).${NOTE1}`,rnd(v,1),'Adj and Hyp → use cos.',`adj = ${h} × cos ${t}° = <b>${rnd(v,1)} cm</b>`,DP1)}
  const v=h*Math.tan(t*r);return N(`Adjacent = ${h} cm, angle θ = ${t}°. Find the side <b>opposite</b> θ (cm).${NOTE1}`,rnd(v,1),'Opp and Adj → use tan.',`opp = ${h} × tan ${t}° = <b>${rnd(v,1)} cm</b>`,DP1)}},
{id:'10-sim',n:'Simultaneous equations',i:'✌️',s:'Algebra',l:'Make the coefficients of one letter the same (multiply an equation if needed), then add or subtract to <b>eliminate</b> it. Solve for the other letter, then substitute back.',
 g:L=>{const x=R(-5,9),y=R(-5,9);let a,b,d,e;do{a=R(1,6);b=R(1,6)*P([1,-1]);d=R(1,6);e=R(1,6)*P([1,-1])}while(a*e-b*d===0||(a===d&&b===e));const c=a*x+b*y,f=d*x+e*y,askX=R(0,1);
  return N(`Solve:<div class="seq">${ex([[a,'x'],[b,'y']])} = ${c}<br>${ex([[d,'x'],[e,'y']])} = ${f}</div>Find <b>${askX?'x':'y'}</b>.`,askX?x:y,`Multiply to make the ${askX?'y':'x'} coefficients equal, then eliminate.`,`Eliminating gives x = ${sg(x)} and y = ${sg(y)}.<br>Check: ${a}(${sg(x)}) ${b<0?'−':'+'} ${Math.abs(b)}(${sg(y)}) = ${c} ✓<br>Answer: <b>${sg(askX?x:y)}</b>`)}},
{id:'10-comp',n:'Compound growth & depreciation',i:'📊',s:'Number',l:'Growth by r% each year: multiply by <b>(1 + r/100)</b> each year. Decay (depreciation) by r%: multiply by <b>(1 − r/100)</b>. After n years: × (multiplier)ⁿ.',
 g:L=>{const Pn=R(2,[20,50,90][L-1])*1000,r=R(2,15),n=R(2,[3,5,8][L-1]),up=R(0,1),m=up?1+r/100:1-r/100,A=Pn*m**n;
  return N(up?`A town has ${fmt(Pn)} people. It grows by ${r}% each year. Population after ${n} years? (nearest whole)`:`A car worth ₹${fmt(Pn)} loses ${r}% of its value each year. Value after ${n} years? (nearest rupee)`,Math.round(A),`Multiplier = ${m.toFixed(2)}. Use it ${n} times.`,`${fmt(Pn)} × ${m.toFixed(2)}<sup>${n}</sup> = <b>${fmt(Math.round(A))}</b>`,{tol:1.01})}},
{id:'10-circ',n:'Circle theorems',i:'🔵',s:'Geometry & Measure',l:'Key facts: the angle at the <b>centre</b> is twice the angle at the circumference; the angle in a <b>semicircle</b> is 90°; <b>opposite angles</b> in a cyclic quadrilateral add to 180°; angles in the same segment are equal.',
 g:L=>{const k=R(0,3),a=R(15,80);
  if(k===0)return N(`An angle at the circumference is ${a}°. It stands on the same arc as an angle at the centre. Find the angle at the centre.`,2*a,'Angle at centre = 2 × angle at circumference.',`2 × ${a}° = <b>${2*a}°</b>.`);
  if(k===1)return N(`The angle at the centre is ${2*a}°. Find the angle at the circumference on the same arc.`,a,'Angle at circumference = half the angle at the centre.',`${2*a}° ÷ 2 = <b>${a}°</b>.`);
  if(k===2){const b=R(50,130);return N(`ABCD is a cyclic quadrilateral. Angle A = ${b}°. Find angle C (opposite A).`,180-b,'Opposite angles in a cyclic quadrilateral add to 180°.',`180° − ${b}° = <b>${180-b}°</b>.`)}
  return N(`AB is a diameter and C is on the circle. Angle CAB = ${a}°. Find angle CBA.`,90-a,'The angle in a semicircle (at C) is 90°.',`Angle ACB = 90°. So CBA = 180° − 90° − ${a}° = <b>${90-a}°</b>.`)}},
{id:'10-prob',n:'Combined probability',i:'🪙',s:'Statistics & Probability',l:'For <b>independent</b> events, P(A and B) = P(A) × P(B). P(at least one) = 1 − P(neither). A tree diagram helps: multiply along branches, add between branches.',
 g:L=>{const a=R(1,5),b=R(a+1,8),c=R(1,5),d=R(c+1,8);if(L===3&&R(0,1)){const num=b*d-(b-a)*(d-c);return N(`P(Amir scores) = ${FR(a,b)}, P(Zara scores) = ${FR(c,d)}, independently. Find P(at least one scores).${NOTEF}`,num/(b*d),'1 − P(neither scores).',`P(neither) = ${FR(b-a,b)} × ${FR(d-c,d)} = ${FR((b-a)*(d-c),b*d)}.<br>1 − that = ${FRs(num,b*d)}`,{disp:frs(num,b*d)})}
  return N(`P(bus is late) = ${FR(a,b)}. P(it rains) = ${FR(c,d)}. These are independent. Find P(bus is late <b>and</b> it rains).${NOTEF}`,a*c/(b*d),'Multiply the probabilities.',`${FR(a,b)} × ${FR(c,d)} = ${FR(a*c,b*d)}${gcd(a*c,b*d)>1?` = ${FRs(a*c,b*d)}`:''}`,{disp:frs(a*c,b*d)})}},
{id:'10-indfrac',n:'Negative & fractional indices',i:'√',s:'Number',l:'<b>a⁻ⁿ = 1/aⁿ</b> (2⁻³ = 1/8). <b>a^(1/n)</b> = nth root (27^(1/3) = 3). <b>a^(m/n)</b>: root first, then power: 8^(2/3) = (∛8)² = 4.',
 g:L=>{const S=[[4,1,2],[9,1,2],[16,1,2],[25,1,2],[100,1,2],[8,1,3],[27,1,3],[64,1,3],[8,2,3],[27,2,3],[4,3,2],[9,3,2],[16,3,4],[32,2,5],[16,1,4],[81,1,4],[125,2,3]];const [b,m,n]=P(S),root=Math.round(b**(1/n)),v=root**m,neg=L>1&&R(0,1);
  return N(`${sup(b,(neg?'−':'')+(m===1?`1/${n}`:`${m}/${n}`))} = ?${neg?NOTEF:''}`,neg?1/v:v,`The bottom of the power means a root${m>1?'; the top means a power':''}.${neg?' Negative → 1 over it.':''}`,`${n===2?'√':n===3?'∛':n+'th root of '}${b} = ${root}${m>1?`; ${root}<sup>${m}</sup> = ${v}`:''}${neg?`; negative power → ${FR(1,v)}`:''}. Answer: <b>${neg?'1/'+v:v}</b>`,neg?{disp:`1/${v}`,tol:1e-6}:{})}},
{id:'10-func',n:'Functions & inverses',i:'🔁',s:'Algebra',l:'f(x) = 3x − 2 means "multiply by 3, subtract 2". f(4) = 10. The <b>inverse</b> f⁻¹ undoes f: add 2, then divide by 3. So f⁻¹(10) = 4.',
 g:L=>{const a=R(2,7),b=R(-9,9)||1,x0=R(-5,10),k=R(0,L===1?0:1);if(k===0)return N(`f(x) = ${ex([[a,'x'],[b,'']])}. Find f(${sg(x0)}).`,a*x0+b,`Replace x with ${sg(x0)}.`,`${a} × ${br(x0)} ${b<0?'−':'+'} ${Math.abs(b)} = <b>${sg(a*x0+b)}</b>`);
  const y=a*x0+b;return N(`f(x) = ${ex([[a,'x'],[b,'']])}. Find f⁻¹(${sg(y)}).`,x0,'Undo the operations in reverse order.',`f⁻¹(x) = (x ${b<0?'+':'−'} ${Math.abs(b)}) ÷ ${a}. f⁻¹(${sg(y)}) = ${sg(y-b)} ÷ ${a} = <b>${sg(x0)}</b>`)}},
]},
11:{stage:'Cambridge IGCSE · Extended (Year 2)',topics:[
{id:'11-qf',n:'The quadratic formula',i:'🧮',s:'Algebra',l:'For ax² + bx + c = 0: <b>x = (−b ± √(b² − 4ac)) / 2a</b>. Use it when the quadratic will not factorise. b² − 4ac is the discriminant: if it is negative there are no real solutions.',
 g:L=>{let a,b,c,D;do{a=R(1,[1,3,5][L-1]);b=R(-10,10);c=R(-10,6);D=b*b-4*a*c}while(D<=0||Number.isInteger(Math.sqrt(D)));const x=(-b+Math.sqrt(D))/(2*a);
  return N(`Solve ${ex([[a,'x²'],[b,'x'],[c,'']])} = 0. Enter the <b>larger</b> solution.${NOTE2}`,rnd(x,2),'Use x = (−b ± √(b² − 4ac)) / 2a and take the + sign.',`a = ${a}, b = ${sg(b)}, c = ${sg(c)}. b² − 4ac = ${D}.<br>x = (${sg(-b)} + √${D}) / ${2*a} = <b>${rnd(x,2).toFixed(2)}</b>`,DP2)}},
{id:'11-sine',n:'Sine rule, cosine rule & area',i:'🔺',s:'Geometry & Measure',l:'<b>Cosine rule</b>: a² = b² + c² − 2bc cos A (two sides and the angle between). <b>Sine rule</b>: a/sin A = b/sin B. <b>Area</b> = ½ab sin C.',
 g:L=>{const r=Math.PI/180,k=R(0,2);if(k===0){const b=R(4,15),c=R(4,15),A=R(30,130),a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(A*r));return N(`Triangle ABC: b = ${b} cm, c = ${c} cm, angle A = ${A}°. Find side a (cm).${NOTE1}`,rnd(a,1),'Two sides and the angle between them → cosine rule.',`a² = ${b}² + ${c}² − 2(${b})(${c})cos ${A}° = ${(a*a).toFixed(2)}. a = <b>${rnd(a,1)} cm</b>`,DP1)}
  if(k===1){const A=R(30,80),B=R(30,80),a=R(5,15),b=a*Math.sin(B*r)/Math.sin(A*r);return N(`Triangle ABC: angle A = ${A}°, angle B = ${B}°, side a = ${a} cm. Find side b (cm).${NOTE1}`,rnd(b,1),'Sine rule: b = a sin B / sin A.',`b = ${a} × sin ${B}° ÷ sin ${A}° = <b>${rnd(b,1)} cm</b>`,DP1)}
  const a=R(4,15),b=R(4,15),Cc=R(20,150),ar=0.5*a*b*Math.sin(Cc*r);return N(`Triangle: a = ${a} cm, b = ${b} cm, angle C = ${Cc}°. Find the area (cm²).${NOTE1}`,rnd(ar,1),'Area = ½ab sin C.',`½ × ${a} × ${b} × sin ${Cc}° = <b>${rnd(ar,1)} cm²</b>`,DP1)}},
{id:'11-comp',n:'Composite functions',i:'🔗',s:'Algebra',l:'<b>fg(x)</b> means do g first, then f. If f(x) = 2x + 1 and g(x) = x², then fg(3) = f(9) = 19, but gf(3) = g(7) = 49. Order matters!',
 g:L=>{const a=R(2,5),b=R(-6,6)||1,c=R(-5,5),k=R(-4,5),fg=R(0,1);const f=x=>a*x+b,g=x=>x*x+c;const fS=ex([[a,'x'],[b,'']]),gS=ex([[1,'x²'],[c,'']]);
  const v=fg?f(g(k)):g(f(k)),mid=fg?g(k):f(k);return N(`f(x) = ${fS} and g(x) = ${gS}. Find ${fg?'fg':'gf'}(${sg(k)}).`,v,`Work from the inside: do ${fg?'g':'f'} first.`,`${fg?'g':'f'}(${sg(k)}) = ${sg(mid)}. Then ${fg?'f':'g'}(${sg(mid)}) = <b>${sg(v)}</b>`)}},
{id:'11-vec',n:'Vectors',i:'➡️',s:'Geometry & Measure',l:'A vector (x, y) has a size and direction. Add vectors by adding components. Multiply by a number to scale it. The <b>magnitude</b> |(x, y)| = √(x² + y²).',
 g:L=>{const k=R(0,1);if(k===0){const T=P([[3,4],[5,12],[6,8],[8,15],[1,2],[2,5],[4,7]]),[x,y]=T.map(v=>v*P([1,-1])),m=Math.sqrt(x*x+y*y);return N(`Find the magnitude of the vector (${sg(x)}, ${sg(y)}).${Number.isInteger(m)?'':NOTE1}`,rnd(m,1),'Magnitude = √(x² + y²).',`√(${x*x} + ${y*y}) = √${x*x+y*y} = <b>${rnd(m,1)}</b>`,DP1)}
  const a=[R(-5,5),R(-5,5)],b=[R(-5,5),R(-5,5)],p=R(2,4),q=R(1,3),comp=R(0,1);const v=p*a[comp]+q*b[comp];return N(`<b>a</b> = (${sg(a[0])}, ${sg(a[1])}), <b>b</b> = (${sg(b[0])}, ${sg(b[1])}). Find the <b>${comp?'y':'x'}</b>-component of ${p}<b>a</b> + ${q}<b>b</b>.`,v,'Multiply each vector, then add the matching components.',`${p} × ${br(a[comp])} + ${q} × ${br(b[comp])} = <b>${sg(v)}</b>`)}},
{id:'11-diff',n:'Differentiation (intro)',i:'📉',s:'Algebra',l:'The derivative gives the <b>gradient</b>. Rule: <b>xⁿ → n·xⁿ⁻¹</b>. So y = 3x² + 5x − 1 gives dy/dx = 6x + 5. At x = 2 the gradient is 17.',
 g:L=>{const a=R(1,5)*P([1,-1]),n=P(L===1?[2]:[2,3]),b=R(-9,9),c=R(-9,9),k=R(-3,4);const v=a*n*k**(n-1)+b;
  return N(`y = ${ex([[a,`x<sup>${n}</sup>`],[b,'x'],[c,'']])}. Find the gradient (dy/dx) when x = ${sg(k)}.`,v,'Differentiate each term, then substitute x.',`dy/dx = ${ex([[a*n,n-1>1?`x<sup>${n-1}</sup>`:'x'],[b,'']])}.<br>At x = ${sg(k)}: <b>${sg(v)}</b>`)}},
{id:'11-ap',n:'Arithmetic sequences & series',i:'🪜',s:'Algebra',l:'First term a, common difference d. nth term: <b>a + (n − 1)d</b>. Sum of first n terms: <b>Sₙ = n/2 × (2a + (n − 1)d)</b>.',
 g:L=>{const a=R(-5,15),d=R(-4,8)||3,n=R(8,[20,30,50][L-1]);if(R(0,1))return N(`An arithmetic sequence has first term ${sg(a)} and common difference ${sg(d)}. Find the ${n}th term.`,a+(n-1)*d,'a + (n − 1)d.',`${sg(a)} + ${n-1} × ${br(d)} = <b>${sg(a+(n-1)*d)}</b>`);
  const S=n*(2*a+(n-1)*d)/2;return N(`Find the sum of the first ${n} terms: <div class="seq">${[0,1,2,3].map(i=>sg(a+i*d)).join(', ')}, …</div>`,S,'Sₙ = n/2 × (2a + (n − 1)d).',`a = ${sg(a)}, d = ${sg(d)}. S = ${n}/2 × (${2*a} + ${n-1} × ${br(d)}) = <b>${fmt(S)}</b>`)}},
{id:'11-sector',n:'Arcs & sectors',i:'🍕',s:'Geometry & Measure',l:'A sector is a "slice" with angle θ. <b>Arc length</b> = θ/360 × 2πr. <b>Sector area</b> = θ/360 × πr². Think: what fraction of the full circle is it?',
 g:L=>{const r=R(3,15),t=R(2,34)*10,area=R(0,1),v=area?t/360*Math.PI*r*r:t/360*2*Math.PI*r;
  return N(`A sector has radius ${r} cm and angle ${t}°. Find its ${area?'area (cm²)':'arc length (cm)'}.${PI_NOTE}`,rnd(v,1),`Fraction of the circle = ${t}/360.`,`${t}/360 × ${area?`π × ${r}²`:`2π × ${r}`} = <b>${rnd(v,1)}</b>`,piTol(v))}},
{id:'11-var',n:'Direct & inverse variation',i:'🔀',s:'Algebra',l:'<b>y ∝ x²</b> means y = kx². <b>y ∝ 1/x</b> means y = k/x. Use the given values to find k first, then use the formula.',
 g:L=>{if(R(0,1)){const k=R(1,6),x1=R(1,5),x2=R(2,8);return N(`y is directly proportional to x². When x = ${x1}, y = ${k*x1*x1}. Find y when x = ${x2}.`,k*x2*x2,'y = kx². Find k first.',`k = ${k*x1*x1} ÷ ${x1*x1} = ${k}. y = ${k} × ${x2}² = <b>${k*x2*x2}</b>`)}
  const K=P([12,24,36,48,60,72,120]),ds=[];for(let i=1;i<=12;i++)if(K%i===0)ds.push(i);const x1=P(ds);let x2;do{x2=P(ds)}while(x2===x1);return N(`y is inversely proportional to x. When x = ${x1}, y = ${K/x1}. Find y when x = ${x2}.`,K/x2,'y = k/x. Find k first.',`k = ${x1} × ${K/x1} = ${K}. y = ${K} ÷ ${x2} = <b>${K/x2}</b>`)}},
]},
12:{stage:'Cambridge AS Level · Pure 1 & Statistics 1',topics:[
{id:'12-diff',n:'Differentiation',i:'∂',s:'Pure Mathematics',l:'Rule: <b>d/dx (axⁿ) = naxⁿ⁻¹</b> for any n (negative and fractional too). Rewrite first: 1/x² = x⁻², √x = x^½. Stationary points: where dy/dx = 0.',
 g:L=>{const T=[[-1,[1,2,4]],[-2,[1,2]],[0.5,[4,9,16]],[1.5,[4,9]],[3,[1,2,-1]],[2,[1,2,3,-2]]];const [n,ks]=P(T),a=R(1,6)*P([1,-1]),b=R(1,6)*P([1,-1]),k=P(ks);const term=n===0.5?`${a===1?'':a===-1?'−':sg(a)}√x`:`${a===1?'':a===-1?'−':sg(a)}x<sup>${n===1.5?'3/2':sg(n)}</sup>`;
  const v=a*n*k**(n-1)+b;return N(`y = ${term} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x. Find dy/dx when x = ${sg(k)}.${Number.isInteger(v)?'':'<div class="note">Exact fraction or 2 decimal places.</div>'}`,v,'Write each term as a power of x, then use n·xⁿ⁻¹.',`dy/dx = ${sg(a*n)}x<sup>${({'-2':'−2','-3':'−3','0.5':'1/2','-0.5':'−1/2','1':'1','2':'2'})[String(n-1)]}</sup> ${b<0?'−':'+'} ${Math.abs(b)}. At x = ${sg(k)}: <b>${+v.toFixed(4)}</b>`,{tol:0.0051})}},
{id:'12-int',n:'Definite integration',i:'∫',s:'Pure Mathematics',l:'Integrate: <b>xⁿ → xⁿ⁺¹/(n + 1)</b>. For a definite integral, substitute the top limit, subtract the bottom limit. ∫₁³ 2x dx = [x²]₁³ = 9 − 1 = 8.',
 g:L=>{const a=R(0,3)*3,b=R(-4,4)*2,c=R(-5,5),p=R(-2,1),q=p+R(1,3);const F=x=>a*x**3/3+b*x*x/2+c*x,v=F(q)-F(p);
  return N(`Evaluate ∫<sub>${sg(p)}</sub><sup>${q}</sup> (${ex([[a,'x²'],[b,'x'],[c,'']])}) dx.`,rnd(v,6),'Integrate each term, then substitute the limits (top − bottom).',`Integral = [${ex([[a/3,'x³'],[b/2,'x²'],[c,'x']])}]<br>= ${+F(q).toFixed(3)} − (${+F(p).toFixed(3)}) = <b>${+v.toFixed(3)}</b>`,{tol:0.0051})}},
{id:'12-stat',n:'Stationary points',i:'⛰️',s:'Pure Mathematics',l:'At a stationary point the gradient is zero: solve <b>dy/dx = 0</b>. For y = ax² + bx + c the turning point is at x = −b/2a. If a > 0 it is a minimum; if a < 0, a maximum.',
 g:L=>{const a=R(1,4)*P([1,-1]),x0=R(-5,5),c=R(-10,10),b=-2*a*x0,y0=a*x0*x0+b*x0+c;const askY=L>1&&R(0,1);
  return N(`y = ${ex([[a,'x²'],[b,'x'],[c,'']])}. Find the ${askY?'<b>y</b>':'<b>x</b>'}-coordinate of the stationary point.`,askY?y0:x0,'Differentiate and set dy/dx = 0.',`dy/dx = ${ex([[2*a,'x'],[b,'']])} = 0 → x = ${sg(x0)}.${askY?` y = ${sg(y0)}.`:''} It is a ${a>0?'minimum':'maximum'}. Answer: <b>${sg(askY?y0:x0)}</b>`)}},
{id:'12-gp',n:'Geometric progressions',i:'🌀',s:'Pure Mathematics',l:'Each term is multiplied by the <b>common ratio r</b>. nth term: <b>arⁿ⁻¹</b>. Sum to infinity (only when |r| < 1): <b>S∞ = a / (1 − r)</b>.',
 g:L=>{if(R(0,1)){const a=R(1,5),r=P([2,3,-2]),n=R(4,8);return N(`A geometric sequence has first term ${a} and common ratio ${sg(r)}. Find the ${n}th term.`,a*r**(n-1),'arⁿ⁻¹.',`${a} × ${br(r)}<sup>${n-1}</sup> = <b>${fmt(a*r**(n-1))}</b>`)}
  const [rn,rd]=P([[1,2],[1,3],[1,4],[2,3],[-1,2],[3,4]]),a=rd*R(2,10),S=a/(1-rn/rd);return N(`Find the sum to infinity: first term ${a}, common ratio ${rn<0?'−':''}${FR(Math.abs(rn),rd)}.${Number.isInteger(S)?'':NOTEF}`,S,'S∞ = a / (1 − r).',`${a} ÷ (1 − ${frs(rn,rd)}) = ${a} ÷ ${frs(rd-rn,rd)} = <b>${frs(a*rd,rd-rn)}</b>`,{disp:frs(a*rd,rd-rn),tol:0.0051})}},
{id:'12-bin',n:'Binomial expansion',i:'🔺',s:'Pure Mathematics',l:'(a + bx)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ (bx)ʳ. The coefficient of xʳ is <b>ⁿCᵣ × aⁿ⁻ʳ × bʳ</b>. Use Pascal\'s triangle or nCr on your calculator.',
 g:L=>{const n=R(3,[5,6,8][L-1]),a=R(1,3)*P([1,1,-1]),b=R(1,3)*P([1,-1]),r=R(1,n-1),v=nCr(n,r)*a**(n-r)*b**r;
  return N(`Find the coefficient of ${r===1?'x':sup('x',r)} in the expansion of (${ex([[a,''],[b,'x']])})<sup>${n}</sup>.`,v,`Coefficient = ${n}C${r} × ${br(a)}<sup>${n-r}</sup> × ${br(b)}<sup>${r}</sup>.`,`${n}C${r} = ${nCr(n,r)}. ${nCr(n,r)} × ${br(a)}<sup>${n-r}</sup> × ${br(b)}<sup>${r}</sup> = <b>${fmt(v)}</b>`)}},
{id:'12-log',n:'Logarithms & exponentials',i:'📚',s:'Pure Mathematics',l:'<b>log_b(x) = y means bʸ = x</b>. Laws: log a + log b = log ab; log a − log b = log(a/b); n log a = log aⁿ. Solve bˣ = N with x = log N / log b.',
 g:L=>{const k=R(0,L===1?0:2);if(k===0){const b=P([2,3,5,10]),e=R(-2,b===2?7:4);const x=b**e;return N(`Find log<sub>${b}</sub>(${e<0?`1/${b**-e}`:fmt(x)}).`,e,`What power of ${b} gives ${e<0?`1/${b**-e}`:x}?`,`${b}<sup>${e}</sup> = ${e<0?`1/${b**-e}`:x}, so the answer is <b>${sg(e)}</b>`)}
  if(k===1){const b=P([2,3,5,7]),Nn=R(10,200),x=Math.log(Nn)/Math.log(b);return N(`Solve ${b}<sup>x</sup> = ${Nn}.${NOTE2}`,rnd(x,2),'Take logs of both sides: x = log N ÷ log b.',`x = log ${Nn} ÷ log ${b} = <b>${x.toFixed(2)}</b>`,DP2)}
  const p=R(2,9),q=R(2,9);return N(`log 2 + log ${p} + log ${q} = log ?`,2*p*q,'log a + log b = log(ab).',`2 × ${p} × ${q} = <b>${2*p*q}</b>`)}},
{id:'12-coord',n:'Coordinate geometry',i:'📍',s:'Pure Mathematics',l:'For A(x₁, y₁) and B(x₂, y₂): <b>gradient</b> = (y₂ − y₁)/(x₂ − x₁); <b>midpoint</b> = ((x₁+x₂)/2, (y₁+y₂)/2); <b>length</b> = √((Δx)² + (Δy)²). Perpendicular gradients multiply to −1.',
 g:L=>{let x1=R(-6,6),y1=R(-6,6),x2,y2;do{x2=R(-6,8);y2=R(-6,8)}while(x2===x1||y2===y1);const k=R(0,3),A=`A(${sg(x1)}, ${sg(y1)}) and B(${sg(x2)}, ${sg(y2)})`;
  if(k===0)return N(`Find the gradient of AB, where ${A}.${NOTEF}`,(y2-y1)/(x2-x1),'(y₂ − y₁) ÷ (x₂ − x₁).',`${sg(y2-y1)} ÷ ${sg(x2-x1)} = <b>${frs(y2-y1,x2-x1)}</b>`,{disp:frs(y2-y1,x2-x1)});
  if(k===1)return N(`Find the gradient of a line <b>perpendicular</b> to AB, where ${A}.${NOTEF}`,-(x2-x1)/(y2-y1),'Find the gradient of AB, then take the negative reciprocal.',`m(AB) = ${frs(y2-y1,x2-x1)}, so perpendicular m = <b>${frs(-(x2-x1),y2-y1)}</b>`,{disp:frs(-(x2-x1),y2-y1)});
  if(k===2)return N(`Find the x-coordinate of the midpoint of AB, where ${A}.`,(x1+x2)/2,'Average the x-coordinates.',`(${sg(x1)} + ${br(x2)}) ÷ 2 = <b>${sg((x1+x2)/2)}</b>`);
  const d=Math.hypot(x2-x1,y2-y1);return N(`Find the length of AB, where ${A}.${NOTE2}`,rnd(d,2),'√((x₂ − x₁)² + (y₂ − y₁)²).',`√(${(x2-x1)**2} + ${(y2-y1)**2}) = √${(x2-x1)**2+(y2-y1)**2} = <b>${d.toFixed(2)}</b>`,DP2)}},
{id:'12-rad',n:'Radians: arcs & sectors',i:'◔',s:'Pure Mathematics',l:'π radians = 180°. With θ in <b>radians</b>: arc length <b>s = rθ</b>, sector area <b>A = ½r²θ</b>. To convert degrees to radians multiply by π/180.',
 g:L=>{const k=R(0,2),r=R(2,12),t=R(3,25)/10;if(k===0)return N(`Find the arc length of a sector with radius ${r} cm and angle ${t} radians (cm).`,rnd(r*t,4),'s = rθ.',`${r} × ${t} = <b>${+(r*t).toFixed(2)} cm</b>`,{tol:0.0051});
  if(k===1)return N(`Find the area of a sector with radius ${r} cm and angle ${t} radians (cm²).`,rnd(0.5*r*r*t,4),'A = ½r²θ.',`½ × ${r}² × ${t} = <b>${+(0.5*r*r*t).toFixed(2)} cm²</b>`,{tol:0.0051});
  const d=P([30,45,60,90,120,135,150,210,270]),v=d*Math.PI/180;return N(`Convert ${d}° to radians.${NOTE3}`,rnd(v,3),'Multiply by π/180.',`${d} × π/180 = ${frs(d,180)}π = <b>${v.toFixed(3)}</b>`,DP3)}},
{id:'12-binom',n:'Binomial distribution & counting',i:'🎰',s:'Probability & Statistics',l:'<b>ⁿCᵣ</b> counts ways to choose r from n. If X ~ B(n, p): <b>P(X = r) = ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ</b>. For example, the chance of exactly 2 sixes in 5 dice rolls.',
 g:L=>{if(L===1||R(0,1)){const n=R(4,10),r=R(2,n-1);return N(`How many ways can ${r} students be chosen from ${n}? (${n}C${r})`,nCr(n,r),'nCr = n! / (r!(n − r)!).',`${n}C${r} = <b>${nCr(n,r)}</b>`)}
  const n=R(4,10),p=P([0.1,0.2,0.25,0.3,0.4,0.5,0.6]),r=R(0,n),v=nCr(n,r)*p**r*(1-p)**(n-r);return N(`X ~ B(${n}, ${p}). Find P(X = ${r}).${NOTE3}`,rnd(v,3),'ⁿCᵣ × pʳ × (1 − p)ⁿ⁻ʳ.',`${n}C${r} × ${p}<sup>${r}</sup> × ${+(1-p).toFixed(2)}<sup>${n-r}</sup> = ${nCr(n,r)} × … = <b>${v.toFixed(3)}</b>`,DP3)}},
]},
};
if(typeof module!=='undefined')module.exports={CURRICULUM};
