'use strict';
(() => {
 const e=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const $=(sel)=>document.querySelector(sel);
 const db='isaac.piloto.primero.v1';
 const uid=(r,u,l)=>r.id+'/'+u.id+'/'+l[0];
 const all=PILOT.flatMap(r=>r.units.flatMap(u=>u.lessons.map(l=>({id:uid(r,u,l),r,u,l}))));
 const allowed=new Set(all.map(x=>x.id));
 const previous=(()=>{try{return JSON.parse(localStorage.getItem(db)||'{}')||{};}catch{return {};}})();
 const done=new Set(Array.isArray(previous.completed)?previous.completed.filter(x=>allowed.has(x)):[]);
 let access=true;
 let last=allowed.has(previous.last)?previous.last:null;
 let activeLesson=null;
 let rendered=false;
 const count=(units,r)=>units.flatMap(u=>u.lessons.map(l=>uid(r,u,l))).filter(k=>done.has(k)).length;
 const meter=(n,max,label)=>'<progress value="'+n+'" max="'+max+'" aria-label="'+e(label)+'"></progress>';
 const href=(r,u,l)=>'#practica/'+uid(r,u,l);
 const nextPending=()=>all.find(x=>!done.has(x.id));
 const cta=(id,label,cls='button primary')=>'<a class="'+cls+'" href="'+id+'">'+label+'</a>';
 function persist(){
  try{localStorage.setItem(db,JSON.stringify({completed:[...done],last}));access=true;}catch{access=false;}
  $('#storage-status').textContent=access?'El avance del piloto se guarda solo en este navegador.':'No se pudo guardar; el avance puede perderse al cerrar.';
 }
 function routeCard(r){
  const n=count(r.units,r), max=r.units.reduce((sum,u)=>sum+u.lessons.length,0);
  return '<section class="app-card route-card" aria-labelledby="'+r.id+'-title"><div class="route-art" style="background:'+r.color+'">'+cover(r.art)+'</div><div class="route-body"><h2 id="'+r.id+'-title">'+e(r.name)+'</h2><p>'+e(r.intro)+'</p><div class="route-progress"><b>'+n+' de '+max+' prácticas</b>'+meter(n,max,'Avance en '+r.name)+'</div><ol class="route-units">'+r.units.map((u,i)=>{
   const completed=count([u],r),l=u.lessons.find(l=>!done.has(uid(r,u,l)))||u.lessons[0];
   return '<li><a href="'+href(r,u,l)+'"><span class="unit-idx" aria-hidden="true">'+(i+1)+'</span><span><strong>'+e(u.title)+'</strong><small>'+e(u.goal)+'</small></span><span class="unit-stat">'+completed+'/'+u.lessons.length+'</span><span class="chevron" aria-hidden="true">›</span></a></li>';
  }).join('')+'</ol></div></section>';
 }
 function map(){
  const next=nextPending();
  return '<section class="splash"><div><span class="eyebrow">ISAAC · V0.6</span><h1 id="view-title" tabindex="-1">Piloto de 1.º de primaria</h1><p>Dos rutas cortas para practicar con alguien en casa o en clase.</p><div class="splash-actions">'+(next?cta('#practica/'+next.id,(done.size?'Continuar':'Empezar')+' la práctica'):cta('#practica/'+all[0].id,'Volver a practicar'))+cta('#guia','Ver guía docente','button secondary')+'</div></div><div class="splash-art">'+botNew+'</div></section><section class="pilot-status"><div><b>'+done.size+' de '+all.length+' prácticas completadas</b>'+meter(done.size,all.length,'Avance general del piloto')+'</div><p>Esta es una selección para revisar con docentes, no el programa completo ni una evaluación formal.</p></section><div class="routes">'+PILOT.map(routeCard).join('')+'</div>';
 }
 const marks=(n,cls='')=>'<span class="mark-row '+cls+'">'+Array.from({length:n},()=>'<span class="mark"><span class="sr-only">ficha </span></span>').join('')+'</span>';
 function visual(spec){
  if(!spec)return '';
  const [kind,tail='']=spec.split(/:(.*)/s),[a,b]=tail.split(',').map(Number);
  let html='';
  if(kind==='read'||kind==='text')html='<p class="reading">'+e(tail)+'</p>';
  if(kind==='dots')html=marks(a);
  if(kind==='groups'||kind==='votes'){
   const names=kind==='votes'?['Saltar','Correr']:['Grupo A','Grupo B'];
   html='<div class="comparison"><div><b>'+names[0]+'</b>'+marks(a)+'</div><div><b>'+names[1]+'</b>'+marks(b,'green')+'</div></div>';
  }
  if(kind==='bundle')html='<div class="comparison"><div class="bundle">Bolsa de 10</div><div>'+marks(a)+'</div></div>';
  if(kind==='removed')html='<div class="comparison"><div>'+marks(a-b)+'</div><div>'+marks(b,'removed')+'<small>Fichas que ya se quitaron</small></div></div>';
  if(kind==='target')html=marks(a)+marks(b-a,'empty')+'<small>Los puntos vacíos son lugares por llenar.</small>';
  if(kind==='figures'||kind==='pattern'){
   const shapes=kind==='figures'?['circle','square','triangle']:['circle','square','circle','square','unknown'];
   const labels={circle:'Círculo',square:'Cuadrado',triangle:'Triángulo',unknown:'Falta una forma'};
   html='<div class="figure-row">'+shapes.map(k=>'<span class="figure '+k+'" role="img" aria-label="'+labels[k]+'">'+(k==='unknown'?'?':'')+'</span>').join('')+'</div>';
  }
  if(kind==='bars')html='<div class="lengths"><div>Tira A <i style="width:'+a*10+'%" aria-label="Ocupa cuatro espacios"></i></div><div>Tira B <i style="width:'+b*10+'%" aria-label="Ocupa siete espacios"></i></div></div>';
  return '<div class="practice-example">'+html+'</div>';
 }
 function practice(x){
  const {r,u,l}=x;
  const li=u.lessons.indexOf(l);
  const lessons=u.lessons.map((item,i)=>{
   const k=uid(r,u,item),current=k===x.id;
   return '<a class="'+(current?'selected':'')+'" href="#practica/'+k+'"'+(current?' aria-current="step"':'')+'><span>'+(i+1)+'. '+e(item[1])+'</span>'+(done.has(k)?'<b>✓ <span class="sr-only">Completada</span></b>':'')+'</a>';
  }).join('');
  let next=all[all.findIndex(item=>item.id===x.id)+1];
  const [correct,y,z]=l.slice(4,7);
  const options=[correct,y,z],rotate=(all.indexOf(x)*2)%3;
  return '<section class="practice-head"><div><a href="#mapa" class="back-link">‹ Mapa de rutas</a><p class="eyebrow">'+e(r.name)+' · '+e(u.title)+'</p><h1 id="view-title" tabindex="-1">'+e(l[1])+'</h1><p class="goal">Meta: '+e(u.goal)+'</p></div><div class="practice-art" style="background:'+r.color+'">'+cover(r.art)+'</div></section><div class="practice-layout"><section class="app-card exercise" aria-labelledby="question"><div class="exercise-meta"><span>Práctica '+(li+1)+' de '+u.lessons.length+'</span><span id="done-label">'+(done.has(x.id)?'✓ Completada':'En práctica')+'</span></div><p>'+e(l[2])+'</p>'+visual(l[8])+'<h2 id="question">'+e(l[3])+'</h2><div id="answers" role="group" aria-labelledby="question">'+Array.from({length:3},(_,i)=>(i+rotate)%3).map(i=>'<button type="button" class="choice" data-choice="'+i+'" aria-pressed="false">'+e(options[i])+'</button>').join('')+'</div><p class="feedback" id="feedback" role="status"></p><div id="next-action" '+(done.has(x.id)?'':'hidden')+'>'+(next?cta('#practica/'+next.id,'Siguiente práctica →'):cta('#mapa','Volver al mapa →'))+'</div></section><aside class="app-card practice-list" aria-label="Prácticas de la unidad"><h2>En esta unidad</h2>'+lessons+'<p>Puedes volver a cualquier práctica para repasar.</p></aside></div>';
 }
 function guide(){
  return '<section class="practice-head guide-head"><div><span class="eyebrow">Para docentes y familias</span><h1 id="view-title" tabindex="-1">Guía del piloto</h1><p>Un punto de partida para observar qué entiende el estudiante y ajustar las actividades a su grupo.</p></div>'+ '<button type="button" id="print-guide" class="button primary">Imprimir guía</button></section>'
 +'<section class="app-card guide-info"><h2>Cómo probar una sesión</h2><ol><li>Escojan una unidad. Dejen que el estudiante intente la actividad antes de ofrecer una pista.</li><li>Después, hagan el ejemplo con objetos, lectura en voz alta o lápiz y papel según la unidad.</li><li>Observen qué hizo de forma autónoma y qué apoyo necesitó. Una respuesta en pantalla no mide por sí sola la lectura, la escritura ni la expresión oral.</li></ol><p>Adapta ejemplos y vocabulario a las lenguas y experiencias de tu grupo. Esta versión no graba audio, no pide nombres y no envía resultados.</p></section>'
 +PILOT.map(r=>'<section class="app-card guide-info"><h2>'+e(r.name)+'</h2><div class="guide-units">'+r.units.map(u=>'<article><h3>'+e(u.title)+'</h3><p><b>Meta:</b> '+e(u.goal)+'</p><p><b>Observa:</b> '+e(u.observe)+'</p>'+cta(href(r,u,u.lessons[0]),'Abrir unidad →','text-link')+'</article>').join('')+'</div></section>').join('')
 +'<section class="app-card guide-info"><h2>Base de referencia</h2><p>Se eligieron aprendizajes de primer año de los anexos de fortalecimiento de aprendizajes del Ministerio de Educación de Bolivia. Los ejercicios son originales de ISAAC. La selección es parcial y está pendiente de revisión docente.</p><ul>'+PILOT_SOURCES.map(s=>'<li><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">'+e(s.name)+' · Ministerio de Educación, 2026</a></li>').join('')+'</ul></section>';
 }
 function show(){
  const path=location.hash.slice(1),type=path.split('/')[0];
  const key=path.slice('practica/'.length);
  activeLesson=type==='practica'?(all.find(x=>x.id===key)||all.find(x=>x.id===last&&!done.has(x.id))||nextPending()||all[0]):null;
  const screen=activeLesson?'practica':type==='guia'?'guia':'mapa';
  $('#pilot-view').innerHTML=screen==='guia'?guide():activeLesson?practice(activeLesson):map();
  document.body.dataset.screen=screen;
  document.querySelectorAll('.pilot-nav a').forEach(a=>{
   if(a.getAttribute('href')==='#'+screen)a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
  });
  if(activeLesson){last=activeLesson.id;persist();}
  if(rendered){window.scrollTo(0,0);$('#view-title').focus({preventScroll:true});}rendered=true;
 }
 function answer(button){
  if(!activeLesson)return;
  const ok=Number(button.dataset.choice)===0,{id,r,u,l}=activeLesson;
  document.querySelectorAll('.choice').forEach(b=>{b.classList.remove('correct','retry');b.setAttribute('aria-pressed',String(b===button));});
  button.classList.add(ok?'correct':'retry');
  const feedback=$('#feedback');
  feedback.className='feedback '+(ok?'is-correct':'is-retry');
  feedback.textContent=ok?'¡Bien! '+l[7]:'Prueba otra opción. Vuelve al ejemplo y explica cómo llegaste a tu respuesta.';
  if(ok){
   done.add(id);persist();$('#done-label').textContent='✓ Completada';
   $('#next-action').hidden=false;
   const unitLink=[...document.querySelectorAll('.practice-list a')].find(a=>a.getAttribute('href')===href(r,u,l));
   if(unitLink&&!unitLink.querySelector('b'))unitLink.insertAdjacentHTML('beforeend','<b>✓ <span class="sr-only">Completada</span></b>');
  }
 }
 $('#pilot-brand').innerHTML=logoArt+'<span>ISAAC</span><i aria-hidden="true">.</i>';
 document.addEventListener('click',event=>{
  if(event.target.closest('a.skip')){event.preventDefault();$('#view-title').focus();return;}
  const button=event.target.closest('button');
  if(!button)return;
  if(button.matches('[data-choice]'))answer(button);
  if(button.id==='print-guide')window.print();
 });
 window.addEventListener('hashchange',show);
 persist();show();
})();
