/* Hisab lessons — Dana the owl explains each topic with pictures before any questions.
   Each slide: {say: what Dana says (read aloud), show: picture HTML}.
   Class 1–4 are written by hand; other classes are built from the topic's lesson text. */

/* ---------- picture helpers ---------- */
function nl(a,b,hl={},note=''){let h='<div class="nl">';for(let i=a;i<=b;i++)h+=`<span class="${hl[i]||''}">${i}</span>`;return h+`</div>${note?`<div class="cap">${note}</div>`:''}`}
function cnt(e,n){let h='<div class="objs num">';for(let i=1;i<=n;i++){h+=`<span class="c" data-n="${i}">${e}</span>`;if(i%5===0&&i<n)h+='<i></i>'}return h+'</div>'}
function grp(e,g,n,lab=true){let h='<div class="grps">';for(let i=0;i<g;i++)h+=`<div class="grp">${objs(e,n)}${lab?`<small>${n}</small>`:''}</div>`;return h+'</div>'}
function blocks(t,o){let h='<div class="b10">';for(let i=0;i<t;i++)h+='<i class="ten">'+'<b></b>'.repeat(10)+'</i>';h+='<span class="ones">';for(let i=0;i<o;i++)h+='<b></b>';return h+`</span></div><div class="cap">${t} ten${t===1?'':'s'} and ${o} one${o===1?'':'s'} = <b>${t*10+o}</b></div>`}
function pie(n,d,col='#ff9f1c'){if(d===1)return `<svg viewBox="0 0 100 100" class="pic"><circle cx="50" cy="50" r="44" fill="${n?col:'#fff'}" stroke="#334" stroke-width="2.5"/></svg>`;let h='';for(let i=0;i<d;i++){const a0=2*Math.PI*i/d-Math.PI/2,a1=2*Math.PI*(i+1)/d-Math.PI/2,x0=50+44*Math.cos(a0),y0=50+44*Math.sin(a0),x1=50+44*Math.cos(a1),y1=50+44*Math.sin(a1);h+=`<path d="M50,50 L${x0.toFixed(1)},${y0.toFixed(1)} A44,44 0 ${d<2?1:0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${i<n?col:'#fff'}" stroke="#334" stroke-width="2.5"/>`}return `<svg viewBox="0 0 100 100" class="pic">${h}</svg>`}
function cols(a,b,op){const r=op==='+'?a+b:a-b,w=Math.max(String(a).length,String(b).length,String(r).length),pad=x=>String(x).padStart(w,' ').split('').map(c=>`<td>${c===' '?'':c}</td>`).join('');
 const heads=['H','T','O'].slice(3-w).map(x=>`<th>${x}</th>`).join('');return `<table class="colm"><tr><th></th>${heads}</tr><tr><td></td>${pad(a)}</tr><tr><td>${op==='+'?'+':'−'}</td>${pad(b)}</tr><tr class="ans"><td></td>${pad(r)}</tr></table>`}
function shapes(list){return '<div class="shapes">'+list.map(([s,c])=>`<div>${shape(s,c)}<small>${cap(s)}</small></div>`).join('')+'</div>'}
function row(...parts){return `<div class="eq">${parts.join('')}</div>`}
const big=t=>`<div class="bigt">${t}</div>`;

