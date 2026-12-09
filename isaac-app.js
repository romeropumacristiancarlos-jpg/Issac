/* ISAAC: state, progress and views. All persistent data stays in the browser. */
'use strict';
const $=id=>document.getElementById(id);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const screens=['Inicio','Temario','Simuladores','Laboratorios','Seguimiento','Logros'];
const navArt=['home','menuBook','lab','scope','bars','cup'];
const subtitles=['Tu espacio para aprender y descubrir.','Explora tus materias, unidades y lecciones.','Prueba modelos interactivos sencillos.','Sigue una guía, observa y saca conclusiones.','Consulta la actividad guardada en este navegador.','Celebra metas concretas de tu aprendizaje.'];
const subjects=[['Ciencias Naturales','#ffe693','plant'],['Matemáticas','#d9edff','calc'],['Lenguaje y Comunicación','#ffe1e8','book'],['Ciencias Sociales','#e9e0ff','globe'],['Artes','#fff0c1','palette'],['Educación Física','#d5f5ef','ball']];
const units=[['Mi cuerpo y su magia','Cuido mi cuerpo y mi salud','La Tierra, mi hogar','Las plantas y su hábitat','Los animales comparten nuestro mundo','Regiones de mi comunidad','¡Qué fascinante es el Sistema solar!','El cuidado del planeta'],['Los números','Sumas y restas','Figuras geométricas'],['Las letras y los sonidos','Leemos juntos','Escribimos historias'],['Mi familia','Mi comunidad','Nuestro país'],['Colores y formas','Dibujo y creatividad'],['Mi cuerpo en movimiento','Juegos y coordinación']];
const grades=['primaria','secundaria'].flatMap(n=>Array.from({length:6},(_,i)=>(i+1)+'.º de '+n));
const stages=[['subjects','Materias'],['units','Unidades'],['lessons','Lecciones']];
const total=lessonBank.flat(2).length;
const validKeys=new Set(grades.flatMap(g=>lessonBank.flatMap((course,s)=>course.flatMap((unit,u)=>unit.map((_,i)=>key(g,s,u,i))))));
const releaseKey='isaac.audit.v05';
const state=readState();
let screen=1,subject=0,unit=0,stage='units',filter=-1,query='',toastTimer,returnFocus=null,audioContext;
const fmt=new Intl.DateTimeFormat('es',{weekday:'short',day:'numeric'});
const countLabel=(n,singular='lección',plural='lecciones')=>n+' '+(n===1?singular:plural);
const prefs=()=>document.body.classList.toggle('motion-enabled',state.motion);
function key(g,s,u,i){return g+'-'+s+'-'+u+'-'+i;}
function readState(){
 let result={grade:grades[0],done:new Set(),at:Object.create(null),sound:false,motion:true,local:true};
 try{
  const raw=localStorage.getItem(releaseKey);
  let data;
  if(raw!==null){try{data=JSON.parse(raw);}catch{}}
  if(!data||typeof data!=='object'){try{data=JSON.parse(localStorage.getItem('isaacDemo')||'{}');}catch{data={};}}
  data=data||{};
  result.grade=grades.includes(data.grade)?data.grade:grades[0];
  result.done=new Set(Array.isArray(data.done)?data.done.filter(k=>validKeys.has(k)):[]);
  for(const k of result.done)if(Number.isFinite(data.at?.[k])&&data.at[k]>0&&data.at[k]<=Date.now())result.at[k]=data.at[k];
  result.sound=data.sound===true;result.motion=data.motion!==false;
 }catch{result.local=false;}
 return result;
}
function save(){
 try{localStorage.setItem(releaseKey,JSON.stringify({grade:state.grade,done:[...state.done],at:state.at,sound:state.sound,motion:state.motion}));state.local=true;}
 catch{state.local=false;}
 $('deviceNote').textContent=state.local?'Contenido de demostración. El grado separa el progreso; no cambia el contenido de muestra.':'El navegador no permite guardar el progreso; se perderá al cerrar la página.';
}
function dayKey(t){const d=new Date(t);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');}
function dateBack(n){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d;}
function localKeys(){return [...state.done].filter(k=>k.startsWith(state.grade+'-'));}
function summarize(s,u){
 const course=s==null?lessonBank:lessonBank.slice(s,s+1);
 const list=u==null?course.flat(2):lessonBank[s][u];
 const prefix=state.grade+'-'+(s==null?'':s+'-'+(u==null?'':u+'-'));
 const completed=localKeys().filter(k=>k.startsWith(prefix)).length;
 return {completed,total:list.length,percent:list.length?Math.round(completed/list.length*100):0};
}
function activityDays(){
 const out=new Map();
 for(const k of localKeys())if(state.at[k]){const d=dayKey(state.at[k]);out.set(d,(out.get(d)||0)+1);}
 return out;
}
function streak(){
 const d=activityDays();let i=d.has(dayKey(dateBack(0)))?0:1;const start=i;
 while(d.has(dayKey(dateBack(i))))i++;
 return i-start;
}
function longestStreak(){
 const days=activityDays();
 let best=0;
 for(const stamp of Object.values(state.at)){
  const d=new Date(stamp);
  const prev=new Date(d);prev.setDate(prev.getDate()-1);
  if(!days.has(dayKey(d))||days.has(dayKey(prev)))continue;
  let n=0;
  while(days.has(dayKey(d))){n++;d.setDate(d.getDate()+1);}
  best=Math.max(best,n);
 }
 return best;
}
function has(i,s=subject,u=unit){return state.done.has(key(state.grade,s,u,i));}
function lessonState(i){return has(i)?'complete':i===0||has(i-1)?'current':'locked';}
function nextLesson(){
 for(let s=0;s<lessonBank.length;s++)for(let u=0;u<lessonBank[s].length;u++){
  const i=lessonBank[s][u].findIndex((_,i)=>!has(i,s,u));
  if(i!==-1)return {s,u,i,row:lessonBank[s][u][i]};
 }
 return null;
}
function announce(t){
 const e=$('toast');e.textContent=t;e.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>{e.hidden=true;e.textContent='';},3600);
}
function makeAudio(f,d=.18,shape='sine'){
 try{
  audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
  const c=audioContext;const play=()=>{
   const o=c.createOscillator(),g=c.createGain();
   o.type=shape;o.frequency.value=f;g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);
   o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+d);
  };
  if(c.state==='suspended')return c.resume().then(play,()=>announce('No se pudo reproducir audio en este navegador.'));
  play();
 }catch{announce('No se pudo reproducir audio en este navegador.');}
}
function beep(){if(state.sound)makeAudio(620,.09);}
function btn(label,action,cls='primary',data=''){return '<button type="button" class="'+cls+'" data-act="'+action+'" '+data+'>'+label+'</button>';}
function meter(p,label){return '<div class="bar" role="progressbar" aria-label="'+esc(label)+'" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p+'%"></i></div>';}
function banner(i,title,desc){return '<section class="sectionBanner" style="--banner-color:'+coverColors[i]+'"><div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p></div>'+cover(i)+'</section>';}
function heading(title){return '<h2 tabindex="-1">'+esc(title)+'</h2>';}
function nav(){
 $('brand').innerHTML=logoArt+'<span class="brand-word">ISAAC</span><span class="brand-dot">.</span>';
 $('robot').innerHTML=botNew;$('avatar').innerHTML=art('grace');
 $('settingsBtn').innerHTML=ui('gear')+' Configuración';
 $('nav').innerHTML=screens.map((n,i)=>btn(ui(navArt[i])+'<span>'+n+'</span>','go','','data-index="'+i+'"')).join('');
 $('grade').replaceChildren(...grades.map(g=>Object.assign(document.createElement('option'),{value:g,textContent:g})));
 $('grade').value=state.grade;
}
function updateHeader(){
 [...$('nav').children].forEach((b,i)=>{b.classList.toggle('active',i===screen);if(i===screen)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 $('pageTitle').innerHTML='<span class="heading-icon">'+ui(navArt[screen])+'</span><span>'+screens[screen]+'</span>';
 $('pageSubtitle').textContent=subtitles[screen];document.title=screens[screen]+' · ISAAC';
 $('streak').textContent=countLabel(streak(),'día','días');$('points').textContent=String(localKeys().length*10);
}
function go(n,focus=true){
 if(screen!==n){filter=-1;query='';if(n===1)stage='units';}
 screen=n;render();window.scrollTo(0,0);
 if(focus)$('pageTitle').focus({preventScroll:true});
}
function setStage(next,move=false){
 stage=next;
 const course=document.querySelector('.curriculum');
 if(!course)return;
 course.dataset.stage=stage;
 course.querySelectorAll('.course-steps button').forEach(b=>{const active=b.dataset.stage===stage;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 if(move&&matchMedia('(max-width:850px)').matches){
  course.querySelector('.'+stage+'-panel h2')?.focus({preventScroll:true});
  course.querySelector('.course-steps').scrollIntoView({block:'start'});
 }
}
function choose(s,u){
 subject=s;unit=u??0;screen=1;stage=u==null?'units':'lessons';render();
 if(matchMedia('(max-width:850px)').matches)setStage(stage,true);
 else document.querySelector(u==null?'.subject.selected':'.unit.selected')?.focus({preventScroll:true});
}
function coverTile(x,i){
 return btn('<span class="art" style="background:'+x[1]+'">'+cover(i)+'</span><span class="tilebody"><strong>'+x[0]+'</strong><span>Explorar materia →</span></span>','subject','tile','data-index="'+i+'"');
}
function home(){
 const p=summarize(),n=nextLesson();
 return '<section class="hero"><div><h2>¡Sigue aprendiendo con ISAAC!</h2><p>'+(!n?'Ya completaste todas las lecciones de muestra para este grado.':'Elige una materia o retoma donde te quedaste.')+'</p>'+btn(n?'▶ Continuar aprendiendo':'Ver mi seguimiento',n?'resume':'go','primary',n?'':'data-index="4"')+'</div>'+cover(n?.s||0)+'</section>'
 +'<div class="two"><section class="panel"><h2>Tu próxima lección</h2>'+(n?'<p class="course-meta">'+subjects[n.s][0]+' · '+units[n.s][n.u]+'</p><p><b>'+esc(n.row[0])+'</b></p>'+btn('Ver unidad →','next-unit','chip'):'<p>No hay lecciones pendientes en este grado.</p>')+'</section><section class="panel"><h2>Tu progreso</h2><div class="stat">'+p.percent+' %</div>'+meter(p.percent,'Progreso general')+'<p>'+p.completed+' de '+countLabel(p.total)+'</p></section></div>'
 +'<section><h2>Explora tus materias</h2><div class="grid">'+subjects.map(coverTile).join('')+'</div></section>';
}
function curriculum(){
 const [name,color,icon]=subjects[subject];
 const accent=['#77d89d','#bdcafa','#f3a2be','#b9a9eb','#fbc982','#b4eaca'][subject];
 const rows=lessonBank[subject][unit];
 const steps=stages.map(([id,title])=>btn(title,'stage',stage===id?'active':'','data-stage="'+id+'" aria-pressed="'+(stage===id)+'"')).join('');
 const subjectButtons=subjects.map((x,i)=>btn(isaacIcon(x[2])+'<span>'+x[0]+'</span><span class="arrow" aria-hidden="true">›</span>','subject',i===subject?'subject selected':'subject','data-index="'+i+'" style="background:'+x[1]+'" aria-pressed="'+(i===subject)+'"')).join('');
 const unitButtons=units[subject].map((x,i)=>{
  const progress=summarize(subject,i);
  return btn(isaacIcon(unitArt[subject][i]||icon)+'<span><small>Unidad '+(i+1)+'</small><b>'+esc(x)+'</b></span><span class="unit-progress'+(progress.completed?' has-progress':'')+'" aria-label="'+progress.completed+' de '+progress.total+' completadas" title="'+progress.completed+' de '+progress.total+' completadas">'+(progress.percent===100?'✓':progress.completed)+'</span>','unit',i===unit?'unit selected':'unit','data-index="'+i+'" aria-pressed="'+(i===unit)+'"');
 }).join('');
 const lessonButtons=rows.map((row,i)=>{
  const st=lessonState(i),symbol=st==='complete'?'✓':st==='current'?'▶':'•',label=st==='complete'?'Completada':st==='current'?'Disponible':'Bloqueada';
  return btn('<span class="node" aria-hidden="true">'+symbol+'</span>'+isaacIcon(lessonArt(subject,unit,i)||icon)+'<span><small>Lección '+(i+1)+'</small><b>'+esc(row[0])+'</b><span class="sr-only">. '+label+'.</span></span><span class="status" aria-hidden="true">'+(st==='complete'?'✓':st==='current'?ui('play'):ui('lock'))+'</span>','lesson','lesson '+st,'data-index="'+i+'"'+(st==='locked'?' aria-disabled="true"':''));
 }).join('');
 return '<div class="curriculum" data-stage="'+stage+'"><div class="course-steps" role="group" aria-label="Partes del temario">'+steps+'</div>'
 +'<section class="panel subjects-panel">'+heading('Mis materias')+subjectButtons+'</section>'
 +'<section class="panel units-panel"><div class="subject-hero" style="--cover:'+coverColors[subject]+';--cover-accent:'+accent+'">'+heading(name)+cover(subject)+'</div><h3>Unidades del curso</h3>'+unitButtons+'</section>'
 +'<section class="panel lessons-panel"><div class="theme" style="background:'+color+'">'+isaacIcon(unitArt[subject][unit]||icon)+'<div><b>Unidad '+(unit+1)+'</b>'+heading(units[subject][unit])+'</div></div><h3>Lecciones <span class="lesson-count">'+countLabel(rows.length)+'</span></h3>'+lessonButtons+'</section></div>';
}
const simulations=[
 ['sound','Escucha sonidos graves y agudos',0,'sound','Compara tonos producidos por un oscilador.'],
 ['orbit','Haz girar la Tierra alrededor del Sol',0,'globe','Mueve la Tierra en una órbita simplificada.'],
 ['taste','Explora cinco sabores básicos',0,'taste','Asocia ejemplos a cada sabor.'],
 ['geometry','Figuras y cuerpos geométricos',1,'calc','Compara lados, caras y vértices.'],
 ['organs','Explora órganos del cuerpo',0,'heart','Relaciona órganos con funciones básicas.'],
 ['map','Explora tu comunidad',3,'globe','Llega a la biblioteca siguiendo un mapa.']
];
const labs=[
 ['plato','Armo mi plato para crecer sano',0,'plant','Diseña un plato variado con dibujos o tarjetas.',['Dibuja un plato vacío y prepara tarjetas de varios alimentos.','Selecciona ejemplos diferentes y ubícalos en el plato.','Compara tu selección con otra y cuenta qué grupos aparecen.'],'Una comida puede combinar varios tipos de alimentos. Este modelo no prescribe porciones ni reemplaza indicaciones personales.'],
 ['semaforo','El semáforo de los alimentos',0,'palette','Compara ejemplos de frecuencia, sin etiquetar personas.',['Dibuja un semáforo y escribe: frecuente, a veces y ocasional.','Coloca tarjetas de alimentos en categorías usando una situación imaginaria.','Explica por qué una elección puede cambiar según el contexto.'],'Las categorías ayudan a conversar sobre frecuencia; no significan que las personas o los alimentos sean buenos o malos.'],
 ['manos','Manos limpias antes de comer',0,'touch','Usa el dibujo de una mano para comprobar qué zonas recuerdas.',['Dibuja el dorso y la palma de una mano.','Marca palmas, dorsos, pulgares, entre los dedos y uñas.','Compara tu dibujo inicial con todas las zonas de la lista.'],'Una revisión por zonas ayuda a no olvidar partes de la mano al lavarla.'],
 ['papel','Figuras con papel',1,'calc','Dobla y dibuja para comparar figuras.',['Dibuja un cuadrado en una hoja.','Traza o dobla por una diagonal.','Cuenta los lados de cada figura obtenida.'],'Una diagonal divide un cuadrado en dos triángulos iguales.']
];
const normalize=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
function catalogShell(isLab){
 return banner(isLab?4:0,isLab?'Observa y compara':'Explora con controles',isLab?'Actividades guiadas con materiales sencillos; revisa los pasos y compara tus resultados.':'Modelos educativos de demostración; explora qué cambia y qué se mantiene.')
 +'<div class="catalog-controls"><label class="search-label" for="activitySearch">Buscar actividad</label><input id="activitySearch" type="search" value="'+esc(query)+'" placeholder="Ej. figuras, Tierra, sonidos"><div class="filters" role="group" aria-label="Filtrar por materia">'+btn('Todos','filter','chip'+(filter===-1?' active':''),'data-index="-1" aria-pressed="'+(filter===-1)+'"')+subjects.map((x,i)=>btn(x[0],'filter','chip'+(filter===i?' active':''),'data-index="'+i+'" aria-pressed="'+(filter===i)+'"')).join('')+'</div></div><p id="resultCount" class="result-count" aria-live="polite"></p><div class="grid" id="catalog"></div>';
}
function renderCatalog(){
 const records=(screen===3?labs:simulations).filter(x=>(filter===-1||x[2]===filter)&&normalize(x[1]+' '+x[4]).includes(normalize(query)));
 $('resultCount').textContent=countLabel(records.length,'actividad','actividades');
 $('catalog').innerHTML=records.map(x=>btn('<span class="art" style="background:'+subjects[x[2]][1]+'">'+isaacIcon(x[3])+'</span><span class="tilebody"><strong>'+esc(x[1])+'</strong><span>'+esc(x[4])+'</span><b>'+ (screen===3?'Abrir guía':'Explorar')+' →</b></span>',screen===3?'lab':'sim','tile','data-id="'+x[0]+'"')).join('')||'<p class="empty-state">No hay coincidencias. Prueba otro término o elige «Todos».</p>';
}
function tracking(){
 const p=summarize(),days=activityDays(),week=Array.from({length:7},(_,i)=>dateBack(6-i));
 const max=Math.max(1,...week.map(d=>days.get(dayKey(d))||0));
 const previous=localKeys().some(k=>!state.at[k]);
 return banner(1,'Tu avance en este grado','El progreso lo determinan las lecciones completadas, no las visitas a la página.')
 +'<div class="two"><section class="panel"><h2>Progreso general</h2><div class="stat">'+p.percent+' %</div>'+meter(p.percent,'Progreso general')+'<p>'+p.completed+' de '+countLabel(total)+'</p></section>'
 +'<section class="panel"><h2>Últimos 7 días</h2><ol class="week-chart" aria-label="Lecciones completadas en los últimos siete días">'+week.map(d=>{const count=days.get(dayKey(d))||0;return '<li><b>'+count+'</b><span class="week-track"><i style="height:'+count/max*100+'%"></i></span><span>'+fmt.format(d)+'</span></li>';}).join('')+'</ol><p class="muted">'+(!days.size?'Todavía no hay lecciones fechadas.':'Solo cuenta la primera vez que completas cada lección.')+(previous?' Las lecciones anteriores a esta versión se conservan, pero no tenían fecha.':'')+'</p></section></div>'
 +'<section class="panel"><h2>Avance por materia</h2><div class="progress-list">'+subjects.map((x,i)=>{const m=summarize(i);return '<article><h3>'+x[0]+'</h3><p>'+m.completed+' de '+m.total+' · '+m.percent+' %</p>'+meter(m.percent,'Avance en '+x[0])+'</article>';}).join('')+'</div></section>';
}
function badges(){
 const n=localKeys().length;
 return [['Primer descubrimiento','Completa 1 lección.',n>=1],['Explorador constante','Completa lecciones en 3 días seguidos.',longestStreak()>=3],['Mente curiosa','Completa 5 lecciones.',n>=5],['Explorador de ciencias','Completa 5 lecciones de Ciencias Naturales.',summarize(0).completed>=5],['Gran lector','Completa 3 lecciones de Lenguaje.',summarize(2).completed>=3],['Misión cumplida','Completa las '+total+' lecciones del grado de muestra.',n===total]];
}
function achievements(){
 return banner(4,'Tus insignias','Cada insignia indica exactamente cómo ganarla.')+'<div class="grid">'+badges().map(([name,desc,ok],i)=>btn('<span class="art" style="background:'+(ok?'#fff0bf':'#e5eef6')+'">'+isaacIcon('star')+'</span><span class="tilebody"><strong>'+name+'</strong><span>'+desc+'</span><b class="badge-state">'+(ok?'✓ Conseguida':'Pendiente')+'</b></span>','badge','tile','data-index="'+i+'"')).join('')+'</div>';
}
function render(){
 updateHeader();
 $('view').innerHTML=[home,curriculum,()=>catalogShell(false),()=>catalogShell(true),tracking,achievements][screen]();
 if(screen===2||screen===3)renderCatalog();
}
function show(title,body){
 const d=$('modal');
 if(!d.open)returnFocus=document.activeElement;
 $('modalTitle').textContent=title;$('modalBody').innerHTML=body;
 if(!d.open)d.showModal();
 d.scrollTop=0;$('modalTitle').focus({preventScroll:true});
}
function close(){if($('modal').open)$('modal').close();}
function openLesson(i,mode='choose'){
 const row=lessonBank[subject][unit][i];
 if(!row)return;
 if(lessonState(i)==='locked'){announce('Completa la lección anterior para desbloquear esta.');return;}
 const [title,fact,q,answer,x,y]=row;
 if(mode==='read')return show(title,'<p class="eyebrow">Idea clave</p><p class="lesson-copy">'+esc(fact)+'</p>'+btn('Ir a la práctica','practice','primary','data-index="'+i+'"'));
 if(mode==='practice'){
  const options=[answer,x,y],shift=(subject*7+unit*3+i)%3;
  return show('Práctica · '+title,'<p class="lesson-copy">'+esc(q)+'</p><div class="options">'+options.map((_,n)=>{const j=(n+3-shift)%3;return btn(esc(options[j]),'answer','option','data-index="'+i+'" data-answer="'+j+'"');}).join('')+'</div><p id="lessonFeedback" role="status"></p>'+btn('Volver a la ficha','read','chip','data-index="'+i+'"'));
 }
 show(title,'<p class="eyebrow">'+subjects[subject][0]+' · Unidad '+(unit+1)+'</p><p>Lee una idea clave y ponla a prueba con una pregunta. '+(has(i)?'Puedes repasar sin cambiar tu puntuación.':'La primera respuesta correcta suma 10 puntos.')+'</p><div class="options">'+btn('Leer ficha','read','option','data-index="'+i+'"')+btn('Practicar','practice','option','data-index="'+i+'"')+'</div>');
}
function answer(i,a){
 if(lessonState(i)==='locked')return;
 if(a!==0){$('lessonFeedback').textContent='Todavía no. Puedes probar otra respuesta o volver a la ficha.';return;}
 const learned=has(i);
 if(!learned){const k=key(state.grade,subject,unit,i);state.done.add(k);state.at[k]=Date.now();save();}
 close();render();document.querySelector('.lesson[data-index="'+i+'"]')?.focus({preventScroll:true});
 announce(learned?'Respuesta correcta. Ya habías sumado los puntos.':'¡Correcto! Lección completada. +10 puntos.');
}
function settings(){
 show('Configuración','<div class="settings-options"><label><input id="soundPref" type="checkbox" '+(state.sound?'checked':'')+'> Sonidos de interacción</label><label><input id="motionPref" type="checkbox" '+(state.motion?'checked':'')+'> Mostrar animaciones</label><p>Tu sistema puede reducir el movimiento aunque esta opción esté activada.</p><p>El progreso se guarda aquí, en este navegador. No hay cuenta ni sincronización entre equipos.</p></div>'+btn('Listo','close'));
}
const tasteExamples={
 'Dulce':'Por ejemplo, el azúcar. Algunos alimentos combinan dulce con otros sabores.',
 'Salado':'Por ejemplo, la sal disuelta en agua.',
 'Ácido':'Por ejemplo, el jugo de limón. Ácido también se describe como agrio.',
 'Amargo':'Por ejemplo, el cacao puro sin azúcar.',
 'Umami':'Por ejemplo, un caldo de hongos. Se describe a menudo como un sabor sabroso.'
};
const geometryExamples={
 'Triángulo':'Figura plana · 3 lados y 3 vértices.',
 'Cuadrado':'Figura plana · 4 lados iguales y 4 vértices.',
 'Cubo':'Cuerpo geométrico · 6 caras cuadradas, 12 aristas y 8 vértices.',
 'Esfera':'Cuerpo geométrico · superficie curva, sin caras planas, aristas ni vértices.'
};
const organExamples={
 'Cerebro':'Coordina acciones, recibe información y participa en procesos como pensar y recordar.',
 'Corazón':'Impulsa la sangre para que circule por el cuerpo.',
 'Pulmones':'Permiten el intercambio de oxígeno y dióxido de carbono al respirar.',
 'Estómago':'Mezcla los alimentos y participa en su digestión.'
};
const geometryShapes={
 'Triángulo':'<path fill="#b9ebdd" stroke="#19745e" stroke-width="4" d="M42 178L120 37l78 141Z"/>',
 'Cuadrado':'<rect x="51" y="40" width="138" height="138" rx="2" fill="#fae4a1" stroke="#976318" stroke-width="4"/>',
 'Cubo':'<path fill="#bfddfa" stroke="#286599" stroke-width="4" d="M40 82l64-41h97v104l-63 43H40Z"/><path fill="#e0efff" stroke="#286599" stroke-width="4" d="M40 82h98l63-41h-97Z"/><path fill="#99c6ef" stroke="#286599" stroke-width="4" d="M138 82l63-41v104l-63 43Z"/>',
 'Esfera':'<circle cx="120" cy="108" r="74" fill="#d8bbf3" stroke="#6f4696" stroke-width="4"/><ellipse cx="120" cy="108" rx="74" ry="22" fill="none" stroke="#9369b7" stroke-width="2" stroke-dasharray="5 5"/>'
};
const mapCells=['Parque','Sendero','Escuela','Casa','Plaza','Biblioteca','Mercado','Sendero','Cancha'];
const mapGlyphs=['🌳','·','🏫','🏠','⛲','📚','🛒','·','⚽'];
let mapPos=3;
function choiceModel(options,aria){
 return '<div class="model-choices" aria-label="'+esc(aria)+'" role="group">'+Object.keys(options).map((option,i)=>btn(esc(option),'model-choice',i===0?'chip active':'chip','data-value="'+esc(option)+'" aria-pressed="'+(i===0)+'"')).join('')+'</div><p id="modelResult" class="model-result" role="status">'+esc(Object.values(options)[0])+'</p>';
}
function mapBody(){
 return '<div class="map-grid" aria-hidden="true">'+mapCells.map((x,i)=>'<span class="'+(mapPos===i?'here':'')+'"><i>'+mapGlyphs[i]+'</i>'+x+'</span>').join('')+'</div><div class="model-choices move-buttons" role="group" aria-label="Moverte una casilla">'+[['↑','Norte',-3],['←','Oeste',-1],['→','Este',1],['↓','Sur',3]].map(([symbol,text,d])=>btn(symbol+' '+text,'map-move','chip','data-index="'+d+'"')).join('')+'</div><p id="modelResult" class="model-result" role="status">Estás en Casa. Tu destino es la Biblioteca.</p>'+btn('Volver a Casa','map-reset','chip');
}
const modelById={taste:tasteExamples,geometry:geometryExamples,organs:organExamples};
let activeModel=null;
function showSim(id){
 const record=simulations.find(x=>x[0]===id);if(!record)return;
 activeModel=id;
 let extra='';
 if(id==='sound')extra='<label class="range-label" for="frequency">Frecuencia del tono</label><input id="frequency" type="range" min="200" max="1000" step="50" value="400"><output class="model-result" id="modelResult" for="frequency">400 Hz</output><p>Prueba dos valores: cuanto mayor es la frecuencia, más agudo suele percibirse el tono.</p>'+btn('Reproducir tono','tone');
 if(id==='orbit')extra='<svg class="sim-orbit" viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" rx="22" fill="#112f52"/><ellipse cx="160" cy="95" rx="100" ry="60" fill="none" stroke="#95bad8" stroke-dasharray="5 5"/><circle cx="160" cy="95" r="27" fill="#ffc720"/><circle id="orbitMarker" cx="260" cy="95" r="13" fill="#52b7f0"/><g fill="#f6faff"><circle cx="49" cy="48" r="2"/><circle cx="279" cy="137" r="2"/><circle cx="253" cy="38" r="2"/></g></svg><label class="range-label" for="orbit">Posición orbital en el dibujo</label><input id="orbit" type="range" min="0" max="360" step="10" value="0"><output class="model-result" id="modelResult" for="orbit">0° · 0 % del recorrido</output><p>El modelo no representa tamaños, distancias ni velocidades a escala.</p>';
 if(modelById[id])extra=(id==='geometry'?'<svg id="geometryDrawing" class="sim-shape" viewBox="0 0 240 215" aria-hidden="true">'+geometryShapes['Triángulo']+'</svg>':'')+choiceModel(modelById[id],record[1]);
 if(id==='map'){mapPos=3;extra=mapBody();}
 show(record[1],'<p class="eyebrow">Modelo educativo</p><p>'+esc(record[4])+'</p>'+extra);
}
function setMap(step,reset=false){
 if(reset)mapPos=3;
 else{
  const next=mapPos+step;
  if(next<0||next>8||step===1&&mapPos%3===2||step===-1&&mapPos%3===0){$('modelResult').textContent='Ese movimiento sale del mapa. Estás en '+mapCells[mapPos]+'.';return;}
  mapPos=next;
 }
 document.querySelectorAll('.map-grid span').forEach((e,i)=>e.classList.toggle('here',i===mapPos));
 $('modelResult').textContent=mapPos===5?'¡Llegaste a la Biblioteca!':'Estás en '+mapCells[mapPos]+'. Continúa hacia la Biblioteca.';
}
function showLab(id){
 const record=labs.find(x=>x[0]===id);if(!record)return;
 show(record[1],'<p class="eyebrow">Guía práctica</p><p>'+esc(record[4])+'</p><fieldset id="labSteps"><legend>Marca cada paso al completarlo</legend>'+record[5].map((step,i)=>'<label><input type="checkbox" class="lab-check"> <span>'+String(i+1)+'. '+esc(step)+'</span></label>').join('')+'</fieldset><p id="labStatus" role="status">0 de 3 pasos</p>'+btn('Ver conclusión','lab-result','primary','disabled data-id="'+id+'"')+'<div id="labConclusion" role="status"></div>');
}
const actions={
 go:b=>go(+b.dataset.index),
 subject:b=>choose(+b.dataset.index),
 unit:b=>choose(subject,+b.dataset.index),
 stage:b=>setStage(b.dataset.stage),
 lesson:b=>openLesson(+b.dataset.index),
 read:b=>openLesson(+b.dataset.index,'read'),
 practice:b=>openLesson(+b.dataset.index,'practice'),
 answer:b=>answer(+b.dataset.index,+b.dataset.answer),
 close,
 settings,
 resume:()=>{const n=nextLesson();if(n){choose(n.s,n.u);openLesson(n.i);}},
 'next-unit':()=>{const n=nextLesson();if(n)choose(n.s,n.u);},
 filter:b=>{
  filter=+b.dataset.index;
  document.querySelectorAll('.filters button').forEach(x=>{const on=+x.dataset.index===filter;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on));});
  renderCatalog();
 },
 sim:b=>showSim(b.dataset.id),
 lab:b=>showLab(b.dataset.id),
 'lab-result':b=>{const r=labs.find(x=>x[0]===b.dataset.id);if(r)$('labConclusion').textContent=r[6];},
 badge:b=>{const [title,desc,ok]=badges()[+b.dataset.index];show(title,'<p>'+esc(desc)+'</p><p><b>'+(ok?'Insignia conseguida.':'Todavía pendiente.')+'</b></p>');},
 tone:()=>makeAudio(Number($('frequency').value),.35),
 'model-choice':b=>{
  const val=b.dataset.value;const entry=modelById[activeModel]?.[val];if(!entry)return;
  document.querySelectorAll('.model-choices button').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on));});
  $('modelResult').textContent=entry;
  if(activeModel==='geometry')$('geometryDrawing').innerHTML=geometryShapes[val];
 },
 'map-move':b=>setMap(+b.dataset.index),
 'map-reset':()=>setMap(0,true)
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');
 if(b&&!b.disabled&&Object.hasOwn(actions,b.dataset.act)){if(!['tone','close'].includes(b.dataset.act))beep();actions[b.dataset.act](b);}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='activitySearch'){query=el.value;renderCatalog();}
 if(el.id==='frequency')$('modelResult').textContent=el.value+' Hz';
 if(el.id==='orbit'){
  const deg=Number(el.value),a=deg*Math.PI/180;
  $('orbitMarker').setAttribute('cx',160+100*Math.cos(a));$('orbitMarker').setAttribute('cy',95+60*Math.sin(a));
  $('modelResult').textContent=deg+'° · '+Math.round(deg/3.6)+' % del recorrido';
 }
});
document.addEventListener('change',e=>{
 const b=e.target;
 if(b.id==='grade'){
  state.grade=b.value;save();render();
  announce('Mostrando el progreso de '+state.grade+'.');
 }
 if(b.id==='soundPref'){state.sound=b.checked;save();beep();}
 if(b.id==='motionPref'){state.motion=b.checked;save();prefs();}
 if(b.classList.contains('lab-check')){
  const n=document.querySelectorAll('.lab-check:checked').length;
  $('labStatus').textContent=n+' de 3 pasos';document.querySelector('button[data-act="lab-result"]').disabled=n!==3;
  if(n!==3)$('labConclusion').textContent='';
 }
});
$('modal').addEventListener('close',()=>{
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
 returnFocus=null;activeModel=null;
});
nav();prefs();save();render();
