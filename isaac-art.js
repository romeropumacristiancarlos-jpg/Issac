/* Vector art shared across ISAAC views. */
const uiShapes={home:'<path fill="currentColor" d="M8 44 48 8 88 44 79 53 72 47V85H55V60H40V85H23V47L17 53Z"/>',menuBook:'<path fill="currentColor" d="M5 20Q26 8 45 24V85Q25 69 5 76ZM51 24Q72 8 91 20V76Q70 69 51 85Z"/>',lab:'<path fill="currentColor" d="M40 8H61V15H55V41L80 78Q86 90 72 90H24Q10 90 16 78L41 41V15H35V8Z"/><path fill="#20a494" d="M31 60H65L78 81H18Z"/>',scope:'<path fill="currentColor" d="M47 8 66 18 45 57 28 47ZM59 38Q88 62 61 80H82V91H12V80H43Q68 68 53 51ZM22 52 44 64 38 73 16 61Z"/>',bars:'<rect fill="currentColor" x="9" y="52" width="20" height="36" rx="7"/><rect fill="currentColor" x="38" y="30" width="20" height="58" rx="7"/><rect fill="currentColor" x="67" y="9" width="20" height="79" rx="7"/>',cup:'<path fill="currentColor" d="M24 9H72V18H91V35Q91 54 68 58 63 68 54 70V82H72V91H24V82H42V70Q33 68 28 58 5 54 5 35V18H24ZM24 27H14V35Q14 45 26 48ZM72 27 70 48Q82 45 82 35V27Z"/>',gear:'<path fill="currentColor" d="M38 5H58L62 18 72 22 84 16 94 34 84 43V53L94 62 84 80 72 74 62 78 58 91H38L34 78 24 74 12 80 2 62 12 53V43L2 34 12 16 24 22 34 18Z"/><circle cx="48" cy="48" r="18" fill="#29496d"/>',lock:'<rect x="22" y="42" width="52" height="43" rx="8" fill="currentColor"/><path d="M33 43V28a15 15 0 0 1 30 0v15" fill="none" stroke="currentColor" stroke-width="9"/><circle cx="48" cy="59" r="5" fill="#e3e9f0"/><rect x="45" y="59" width="6" height="12" fill="#e3e9f0"/>',play:'<path fill="currentColor" d="M32 17 80 48 32 79Z"/>'};function ui(k){return '<svg viewBox="0 0 96 96" aria-hidden="true">'+uiShapes[k]+'</svg>'}const shapes={plant:'<ellipse cx="48" cy="78" rx="36" ry="12" fill="#e5a02d"/><rect x="44" y="34" width="9" height="45" rx="4" fill="#258b45"/><path d="M48 49Q8 51 10 15Q45 12 48 49M50 39Q50 4 86 8Q90 40 50 39" fill="#55b83d"/>',calc:'<rect x="17" y="6" width="62" height="84" rx="12" fill="#2478c9"/><rect x="26" y="16" width="44" height="19" rx="5" fill="#a8e8ff"/>'+Array.from({length:9},(_,i)=>`<rect x="${26+i%3*15}" y="${44+Math.floor(i/3)*13}" width="11" height="9" rx="2" fill="${i===8?'#ffc425':'#fff'}"/>`).join(''),book:'<path d="M48 23Q26 6 7 18V75Q30 66 48 84Q67 66 89 75V18Q68 6 48 23" fill="#d32142"/><path d="M48 25Q28 12 13 22V67Q30 61 48 76Q65 61 83 67V22Q66 12 48 25" fill="#fff3db"/><rect x="63" y="16" width="9" height="29" fill="#d32142"/>',globe:'<circle cx="48" cy="42" r="36" fill="#309ce1"/><path d="M19 23L39 11 55 25 46 42 27 39 20 56 12 40ZM60 38L79 28 83 52 65 72 52 58Z" fill="#64bc52"/><rect x="43" y="76" width="10" height="10" fill="#19365e"/><rect x="27" y="85" width="42" height="7" rx="3" fill="#19365e"/>',palette:'<path d="M83 51Q94 8 49 8Q5 8 7 49Q8 89 48 88Q65 87 58 71Q53 60 69 61Q80 62 83 51" fill="#ffc425"/><circle cx="25" cy="37" r="9" fill="#d32142"/><circle cx="43" cy="23" r="8" fill="#2478c9"/><circle cx="65" cy="30" r="8" fill="#20a494"/><circle cx="25" cy="59" r="8" fill="#8659c8"/>',ball:'<circle cx="48" cy="48" r="40" fill="#fff"/><path d="M48 28L66 41 59 62 37 62 30 41ZM48 8L60 15 48 24 36 15ZM10 36L23 38 25 55 13 62ZM86 36L73 38 71 55 83 62ZM31 80L37 67 59 67 65 80 48 88Z" fill="#19365e"/>',flask:'<path d="M35 8H61V43L84 79Q88 90 75 90H21Q8 90 12 79L35 43Z" fill="#81d6e8"/><path d="M29 61H67L79 81H17Z" fill="#20a494"/><rect x="30" y="7" width="36" height="9" rx="4" fill="#2478c9"/><circle cx="44" cy="72" r="5" fill="#fff"/>',star:'<path d="M48 4L61 32 92 36 69 58 75 89 48 74 21 89 27 58 4 36 35 32Z" fill="#ffc425"/>',grace:'<circle cx="49" cy="39" r="35" fill="#583044"/><circle cx="20" cy="22" r="17" fill="#583044"/><path d="M13 96V79Q13 62 48 62Q83 62 83 79V96" fill="#fff"/><path d="M37 65H59L48 93Z" fill="#20a494"/><ellipse cx="48" cy="39" rx="25" ry="28" fill="#ffbd91"/><path d="M22 31Q18 3 50 9Q75 10 76 34Q55 29 48 18Q38 33 22 31" fill="#583044"/><ellipse cx="38" cy="41" rx="4" ry="6" fill="#19365e"/><ellipse cx="59" cy="41" rx="4" ry="6" fill="#19365e"/><path d="M40 52H57Q48 66 40 52" fill="#b72c49"/>'};function art(k){return `<svg viewBox="0 0 96 96" aria-hidden="true">${shapes[k]||shapes.plant}</svg>`}const coverColors=['#b5f1e2','#c8e8ff','#ffdfeb','#e1d8ff','#ffedb1','#b9f4e8'];

