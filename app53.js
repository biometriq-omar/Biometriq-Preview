/* BIOMETRIQ 5.3.1 — additive, versioned records. Legacy storage is retained. */
'use strict';
const RELEASE53='2026-12-24';
const STAGES53=['Pre-Training','ROM','Workout','Knee Capacity','Athletic Performance','Cancha'];
stages5.splice(0,stages5.length,...STAGES53);
const LABEL53={'Pre-Training':'Pre-Training','ROM':'ROM','Workout':'Workout','Knee Capacity':'Knee Capacity','Athletic Performance':'Athletic Performance','Cancha':'Cancha'};
const oldRoutine53=routine, oldLog53=log, oldProgress53=prog5, oldReady53=ready, oldStarted53=started51;
const own53=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
const pick53=(o,k,fallback)=>own53(o,k)?o[k]:fallback;
const iso53=e=>/HIMA|PIMA|isom[eé]tr|oscillatory/i.test(e.exercise);
const power53=e=>/lanzamiento|dinámico/i.test(e.exercise);
const sides53=e=>/unilateral|split squat|HIMA|step down|por lado|laterales polea|rotación externa polea/i.test(e.exercise+' '+e.reps)?['izquierdo','derecho']:['bilateral'];
const keys53=e=>['kg',iso53(e)?'seconds':'reps',iso53(e)?'effort':power53(e)?'velocity_perceived':'rir'];
const keyLabels53={kg:'Peso (kg)',reps:'Reps',rir:'RIR',seconds:'Segundos',effort:'Esfuerzo',velocity_perceived:'Velocidad'};
const qHima53={exercise:'HIMA Quadriceps Extension unilateral',sets:1,reps:'15–20 s por lado',rir:'Esfuerzo 3–4/10',rest:'60–90 s',tempo_or_notes:'Sostener carga en un ángulo tolerado, sin movimiento. Sustituye una serie dinámica. No forzar el arco doloroso.'};
const qPima53={exercise:'PIMA Quadriceps Extension unilateral',sets:2,reps:'5–8 s por lado',rir:'Submáximo',rest:'60–90 s',tempo_or_notes:'Empujar contra una resistencia fija; sin movimiento. Ángulo tolerado. Alternar con oscilatorios, no duplicar.'};
const qOsc53={exercise:'Oscillatory Isometrics split squat unilateral',sets:2,reps:'15 s por lado',rir:'Controlado',rest:'60–90 s',tempo_or_notes:'Split squat asistido, oscilaciones pequeñas y controladas en ángulo tolerado. No añadir al PIMA de cuádriceps.'};
function historicWorkout53(s){return s.date<RELEASE53||s.status?.startsWith('complete')||s.logs?.length>0||Object.keys(s.exerciseDone51||{}).length>0||Object.keys(s.approved_override||{}).length>0||Object.keys(s.override_rir||{}).length>0||s.stage5?.Workout;}
function fridayMode53(date){let n=Math.floor((Date.parse(date)-Date.parse('2026-12-25'))/604800000);return ((n%2)+2)%2===0?'PIMA':'Oscillatory';}
routine=function(){
  let s=session();
  if(Array.isArray(s.workoutPlan53))return s.workoutPlan53;
  let r=oldRoutine53();
  if(historicWorkout53(s))return r;
  if(!['LOWER BODY 1','LOWER BODY 3'].includes(s.routine))return r;
  let a=r.map(e=>({...e})),i=a.findIndex(e=>e.exercise==='Extensión unilateral');
  if(i>=0){a[i].sets=1;let newE=s.routine==='LOWER BODY 1'?qHima53:fridayMode53(s.date)==='PIMA'?qPima53:qOsc53;a.splice(i+1,0,{...newE});}
  return a;
};
function freezeWorkout53(){
  let s=ensure();
  if(!historicWorkout53(s)&&!s.workoutPlan53){s.workoutPlan53=routine().map(e=>({...e}));s.deepRoutine52=true;save();}
}
log=function(i,side){freezeWorkout53();return oldLog53(i,side);};
function range53(n,min,max){return Number.isFinite(n)&&n>=min&&n<=max;}
function sleepCat53(n){return num5(n)==null?null:n<6?'lt6':n<=8?'6to8':'gt8';}
function preValues53(s){let p=s.pre_training||{},q=s.pre53||{};return {sleep:pick53(q,'sleep',sleepCat53(p.sleep)),quality:pick53(q,'quality',num5(p.quality)),energy:pick53(q,'energy',num5(p.energy)),pain:pick53(q,'pain',num5(p.pain)),days:pick53(q,'days',num5(p.days))};}
function preValid53(p){return ['lt6','6to8','gt8'].includes(p.sleep)&&range53(p.quality,1,10)&&range53(p.energy,1,10)&&range53(p.pain,0,10)&&range53(p.days,1,5);}
function readyValue53(s){
  let p=preValues53(s);
  if(!preValid53(p))return null;
  const sleepPoints={lt6:.5,'6to8':.875,gt8:1};
  return Math.round((12.5*sleepPoints[p.sleep]+12.5*p.quality/10+20*p.energy/10+25*(1-p.pain/10)+10*Math.max(0,1-p.days/7))/80*100);
}
ready=function(){let s=session();
  if(!s.pre53&&s.date<RELEASE53){let historical=oldReady53();if(historical!=='—')return historical;}
  return readyValue53(s)??'—';
};
function setPre53(k,v){put(['pre53',k],v);refreshStages53();let n=$('ready53');if(n)n.textContent=ready()+(ready()==='—'?'':'%');document.querySelectorAll('[data-pre53]').forEach(b=>{let z=preValues53(session())[b.dataset.pre53];b.classList.toggle('chosen53',String(z)===b.dataset.value53);b.setAttribute('aria-pressed',String(z)===b.dataset.value53?'true':'false');});}
function option53(k,val,label,p){return '<button type="button" class="option53 '+(String(p[k])===String(val)?'chosen53':'')+'" data-pre53="'+esc(k)+'" data-value53="'+esc(val)+'" aria-pressed="'+(String(p[k])===String(val))+'" onclick="setPre53('+esc(JSON.stringify(k))+','+esc(JSON.stringify(val))+')">'+esc(label)+'</button>';}
function choices53(k,title,min,max,p){return '<div class="choiceGroup53"><strong>'+esc(title)+'</strong><div class="choices53">'+Array.from({length:max-min+1},(_,i)=>option53(k,min+i,min+i,p)).join('')+'</div></div>';}
function prePage53(){let p=preValues53(session());return section('Pre-Training','<div class="choiceGroup53"><strong>Sueño</strong><div class="sleep53">'+[['lt6','Menos de 6 horas'],['6to8','Entre 6 y 8 horas'],['gt8','Más de 8 horas']].map(([v,l])=>option53('sleep',v,l,p)).join('')+'</div></div>'+choices53('quality','Calidad del sueño',1,10,p)+choices53('energy','Energía',1,10,p)+choices53('pain','Dolor',0,10,p)+choices53('days','Días consecutivos',1,5,p)+'<div class="tile"><small>Readiness orientativo</small><div class="big" id="ready53">'+ready()+(ready()==='—'?'':'%')+'</div><small>No es una autorización médica.</small></div>');}
function romValues53(s){let r=s.rom53||{},a=s.rom_after||{},b=s.rom_before||{};return {flexion:pick53(r,'flexion',a.flexion??b.flexion??null),deficitExtension:pick53(r,'deficitExtension',a.deficitExtension??b.deficitExtension??null)};}
function setRom53(k,v){put(['rom53',k],v===''?null:Number(v));refreshStages53();}
function romPage53(){let v=romValues53(session());return section('ROM · medición diaria','<div class="grid">'+[['flexion','Flexión (°)'],['deficitExtension','Extensión (° de déficit)']].map(([k,l])=>'<label>'+l+'<input type="number" inputmode="decimal" step="any" value="'+esc(v[k])+'" oninput="setRom53(\''+k+'\',this.value)"></label>').join('')+'</div><small>0° = extensión completa. Mantén la convención de déficit utilizada en tus registros anteriores.</small>');}
function mobilityPage53(){let s=session(),day=Number(s.routine?.match(/\d+$/)?.[0])-1;let html=C.rom_2_0.exercises.map((e,i)=>'<div class="mobRow53"><label><span><input type="checkbox" onchange="toggleRom('+i+',this.checked)" '+(romChecked(s,i)?'checked':'')+'> '+esc(e)+'</span></label>'+guide(e)+'</div>').join('');if(s.routine.startsWith('LOWER')&&day>=0){let entries=(C.mobility_3_0.complements_by_day[day]||[]).map(i=>[i,C.mobility_3_0.library[i-1]]).filter(x=>x[1]);html+='<h3>Movilidad complementaria</h3>'+entries.map(([i,e])=>'<div class="mobRow53"><label><span><input type="checkbox" '+(s.mobility53?.[i]?'checked':'')+' onchange="put([\'mobility53\','+i+'],this.checked)"> '+esc(e)+'</span></label>'+guide(e)+'</div>').join('');}return '<details class="mobility53"><summary>Ejercicios ROM & Mobility</summary>'+html+'</details>';}
function numeric53(path,label,value,kind='decimal',extra=''){
 const step=kind==='numeric'?'1':'any';return '<label>'+esc(label)+'<input type="number" inputmode="'+kind+'" step="'+step+'" '+extra+' value="'+esc(value)+'" oninput="'+esc('put('+JSON.stringify(path)+',this.value===""?null:Number(this.value))')+'"></label>';
}
function workoutField53(i,side,j,k,v){let kind=['reps','rir','velocity_perceived'].includes(k)?'numeric':'decimal';return '<label>'+esc(keyLabels53[k])+'<input type="number" inputmode="'+kind+'" step="'+(kind==='numeric'?'1':'any')+'" min="0" value="'+esc(v)+'" oninput="setval('+i+',\''+side+'\','+j+',\''+k+'\',this.value);refreshStages53()"></label>';}
const sourceVid53='https://www.youtube.com/watch?v=E9HzO5ACU1A';
const references53={
 'HIMA Quadriceps Extension unilateral':{photo:'Leg_Extensions',url:sourceVid53+'&t=183s',note:'Foto de la máquina; la referencia del video muestra la variante isométrica.'},
 'PIMA Quadriceps Extension unilateral':{photo:'Leg_Extensions',url:sourceVid53+'&t=198s',note:'Foto de la máquina, no de resistencia fija; consultar la ejecución del PIMA.'},
 'Oscillatory Isometrics split squat unilateral':{url:sourceVid53+'&t=213s',photo:'Dumbbell_Lunges',note:'La foto muestra la posición de split squat; las oscilaciones se consultan en el video.'},
 'Resisted Tibial Internal Rotation':{url:sourceVid53+'&t=131s',url2:'https://www.physioprint.org/en/exercise/seated-knee-internal-rotation-against-a-band'},
 'Resisted Tibial External Rotation':{url:sourceVid53+'&t=147s'},
 'Terminal Knee Extension (TKE)':{photoUrl:'https://www.adamkempfitness.com/wp-content/uploads/2025/03/TKE-Exercise.jpg',url:'https://www.adamkempfitness.com/tke-exercise-benefits/'},
 'Reverse Walking':{photoUrl:'https://assets.telegraphindia.com/abp/2025/May/1748168207_treadmill.jpg',url:sourceVid53+'&t=162s'},
 'Star Excursion Balance':{photoUrl:'https://cdn.rankyak.com/120399/10-star-excursion-balance-reach.png',url:'https://achillesfootandankle.com/ankle-stability-exercises/'},
 'RDL multidireccional':{photo:'Single_Leg_Deadlift',note:'Variante ilustrativa del RDL unilateral.'},
 'Wall Drill March':{photoUrl:'https://robertsontrainingsystems.com/wp-content/uploads/2016/01/IMG_0166.jpg',url:'https://robertsontrainingsystems.com/blog/dissecting-the-wall-drill/'},
 'Bicicleta zona 2':{photo:'Bicycling_Stationary'}
};
function guide53(name,notes=''){let ref=references53[name];if(!ref)return guide(name,notes);let imgs=ref.photo?[0,1].map(i=>photoBase+ref.photo+'/'+i+'.jpg'):ref.photoUrl?[ref.photoUrl]:[];return '<details class="guide"><summary>Guía de ejecución</summary><p>'+esc(notes)+'</p>'+ (imgs.length?'<div class="photoGrid guide53">'+imgs.map((u,i)=>'<div><img loading="lazy" src="'+esc(u)+'" alt="Referencia de '+esc(name)+'" onerror="photoError(this)"><small hidden>Foto no disponible; consulta el enlace.</small></div>').join('')+'</div>':'')+(ref.note?'<small>'+esc(ref.note)+'</small>':'')+(ref.url?'<p><a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">Ver referencia de ejecución ↗</a></p>':'')+(ref.url2?'<p><a href="'+esc(ref.url2)+'" target="_blank" rel="noopener noreferrer">Ver posición y técnica ↗</a></p>':'')+'</details>';}
function workoutDetail53(e,i){
 let s=session(),n=s.approved_override?.[i]??e.sets;
 let history=rows5().filter(x=>x.date<s.date&&x.logs?.some(l=>canon5(l.exercise)===canon5(e.exercise))).at(-1);
 let prior=history?section('Último registro · '+history.date,history.logs.filter(l=>canon5(l.exercise)===canon5(e.exercise)).map(l=>'<p>'+esc(l.side)+': '+l.sets.filter(Boolean).map(z=>esc(z.kg??'—')+' kg × '+esc(z.reps??z.seconds??'—')+' · '+esc(z.rir??z.effort??z.velocity_perceived??'—')).join(' / ')+'</p>').join('')):'';
 let html=section(esc(e.exercise),'<p>'+n+' × '+esc(e.reps)+' · '+esc(s.override_rir?.[i]??e.rir)+' · Descanso '+esc(e.rest)+'</p><p>'+esc(e.tempo_or_notes)+'</p>'+guide53(e.exercise,e.tempo_or_notes)+sides53(e).map(side=>{let l=(s.logs||[]).find(l=>canon5(l.exercise)===canon5(e.exercise)&&(l.side||'bilateral')===side);
 return '<h4>'+esc(side)+'</h4>'+Array.from({length:n},(_,j)=>'<small>Serie '+(j+1)+'</small><div class="set set53">'+keys53(e).map(k=>workoutField53(i,side,j,k,l?.sets?.[j]?.[k])).join('')+'</div>').join('');}).join('')+'<button onclick="timer('+((parseInt(e.rest)||60)*(e.rest.includes('min')?60:1))+')">Descanso</button>');
 return prior+html+'<details><summary>Ajustes de series autorizados</summary><label>Series acordadas<input type="number" min="1" max="12" inputmode="numeric" value="'+esc(n)+'" onchange="if(+this.value>=1&&+this.value<=12){freezeWorkout53();put([\'approved_override\','+i+'],+this.value);render()}"></label><label>RIR acordado<input value="'+esc(s.override_rir?.[i])+'" onchange="freezeWorkout53();put([\'override_rir\','+i+'],this.value||null);render()"></label></details><button onclick="selectExercise51(Math.max(0,ex5-1),false)">Anterior</button><button class="primary" onclick="finishExercise51()">Finalizar ejercicio</button>';
}
exerciseDone51=function(i){let s=session(),e=routine()[i];if(!e)return false;if(s.exerciseDone51?.[i])return true;let n=s.approved_override?.[i]??e.sets;return sides53(e).every(side=>{let l=s.logs?.find(l=>canon5(l.exercise)===canon5(e.exercise)&&(l.side||'bilateral')===side);return Array.from({length:n},(_,j)=>keys53(e).every(k=>num5(l?.sets?.[j]?.[k])!=null)).every(Boolean);});};
const oldFinishExercise53=finishExercise51;
finishExercise51=function(){if(ex5<0)return;freezeWorkout53();oldFinishExercise53();};
function workoutPage53(){let r=routine();if(!r.length)return section('Workout','<p>No hay fuerza programada.</p>');ex5=Math.max(-1,Math.min(ex5,r.length-1));
return '<h2>Daily Workout</h2><div id="clock5"></div><div class="exlist51">'+r.map((e,i)=>'<button class="'+(exerciseDone51(i)?'done51 ':'')+(ex5===i?'sel51':'')+'" aria-expanded="'+(ex5===i)+'" onclick="selectExercise51('+i+')">'+(exerciseDone51(i)?'✓':i+1+'.')+' '+esc(e.exercise)+'</button>'+(ex5===i?'<div id="exerciseAnchor51" class="exerciseDetail51">'+workoutDetail53(e,i)+'</div>':'')).join('')+'</div><button class="primary" onclick="finishWorkout51()">Finalizar fuerza</button><small>La carga no se modifica automáticamente. Revisa dolor, ROM y recuperación antes de progresar.</small>';}
const ex53=(id,exercise,sets,rx,side,fields,notes, optional=false)=>({id,exercise,sets,rx,side,fields,notes,optional});
const KC53={
 'UPPER BODY 1':[
  ex53('tibial-in','Resisted Tibial Internal Rotation',2,'10 por lado · descanso 45–60 s',true,['reps','resistance','angle','intensity','pain','pressure','quality','notes'],'Sentado, muslo estable; liga ligera previamente tolerada. No forzar.'),
  ex53('tibial-out','Resisted Tibial External Rotation',2,'10 por lado · descanso 45–60 s',true,['reps','resistance','angle','intensity','pain','pressure','quality','notes'],'Sentado, muslo estable; liga ligera previamente tolerada. No pivotar con el pie fijo.'),
  ex53('tke','Terminal Knee Extension (TKE)',2,'1–2 × 10 · pausa 2 s · descanso 45–60 s',true,['reps','resistance','angle','seconds','pain','quality','notes'],'Resistencia ligera, sin hiperextensión. La segunda serie es opcional según tolerancia.')],
 'UPPER BODY 2':[ex53('reverse-walking','Reverse Walking',1,'3–5 min · 0% inclinación',false,['minutes','speed','incline','intensity','pain','pressure','quality','notes'],'Después de calentar, velocidad baja, apoyo disponible. Sustituye acondicionamiento adicional.')],
 'UPPER BODY 3':[
  ex53('tibial-in','Resisted Tibial Internal Rotation',2,'10 por lado · descanso 45–60 s',true,['reps','resistance','angle','intensity','pain','pressure','quality','notes'],'Sentado, muslo estable; liga ligera previamente tolerada. No forzar.'),
  ex53('tibial-out','Resisted Tibial External Rotation',2,'10 por lado · descanso 45–60 s',true,['reps','resistance','angle','intensity','pain','pressure','quality','notes'],'Sentado, muslo estable; liga ligera previamente tolerada. No pivotar con el pie fijo.')]
};
const AP53={
 'LOWER BODY 1':[
  ex53('snap','Snap Downs',2,'4 · submáximo',false,['reps','contacts','intensity','pain','quality','notes'],'Aterrizaje controlado; antes de fuerza si hay buena recuperación.'),
  ex53('pogo','Pogo Jumps',2,'8 · baja amplitud',false,['reps','contacts','intensity','pain','quality','notes'],'Contactos de baja amplitud, no duplicar cancha.'),
  ex53('cmj','Countermovement Jump',2,'3 · submáximo',false,['reps','contacts','height','intensity','pain','quality','notes'],'No buscar récords; calidad antes que altura.')],
 'LOWER BODY 2':[
  ex53('star','Star Excursion Balance',2,'3 por dirección/lado',true,['reps','distanceCm','quality','pain','notes'],'Alcances controlados, anotar dirección si se mide distancia.'),
  ex53('balance','Equilibrio unipodal',2,'30 s por lado',true,['seconds','quality','pain','notes'],'Control y estabilidad.'),
  ex53('rdl-multi','RDL multidireccional',1,'5 por lado · sin carga inicialmente',true,['reps','kg','quality','pain','notes'],'Asistido si es necesario, evita torsión dolorosa.'),
  ex53('perturb','Perturbaciones unipodales',1,'Opcional · dosificar según tolerancia',true,['seconds','quality','pain','notes'],'Solo si tolerado; asistencia disponible.',true)],
 'UPPER BODY 2':[
  ex53('wall','Wall Drill March',2,'6 por lado',true,['reps','quality','pain','notes'],'Sin impacto, posición de aceleración.'),
  ex53('accel5','Aceleración 5 m',3,'5 m · 60–70% percibido',false,['distance','time','intensity','pain','quality','notes'],'Recuperación completa; antes de fuerza si no duplica cancha.'),
  ex53('accel10','Aceleración 10 m',3,'10 m · 60–70% percibido',false,['distance','time','intensity','pain','quality','notes'],'No forzar velocidad; recuperación completa.')],
 'LOWER BODY 3':[
  ex53('broad','Broad Jumps',2,'3 · submáximo',false,['reps','contacts','distanceCm','intensity','pain','quality','notes'],'Aterrizaje controlado; no duplicar cancha.'),
  ex53('brake','Aceleración y frenado',3,'10 m',false,['distance','time','intensity','pain','quality','notes'],'Frenado progresivo, controlar una técnica estable.'),
  ex53('shuffle','Desplazamientos defensivos',2,'5 m por lado',true,['distance','time','intensity','pain','quality','notes'],'Intensidad moderada, registrar dirección.'),
  ex53('cod45','Cambios de dirección a 45°',2,'2 por lado · moderado',true,['reps','intensity','pain','quality','notes'],'No pivotar en ángulos dolorosos; solo si autorizado y tolerado.')],
 'UPPER BODY 3':[ex53('bike','Bicicleta zona 2',1,'20–25 min · opcional',false,['minutes','intensity','hr','pain','quality','notes'],'Conversacional; omitir si la carga de cancha ya es suficiente.',true)]
};
const MF53={reps:['Repeticiones','numeric'],kg:['Peso (kg)','decimal'],seconds:['Tiempo de contracción / ejecución (s)','decimal'],angle:['Ángulo (°)','decimal'],resistance:['Liga / resistencia','text'],intensity:['Esfuerzo percibido %','decimal'],pain:['Dolor 0–10','numeric'],pressure:['Presión posterior 0–10','numeric'],quality:['Calidad 0–10','numeric'],notes:['Observaciones','text'],minutes:['Minutos','decimal'],speed:['Velocidad km/h','decimal'],incline:['Inclinación %','decimal'],contacts:['Contactos','numeric'],height:['Altura salto (cm)','decimal'],distance:['Distancia (m)','decimal'],distanceCm:['Distancia (cm)','decimal'],time:['Tiempo (s)','decimal'],hr:['FC media (lpm)','numeric']};
const modKey53=t=>t==='Knee Capacity'?'knee':'athletic';
function scheduled53(t,s=session()){
 if(s.date<RELEASE53&&!s.modules53?.[modKey53(t)])return [];
 let list=(t==='Knee Capacity'?KC53:AP53)[s.routine]||[];
 return list;
}
function modStatus53(t,s=session()){let a=s.modules53?.[modKey53(t)];return a?.status||null;}
function modComplete53(t,s=session()){return ['complete','court'].includes(modStatus53(t,s));}
function applicable53(t,s=session()){
 if(t==='Knee Capacity')return scheduled53(t,s).length>0;
 if(t==='Athletic Performance')return scheduled53(t,s).length>0;
 if(t==='Workout')return routine().length>0;
 return true;
}
function modSetPath53(t,e,side,j,k){return ['modules53',modKey53(t),'sets',e.id,side,String(j),k];}
function modSaved53(t,e,side,j){return session().modules53?.[modKey53(t)]?.sets?.[e.id]?.[side]?.[j]||{};}
function modSides53(e){return e.side?['izquierdo','derecho']:['bilateral'];}
function modExDone53(t,e){let a=session().modules53?.[modKey53(t)];return !!a?.exDone?.[e.id]||modSides53(e).every(side=>Array.from({length:e.sets},(_,j)=>modSaved53(t,e,side,j).done===true).every(Boolean));}
let openMod53='';
function selectMod53(id){openMod53=openMod53===id?'':id;render();if(openMod53)document.getElementById('mod-'+id)?.scrollIntoView({block:'nearest'});}
function modField53(t,e,side,j,k){let [l,kind]=MF53[k],path=modSetPath53(t,e,side,j,k),v=modSaved53(t,e,side,j)[k];if(kind==='text')return '<label>'+esc(l)+'<input type="text" value="'+esc(v)+'" oninput="'+esc('put('+JSON.stringify(path)+',this.value||null)')+'"></label>';let extra=['pain','pressure','quality'].includes(k)?'min="0" max="10"':k==='intensity'?'min="0" max="100"':'min="0"';return numeric53(path,l,v,kind,extra);}
function modDetail53(t,e){return '<section><p>'+esc(e.rx)+'</p><p>'+esc(e.notes)+'</p>'+guide53(e.exercise,e.notes)+modSides53(e).map(side=>'<h4>'+esc(side)+'</h4>'+Array.from({length:e.sets},(_,j)=>'<div class="moduleSet53"><small>Serie '+(j+1)+'</small><div class="grid">'+e.fields.map(k=>modField53(t,e,side,j,k)).join('')+'</div><label><span><input type="checkbox" '+(modSaved53(t,e,side,j).done?'checked':'')+' onchange="'+esc('put('+JSON.stringify(modSetPath53(t,e,side,j,'done'))+',this.checked);refreshStages53()')+'"> Serie completada</span></label></div>').join('')).join('')+'<button class="primary" onclick="finishModEx53('+esc(JSON.stringify(t))+','+esc(JSON.stringify(e.id))+')">Finalizar ejercicio</button></section>';}
function finishModEx53(t,id){let e=scheduled53(t).find(x=>x.id===id);if(!e)return;if(!modExDone53(t,e)&&!confirm('¿Finalizar este ejercicio con registro parcial?'))return;put(['modules53',modKey53(t),'exDone',id],true);openMod53='';render();}
function finishMod53(t,status){let list=scheduled53(t);if(!list.length)return;if(status==='complete'&&!list.filter(e=>!e.optional).every(e=>modExDone53(t,e))&&!confirm('Hay ejercicios pendientes. ¿Finalizar el módulo con registro parcial?'))return;if(status==='court'&&!confirm('¿Confirmas que el estímulo ya se realizó en cancha? No se añadirán series ni contactos ficticios.'))return;put(['modules53',modKey53(t),'status'],status);if(status==='complete'||status==='court')put(['stage5',t],true);else put(['stage5',t],false);go5(nextAfter53(t));}
function modulePage53(t){let list=scheduled53(t),status=modStatus53(t);if(!list.length)return section(t,'<p>No programado hoy.</p>');let msg=t==='Athletic Performance'?'Realizar potencia/velocidad antes de fuerza, solo con recuperación favorable. Si ya entrenaste en cancha, registra el estímulo allí y no lo dupliques.':'Usa el rango y resistencia previamente tolerados; ante dolor o síntomas mecánicos, no fuerces ni progreses.';return section(t,'<p>'+esc(msg)+'</p>'+(status?'<small>Estado: '+esc(status==='court'?'Realizado en cancha':status==='complete'?'Completado':'Omitido')+'</small>':''))+'<div class="exlist51">'+list.map(e=>'<button id="mod-'+esc(e.id)+'" class="'+(modExDone53(t,e)?'done51 ':'')+(openMod53===e.id?'sel51':'')+'" aria-expanded="'+(openMod53===e.id)+'" onclick="selectMod53('+esc(JSON.stringify(e.id))+')">'+(modExDone53(t,e)?'✓ ':'')+esc(e.exercise)+(e.optional?' · opcional':'')+'</button>'+(openMod53===e.id?'<div class="exerciseDetail51">'+modDetail53(t,e)+'</div>':'')).join('')+'</div><button class="primary" onclick="finishMod53('+esc(JSON.stringify(t)) +',\'complete\')">Finalizar módulo</button>'+(t==='Athletic Performance'?'<button class="stage" onclick="finishMod53(\'Athletic Performance\',\'court\')">Estímulo realizado en cancha</button>':'')+'<button class="stage" onclick="finishMod53('+esc(JSON.stringify(t)) +',\'skipped\')">Omitir hoy</button>';}
function moduleTerminal53(t){return modComplete53(t)||modStatus53(t)==='skipped';}
done5=function(t){let s=session();if(t==='Pre-Training')return s.stage5?.[t]===true||preValid53(preValues53(s))||(s.date<RELEASE53&&s.status?.startsWith('complete'));if(t==='ROM'){let v=romValues53(s);return s.stage5?.ROM===true||(num5(v.flexion)!=null&&num5(v.deficitExtension)!=null);}if(t==='Workout')return !!s.stage5?.Workout||s.status?.startsWith('complete')||(routine().length>0&&routine().every((e,i)=>exerciseDone51(i)));if(t==='Knee Capacity'||t==='Athletic Performance')return modComplete53(t);return !!s.stage5?.Cancha||s.court_actual?.skipped===true;};
function stageState53(t){if(!applicable53(t))return 'off';if(done5(t))return 'done';if(['Knee Capacity','Athletic Performance'].includes(t)&&modStatus53(t)==='skipped')return 'skipped';return 'pending';}
function stageText53(t){let state=stageState53(t),a=state==='off'?'No programado':state==='done'?((['Knee Capacity','Athletic Performance'].includes(t)&&modStatus53(t)==='court')?'En cancha':'Completado'):state==='skipped'?'Omitido':'Pendiente';return '<span>'+esc(LABEL53[t])+'</span><small>'+esc(a)+'</small>';}
function stageMenu53(){return '<div class="sticky51"><div class="stagegrid51 stages53">'+STAGES53.map(t=>'<button type="button" data-stage53="'+esc(t)+'" class="'+(stageState53(t)==='done'?'done51 ':['off','skipped'].includes(stageState53(t))?'off53 ':'')+(tab===t?'sel51':'')+'" '+(stageState53(t)==='off'?'disabled':'')+' onclick="go5('+esc(JSON.stringify(t))+')">'+stageText53(t)+'</button>').join('')+'</div></div>';}
function refreshStages53(){document.querySelectorAll('[data-stage53]').forEach(b=>{let t=b.dataset.stage53,state=stageState53(t);b.classList.toggle('done51',state==='done');b.classList.toggle('off53',['off','skipped'].includes(state));b.innerHTML=stageText53(t);b.disabled=state==='off';});if(tab==='Workout')document.querySelectorAll('.exlist51 > button').forEach((b,i)=>{let e=routine()[i];if(!e)return;let done=exerciseDone51(i);b.classList.toggle('done51',done);b.textContent=(done?'✓':i+1+'.')+' '+e.exercise;});}
document.addEventListener('change',refreshStages53);
const FLOW53=['Pre-Training','ROM','Knee Capacity','Athletic Performance','Workout','Cancha'];
function nextAfter53(t){let i=FLOW53.indexOf(t);return FLOW53.slice(i+1).find(z=>applicable53(z)&&!done5(z)&&!(['Knee Capacity','Athletic Performance'].includes(z)&&moduleTerminal53(z)))||'Inicio';}
finish5=function(t){if(t==='Workout'){freezeWorkout53();put(['stage5','Workout'],true);if(!['DESCANSO','LIBRE'].includes(session().routine)&&!session().status?.startsWith('complete'))put(['status'],'complete');}else{if(t==='Pre-Training'&&!preValid53(preValues53(session()))&&!confirm('Faltan indicadores. ¿Guardar registro parcial?'))return;if(t==='ROM'){let v=romValues53(session());if((num5(v.flexion)==null||num5(v.deficitExtension)==null)&&!confirm('Faltan grados. ¿Guardar registro parcial?'))return;}put(['stage5',t],true);}go5(nextAfter53(t));};
function next5(){let t=FLOW53.find(t=>applicable53(t)&&!done5(t)&&!(['Knee Capacity','Athletic Performance'].includes(t)&&moduleTerminal53(t)));go5(t||(routine().length?'Workout':'Inicio'));}
const jump53=go5;
go5=function(t){if(['Post','24h','Deep Flexion','Deep Analytics'].includes(t))t='Historial';openMod53='';jump53(t);};
started51=function(s){return oldStarted53(s)||!!(s.pre53||s.rom53||s.modules53||s.workoutPlan53);};
function courtPage53(){let s=session(),a=s.court_actual||{};return section('Cancha',fields('court_actual',[['type','Tipo','text'],['minutes','Minutos'],['rpe','RPE 0–10'],['notes','Notas','text']])+fields('court_actual',[['shots','Tiros realizados'],['made','Tiros anotados'],['fatigue','Fatiga'],['pain','Dolor']])+'<p>Carga: '+esc(num5(a.minutes)!=null&&num5(a.rpe)!=null?a.minutes*a.rpe+' UA':'—')+'</p><label>¿Incluida en minutos gym?<select onchange="put([\'court_actual\',\'includedGym\'],this.value||null)"><option value="">—</option>'+['Sí','No'].map(x=>'<option '+(a.includedGym===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><button class="stage" onclick="put([\'court_actual\',\'skipped\'],true);finish5(\'Cancha\')">Hoy no entrené en cancha</button>');}
function appNav53(){ $('nav').innerHTML=['Inicio','Plan','Análisis','Biblioteca','Perfil'].map(t=>'<button class="'+(tab===t?'active':'')+'" onclick="go5('+esc(JSON.stringify(t))+')">'+({Inicio:'⌂',Plan:'▦',Análisis:'↗',Biblioteca:'▤',Perfil:'◎'})[t]+'<br>'+t+'</button>').join('');}
function home53(){let s=session(),p=plan(),rows=rows5().filter(x=>x.date<=s.date),last=rows.filter(x=>num5(romValues53(x).flexion)!=null||num5(romValues53(x).deficitExtension)!=null).at(-1),v=last?romValues53(last):{},count=Object.values(db.sessions).filter(x=>x.status?.startsWith('complete')).length;
 return section('Today’s Workout','<small>'+esc(s.date)+' · Semana '+esc(p.week??'—')+'</small><h2>'+esc(s.routine)+'</h2>'+(HOLIDAYS53[s.date]?(p.routine==='DESCANSO'?'<p><small>Gimnasio cerrado · LOWER BODY 3 pasa al sábado y UPPER BODY 3 al domingo.</small></p>':'<p><small>Ajuste festivo · se mantiene el orden de las sesiones.</small></p>'):'')+'<div class="tiles"><div class="tile"><small>READINESS</small><div class="big">'+ready()+(ready()==='—'?'':'%')+'</div></div><div class="tile"><small>ÚLTIMO ROM '+esc(last?.date??'')+'</small><div class="big">'+esc(v.flexion??'—')+'°</div>Déficit '+esc(v.deficitExtension??'—')+'°</div></div><button class="primary" onclick="next5()">'+(s.status?.startsWith('complete')?'Continuar / ver sesión':started51(s)?'Continuar entrenamiento':'Comenzar entrenamiento')+'</button><small>'+count+'/48 sesiones completadas</small><div class="bar"><i style="width:'+Math.min(100,count/48*100)+'%"></i></div>')+stageMenu53();}
function stageHead53(){return '<button onclick="go5(\'Inicio\')">← Inicio</button><p><small>'+esc(session().routine)+' · Semana '+esc(plan().week??'—')+'</small></p>'+stageMenu53();}

/* Existing analytics and historical records retained. */
prog5=function(s,name){if(s.date<RELEASE53||(!s.pre53&&s.follow_24h))return oldProgress53(s,name);
 let p=preValues53(s),z=sets5(s,name);
 if(num5(p.pain)!=null&&p.pain>=5)return 'No aumentar. Revisar síntomas con tu equipo clínico.';
 if(!z.length)return 'Sin registro.';
 return 'Mantener hasta comprobar tolerancia, técnica y recuperación. Sin aumentos automáticos.';};
let filter53=30;
function analyticsExtra53(){
 let all=rows5(),from=Date.parse(session().date)-(filter53-1)*864e5,rs=all.filter(x=>filter53===0||Date.parse(x.date)>=from&&x.date<=session().date);
 return section('Seguimiento actual','<div class="choices53 filters53">'+[[7,'7 días'],[14,'14 días'],[30,'30 días'],[0,'Todo']].map(([n,l])=>'<button class="'+(filter53===n?'chosen53':'')+'" onclick="filter53='+n+';render()">'+l+'</button>').join('')+'</div><small>Los datos históricos no se transforman en ceros.</small>')+
 chart5('Flexión diaria',rs.map(x=>[x.date,num5(romValues53(x).flexion)]),'°')+
 chart5('Déficit de extensión diario',rs.map(x=>[x.date,num5(romValues53(x).deficitExtension)]),'°')+
 chart5('Dolor pre-entrenamiento',rs.map(x=>[x.date,num5(preValues53(x).pain)]),'/10')+
 chart5('Readiness simplificado',rs.map(x=>[x.date,x.pre53?readyValue53(x):null]),'%')+
 section('Knee Capacity & Athletic Performance',rs.filter(x=>x.modules53).map(x=>'<details><summary>'+esc(x.date)+' · '+esc(x.modules53.knee?.status??'—')+' / '+esc(x.modules53.athletic?.status??'—')+'</summary><pre class="archive53">'+esc(JSON.stringify(x.modules53,null,2))+'</pre></details>').join('')||'<small>Sin registros todavía</small>');
}
function archives53(){return section('Registros históricos',rows5().filter(x=>x.rom_before||x.rom_after||x.post_training||x.follow_24h||x.deepFlexion52||x.pre_training||x.logs?.length).map(x=>'<details><summary>'+esc(x.date)+' · '+esc(x.routine)+'</summary><pre class="archive53">'+esc(JSON.stringify(Object.fromEntries(['pre_training','rom_before','rom_after','rom_done','logs','post_training','follow_24h','deepFlexion52'].filter(k=>x[k]!=null).map(k=>[k,x[k]])),null,2))+'</pre></details>').join('')||'<small>Sin registros históricos.</small>');}
function libraryExtra53(){let seen=new Set(Object.keys(photoMap)),all=[qHima53,qPima53,qOsc53,...Object.values(KC53).flat(),...Object.values(AP53).flat()];return section('Knee Capacity y Athletic Performance',all.filter(e=>!seen.has(e.exercise)&&seen.add(e.exercise)).map(e=>'<details><summary>'+esc(e.exercise)+'</summary><p>'+esc(e.rx??e.reps)+' · '+esc(e.notes??e.tempo_or_notes)+'</p>'+guide53(e.exercise,e.notes??e.tempo_or_notes)+'</details>').join(''));}
function render53(){
 document.body.classList.toggle('light',theme5==='light');document.body.classList.toggle('training',STAGES53.includes(tab));
 const m=$('main');appNav53();
 if(tab==='Inicio')m.innerHTML=home53();
 else if(STAGES53.includes(tab)){
  let body=tab==='Pre-Training'?prePage53():tab==='ROM'?romPage53()+mobilityPage53():tab==='Workout'?workoutPage53():tab==='Cancha'?courtPage53():modulePage53(tab);
  m.innerHTML=stageHead53()+body+(['Pre-Training','ROM','Cancha'].includes(tab)?'<button class="primary" onclick="finish5('+esc(JSON.stringify(tab))+')">Guardar y continuar</button>':'');
  showClock5();
 }else{dfRenderBase();if(tab==='Análisis')m.insertAdjacentHTML('afterbegin',analyticsExtra53());if(tab==='Historial')m.insertAdjacentHTML('beforeend',archives53());if(tab==='Biblioteca')m.insertAdjacentHTML('beforeend',libraryExtra53());if(tab==='Perfil')m.insertAdjacentHTML('beforeend','<section><button class="stage" onclick="go5(\'Historial\')">Historial completo</button><small>Actualización de datos compatible con respaldos anteriores.</small></section>');}
 week51();
}
render5=render53;