const LESSONS={
/* ===== Class 1 ===== */
'1-count':[
 {say:'Hello! I am Dana the owl. Let us learn to <b>count</b>. Counting tells us <b>how many</b> things there are.',show:objs('🍎',3)},
 {say:'Touch each apple <b>once</b> and say one number for it: one, two, three. The <b>last</b> number you say is the answer. There are <b>3</b> apples!',show:cnt('🍎',3)},
 {say:'Lots of things? Count in <b>fives</b>! Each row has 5. Say 5, 10, then keep counting: 11, 12. There are <b>12</b> stars.',show:cnt('⭐',12)},
 {say:'Your turn to try: <b>tap each fish</b> to count it. Every fish you tap gets a number!',show:objs('🐟',7)}],
'1-order':[
 {say:'Numbers stand in a line, like children waiting in a queue. Each one is <b>one more</b> than the number before it.',show:nl(0,10)},
 {say:'The number <b>after</b> 5 is one more: <b>6</b>. The number <b>before</b> 5 is one less: <b>4</b>.',show:nl(0,10,{4:'lo',5:'hl',6:'hi'},'4 is before 5 · 6 is after 5')},
 {say:'Which number is <b>between</b> 7 and 9? It is the one in the middle: <b>8</b>.',show:nl(5,12,{7:'lo',8:'hl',9:'lo'})}],
'1-add':[
 {say:'<b>Adding</b> means putting things together. Here are 2 red balloons and 3 blue balloons.',show:row(objs('🎈',2),'<b>+</b>',objs('🔵',3))},
 {say:'Put them together and count them all: there are <b>5</b> balloons. We write <b>2 + 3 = 5</b>.',show:cnt('🎈',5)+big('2 + 3 = 5')},
 {say:'A clever trick: keep the <b>bigger</b> number in your head, then <b>count on</b>. For 6 + 2, say six… then seven, eight! So 6 + 2 = <b>8</b>.',show:nl(0,10,{6:'hl',7:'hi',8:'hi'},'Start at 6, hop 2 → 8')}],
'1-sub':[
 {say:'<b>Taking away</b> means some things go away. You have 5 cookies and you eat 2 of them.',show:objs('🍪',5,2)},
 {say:'Count the cookies that are left: <b>3</b>. We write <b>5 − 2 = 3</b>. The − sign means take away.',show:objs('🍪',5,2)+big('5 − 2 = 3')},
 {say:'Another trick: <b>count back</b>. For 9 − 3, start at nine and go back three: eight, seven, six. The answer is <b>6</b>.',show:nl(0,10,{9:'hl',8:'lo',7:'lo',6:'hi'},'Start at 9, hop back 3 → 6')}],
'1-compare':[
 {say:'Which group has <b>more</b>: 3 cars or 6 cars?',show:objs('🚗',3)+objs('🚗',6)},
 {say:'6 cars is more than 3 cars. So <b>6 is bigger</b> than 3, and <b>3 is smaller</b> than 6.',show:big('6 is bigger · 3 is smaller')},
 {say:'On the number line, bigger numbers are <b>further along</b>. 9 is further along than 4, so 9 is bigger.',show:nl(0,10,{4:'lo',9:'hi'})}],
'1-shapes':[
 {say:'Shapes are everywhere! A <b>circle</b> is round, like a roti. It has no corners. A <b>triangle</b> has 3 straight sides and 3 corners, like a slice of pizza.',show:shapes([['circle','#ffd166'],['triangle','#ff6b6b']])},
 {say:'A <b>square</b> has 4 sides that are all the same length. A <b>rectangle</b> has 4 sides too: 2 long and 2 short, like a door.',show:shapes([['square','#4ea8de'],['rectangle','#06d6a0']])},
 {say:'Count the sides to know a shape: a <b>pentagon</b> has 5 sides and a <b>hexagon</b> has 6 sides, like a honeycomb cell.',show:shapes([['pentagon','#b388eb'],['hexagon','#f4a261']])}],
'1-half':[
 {say:'<b>Half</b> means 2 <b>equal</b> parts. If you share a roti fairly with a friend, you each get half.',show:pie(1,2)},
 {say:'Share 6 sweets fairly between 2 friends. Give one each, again and again. Each friend gets <b>3</b>. Half of 6 is 3.',show:grp('🍬',2,3)},
 {say:'Doubles help with halves! 3 + 3 = 6, so half of 6 is 3. 5 + 5 = 10, so half of 10 is <b>5</b>.',show:big('5 + 5 = 10 → half of 10 is 5')}],
'1-time':[
 {say:'A clock has two hands. The <b>short</b> hand shows the <b>hour</b>. The <b>long</b> hand shows the <b>minutes</b>.',show:clock(3,0)},
 {say:'When the long hand points straight up to <b>12</b>, we say <b>o\'clock</b>. The short hand points to 3, so it is <b>3 o\'clock</b>.',show:clock(3,0)+big("3 o'clock")},
 {say:'When the long hand points down to <b>6</b>, it has gone half way round. That is <b>half past</b>. This clock shows <b>half past 3</b>.',show:clock(3,30)+big('half past 3')}],
'1-pattern':[
 {say:'A <b>pattern</b> repeats the same way again and again. Apple, banana, apple, banana… what comes next? A <b>banana</b>!',show:big('🍎 🍌 🍎 🍌 🍎 <u>?</u>')},
 {say:'Numbers make patterns too. 2, 4, 6, 8 jumps up by <b>2</b> each time, so the next number is <b>10</b>.',show:nl(0,10,{2:'hi',4:'hi',6:'hi',8:'hi',10:'hl'},'+2 each time')},
 {say:'Look at how much it changes each time, then do the same again. 5, 10, 15, … goes up by 5, so next is <b>20</b>.',show:big('5, 10, 15, <u>20</u>')}],
/* ===== Class 2 ===== */
'2-pv':[
 {say:'Ten loose sweets fit into <b>one packet</b>. We call a packet of 10 a <b>ten</b>, and a loose sweet a <b>one</b>.',show:blocks(1,0)},
 {say:'Here are 3 tens and 4 ones. 3 tens is 30, and 4 more makes <b>34</b>. In 34, the <b>3</b> means 3 tens and the <b>4</b> means 4 ones.',show:blocks(3,4)},
 {say:'So 52 is 5 tens and 2 ones. We can write it as <b>50 + 2</b>.',show:blocks(5,2)}],
'2-add':[
 {say:'To add 23 + 14, add the <b>tens</b> first, then the <b>ones</b>.',show:blocks(2,3)+blocks(1,4)},
 {say:'Tens: 20 + 10 = 30. Ones: 3 + 4 = 7. Put them together: 30 + 7 = <b>37</b>.',show:big('23 + 14 = 37')},
 {say:'If the ones make 10 or more, swap 10 ones for 1 ten. 28 + 5: 8 + 5 = 13 ones, that is 1 ten and 3 ones. So 28 + 5 = <b>33</b>.',show:big('28 + 5 = 33')}],
'2-sub':[
 {say:'To work out 57 − 23, take away the <b>tens</b> first, then the <b>ones</b>.',show:blocks(5,7)},
 {say:'57 take away 2 tens is 37. Then take away 3 ones: 37 − 3 = <b>34</b>.',show:blocks(3,4)+big('57 − 23 = 34')},
 {say:'Check by adding back: 34 + 23 = 57. It matches, so we are right!',show:big('34 + 23 = 57 ✓')}],
'2-tab':[
 {say:'<b>Times</b> means groups of the same size. 3 × 5 means <b>3 groups of 5</b>.',show:grp('🍓',3,5)},
 {say:'Count in fives: 5, 10, 15. So 3 × 5 = <b>15</b>.',show:big('5, 10, 15 → 3 × 5 = 15')},
 {say:'Twos are like pairs of socks: 2, 4, 6, 8. Tens are like fingers on hands: 10, 20, 30. Count in steps to find the answer!',show:grp('🧦',4,2)}],
'2-share':[
 {say:'<b>Sharing</b> means everyone gets the <b>same</b>. 12 sweets are shared by 3 children.',show:objs('🍬',12)},
 {say:'Give one sweet to each child, again and again, until none are left. Each child gets <b>4</b>. We write <b>12 ÷ 3 = 4</b>.',show:grp('🍬',3,4)},
 {say:'Times tables help: 4 × 3 = 12, so 12 ÷ 3 = 4. Sharing undoes times!',show:big('4 × 3 = 12 → 12 ÷ 3 = 4')}],
'2-frac':[
 {say:'Cut a pizza into 2 equal parts: each part is <b>one half</b>, written ½.',show:pie(1,2)},
 {say:'Cut it into 4 equal parts: each part is <b>one quarter</b>, written ¼. Two quarters make a half!',show:pie(1,4)},
 {say:'A quarter of 8 sweets: share them into 4 equal groups. Each group has <b>2</b>. So ¼ of 8 = 2.',show:grp('🍬',4,2)}],
'2-time':[
 {say:'The long hand at <b>3</b> means a quarter of the way round: <b>quarter past</b>. This is quarter past 2.',show:clock(2,15)+big('quarter past 2')},
 {say:'At <b>6</b> it is half way round: <b>half past</b>.',show:clock(2,30)+big('half past 2')},
 {say:'At <b>9</b> there is only a quarter left until the next hour: <b>quarter to</b>. This is quarter to 3.',show:clock(2,45)+big('quarter to 3')}],
'2-oddeven':[
 {say:'<b>Even</b> numbers can make pairs with nobody left out. 6 children make 3 pairs.',show:grp('🧒',3,2,false)},
 {say:'<b>Odd</b> numbers always leave one alone. 7 children make 3 pairs and one is left over.',show:grp('🧒',3,2,false)+objs('🧒',1)},
 {say:'Easy check: look at the <b>last digit</b>. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.',show:big('24 even · 37 odd')}],
/* ===== Class 3 ===== */
'3-pv':[
 {say:'Big numbers have three places: <b>hundreds</b>, <b>tens</b> and <b>ones</b>. Ten tens make one hundred.',show:big('100 = 10 tens')},
 {say:'In <b>472</b>: the 4 means 4 hundreds (400), the 7 means 7 tens (70), the 2 means 2 ones.',show:`<table class="colm"><tr><th>H</th><th>T</th><th>O</th></tr><tr><td>4</td><td>7</td><td>2</td></tr></table>`+big('400 + 70 + 2 = 472')},
 {say:'The place tells you the value. In 274, the 7 is now worth <b>70</b>, not 700!',show:big('274 → 7 is worth 70')}],
'3-addsub':[
 {say:'For big numbers, write them in <b>columns</b>: ones under ones, tens under tens, hundreds under hundreds.',show:cols(346,128,'+')},
 {say:'Start with the <b>ones</b>: 6 + 8 = 14. Write 4 and <b>carry 1 ten</b>. Tens: 4 + 2 + 1 = 7. Hundreds: 3 + 1 = 4. Answer <b>474</b>.',show:big('346 + 128 = 474')},
 {say:'Subtracting: if the top digit is too small, <b>exchange</b> 1 ten for 10 ones. 52 − 17: 2 − 7 is too small, so make it 12 − 7 = 5, and 4 − 1 = 3. Answer <b>35</b>.',show:cols(52,17,'−')}],
'3-tab':[
 {say:'Times tables are friends. The <b>4 times table</b> is double the 2s. 2 × 6 = 12, so 4 × 6 = <b>24</b>.',show:grp('⭐',6,4,false)},
 {say:'The <b>8 times table</b> is double the 4s. 4 × 7 = 28, so 8 × 7 = <b>56</b>.',show:big('4 × 7 = 28 → 8 × 7 = 56')},
 {say:'The <b>6 times table</b> is double the 3s. 3 × 5 = 15, so 6 × 5 = <b>30</b>.',show:big('3 × 5 = 15 → 6 × 5 = 30')}],
'3-round':[
 {say:'<b>Rounding</b> finds the nearest easy number. Is 46 nearer to 40 or to 50?',show:nl(40,50,{46:'hl',50:'hi',40:'lo'})},
 {say:'46 is only 4 steps from 50, so 46 rounds to <b>50</b>. Rule: if the ones digit is <b>5 or more</b>, round up. Less than 5, round down.',show:big('46 → 50 · 43 → 40')},
 {say:'For the nearest hundred, look at the <b>tens</b> digit. 362 has 6 tens, so it rounds up to <b>400</b>.',show:big('362 → 400')}],
'3-fracamt':[
 {say:'To find <b>¼ of 12</b>, share 12 into <b>4 equal groups</b>.',show:grp('🍪',4,3)},
 {say:'Each group has 3, so ¼ of 12 = <b>3</b>. Just divide by the bottom number: 12 ÷ 4 = 3.',show:big('¼ of 12 = 12 ÷ 4 = 3')},
 {say:'For <b>¾ of 12</b>, take 3 of those groups: 3 × 3 = <b>9</b>.',show:big('¾ of 12 = 9')}],
'3-fracshape':[
 {say:'This bar is cut into <b>4 equal parts</b>. That is the bottom number of the fraction.',show:fbar(0,4)},
 {say:'3 parts are coloured, so the top number is 3. The fraction coloured is <b>3/4</b> (three quarters).',show:fbar(3,4)},
 {say:'Here 2 of 5 parts are coloured: <b>2/5</b>. Bottom = all the parts, top = coloured parts.',show:fbar(2,5)}],
'3-time':[
 {say:'For the long hand, each number on the clock means <b>5 minutes</b>. Count in fives from the 12: 5, 10, 15, 20…',show:clock(7,0)},
 {say:'The long hand points to 4: 5, 10, 15, 20 → <b>20 minutes</b>. The short hand is just past 7. The time is <b>7:20</b>.',show:clock(7,20)+big('7:20')},
 {say:'Here the long hand points to 9: that is <b>45 minutes</b>. The short hand is past 10. Time: <b>10:45</b>.',show:clock(10,45)+big('10:45')}],
'3-perim':[
 {say:'An ant walks all the way around the edge of a rectangle. The distance it walks is the <b>perimeter</b>.',show:rectSvg(6,3)},
 {say:'Add all four sides: 6 + 3 + 6 + 3 = <b>18 cm</b>.',show:big('6 + 3 + 6 + 3 = 18 cm')},
 {say:'Quick way: add one long and one short side, then double. (6 + 3) × 2 = <b>18 cm</b>.',show:big('(6 + 3) × 2 = 18')}],
/* ===== Class 4 ===== */
'4-x10':[
 {say:'Multiplying by <b>10</b> makes a number ten times bigger: every digit moves <b>one place to the left</b>.',show:big('34 × 10 = 340')},
 {say:'× 100 moves digits two places, × 1000 three places. Dividing moves them back to the <b>right</b>.',show:big('34 × 100 = 3400 · 3400 ÷ 100 = 34')}],
'4-mult':[
 {say:'To work out 34 × 6, <b>split</b> 34 into 30 and 4.',show:big('34 = 30 + 4')},
 {say:'30 × 6 = 180 and 4 × 6 = 24. Add them: 180 + 24 = <b>204</b>.',show:big('34 × 6 = 204')}],
'4-div':[
 {say:'17 sweets shared by 5 children: each gets 3, and <b>2 are left over</b>.',show:grp('🍬',5,3,false)+objs('🍬',2)},
 {say:'We write <b>17 ÷ 5 = 3 remainder 2</b>. The remainder is always smaller than the number you divide by.',show:big('17 ÷ 5 = 3 r 2')}],
'4-tabmix':[
 {say:'Know your tables up to <b>12 × 12</b>! Tricks: 9 × something is 10 × it, minus one lot. 9 × 7 = 70 − 7 = <b>63</b>.',show:big('9 × 7 = 70 − 7 = 63')},
 {say:'11 × something is 10 × it plus one lot: 11 × 6 = 60 + 6 = <b>66</b>. 12 × is 10 × plus 2 ×: 12 × 4 = 40 + 8 = <b>48</b>.',show:big('11 × 6 = 66 · 12 × 4 = 48')}],
'4-equiv':[
 {say:'These two bars show the same amount: <b>½</b> and <b>2/4</b> are equal. They are <b>equivalent fractions</b>.',show:fbar(1,2)+fbar(2,4)},
 {say:'Multiply the top and bottom by the <b>same</b> number: ½ = 2/4 = 3/6 = 5/10.',show:big('1/2 = 2/4 = 3/6')}],
'4-dec':[
 {say:'Cut 1 whole into 10 equal parts. Each part is one <b>tenth</b>, written <b>0.1</b>.',show:fbar(1,10)},
 {say:'7 tenths is written <b>0.7</b>. The first digit after the decimal point counts tenths.',show:fbar(7,10)+big('7/10 = 0.7')}],
'4-area':[
 {say:'<b>Area</b> is how much space is inside a shape. Count the squares: this rectangle has 5 squares in a row and 3 rows.',show:rectSvg(5,3,'cm',true)},
 {say:'5 × 3 = <b>15 squares</b>. So the area is 15 cm². For any rectangle: <b>area = length × width</b>.',show:big('5 × 3 = 15 cm²')}],
'4-angles':[
 {say:'An <b>angle</b> is the amount of turn between two lines. A <b>right angle</b> is a quarter turn, like the corner of a book.',show:angle(90)},
 {say:'Smaller than a right angle is <b>acute</b> (sharp, like a beak). Bigger than a right angle is <b>obtuse</b>.',show:angle(45)+angle(135)},
 {say:'A straight line is <b>180°</b>: two right angles put together.',show:angle(180)}],
'4-neg':[
 {say:'On a cold night in Kashmir, the temperature can go <b>below zero</b>. Numbers below zero are <b>negative</b>: −1, −2, −3…',show:`<div class="nl">${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(n=>`<span class="${n<0?'lo':n===0?'hl':''}">${sg(n)}</span>`).join('')}</div>`},
 {say:'It is 2 °C and the temperature <b>falls</b> by 5. Count down 5 steps from 2: 1, 0, −1, −2, −3. It is now <b>−3 °C</b>.',show:big('2 − 5 = −3')}],
};

/* Build the lesson slides for any topic */
function lessonSlides(t){
 if(LESSONS[t.id])return LESSONS[t.id];
 const parts=t.l.split(/(?<=[.!?])\s+(?=[A-Z<(])/);const slides=[];let cur='';
 for(const p of parts){if((cur+p).replace(/<[^>]+>/g,'').length>170&&cur){slides.push(cur);cur=p}else cur=cur?cur+' '+p:p}
 if(cur)slides.push(cur);
 const ex=t.g(1);return slides.map((s,i)=>({say:s,show:i===0?`<div class="look">${ex.q}</div>`:''}))}