const unitArt=[['plant','heart','globe','tree','rabbit','house','planet','recycle'],['calc','numbers','geometry'],['book','letters','pencil'],['house','globe','flag'],['palette','brush'],['ball','medal']];
Object.assign(shapes,{heart:'<path fill="#ed4260" d="M48 86 9 47Q-3 20 20 12Q38 6 48 25Q61 5 79 12Q103 25 85 48Z"/><path fill="#fff" d="M15 47H34L41 31 51 62 59 47H81V53H63L50 77 40 46 37 53H15Z"/>',tree:'<rect x="41" y="48" width="14" height="42" rx="5" fill="#a96332"/><circle cx="29" cy="38" r="23" fill="#63c92c"/><circle cx="60" cy="29" r="26" fill="#38ae30"/><circle cx="68" cy="51" r="21" fill="#58c33a"/><circle cx="31" cy="30" r="6" fill="#ffcf26"/>',rabbit:'<ellipse cx="47" cy="68" rx="28" ry="22" fill="#bd875b"/><ellipse cx="68" cy="43" rx="22" ry="24" fill="#d6a475"/><ellipse cx="59" cy="15" rx="8" ry="19" transform="rotate(-15 59 15)" fill="#c28a60"/><ellipse cx="76" cy="15" rx="8" ry="19" transform="rotate(12 76 15)" fill="#d6a475"/><ellipse cx="76" cy="15" rx="4" ry="13" fill="#efb0a0"/><circle cx="78" cy="41" r="4" fill="#36251c"/><ellipse cx="85" cy="51" rx="7" ry="5" fill="#f6d4b0"/><circle cx="19" cy="65" r="11" fill="#f1d4b8"/><ellipse cx="56" cy="86" rx="20" ry="7" fill="#d6a475"/>',planet:'<circle cx="48" cy="48" r="34" fill="#6741b9"/><path d="M20 28Q49 41 77 23L81 34Q48 52 15 39Z" fill="#8860db"/><ellipse cx="48" cy="48" rx="49" ry="15" transform="rotate(-30 48 48)" fill="none" stroke="#ffca25" stroke-width="9"/><path d="M9 12h12v4H9zM77 78h12v4H77z" fill="#ffc425"/>',house:'<path fill="#ffcb56" d="M16 42H80V88H16Z"/><path fill="#e94e50" d="M3 43 48 5 93 43Z"/><rect x="38" y="56" width="20" height="32" rx="3" fill="#9b633e"/><rect x="22" y="50" width="13" height="16" rx="2" fill="#a4e5ff"/><rect x="63" y="50" width="12" height="16" rx="2" fill="#a4e5ff"/>',numbers:'<rect x="5" y="12" width="40" height="70" rx="10" fill="#268ed1"/><rect x="50" y="12" width="40" height="70" rx="10" fill="#ffc425"/><text x="25" y="63" text-anchor="middle" font-size="45" font-weight="900" fill="white">1</text><text x="70" y="63" text-anchor="middle" font-size="45" font-weight="900" fill="#19365e">2</text>',geometry:'<circle cx="28" cy="29" r="22" fill="#ffca25"/><rect x="49" y="10" width="40" height="40" rx="7" fill="#36a7e1"/><path d="M47 48 79 91H15Z" fill="#ef6388"/>',letters:'<text x="8" y="67" font-size="70" font-weight="900" fill="#d32142">A</text><text x="49" y="84" font-size="48" font-weight="900" fill="#2478c9">b</text>',pencil:'<g transform="rotate(35 48 48)"><rect x="36" y="7" width="24" height="66" rx="5" fill="#ffc425"/><rect x="36" y="7" width="24" height="16" rx="5" fill="#ef7d98"/><path d="M36 73H60L48 94Z" fill="#e8b88b"/><path d="M43 85H53L48 94Z" fill="#19365e"/></g>',brush:'<path d="M24 72 70 8Q79 0 84 10L42 80Z" fill="#91582e"/><path d="M24 65 42 80Q30 98 5 88 17 81 24 65" fill="#e94e50"/>',medal:'<path d="M20 5H42L55 48H35ZM54 5H76L61 48H41Z" fill="#2478c9"/><circle cx="48" cy="61" r="30" fill="#e9a91a"/><circle cx="48" cy="61" r="24" fill="#ffda52"/><path d="M48 42 54 55 69 57 58 67 61 81 48 74 35 81 38 67 27 57 42 55Z" fill="#fff0aa"/>',recycle:'<path d="M44 7 65 14 77 35 88 29 82 53 58 49 67 42 55 23 40 25ZM86 59 73 84 47 84 47 94 28 78 47 62 47 72H66L74 56ZM21 73 7 51 20 28 10 22 35 20 43 44 31 38 22 52 32 68Z" fill="#43b72b"/>',flag:'<rect x="15" y="7" width="8" height="84" rx="4" fill="#19365e"/><path d="M23 10H87V30H23Z" fill="#e63d45"/><path d="M23 30H87V50H23Z" fill="#ffcf25"/><path d="M23 50H87V70H23Z" fill="#42ad51"/>'});
/* ISAAC • illustrated in editable SVG. No bitmap assets. */
const illPath=(fill,d)=>'<path fill="'+fill+'" d="'+d+'"/>';
const illStroke=(stroke,w,d)=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>';
const illCircle=(fill,cx,cy,r)=>'<circle fill="'+fill+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>';
const illEllipse=(fill,cx,cy,rx,ry)=>'<ellipse fill="'+fill+'" cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"/>';
const illBox=(fill,x,y,w,h,r)=>'<rect fill="'+fill+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
const illGroup=(t,a)=>'<g transform="'+t+'">'+a+'</g>';
const illSvg=(cls,vb,a)=>'<svg class="'+cls+'" viewBox="'+vb+'" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+a+'</svg>';
const P=illPath,E=illEllipse,C=illCircle,R=illBox,S=illStroke,G=illGroup;
const logoArt=illSvg('brand-book','0 0 70 62',P('#ffc517','M4 17Q4 12 11 12L33 19L58 11Q65 9 66 16L67 47Q67 53 60 54L43 55Q37 66 27 57L10 54Q5 54 5 47Z')+P('#fff9e7','M9 9Q20 2 32 15L34 48Q20 40 11 44Z')+P('#fff','M35 15Q48 1 59 8L59 43Q48 40 37 49Z')+S('#ebdcb4',2,'M33 15L35 46'));
const botNew=illSvg('isaac-bot','0 0 215 210',
 S('#ffc51e',7,'M146 28l4-16m8 25l14-14m-7 29l17-5')
 +G('translate(4 2) rotate(-10 105 106)',S('#467392',6,'M106 55L107 27')+C('#ffc522',107,24,9)
 +P('#ecf3f6','M96 143c-15 5-19 20-20 45 0 7 9 10 26 10h32q13 0 12-12l-4-32c-2-8-12-11-22-11Z')
 +P('#c0d5e2','M103 146h24l-3 12h-20Z')
 +P('#f9fbff','M138 164q26-9 38-32l14 7q-9 29-43 44Z')
 +P('#1d4067','M174 138q-4-8 2-17 3-5 9 0 8-13 14-5 5 7-1 15-4 13-13 14Z')
 +P('#f9fbff','M86 158q-17-4-26 13-4 10 11 15l11 3 5-12-11-4q3-5 11-5Z')
 +E('#a6c2cf',121,173,12,13)+E('#76dcb3',123,172,7,9)
 +R('#ffbf1c',155,88,17,36,8)+R('#ffbf1c',30,91,19,42,9)
 +R('#fffdf7',40,55,124,91,40)+R('#e7eff4',46,63,112,72,32)
 +R('#10375a',51,68,103,63,30)
 +S('#43e2da',4.8,'M73 108q2-15 13-15 9 0 11 14m21-2q2-12 11-12 9 0 12 10m-39 7q5 7 11 0')
 +E('#22718c',72,113,6,2.8)+E('#22718c',139,110,6,2.8)));
const face=(skin,blush,hair,style)=>{
 const silhouettes=[
 'M143 68q-4-12 2-24-9-7-7-16 4-10 13-3 9 7 20-4 23-19 55-15 46 1 63 30 21 1 23 25 2 12-6 26l-19 10-4-28q-7-19-25-31-26 19-65 8-13 0-22 10l-3 22-17-2Z',
 'M144 76q-16-28 3-52 15-23 46-23 49-5 82 24 17 15 15 53l-22 10-5-35q-40 11-67-15-8 17-29 23l-5 25Z',
 'M148 81q-16-24-8-47 9-30 39-29 14-15 42-9 43 4 56 33 12 25-3 55l-21 7-6-43q-10 2-23 0-22-6-30-19-9 17-37 31l-4 27Z',
 'M147 73q-18-19-6-41 11-18 30-17 10-14 33-13 38-8 56 13 28 5 31 30l-4 31-19 12-6-28-14-18q-25 14-62 6l-22 18-3 16Z',
 'M151 80q-14-18-11-36 7-32 39-37 44-18 76 8 28 15 29 48l-18 18-10-28q-33 0-48-20-14 18-44 21l-4 29Z',
 'M149 81q-16-21-8-44 10-30 45-37 38-8 64 10 37 8 35 40l-13 29-15-5-3-28-23-6q-35 13-65 7l-2 30Z'
 ];
 const side=[null,P(hair,'M151 45q-31 26-25 48 5 21-9 41 31 10 54-12l16-60Z')+P(hair,'M261 48q34 22 30 47-2 20 13 33-33 13-54-6l-12-62Z'),C(hair,145,85,17)+C(hair,274,81,20)+C(hair,280,111,17)+C(hair,146,112,17),null,C(hair,271,93,21)+C(hair,279,122,15),P(hair,'M156 50q-31 0-35 29l-4 25q-3 17-16 25 24 13 49-5 17-12 25-47Z')][style]||'';
 return side+E(skin,155,87,16,16)+E(skin,273,88,16,17)+E(blush,273,90,7,9)+P(skin,'M156 53q4-29 30-34 41-13 67 13 13 14 14 44v19q0 35-46 41-40 3-59-23-10-18-6-60Z')
 +P(hair,silhouettes[style])
 +S(hair,4.7,'M177 67q7-8 16-4m30-1q10-7 17 1')
 +E('#fffaf3',188,83,13,16)+E('#fffaf3',232,80,14,17)
 +E('#231b21',190,85,7.2,10.3)+E('#231b21',232,82,7.5,11)+C('#fff',192,81,2.5)+C('#fff',234,78,2.6)
 +P(blush,'M206 87q-7 11-4 14 5 3 11-2Z')
 +E(blush,175,100,9,5)+E(blush,247,97,10,6)
 +P('#55251f','M195 106q19 5 34-3-2 21-16 23-14 1-18-20Z')
 +P('#ee6b66','M203 121q7-12 19-7-3 10-10 12-6 0-9-5Z');
};
const scenes=[
 ['#ffc91d','#199760','#ffc197','#ed936c','#5e301f'],
 ['#6152d5','#b5c9ff','#c58359','#aa6140','#352a38'],
 ['#ed657c','#ffebae','#f6b48d','#e18d70','#3c2344'],
 ['#30a763','#fff1b8','#a97152','#8b5238','#2c2530'],
 ['#ffc942','#ff714c','#e5a578','#cc775c','#52283c'],
 ['#1998cc','#fff4da','#9c6043','#7b4330','#272a41']
];
const flora=(a,b)=>P(a,'M0 126q18-13 32 9 18-20 36-4 6-23 42-16 21 5 21 25 20-13 37 5 17-9 26 15H0Z')+P(b,'M8 160q0-24 22-20-4-24 21-24 25 0 30 28 9-9 19 2 6-21 25-16 13 3 15 15 11-14 28-2 10-13 22-2 13-16 32-7 12 5 15 26Z')+P(a,'M265 160q-9-23 8-37 12-8 23-4 5-19 25-22 15-2 26 6 9-11 23-10v67Z');
const stars=(col)=>P(col,'M51 54l5-10 5 10 11 2-8 7 2 11-10-6-10 6 2-11-8-7Z M97 27l4-8 4 8 9 1-6 6 2 9-9-4-8 4 2-9-6-6Z M327 45l4-8 4 8 8 1-6 5 2 8-8-4-7 4 1-8-6-5Z');
const obj=[
 G('rotate(-11 126 104)',R('#15456b',121,107,13,54,6)+R('#3178ad',124,110,4,43,2)+C('#163d67',127,84,42)+C('#2c6caa',127,84,35)+C('#e7fcf4',127,84,28)+P('#67c92c','M109 102q-2-28 34-36 6 26-26 34Z')+S('#2b9e33',2.5,'M109 104q10-16 25-30')),
 G('rotate(-12 114 111)',R('#254487',80,74,68,83,11)+R('#347abb',84,75,60,75,9)+R('#8de7f5',92,84,43,17,3)+R('#d0e6ff',93,109,11,9,2)+R('#d0e6ff',108,109,11,9,2)+R('#ffca41',123,109,11,24,2)+R('#d0e6ff',93,123,11,9,2)+R('#d0e6ff',108,123,11,9,2)+R('#d0e6ff',93,137,11,7,2)+R('#d0e6ff',108,137,11,7,2)),
 P('#b64065','M74 103q37-20 68 9 27-25 62-14l3 57q-31-8-62 5-35-17-69-7Z')+P('#fff5e0','M80 99q33-12 60 12l2 44q-35-17-61-10Z M145 112q27-23 55-16l2 47q-28-7-58 11Z')+S('#dcc3a2',2,'M89 110q22-2 41 11m-40-2q22-1 40 11m-39 0q20-1 39 11m24-19q17-14 37-16m-38 24q17-13 37-15m-37 23q15-11 37-15')+P('#ef575d','M174 99l12-4 1 25-6-3-6 6Z'),
 G('rotate(12 114 110)',C('#1675ac',110,103,37)+C('#42b9e9',106,100,34)+P('#9ad947','M77 95q1-15 14-22l11 3 2 8-9 5 5 8-6 9-9-4Z M108 94l10-9 11 4 5 17-11 4-3 15-11 6-7-8 2-14-8-7Z M121 71q12 4 18 15l-12-3Z')+S('#f89d37',4,'M85 142q22 11 44-3 23-16 20-41m-36 49v8m-16 1h33')),
 G('rotate(-18 118 113)',P('#f4ab35','M80 109q9-24 41-28 24-3 39 14 12 14-5 21-14 5-5 15 11 15-13 20-25 8-50-9-16-11-7-33Z')+P('#ffce50','M83 105q11-21 36-24 25-4 38 13 6 8-5 12-22 8-10 24 7 9-10 14-20 8-44-8-14-11-5-31Z')+E('#fff1d5',151,101,5,4)+C('#fa5463',105,98,7)+C('#27a7e0',92,112,7)+C('#52bb54',104,129,7)+C('#8756d0',121,133,7)+S('#895233',7,'M120 112l37-34')+P('#47334e','M150 87q4-15 19-17-2 12-14 19Z')),
 C('#f8fbf9',115,112,42)+P('#bddbe0','M77 117q11 25 45 25 24 0 34-18-9 30-39 31-32 1-40-38Z')+P('#24455e','M109 96l16 4 5 16-13 12-16-6-3-16Z M100 74l12-3 10 5-6 9-14 1-9-6Z M145 85l10 12 2 11-11 2-8-12Z M74 106l8-9 6 8-2 15-9 7-4-11Z M113 141l17-5 13 5-10 10-14 4Z')+S('#71949e',1.5,'M115 85l-6 11m-21 9l10 1m32 10l15-6m-28 18l-4 13m-12-19l-15-2')
];
function cover(i){
 const [shirt,trim,skin,blush,hair]=scenes[i];
 const env=[
 flora('#28bb8b','#69ce35')+S('#ffcc25',6,'M60 50l-8-5m17-5l-8-10m23 4l-4-13')+P('#e1fff6','M10 23q50-24 89-14-22 14-48 34Z'),
 stars('#ffbd43')+P('#bdcafa','M4 160q28-45 91-23 36 12 80-6 80-33 195 13v16Z')+S('#796ada',3.5,'M44 103h13m-6-6v12m258-20h15m-15 8h15'),
 stars('#ffbf5e')+P('#f3a2be','M0 160q56-39 128-18 48 9 103-2 75-21 139-9v29Z')+P('#f892ad','M31 132q-8-17-26-17 4 15 26 17m-7 5q-9-4-19 3 12 8 19-3Z'),
 P('#b9a9eb','M0 160v-26l40-31 33 23 29-14 58 27 51-18 34 19 53-42 72 37v25Z')+C('#ffcc6c',64,52,24)+P('#ffecad','M22 75q18-14 36-7-12 11-36 7m46-3q19-9 32 1-18 6-32-1Z'),
 stars('#f28f4d')+P('#fbc982','M0 160q39-30 89-29 39 0 81 13 47 14 106-8 54-20 94 5v19Z')+E('#e87b88',43,111,6,5)+E('#70bc9a',58,94,4,6)+C('#8982d3',88,53,6),
 P('#b4eaca','M0 160q39-40 104-24 32 6 87 1 77-22 179-4v27Z')+S('#51baaa',5,'M36 85l33 1m-29 14h18m233-41 24-12m-12 22 29-6')+stars('#ffbc38')
 ][i];
 const torso=P(shirt,'M152 160q2-18 18-28 16-7 34-9h32q40 5 54 37Z')+P(trim,'M190 128q8 10 23 10t26-11l11 4q-11 18-37 19-24 0-35-18Z');
 const neck=P(skin,'M200 115l-2 14q12 13 29 1l-1-17Z');
 const details=[
 P(trim,'M179 138l7 14-4 8h-9l-1-8-3-7Z M238 139l4 21h10l-4-25Z')+P('#126b6a','M186 155h41v5h-41Z'),
 S(trim,3.5,'M246 152h12m-6-6v12'),
 P('#bb355a','M255 145l9 15h-14Z')+P(trim,'M235 149l5-4 4 4-3 5Z'),
 S(trim,4,'M243 150h21m-20 7h18'),
 P('#f1873b','M228 150l20 1-3 9h-18Z'),
 S(trim,4,'M236 150l6 7 9-9')
 ][i];
 const poses=[
 'translate(38 6) scale(.96)','translate(28 14) rotate(5 200 110) scale(.94)','translate(96 14) scale(.85)','translate(57 12) rotate(-4 200 110) scale(.94)','translate(74 11) rotate(3 200 100) scale(.94)','translate(63 14) rotate(-9 200 110) scale(.94)'
 ];
 const accessory=[
 P(skin,'M127 132q-6-11 0-12 4 0 6 6 2-10 6-6 2 3 0 8 6-2 8 3 4 10-7 13-9 3-13-12Z')+S(blush,2,'M130 131l8 3m-6 4 8 1'),
 P(skin,'M106 135q-7-8-11-3-3 4 1 9 4 9 13 7 6-1 7-6 0-8-5-8Z'),
 E(skin,199,145,12,9)+E(skin,86,148,11,8),
 E(skin,141,145,12,7),
 P(skin,'M133 114q12-4 14 4 2 6-8 10-9 2-11-3-3-6 5-11Z'),
 E(skin,147,129,11,9)+E(skin,92,144,10,7)
 ][i];
 const extra=[
 '',S('#301e54',3.5,'M180 83q-2 14 13 15 13 3 16-11 2-10-12-11-14-1-17 7Zm32 2q-1-10 14-11 14-1 15 8 2 13-13 15-14 1-16-12Zm-3 1h3'),
 S('#ffd85e',5,'M155 51q21-31 47-31 25 0 48 21'),
 P('#ffe06c','M155 54q17-41 61-41 30 0 50 30l7 11q-61-18-118 0Z')+P('#f2bd36','M156 53q53-21 103-6l23 10q-10 8-43 4-41-8-83-8Z'),
 P('#ef687c','M242 28q14-14 23-10 5 7-2 23-2 8-8 3l-11-5q-11 8-19 2-4-6 0-20 4-4 17 7Z'),
 P('#169fba','M144 54q5-32 46-40 39-7 75 26l-16 8q-50-16-105 6Z')+P('#27bad0','M159 49q56-20 98-7 18 5 16 11-3 8-29 7-27-4-40-10Z')
 ][i];
 return illSvg('kid cover-illustration','0 0 370 160',env+G(poses[i],torso+neck+face(skin,blush,hair,i)+details+extra)+obj[i]+accessory).replace('<svg ','<svg preserveAspectRatio="xMaxYMax meet" ');
}
const sproutSVG=P('#f4a92e','M10 77q35-32 71-3 15 11 9 16H8q-7-2 2-13Z')+P('#d47b19','M6 87h85q2 5-5 6H10q-5 0-4-6Z')+P('#62c82e','M49 62Q10 57 12 19q25-4 42 28 9-30 43-34-2 40-39 48Z')+P('#3baa29','M21 25q17 11 29 29 5-17 29-32-10 21-26 39-1 12-1 17h-6q1-14 0-19Q30 44 21 25Z')+C('#d78528',23,82,3)+C('#d78528',68,79,3);
const rabbitSVG=P('#bd8254','M34 29Q15 7 27 3q12-5 20 24 4-15 13-19 13-4 8 11l-7 16q21 3 20 18-1 12-14 13l-1 22 8 5q0 5-8 4H28Q11 96 11 82q0-22 24-32-7-7-1-21Z')+E('#deb184',34,75,20,20)+E('#e6bd98',55,44,17,20)+E('#f5dab5',65,56,12,8)+E('#674030',60,42,3,5)+C('#80563e',72,51,3)+E('#edaa8c',35,18,3,9)+E('#edaa8c',61,19,3,8)+E('#ecc39f',15,72,8,8)+P('#d79b6f','M38 85q22-8 24 7 0 6-13 5H34Z');
const customIcons={plant:sproutSVG,rabbit:rabbitSVG,calc:G('translate(-39 -62) scale(.8)',obj[1]),book:G('translate(-54 -65) scale(.76)',obj[2]),globe:G('translate(-58 -51) scale(.95)',obj[3]),palette:G('translate(-75 -67) scale(1.04)',obj[4]),ball:G('translate(-61 -57) scale(.94)',obj[5])};
const isaacIcon=(shape)=>Object.hasOwn(customIcons,shape)?illSvg('art-icon','0 0 100 100',customIcons[shape]):art(shape);
Object.assign(customIcons,{
 scope:P('#206da8','M56 9q2-4 7-1l11 6q5 3 1 8L56 50 42 41Z')+P('#43aae3','M50 19l17 10-21 33q-3 6-9 2l-9-6q-6-4-2-9Z')+S('#1a6ca8',9,'M67 43q22 26-5 43')+R('#2d8dd0',15,79,74,13,6)+S('#244c6d',6,'M22 63l21 9'),
 touch:P('#ef9a6d','M27 51V40q0-9 7-9 6 0 6 9V20q0-9 7-9t7 9v18q2-7 7-7 6 0 6 8 10-6 12 6v15q0 32-23 32-16 0-24-13L17 60q-5-8 1-11 5-3 9 2Z')+S('#fff1bb',4,'M22 28l-8-7m16-2-2-10m30 69q12-4 13-17'),
 smell:P('#ed976e','M52 13q5-4 9 4 3 21 15 36 8 10 0 17-8 7-24 4-18 7-25-6-5-10 10-23 8-8 15-32Z')+S('#ad5f51',4,'M45 65q4-5 11 0m7-1q4-4 7 1')+S('#58be90',4,'M12 34q12-9 12-20m-7 35q16-6 17-16'),
 taste:P('#e84e80','M8 44q18-26 35-18l8 3q23-11 41 15-9 34-37 35Q25 80 8 44Z')+P('#73263f','M15 46q28 8 71 0-12 25-31 26-26 2-40-26Z')+P('#fff4ec','M19 47q27 5 60 0l-4 6q-28 10-51-1Z')+P('#ff8b9d','M38 68q11-12 27-3-13 10-27 3Z'),
 sight:P('#fff5e4','M5 49Q26 19 50 23q25 0 45 26-22 26-46 28-23-1-44-28Z')+S('#2a74a4',5,'M6 48q24-30 44-26 23 0 43 26')+C('#49afe5',50,49,18)+C('#123c69',50,49,10)+C('#fff',55,44,4)+S('#44afd8',4,'M50 14V7m-24 11-6-8m53 9 7-8'),
 sound:P('#ec9a74','M29 59q-16-35 7-50 23-14 42 6 17 19 2 38-8 10-12 17-4 19-17 20-13 1-15-14-1-9-7-17Z')+S('#a96354',5,'M37 43q-4-17 8-22 13-5 21 4 8 10-2 21-8 4-9 14m-12-4q4 6 1 12')+S('#3da6d9',4,'M12 28q-9 12-2 27m9-22q-5 8-2 16'),
 motion:P('#e9ad78','M28 18q4-10 11-6 4-6 11-1 4 3 3 10 0 5-5 9L64 67q6-1 11 3 7 6 4 12-3 7-13 4-5 8-13 3-6-3-4-12L34 40q-11 3-15-5-3-7 5-12Z')+P('#ffe7bf','M30 18q4-3 7 3 7-7 11-2 0 4-6 8l20 45q8-2 12 2-2 5-8 5-5 9-10 3 4-7 1-11L38 34q-13 3-12-4Z')
});
const lessonArt=(subject,unit,lesson)=>{
 if(subject===0&&unit===0)return ['touch','smell','taste','sight','sound','heart','grace','motion','motion','plant'][lesson];
 if(subject===0&&unit===1)return ['palette','plant','sight','touch','ball','heart'][lesson];
 return unitArt[subject][(unit+lesson)%unitArt[subject].length];
};

function banner(i,title,desc){return '<div class="sectionBanner" style="background:'+coverColors[i]+'"><div><h1>'+title+'</h1><p>'+desc+'</p></div>'+cover(i)+'</div>'}
