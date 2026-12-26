'use strict';
/*DECK*/
// Keep one word list for local games and rooms. Rotate categories, then words.
function drawWord(memory,category,random=Math.random){
 const pick=list=>list[Math.floor(random()*list.length)];
 if(category==='Todas'){
  const keys=Object.keys(bank);
  let options=keys.filter(k=>!memory.round?.includes(k));
  if(!options.length){options=keys.filter(k=>k!==memory.last);memory.round=[]}
  category=pick(options);
  (memory.round??=[]).push(category)
 }
 const list=bank[category].split('|');
 const used=(memory.words??={})[category]??=[];
 let available=list.filter(w=>!used.includes(w));
 if(!available.length){available=list.filter(w=>w!==used.at(-1));used.length=0}
 const word=pick(available);
 memory.last=category;used.push(word);
 return {category,word}
}

// A pair of prompts per card. Voices stay at the table.
const bonds=['Familia','Amistades','Pareja'];
const chapters=['Para recordar','Lo que no se ve','Lo que viene'];
const lengths=[6,12,18];
const prompts=block=>block.trim().split('\n').map(line=>line.split('|'));
const shared=[
prompts(`
¿Qué ruido te devuelve a una casa donde fuiste feliz?|¿Qué estaría pasando detrás de esa puerta?
¿Qué plan improvisado nuestro salió mejor que uno organizado?|¿En qué momento cambió el día?
¿Qué foto que nunca tomamos te gustaría tener?|¿Quién estaría haciendo qué?
¿Qué objeto de tu infancia te gustaría enseñarnos?|¿Qué historia contarías al ponerlo sobre la mesa?
¿Qué comida te hace pensar en alguien que no está aquí?|¿Cómo era comer con esa persona?
¿Qué frase tuya en realidad le copiaste a alguien?|¿Cuándo te descubres diciéndola?
¿Cuándo sentiste que ya podías ser tú con nosotros?|¿Qué hizo alguien para que te relajaras?
¿Qué cosa de tu vida de hace cinco años te daría risa explicarnos hoy?|¿Qué cambió desde entonces?
¿Qué detalle pequeño recuerdas de la última vez que nos reímos mucho?|¿Quién empezó?
¿Qué lugar al que fuimos juntos se siente distinto ahora?|¿Qué te gustaría encontrar si volvieras?
¿De qué fuiste fan en secreto durante una época?|¿Qué te sigue gustando de aquello?
¿Qué día ordinario repetirías una vez más?|¿En qué momento pondrías pausa?
`),
prompts(`
¿Qué te está costando más de lo que se nota?|¿Qué ayuda chiquita sí te serviría esta semana?
¿Cuándo dices «todo bien» para ahorrarte una explicación larga?|¿Qué pregunta te facilitaría contar un poco más?
¿Qué cumplido te cuesta aceptar aunque lo escuches seguido?|¿De quién lo recordarías más?
¿Qué aprendiste a resolver a solas y ya te gustaría compartir?|¿Cómo podría alguien acompañarte sin tomar el control?
¿Qué parte de tu rutina casi nadie aquí conoce?|¿Qué veríamos distinto de ti si pasáramos ese rato contigo?
¿Qué versión tuya seguimos esperando aunque tú ya cambiaste?|¿Cómo se nota el cambio en un día cualquiera?
¿Cómo te das cuenta de que necesitas un rato a solas?|¿Cómo podemos darte ese espacio sin alejarnos?
¿Qué esfuerzo tuyo pasó desapercibido últimamente?|¿Qué te habría gustado escuchar ese día?
¿Qué te entusiasma y te da un poco de pena decir en voz alta?|¿Qué harías si supieras que vamos a celebrar el intento?
¿Qué sueles convertir en chiste cuando te importa mucho?|¿Cómo te gustaría que reaccionáramos?
¿Cuándo te ayuda más el silencio que un consejo?|¿Cómo sabemos si quieres compañía?
¿Qué decisión tuya se entiende mejor con una parte de la historia que casi nunca cuentas?|¿Qué detalle cambiaría nuestra lectura?
`),
prompts(`
¿Qué tradición de diez minutos podríamos empezar entre nosotros?|¿Cuándo sería fácil repetirla?
¿Qué te gustaría que te preguntáramos dentro de un año?|¿Qué respuesta te ilusiona dar?
¿Qué plan sigues postergando porque te gustaría hacerlo acompañado?|¿Cuál sería el primer paso juntos?
¿Qué cosa que hoy hacemos sin pensar extrañarías si dejáramos de vernos tan seguido?|¿Cómo la mantendrías a distancia?
¿Qué parte de tu próxima etapa te gustaría compartir desde el principio?|¿Cómo sabremos cuándo sumarnos?
¿Qué te gustaría aprender de alguien de esta mesa?|¿Cómo sería la primera clase?
¿Qué pregunta te gustaría escuchar la próxima vez que llegues cansado a casa?|¿En qué momento del día?
¿Qué celebración pequeña nos debemos?|¿Cómo la haríamos sin gastar mucho?
¿Qué costumbre nuestra te gustaría que siguiera igual en diez años?|¿Qué tenemos que cuidar para que dure?
¿Qué te gustaría atreverte a hacer mal al principio?|¿Qué haría divertido ese primer intento?
¿Qué gesto te ayudaría a sentirte cerca de nosotros incluso en una semana difícil?|¿Qué señal podrías usar para pedirlo?
¿Qué te gustaría llevarte de esta plática a la vida diaria?|¿Cómo se vería en una tarde normal?
`)];
const specific={
Familia:[
prompts(`
¿Qué cosa de tu casa creías que pasaba en todas las familias?|¿Cómo descubriste que era una costumbre nuestra?
¿Qué hacía alguien de la familia para consentirte sin decirlo?|¿Hoy repites ese gesto con alguien?
¿Qué historia familiar tiene dos versiones y cuál te tocó vivir?|¿Qué detalle recuerdas distinto?
¿A qué edad de tus papás o abuelos te gustaría asomarte un día?|¿Qué les preguntarías antes de que te conocieran?
¿Qué rincón de la casa de antes podrías dibujar de memoria?|¿Quién solía estar ahí?
¿Qué travesura ya se puede contar en la sobremesa?|¿Quién crees que siempre lo supo?
`),
prompts(`
¿Qué papel te tocó en la familia y cuándo te pesa?|¿Qué te gustaría que alguien más hiciera de vez en cuando?
¿Qué aprendiste fuera de casa que aquí te cuesta explicar?|¿Qué ejemplo nos ayudaría a entenderlo?
¿Qué regla familiar te sirvió de niño y hoy cambiarías?|¿Cómo la explicarías a alguien más pequeño?
¿Qué forma de cariño de esta familia tardaste en entender?|¿Cuándo la viste de otra manera?
¿Qué parte de tu vida nos cuesta imaginar porque siempre te vemos en familia?|¿Qué podríamos preguntarte sobre ella?
¿Qué tema dejamos pasar al recoger la mesa y te gustaría retomar con calma?|¿Con qué pregunta sería más fácil empezar?
`),
prompts(`
¿Qué receta familiar te gustaría aprender mientras todavía podemos cocinarla juntos?|¿Qué historia quieres escuchar mientras se cocina?
¿Qué te gustaría que los más chicos de la familia aprendieran al vernos discutir?|¿Qué podríamos hacer en el próximo desacuerdo?
¿Qué historia de la familia merece quedar grabada con la voz de quien la vivió?|¿Qué le preguntarías primero?
¿Qué expectativa familiar preferirías que fuera opcional?|¿Cómo le haríamos saber a alguien que puede elegir?
¿Cómo te gustaría que fueran las reuniones cuando te toque organizarlas?|¿Qué conservarías de las de antes?
¿Qué te gustaría conocer de alguien de aquí más allá de su parentesco contigo?|¿Qué plan a solas propondrías?
`)],
Amistades:[
prompts(`
¿Qué pensaste de mí al principio que hoy te parece absurdo?|¿Qué momento te hizo cambiar de opinión?
¿Qué plan parecía de una sola vez y terminó siendo muy nuestro?|¿Qué tenía de especial?
¿Qué chiste interno sería casi imposible explicarle a alguien nuevo?|¿Te acuerdas del momento exacto en que nació?
¿Qué etapa de tu vida recuerdas por las personas con las que volvías a casa?|¿De qué hablaban en el camino?
¿Cuándo fue la primera vez que alguien de aquí te hizo sentir parte del grupo?|¿Qué hizo sin darse cuenta?
¿Qué mal plan terminó siendo una gran anécdota de nuestra amistad?|¿Qué parte dejarías igual si lo repitiéramos?
`),
prompts(`
¿Cuándo te has sentido lejos del grupo aun estando presente?|¿Qué te habría ayudado a entrar en la conversación?
¿Qué parte de ti se queda fuera cuando siempre te toca hacer reír?|¿Qué te gustaría compartir un día más tranquilo?
¿Qué significa para ti que alguien siga pendiente aunque se escriban poco?|¿Qué gesto reciente recuerdas?
¿Qué te cuesta más decir entre amigos, que no puedes o que no quieres ir?|¿Qué respuesta te daría tranquilidad?
¿Qué favor te da pena pedirnos aunque tú lo harías sin pensarlo?|¿Qué te frena?
¿Qué cosa que antes nos daba risa hoy preferirías que tratáramos con cuidado?|¿Cómo podríamos avisarnos sin hacer un drama?
`),
prompts(`
¿Qué actividad distinta nos ayudaría a conocernos fuera del plan de siempre?|¿A quién se le daría sorprendentemente bien?
¿Cómo te gustaría que retomáramos el contacto después de meses sin vernos?|¿Qué mensaje te sacaría una sonrisa?
¿Qué sueño de alguien de aquí te daría gusto acompañar desde la primera fila?|¿Cómo te gustaría apoyarlo?
¿Qué espacio te gustaría hacerle a esta amistad si alguno se muda?|¿Qué haríamos a distancia?
¿Qué cosa podríamos celebrar entre amigos aunque no haya una fecha especial?|¿Cómo sería la invitación?
¿Qué tipo de amigos te gustaría que fuéramos de viejitos?|¿Qué podemos empezar a hacer desde ahora?
`)],
Pareja:[
prompts(`
¿Qué instante de una de nuestras primeras salidas recuerdas mejor que el plan completo?|¿Qué estabas pensando y no dijiste?
¿Qué hábito mío te pareció rarísimo antes de volverse cotidiano?|¿Lo extrañarías si desapareciera?
¿Qué canción te lleva a un momento nuestro que quizá yo no recuerde?|¿Qué estaba pasando?
¿Cuándo empezaste a incluirme en tus planes sin darte cuenta?|¿Cuál fue el primer plan?
¿Qué detalle de cómo te miré alguna vez se te quedó grabado?|¿Qué sentiste en ese instante?
¿Qué momento de los dos te gustaría ver desde mi punto de vista?|¿Qué te da curiosidad saber?
`),
prompts(`
¿En qué momento de la semana extrañas más que te ponga atención?|¿Qué gesto breve haría diferencia?
¿Qué aprendiste sobre el cariño en tu casa que yo podría interpretar al revés?|¿Cómo me lo traducirías?
¿Qué tarea mental llevas en silencio cuando organizamos algo juntos?|¿Cuál te gustaría compartir?
¿Qué parte de tu vida individual quieres que cuidemos más?|¿Qué apoyo te daría libertad?
¿Qué te ayuda a volver a hablar después de un desacuerdo?|¿Cómo distingo una pausa de una petición de cercanía?
¿Qué hago que te da seguridad y probablemente no noto?|¿Cuándo fue la última vez?
`),
prompts(`
¿Qué te gustaría que fuera distinto en un domingo nuestro dentro de dos años?|¿Qué podríamos probar este domingo?
¿Qué proyecto tuyo quieres que acompañe sin hacerlo mío?|¿Qué papel te gustaría que yo tuviera?
¿Qué te gustaría que siguiéramos preguntándonos aunque llevemos muchos años juntos?|¿Cómo responderías hoy?
¿Cómo te gustaría que nos repartiéramos un día en el que a los dos nos falta energía?|¿Qué podemos dejar para mañana?
¿Qué lugar te gustaría convertir en un lugar nuestro?|¿Qué haríamos la primera vez?
¿Qué promesa pequeña te parecería más valiosa que una gran sorpresa?|¿Qué tan seguido te gustaría verla cumplida?
`)]};
function dealTalk(bond,count,players,mix,previous=[]){
 const size=Math.ceil(Math.max(count,players)/3);
 const cards=chapters.flatMap((_,i)=>{
  const pool=[...shared[i],...specific[bond][i]];
  const seen=new Set(previous.map(c=>c.pair[0]));
  const draw=a=>mix(a.filter(p=>!seen.has(p[0]))).concat(mix(a.filter(p=>seen.has(p[0]))));
  const tailored=draw(specific[bond][i]).slice(0,Math.ceil(size/2));
  return mix([...tailored,...draw(pool.filter(p=>!tailored.includes(p))).slice(0,size-tailored.length)]).map(pair=>({pair,chapter:i}))
 });
 return {step:'talk',cards,index:0,deeper:false}
}

function talkRules(){
 modal(labels[2],'<p>Por turnos, lean la tarjeta y respondan en voz alta. Escuchen sin interrumpir.</p><p>Toquen <b>Un poco más</b> para profundizar o <b>Pasar</b> sin explicar por qué. Sigan con otra persona cuando estén listos.</p><p>Sin puntos ni grabaciones. Esta charla no aparece en el historial.</p>'+action('close','Entendido'))
}
function talkSettings(remote){
 const field=(id,label,values,defaultValue)=>remote?selector(id,label,values,defaultValue):select(id,label,values);
 return field('bond','¿Con quién juegas?',bonds,bonds[0])+field('count','Mínimo de tarjetas',lengths.map(String),'12')+'<p class="small">En voz alta, sin guardar respuestas.</p>'
}
function startTalk(){
 Object.assign(s,dealTalk(s.bond,+s.count,s.n,shuffle,s.cards));go()
}
function talkScreen(game,remote=false){
 const {step,index,deeper}=game;
 const act=(op,label,style)=>action((remote?'send:':'')+op,label,style);
 const host=!remote||game.i===0;
 if(step==='talkEnd')return '<div class="friendPic"></div>'+title('Gracias por escuchar','¿Qué te gustaría volver a platicar otro día?')+
 (host?act('talkAgain',ico('refresh-cw')+' Otra plática')+(remote?button('reset','Volver a la sala','link'):action('done','Volver al inicio','link')):waitFor('Esperando a quien abrió la sala…'));
 const total=remote?game.total:game.cards.length;
 const card=remote?game.card:game.cards[index];
 const who=index%game.names.length;
 const canPlay=host||who===game.i;
 const next=index===total-1?'Cerrar la plática':'Siguiente';
 return row('<span class="pill">'+chapters[card.chapter]+'</span>','<small>'+(index+1)+' de '+total+'</small>')+
 progress(index+1,total)+'<h3>'+esc(game.names[who])+'</h3>'+
 '<section aria-live="polite" class="talkCard"><div class="friendPic"></div><h2>'+esc(card.pair[0])+'</h2>'+
 (deeper?'<p class="pop">'+esc(card.pair[1])+'</p>':'')+'</section>'+
 (canPlay?(!deeper?act('talkDeep',ico('message-circle')+' Un poco más','btn ghost'):'')+
 '<div class="turnPair">'+act('talkPass','Pasar','btn ghost')+act('talkNext',next)+'</div>':
 waitFor('Turno de '+meName(who)))+(host&&index<total-1?act('talkFinish','Terminar aquí','link'):'')
}
function talkAction(op){
 if(op==='talkAgain'&&s.step==='talkEnd')return startTalk();
 if(s.step!=='talk')return;
 if(op==='talkDeep'){s.deeper=true;go();return}
 if(op==='talkFinish'||++s.index>=s.cards.length){go('talkEnd');return}
 s.deeper=false;go()
}

let online=false,room=null,netPage='',session=null;
const $=q=>document.querySelector(q), main=$('#main'), dlg=$('#dialog');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const ico=k=>`<svg aria-hidden="true" class="ico"><use href="#ic-${k}"/></svg>`;
const action=(a,l,cl='btn',title='')=>`<button class="${cl}" data-a="${a}" ${title?'aria-label="'+esc(title)+'" title="'+esc(title)+'"':''}>${l}</button>`;
const icon=(a,k,t)=>action(a,ico(k),'ic',t);
const theme=g=>g===2?'together':g===1?'orange':'';
const portrait=g=>`<span class="portrait ${theme(g)}" aria-hidden="true"><span class="pet ${g===2?'friends':g?'dog':'cat'}"></span></span>`;
const gameTag=g=>`<span class="pill gameTag">${portrait(g)}${labels[g]}</span>`;
const big=k=>['lock','eye-off','message-circle','user-round','notebook-pen','drama'].includes(k)
 ? '<div class="badgeArt">'+portrait(netPage?room?.g:s?.g)+'<span class="badgeSymbol">'+ico(k)+'</span></div>'
 : '<div class="bigicon">'+ico(k)+'</div>';
const row=(a,b,cl='')=>`<div class="row spread ${cl}">${a}${b}</div>`;
const title=(t,p='')=>`<div class="stack"><h2>${t}</h2>${p?'<p>'+p+'</p>':''}</div>`;
const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ids=n=>Array.from({length:n},(_,i)=>i);
/*ROLE*/
const labels=['El Impostor','Papelitos','Entre nosotros'], phase=['Describe','Una palabra','Mímica'],rules=['Sin decir la palabra.','Sin frases.','Sin hablar.'];
const colors=['#7540e9','#ff842c','#402477','#ffb657','#b68dff','#bc4e0d'];
const KEY='pachanga.local.1';
let db={history:[],prefs:{animate:true,keep:true},game:null};
try{Object.assign(db,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
let s=db.game, interval,hideTimer,notice,privateOpen=false,transient=false;
function save(){
 db.game=db.prefs.keep?s:null;
 try{localStorage.setItem(KEY,JSON.stringify(db))}catch{transient=true}
}
function toast(text){if(!/copiado|Saliste/.test(text))feedback('miss','x');clearTimeout(notice);$('#toast').textContent=text;notice=setTimeout(()=>$('#toast').textContent='',3100)}
function modal(t,content){dlg.innerHTML=row('<h3>'+t+'</h3>',icon('close','x','Cerrar'))+content;dlg.showModal()}
function help(g){
 if(g===2)return talkRules();
 modal(labels[g],g?`<p>Formen parejas. Cada persona escribe en secreto la misma cantidad de palabras. Se mezclan en un vaso virtual.</p><div class="stack">${phase.map((p,i)=>'<p><b>'+(i+1)+'. '+p+'</b><br>'+rules[i]+'</p>').join('')}</div><p>Al acertar, suma un punto. Al pasar o agotarse el tiempo, el papelito vuelve al vaso. Al vaciarlo, vuelven las mismas palabras para la siguiente ronda. Gana la pareja con más puntos en total.</p>`:`<p>Cada persona revisa su rol en secreto. Todos reciben la misma palabra, salvo quien tenga el rol de impostor.</p><p>Por turnos, digan una pista sin revelar la palabra. Con la pista activada, el impostor recibe la categoría y una idea relacionada.</p><p>Debatan y voten en secreto. Si la persona con más votos es impostora, gana el grupo. Si se equivocan o hay empate, ganan los impostores.</p>`);
 dlg.insertAdjacentHTML('beforeend',action('close','Entendido'))
}
function home(){
 main.className='hub';privateOpen=false;
 const rays='<svg viewBox="0 0 42 50" fill="none" stroke="#ff973a" stroke-width="6.5" stroke-linecap="round"><path d="M34 14L23 4M23 26L5 23M31 38L17 45"/></svg>';
 const card=g=>`<article class="game ${theme(g)}"><div class="art">${$(['#impostor','#papelitos','#friends'][g]).innerHTML}</div>${action('help'+g,'?','ic','Cómo jugar a '+labels[g])}<div class="gamebody"><h2>${labels[g]}</h2><div class="stats"><span class="stat">${ico('users')} ${[3,4,2][g]}+</span><b></b><span class="stat">${ico('clock')} ${['5–10 min','20–40 min','Sin reloj'][g]}</span></div>${action(online?'netCreate:'+g:'new'+g,ico(online?'circle-plus':'play')+(online?' Crear sala':' Jugar'),online?'btn':'btn play', (online?'Crear sala de ':'Jugar a ')+labels[g])}</div></article>`;
 main.innerHTML=`<div class="title">${rays}<h1>¿Qué jugamos?</h1>${rays}</div>
 <div class="modes">${action("netLocal",ico("smartphone")+"Un dispositivo","mode "+(!online?"active":""))}${action("netOnline",ico("smartphones")+"Varios celulares","mode "+(online?"active":""))}</div>
 ${session?'<div class="recover">'+action("netRecover","Volver a sala "+esc(session.code),"btn ghost")+'</div>':''}
 ${s&&!online?'<div style="max-width:430px;margin:0 auto 25px">'+action('resume',ico('rotate-ccw')+' Continuar · '+labels[s.g])+'</div>':''}<div class="games">${card(0)+card(1)+card(2)}</div><div class="joinline">${action('netJoin',ico('qr-code')+' Unirme con código','link')}</div>`;
}
function draw(){
 clearInterval(interval);clearTimeout(hideTimer);privateOpen=false;
 document.body.classList.toggle('calm',!db.prefs.animate);
 $('#nav').innerHTML=icon('history','trophy','Historial')+soundButton()+icon('settings','settings','Ajustes');
 if(!s||s.parked){home();return}
 main.className='';
 main.innerHTML=`<section class="panel ${theme(s.g)} ${s.g===0?'spy-panel':''}"><div class="subhead">${icon('back',s.step==='setup'||s.step==='teams'?'chevron-left':'house',s.step==='teams'?'Configuración':'Inicio')}${gameTag(s.g)}${icon('help'+s.g,'lightbulb','Reglas')}</div><div id="stage" class="stack pop"></div></section>`;
 if(s.g===0)$('#stage').classList.add('step-in');
 $('#stage').dataset.step=s.step;$('#stage').innerHTML=screenView();
 if(s.step==='turn'){tick();interval=setInterval(tick,125)}
 if(s.step==='clues'&&s.deadline){discussionTick();interval=setInterval(discussionTick,250)}
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]')||e.target.closest('.game')?.querySelector('.btn');if(!el)return;
 const a=el.dataset.a;playTap(a);if(a==='audioToggle')return;if(a.startsWith('log:')){logAction(a.slice(4));return}
 if(a==='close'){dlg.close();return}
 if(a.startsWith('net')||a.startsWith('send:')||(netPage&&a==='home')){netAction(a);return}
 if(a.startsWith('help')){if(privateOpen)draw();if(s?.step==='turn')pause();help(+a.at(-1));return}
 handle(a)
});
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()});


const samples='Perro|Messi|Pizza|México|Avión|Playa|Dinosaurio|Café|Bicicleta|Luna|Hospital|Guitarra|Tiburón|Navidad|Doctor|Batman|Zapato|Cerveza|Japón|Montaña|Tortuga|Libro|Escuela|Chocolate'.split('|');
const clean=x=>x.trim().replace(/\s+/g,' '), key=x=>clean(x).toLocaleLowerCase('es').normalize('NFC');
const person=i=>esc(s.names[i]),team=i=>esc(s.teams[i]), dot=i=>`<i class="team" style="background:${colors[i%colors.length]}"></i>`;
const input=(k,i,placeholder,value='',len=20)=>`<input data-field="${k}" data-i="${i}" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="${len}" placeholder="${placeholder}" aria-label="${placeholder}" value="${esc(value)}">`;
const counter=(k,l)=>`<div class="field">${l}<div class="counter">${icon('dec:'+k,'minus','Reducir '+l)}<b>${s[k]}</b>${icon('inc:'+k,'plus','Aumentar '+l)}</div></div>`;
const toggle=(k,l,obj=s)=>`<label class="field">${l}<input type="checkbox" data-pref="${k}" ${obj[k]?'checked':''}></label>`;
const select=(k,l,arr)=>`<label class="stack" style="text-align:left">${l}<select data-choose="${k}">${arr.map(v=>'<option value="'+v+'" '+(s[k]==v?'selected':'')+'>'+(typeof v==='number'?(v?v+' segundos':'Sin límite'):v)+'</option>').join('')}</select></label>`;
function go(step){if(step)s.step=step;save();draw()}
function start(g){
 s={g,n:g===2?2:6,bond:bonds[0],count:'12',k:4,spies:1,names:[],teams:[],cat:'Todas',seconds:g?60:0,hint:false,skip:true};
 go('setup')
}
function config(){
 return counter('n','Jugadores')+`<div class="grid">${ids(s.n).map(i=>input('names',i,'Jugador '+(i+1),s.names[i])).join('')}</div>`+
 (s.g===2?talkSettings(false)+action('confirm','Empezar la plática'):s.g?counter('k','Palabras por persona')+select('seconds','Tiempo por turno',[15,30,45,60,90,120,180])+toggle('skip','Permitir pasar')+
 action('confirm','Formar '+s.n/2+' parejas')+action('demo',ico('zap')+' Partida de prueba','link'):
 counter('spies','Impostores')+select('cat','Categoría',['Todas',...Object.keys(bank)])+clueSwitch(false)+select('seconds','Tiempo para debatir',[0,30,60,90,120,180])+action('confirm','Repartir roles'))
}
function pairScreen(){
 return action('shuffle',ico('shuffle')+' Mezclar parejas','btn ghost')+
 ids(s.n/2).map(i=>`<div class="stack"><div class="field">${dot(i)}${input('teams',i,'Pareja '+(i+1),s.teams[i])}</div><div class="grid">${[i*2,i*2+1].map(j=>'<select aria-label="Integrante '+(j+1)+'" data-swap="'+j+'">'+s.names.map((n,h)=>'<option value="'+h+'" '+(j===h?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>').join('')}</div></div>`).join('')+
 action('collect','Escribir '+s.k*s.n+' papelitos')
}
function beginSpy(){
 const {category,word}=drawWord(db.rotation??={},s.cat);
 Object.assign(s,{entryId:historyKey(),word,category,hidden:shuffle(ids(s.n)).slice(0,s.spies),pos:0,order:shuffle(ids(s.n)),votes:[],deadline:0,choice:null,logged:false});
 go('role')
}
function beginPaper(){
 Object.assign(s,{entryId:historyKey(),round:0,t:0,turns:ids(s.n/2).map(()=>0),points:ids(s.n/2).map(()=>[0,0,0]),logged:false});
 newRound()
}
function newRound(){s.bag=shuffle(s.words);go('ready')}
function handoff(t,p,btn,k='lock'){
 return row('<span class="muted">'+t+'</span>','<span class="pill">'+(s.pos+1)+' de '+s.n+'</span>')+big(k)+title(person(s.pos),p)+btn
}
function turnInfo(){
 let j=s.t*2+(s.turns[s.t]%2);
 return [person(j),person(j^1)]
}
function table(){
 return '<table><thead><tr><th>Pareja</th><th>R1</th><th>R2</th><th>R3</th><th>Total</th></tr></thead><tbody>'+s.points.map((p,i)=>'<tr class="'+(s.step==='final'&&s.winners.includes(i)?'winner':'')+'"><td>'+dot(i)+team(i)+'</td>'+p.map((v,j)=>'<td>'+(j<=s.round?v:'–')+'</td>').join('')+'<td>'+p.reduce((a,b)=>a+b)+'</td></tr>').join('')+'</tbody></table>'
}
const progress=(n,total)=>`<div class="progress"><div style="width:${100*n/total}%"></div></div>`;
const roundTag=()=>`<div class="row spread"><span class="pill">Ronda ${s.round+1} de 3</span><span>${s.bag.length} en el vaso</span></div>`;
function turnButtons(skip,remote){
 const key=remote?'send:':'';
 return '<div class="turnControls">'+(skip?action(key+'skip',ico('x')+' Pasar','btn skip'):'')+action(key+'hit',ico('check')+' ¡Acertó!','btn good')+'</div><div class="row spread undoBar">'+(remote?action(key+'pause',ico('pause')+' Pausa','link'):'')+action(key+'undo',ico('rotate-ccw')+' Deshacer','link')+'</div>'
}
function screenView(){
 const endButtons=()=>action('rematch',ico('refresh-cw')+' Revancha')+action('done','Volver al inicio','link');
 switch(s.step){
 case 'setup':return config();
 case 'talk':case 'talkEnd':return talkScreen(s);
 case 'teams':return pairScreen();
 case 'role':return handoff('Le toca a','Solo tú.',action('reveal',ico('eye')+' Ver mi rol'));
 case 'clues':return big('message-circle')+title('¡A dar pistas!','Una pista por persona.')+
 '<div class="row wrap">'+s.order.map((v,i)=>'<span class="pill">'+(i+1)+'. '+person(v)+'</span>').join('')+'</div>'+
 (s.seconds?(s.deadline?'<div id="debate" class="clock"></div>':action('debate',ico('timer')+' Iniciar debate · '+s.seconds+' s','btn ghost')):'')+action('vote','Iniciar votación');
 case 'vote':return handoff('Voto secreto de','',action('ballot','Elegir sospechoso'),'user-round');
 case 'ballot':return title('¿De quién sospechas?',person(s.pos))+
 '<div class="grid">'+ids(s.n).filter(i=>i!==s.pos).map(i=>action('pick:'+i,person(i),'option'+(i===s.choice?' on':''))).join('')+'</div>'+action('cast','Confirmar voto');
 case 'spyEnd':return big('trophy')+title(s.result, s.leaders.length>1?'Hubo empate en la votación.':'Más votos para '+person(s.leaders[0])+'.')+
 `<div class="secret"><small>La palabra era</small><div>${esc(s.word)}</div><small>${s.hidden.length>1?'Impostores':'Impostor'} · ${s.hidden.map(person).join(', ')}</small></div><div>${ids(s.n).sort((a,b)=>s.counts[b]-s.counts[a]).map(i=>'<div class="line"><span>'+person(i)+(s.hidden.includes(i)?' · Impostor':'')+'</span><span>'+s.counts[i]+'</span></div>').join('')}</div>`+endButtons();
 case 'writePass':return handoff('Le toca a',''+s.k+' '+(s.k===1?'palabra':'palabras')+'',action('write','Estoy listo'),'notebook-pen')+progress(s.pos,s.n);
 case 'write':return title('Tus papelitos',person(s.pos))+
 ids(s.k).map(i=>input('slip',i,'Papelito '+(i+1),'',50)).join('')+action('submit',ico('lock')+' Guardar y ocultar');
 case 'ready':{
 let [giver,guess]=turnInfo();
 return roundTag()+title(phase[s.round],rules[s.round])+`<div class="secret"><small>${dot(s.t)}${team(s.t)}</small><div>${giver}</div><small>${s.round===2?'hace mímica':'da las pistas'} · ${guess} adivina</small></div>`+action('begin',ico('play')+' Empezar · '+s.seconds+' s')+action('scores','Ver marcador','link')
 }
 case 'turn':return roundTag()+row('<h3>'+phase[s.round]+'</h3>',icon('pause','pause','Pausar'))+
 '<div id="clock" class="clock"></div>'+progress(1,1)+`<div class="secret slipcard" id="word">${esc(s.bag[0])}</div><div class="muted" id="hits">${dot(s.t)}${team(s.t)} · ${s.hits} ${s.hits===1?'acierto':'aciertos'}</div>`+turnButtons(s.skip,false);
 case 'paused':return big('pause')+title('Pausa',turnInfo()[0])+action('restart',ico('play')+' Continuar · '+Math.ceil(s.left/1000)+' s')+action('stopTurn','Terminar turno','link');
 case 'timeout':return big('timer')+title('¡Tiempo!',team(s.prev)+' sumó '+s.hits+(s.hits===1?' punto.':' puntos.'))+table()+action('next','Turno de '+team(s.t));
 case 'roundEnd':return big('star')+title('¡Ronda '+(s.round+1)+' completa!',s.words.length+' aciertos')+table()+action('round','Siguiente · '+phase[s.round+1]);
 case 'final':return big('trophy')+title(s.winners.length===1?'¡Ganó '+team(s.winners[0])+'!':'¡Empate!',s.winners.map(i=>person(2*i)+' y '+person(2*i+1)).join(' · '))+table()+'<p>'+s.words.length*3+' aciertos en tres rondas</p>'+endButtons()+action('change','Cambiar palabras','link')
 }
}

function logWin(){
 if(s.logged)return;
 s.logged=true;
 db.history.unshift({g:s.g,date:new Date().toLocaleDateString('es-MX'),text:s.g?s.winners.map(i=>s.teams[i]).join(' y ')+' · '+Math.max(...s.points.map(p=>p.reduce((a,b)=>a+b)))+' puntos':s.result+' · '+s.word});
 db.history=db.history.slice(0,200);queueSummary();feedback('win','win');celebrate()
}
function celebrate(){
 if(db.prefs.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 for(let i=0;i<57;i++){
  const f=document.createElement('div');f.className='burst';
  f.style.cssText='background:'+colors[i%4]+';left:'+Math.random()*97+'%;animation-delay:'+Math.random()+'s;animation-duration:'+(1.5+Math.random()*1.7)+'s';
  document.body.appendChild(f);setTimeout(()=>f.remove(),4400)
 }
}
function endSpy(){
 s.counts=ids(s.n).map(i=>s.votes.filter(v=>v===i).length);
 s.leaders=ids(s.n).filter(i=>s.counts[i]===Math.max(...s.counts));
 s.result=s.leaders.length===1&&s.hidden.includes(s.leaders[0])?'¡Ganó el grupo!':s.spies===1?'¡Ganó el impostor!':'¡Ganaron los impostores!';
 logWin();go('spyEnd')
}
function discussionTick(){
 const sec=Math.ceil((s.deadline-Date.now())/1000);
 $('#debate').textContent=sec>0?sec+' s':'¡A votar!';
 if(sec<=0){sound('clock');clearInterval(interval)}
}
function tick(){
 if(s.step!=='turn')return;
 let ms=s.deadline-Date.now();
 if(ms<=0){endTurn();return}
 $('#clock').textContent=Math.ceil(ms/1000)+' s';
 $('#clock').classList.toggle('bad',ms<=10000);
 $('.progress div').style.width=Math.min(100,ms/s.seconds/10)+'%';
 $('.progress div').style.background=ms<=10000?'#ee4c64':'var(--accent)'
}
function pause(){
 if(s.step!=='turn')return;
 s.left=s.deadline-Date.now();
 if(s.left<=0)endTurn();else go('paused')
}
function endTurn(){
 s.prev=s.t;s.turns[s.t]++;s.t=(s.t+1)%(s.n/2);s.actions=[];
 if(s.bag.length){feedback('clock');s.bag=shuffle(s.bag);go('timeout');return}
 if(s.round<2){feedback('win','win');go('roundEnd');return}
 const totals=s.points.map(p=>p.reduce((a,b)=>a+b));
 s.winners=ids(totals.length).filter(i=>totals[i]===Math.max(...totals));
 logWin();go('final')
}
function play(a){
 if(s.step!=='turn')return;
 if(Date.now()>=s.deadline){endTurn();return}
 if(a==='undo'){
  const prev=s.actions.pop();
  if(!prev)return toast('Aún no hay nada que deshacer.');
  if(prev.kind==='skip')s.bag.unshift(s.bag.pop());
  else{s.bag.unshift(prev.word);s.points[s.t][s.round]--;s.hits--}
 }else{
  if(a==='skip'&&s.bag.length===1)return toast('¡Solo queda un papelito!');
  const word=s.bag.shift();
  s.actions.push({kind:a,word});
  if(a==='hit'){s.points[s.t][s.round]++;s.hits++}
  else s.bag.push(word);
 }
 if(!s.bag.length){endTurn();return}
 if(a==='hit')feedback('correct','+');else feedback('miss','x');
 save();
 $('#word').textContent=s.bag[0];$('#hits').innerHTML=dot(s.t)+team(s.t)+' · '+s.hits+(s.hits===1?' acierto':' aciertos');
 $('#stage .row span:last-child').textContent=s.bag.length+' en el vaso';
 if(db.prefs.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#word').animate([{transform:'scale(.96)',opacity:.6},{transform:'scale(1)',opacity:1}],{duration:170})
}
function leave(){
 if(!s)return;
 if(s.step==='turn')pause();
 if(s.step==='setup'||s.step==='spyEnd'||s.step==='final'||s.step==='talkEnd')s=null;
 else {s.parked=true;if(s.step==='ballot'){s.step='vote';s.choice=null}if(s.step==='write')s.step='writePass'}
 go()
}
function validateNames(field,n,label){
 let arr=ids(n).map(i=>clean(s[field][i]||'')||label+' '+(i+1));
 if(new Set(arr.map(key)).size!==n){toast('Elige nombres distintos para evitar confusiones.');return false}
 s[field]=arr;return true
}
function handle(a){
 const [op,k]=a.split(':');
 if(op==='history'||op==='settings'){
  if(s?.step==='turn')pause();
  if(privateOpen)draw();
  if(op==='history'){histTab=0;histPage=0;showLog();return}
  modal('Ajustes',action('netInstall',ico('download')+' Instalar en el celular','link')+toggle('animate','Animaciones',db.prefs)+toggle('keep','Guardar progreso',db.prefs)+'<p class="small">'+(transient?'Este navegador no permite guardar el progreso.':'Los resultados globales son anónimos.')+'</p>'+action('close','Listo'));
  return
 }
 if(op==='clear'){modal('¿Borrar resultados?','<p>Se eliminará el historial de este navegador.</p>'+action('erase','Borrar','btn danger')+action('close','Cancelar','link'));return}
 if(op==='erase'){db.history=[];save();dlg.close();return}
 if(a==='home'||a==='back'){
  if(a==='back'&&s?.step==='teams'){go('setup');return}
  if(s?.parked)return;
  if(s?.step==='write'){modal('¿Volver al inicio?','<p>Las palabras que aún no guardaste se perderán.</p>'+action('park','Volver al inicio')+action('close','Cancelar','link'));return}
  leave();return
 }
 if(a==='park'){dlg.close();leave();return}
 if(a.startsWith('new')){
  const g=+a.at(-1);
  if(s)modal('¿Nueva partida?','<p>Se perderá el avance de la partida en curso.</p>'+action('replace:'+g,'Empezar de nuevo')+action('close','Cancelar','link'));
  else start(g);return
 }
 if(op==='replace'){dlg.close();start(+k);return}
 if(!s)return;
 if(s.g===2&&op.startsWith('talk'))return talkAction(op);
 switch(op){
 case 'resume':s.parked=false;go();break;
 case 'done':s=null;go();break;
 case 'inc':case 'dec':{
  const [min,max,step]={n:[s.g===2?2:s.g?4:3,30,s.g===1?2:1],k:[1,12,1],spies:[1,Math.floor((s.n-1)/2),1]}[k];
  const x=s[k]+(op==='inc'?step:-step);
  if(x<min||x>max)return toast('El rango es de '+min+' a '+max+'.');
  s[k]=x;s.spies=Math.min(s.spies,Math.floor((s.n-1)/2));const top=window.scrollY;go();window.scrollTo(0,top);
  if(s.g===0){
   const stage=$('#stage');stage.classList.remove('step-in');
   const btn=stage.querySelector('[data-a="'+a+'"]');
   btn?.focus({preventScroll:true});
   spyMotion(btn?.parentNode.querySelector('b'),[{scale:'.84'},{scale:'1.12',color:'#6934da'},{scale:'1'}],220);
   if(k==='n'&&op==='inc')spyMotion(stage.querySelector('.grid input:last-child'),[{opacity:0,translate:'0 -5px'},{opacity:1,translate:'none'}])
  }
  break
 }
 case 'confirm':
  if(!validateNames('names',s.n,'Jugador'))return;
  if(s.g===2)return startTalk();
  if(s.g){s.teams=ids(s.n/2).map(i=>s.teams[i]||'');go('teams')}else beginSpy();break;
 case 'demo':Object.assign(s,{n:6,k:4,teams:['Azul','Verde','Naranja'],names:ids(6).map(i=>'Jugador '+(i+1)),words:[...samples]});beginPaper();break;
 case 'shuffle':s.names=shuffle(s.names);go();break;
 case 'collect':if(!validateNames('teams',s.n/2,'Pareja'))return;
 case 'change':s.pos=0;s.words=[];go('writePass');break;
 case 'write':go('write');$('#stage input').focus();break;
 case 'submit':{
  let entries=Array.from(document.querySelectorAll('[data-field="slip"]'),el=>clean(el.value));
  let used=new Set(s.words.map(key));
  for(let i=0;i<entries.length;i++){
   const v=key(entries[i]);
   if(!v||used.has(v)){toast(v?'Ese papelito ya existe. Elige otro.':'Completa todos los papelitos.');$('[data-field="slip"][data-i="'+i+'"]').focus();return}
   used.add(v)
  }
  s.words.push(...entries);s.pos++;
  if(s.pos===s.n)beginPaper();else go('writePass');break
 }
 case 'reveal':{
  let spy=s.hidden.includes(s.pos);privateOpen=true;
  $('#stage').innerHTML=title(person(s.pos))+roleCard(spy?'Impostor':s.word,spy&&!s.hint?'':s.category,spy&&s.hint?clues[s.category]?.[s.word]:'')+action('hide',ico('eye-off')+' Ocultar y continuar')+'';
  hideTimer=setTimeout(draw,15000);break
 }
 case 'hide':s.pos++;go(s.pos===s.n?'clues':'role');break;
 case 'debate':s.deadline=Date.now()+s.seconds*1000;go();break;
 case 'vote':s.pos=0;go('vote');break;
 case 'ballot':go('ballot');break;
 case 'pick':s.choice=+k;markChoice(a);break;
 case 'cast':if(s.choice===null)return toast('Elige a alguien para votar.');
  s.votes.push(s.choice);s.choice=null;s.pos++;
  if(s.pos===s.n)endSpy();else go('vote');break;
 case 'scores':modal('Marcador',table()+action('close','Listo'));break;
 case 'begin':s.left=s.seconds*1000;s.hits=0;s.actions=[];
 case 'restart':s.deadline=Date.now()+s.left;go('turn');break;
 case 'hit':case 'skip':case 'undo':play(op);break;
 case 'pause':pause();break;
 case 'stopTurn':endTurn();break;
 case 'next':go('ready');break;
 case 'round':s.round++;newRound();break;
 case 'rematch':if(s.g)beginPaper();else beginSpy();break
 }
}
document.addEventListener('input',e=>{
 const el=e.target,{field,i}=el.dataset;
 if(field&&field!=='slip'){s[field][+i]=el.value;save()}
});
document.addEventListener('change',e=>{
 let el=e.target,{pref,choose,swap}=el.dataset;
 if(pref){if(pref in db.prefs)db.prefs[pref]=el.checked;else s[pref]=el.checked;document.body.classList.toggle('calm',!db.prefs.animate);save()}
 if(choose){s[choose]=choose==='seconds'?+el.value:el.value;save()}
 if(swap!==undefined){let i=+swap,j=+el.value;[s.names[i],s.names[j]]=[s.names[j],s.names[i]];let top=window.scrollY;go();window.scrollTo(0,top)}
});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden||!s||s.parked)return;
 if(privateOpen)draw();
 if(s.step==='turn')pause();
 if(s.step==='ballot'){s.choice=null;go('vote')}
});
if(s){if(s.step==='turn'){s.left=Math.max(0,s.deadline-Date.now());s.step=s.left?'paused':'timeout';if(!s.left)endTurn()}
 if(s.step==='ballot'){s.step='vote';s.choice=null}
 if(s.step==='write')s.step='writePass';s.parked=true;save()}
draw();


const historyKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
function queueSummary(){
 const id=s.entryId||historyKey(), ended=Date.now();
 const game=s.g, players=s.n;
 const record={id,ended,game,players,rounds:game?s.points.map(p=>[...p]):null,result:game?'best':s.leaders.length>1?'tie':s.hidden.includes(s.leaders[0])?'group':'spy'};
 db.history[0].record=id;
 queueRecords([record])
}
function queueRecords(entries){
 db.outbox??=[];
 for(const entry of entries){
  if(!db.outbox.some(item=>item.id===entry.id))db.outbox.push(entry)
 }
 save();pushResults()
}
let syncing=false;
async function pushResults(){
 if(syncing||!db.outbox?.length||!navigator.onLine)return;
 syncing=true;
 try{
  while(db.outbox.length){
   const batch=db.outbox.slice(0,20);
   const r=await fetch('/api/history',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(batch),signal:AbortSignal.timeout(10000)});
   if(!r.ok||!(await r.json()).ok)break;
   db.outbox.splice(0,batch.length);save()
  }
 }catch{}finally{syncing=false}
}
function previous(){
 const a=[];
 for(const m of db.history){
  if(m.record)continue;
  const match=m.date.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if(!match)continue;
  const end=new Date(+match[3],+match[2]-1,+match[1],12).getTime();
  if(!Number.isFinite(end)||end<Date.UTC(2020,0,1)||end>Date.now()+86400000)continue;
  const score=m.text.match(/ · (\d+) puntos$/);
  if(m.g&&!score)continue;
  a.push([m,{game:m.g,legacy:1,ended:end,score:m.g?Number(score[1]):null,result:m.g?'best':m.text.startsWith('¡Ganó el grupo!')?'group':'spy'}])
 }
 return a
}
let histTab=0,histPage=0,histGame='',histMode='',rev=0;
const archiveOutcome={group:'Grupo',spy:'Impostor',tie:'Impostor · voto empatado',best:'Mejor puntaje',draw:'Empate'};
function resultLine(m){
 const scores=m.rounds?JSON.parse(m.rounds):null;
 const date=new Date(m.ended).toLocaleString('es-MX',{day:'numeric',month:'short',year:'2-digit',...(!m.legacy?{hour:'2-digit',minute:'2-digit'}:{})});
 const label=m.game?(m.result==='draw'?'Empate · ':'')+m.score+' pts':archiveOutcome[m.result];
 let rounds='';
 if(scores)rounds='<table><thead><tr><th>Pareja</th><th>R1</th><th>R2</th><th>R3</th><th>Σ</th></tr></thead><tbody>'+scores.map((p,i)=>'<tr><td>'+dot(i)+(i+1)+'</td>'+p.map(v=>'<td>'+v+'</td>').join('')+'<td>'+p.reduce((a,b)=>a+b)+'</td></tr>').join('')+'</tbody></table>';
 const line=`<div class="logrow">${portrait(m.game)}<div><strong>${labels[m.game]}</strong><small>${date}</small></div><div>${esc(label)}<small>${m.legacy?'Importada':ico(m.mode?'smartphones':'smartphone')+' · '+m.players+' jug.'} ${scores?ico('chevron-down'):''}</small></div></div>`;
 return scores?'<details><summary>'+line+'</summary>'+rounds+'</details>':line
}
const filters=()=>new URLSearchParams({game:histGame,mode:histMode,offset:histPage*8});
async function getResults(offset,exp=false){
 const query=filters();query.set('offset',offset);if(exp)query.set('export',1);
 const res=await fetch('/api/history?'+query,{cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw Error();return res.json()
}
function logSelect(k,labels,target){
 return '<select aria-label="'+k+'" data-hist="'+k+'">'+labels.map((t,j)=>'<option value="'+(j?j-1:'')+'" '+(target===(j?String(j-1):'')?'selected':'')+'>'+t+'</option>').join('')+'</select>'
}
async function showLog(){
 const gen=++rev;
 const intro='<div class="hist-tabs">'+action('log:all','Global',histTab?'mode':'mode active')+action('log:here','Este equipo',histTab?'mode active':'mode')+'</div>';
 const old=previous();
 const local=(!db.history.length?big('trophy')+'<p>Sin partidas en este equipo.</p>':(old.length?action('log:import','Incluir anteriores ('+old.length+')','btn ghost'):'')+'<div>'+db.history.map(m=>'<div class="line"><div>'+labels[m.g]+'<p class="small">'+esc(m.text)+'</p></div><small>'+esc(m.date)+'</small></div>').join('')+'</div>'+action('clear','Borrar de este equipo','link'));
 const opts='<div class="grid hist-select">'+logSelect('Juego',['Ambos juegos',...labels.slice(0,2)],histGame)+logSelect('Modo',['Ambos modos','Un dispositivo','Varios celulares'],histMode)+'</div>';
 modal('Historial',intro+(histTab?local:opts+'<div id="logRows" class="stack"><p>Cargando…</p></div>'));
 dlg.scrollTop=0;
 if(histTab)return;
 const el=$('#logRows');
 try{
  await pushResults();
  const h=await getResults(histPage*8);
  if(gen!==rev||!el.isConnected)return;
  const pages=Math.ceil(h.total/8);
  const summary=`<div class="logstats"><div>${h.total}<small>Partidas</small></div><div>${h.total-h.paper}<small>Impostor</small></div><div>${h.paper}<small>Papelitos</small></div></div>`;
  el.innerHTML=summary+(h.total?'<div>'+h.rows.map(resultLine).join('')+'</div>':big('trophy')+'<span>Sin partidas todavía</span>')+
   (pages>1?row(histPage?icon('log:prev','chevron-left','Anterior'):'<span></span>',(histPage+1)+' / '+pages+(histPage+1<pages?icon('log:next','chevron-right','Siguiente'):'<span></span>')):'')+
   (h.total?action('log:csv',ico('download')+' Descargar CSV','link'):'')+'<small>Resultados anónimos · '+(db.outbox?.length?db.outbox.length+' sin sincronizar':'Solo partidas terminadas')+'</small>'
 }catch{el.innerHTML='<span>Sin conexión al historial.</span>'+action('log:all','Reintentar','btn ghost')}
}
async function exportResults(){
 const header=['Fecha','Juego','Modo','Jugadores','Resultado','Puntos','Rondas por pareja','Importada'];
 let out=[header],offset=0;
 try{
  for(;;){
   const data=await getResults(offset,true);
   for(const m of data.rows)out.push([m.legacy?new Date(m.ended).toLocaleDateString('es-MX'):new Date(m.ended).toISOString(),labels[m.game],m.mode?'Varios celulares':'Un dispositivo',m.players||'',archiveOutcome[m.result],m.score??'',m.rounds||'',m.legacy?'Sí':'No']);
   offset+=data.rows.length;if(!data.rows.length||offset>=data.total)break
  }
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\uFEFF'+out.map(a=>a.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'}));
  link.download='Sunday-Night-historial.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),8000)
 }catch{modal('Sin conexión',action('log:all','Volver al historial'))}
}
function logAction(k){
 if(k==='csv')return exportResults();
 if(k==='import')return modal('¿Incluir anteriores?','<p>Solo se comparte la fecha, el juego y el resultado. Nombres y palabras se quedan aquí.</p>'+action('log:yes','Incluir resultados')+action('log:here','Cancelar','link'));
 if(k==='yes'){const batch=previous().map(([m,x])=>{m.record=historyKey();return {...x,id:m.record}});queueRecords(batch);histGame=histMode=''}
 if(k==='prev')histPage=Math.max(0,histPage-1);else if(k==='next')histPage++;else{histTab=k==='here'?1:0;histPage=0}
 showLog()
}
document.addEventListener('change',e=>{
 const key=e.target.dataset.hist;
 if(!key)return;
 if(key==='Juego')histGame=e.target.value;else histMode=e.target.value;histPage=0;showLog()
});
window.addEventListener('online',pushResults);
window.addEventListener('pageshow',pushResults);setInterval(pushResults,60000);


const clips={"clock":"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MTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cMTqgRFFpOYnjNfKVS2QVYSNuaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=","correct":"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","miss":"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R5a4otVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LEtQAdCb74ucoAAAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==","swish":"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","tap":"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OExZSE0hWMkyhT0KFaS7qeW9m6kpqhE0OFrrnGdekpNn3tN8kKMSx1rclPNrEWETO8zKiDqa1T9iFT2m8KZnnMSHIxseAvRAzqaTqNKbqMjggKeXV6tPZ///2tvotvbf+kcPq+RxjKqfHk0hwjipM4UOoqPg186la59iZZ7NvqZE0NWy+GylSja1GJbIlBktvHJQUtYqqmF2Y1EKVl3K7Zjz1Huz//twxDADTpX/CgkM3UnfQB+E8Q35O5e9Pyh7vte4Unb3NrjT0pFQVSKzAzR4nMaRclEzWgvnyufJ46p9fUoUSXqUpW6l6GQ3pyv9St1L5Sl/UmZmbVj2aMfMv2Zl9VKampevqecPZm//VV439XhqSqu3VjVVKVSZqqsfNavDUqv8ZqpbMwrjNsyqTMolaGFM1UvoCArQET1tSoCJ11EkFXGVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7csRLg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","win":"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"};
let ctx,preparing={},playing,fxSerial=0,lastPing='';
function unlock(){
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   for(const [name,data] of Object.entries(clips)){
    const buf=Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer;
    preparing[name]=ctx.decodeAudioData(buf).catch(()=>null)
   }
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
 }catch{}
}
function soundButton(){return icon('audioToggle',db.prefs.sound===false?'volume-x':'volume-2',db.prefs.sound===false?'Activar sonido':'Silenciar')}
async function sound(name){
 if(!ctx||db.prefs.sound===false||document.hidden)return;
 const seq=++fxSerial;
 const clip=await preparing[name];if(!clip||seq!==fxSerial||ctx.state==='closed')return;
 try{
  const src=ctx.createBufferSource();src.buffer=clip;
  const gain=ctx.createGain();gain.gain.value=name==='tap'?.52:.81;
  src.connect(gain);gain.connect(ctx.destination);
  if(playing)playing.stop();playing=src;src.start()
 }catch{}
}
function feedback(name,mark=''){
 sound(name);
 if(!mark)return;
 document.querySelector('.impact')?.remove();
 const tag=document.createElement('div');
 tag.className='impact '+name;tag.setAttribute('aria-live','polite');
 tag.innerHTML=ico(name==='correct'?'check':name==='win'?'trophy':'x')+(mark==='+'?'+1':'');
 document.body.appendChild(tag);setTimeout(()=>tag.remove(),580)
}
function playTap(a){
 unlock();
 if(a==='audioToggle'){
  db.prefs.sound=db.prefs.sound===false;
  save();document.querySelectorAll('[data-a="audioToggle"]').forEach(el=>el.outerHTML=soundButton());
  if(db.prefs.sound)sound('correct');else{fxSerial++;try{playing?.stop()}catch{}}
  return
 }
 if(['hit','send:hit','skip','send:skip','undo','send:undo'].includes(a))return;
 sound(/reveal|Show|shuffle|swap|hide|netOnline|netLocal|begin|round|next|advance|Start|submit|Submit|start/.test(a)?'swish':'tap')
}
function reaction(before,next,op){
 if(!before||before.seq===next.seq)return;
 if(['final','spyEnd','roundEnd'].includes(next.step)&&before.step!==next.step){
  const lose=next.step==='spyEnd'?next.hidden.includes(next.i)===next.win:next.step==='final'&&!next.winners.includes(Math.floor(next.pairs.indexOf(next.i)/2));
  if(lose)feedback('miss','x');else feedback('win','win');
  if(!lose&&next.step!=='roundEnd')celebrate();
 }else if(next.step==='timeout'&&before.step!=='timeout')feedback('clock');
 else if(next.step==='turn'&&before.step==='turn'&&next.hits>before.hits)feedback('correct','+');
 else if(op==='skip'||op==='undo')feedback('miss','x');
 else if(before.step!==next.step)sound('swish')
}
document.addEventListener('pointerdown',()=>{if(db.prefs.sound!==false)unlock()},{passive:true});
document.addEventListener('change',e=>{if(e.target.matches('select,input[type=checkbox]'))sound('tap')});


let busy=false,pending=null,pollTimer,clockTimer,offset=0,shown=false,candidate=null,redactTimer;
const button=(op,text,cl='btn')=>action('send:'+op,text,cl);
const waitFor=t=>'<div class="wait">'+t+'</div>';
const codeFromLink=()=>new URLSearchParams(location.search).get('sala')?.toUpperCase().slice(0,6)||'';
const keyForRoom=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
const invite=()=>location.origin+'/?sala='+room.code;
const back=()=>icon('netHome','chevron-left','Volver');
const meName=id=>esc(room.names[id]);
const duo=t=>room.pairs.slice(t*2,t*2+2).map(meName).join(' y ');
const teamName=t=>dot(t)+duo(t);
function remember(obj){
 session=obj;
 try{if(obj)sessionStorage.setItem('partida',JSON.stringify(obj));else sessionStorage.removeItem('partida')}catch{}
}
function leaveNet(){
 clearTimeout(redactTimer);clearInterval(clockTimer);clearTimeout(pollTimer);
 netPage='';room=null;shown=false;candidate=null;online=true;
 if(codeFromLink())history.replaceState(null,'','/');
 draw();window.scrollTo(0,0)
}
function roomFrame(g,content,active=false){
 main.className='';
 $('#nav').innerHTML=soundButton()+(active?action('netLeave',ico('door-open')+' Salir','link'):icon('netInstall','download','Instalar en mi celular'));
 main.innerHTML=`<section class="panel ${theme(g)} ${g===0?'spy-panel':''}"><div class="subhead">${active?icon('netHome','house','Inicio'):back()}${g===null?'<span class="pill">Varios celulares</span>':gameTag(g)}${g===null?ico('smartphones'):icon('help'+g,'lightbulb','Reglas')}</div><div id="netstatus" role="status"></div><div class="stack" id="netbody">${content}</div></section>`
}
const selector=(id,l,arr,v)=>`<label class="stack">${l}<select id="${id}">${arr.map(n=>'<option '+(n===v?'selected':'')+' value="'+n+'">'+(typeof n==='number'&&id==='netSeconds'?(n?n+' segundos':'Sin límite'):n)+'</option>').join('')}</select></label>`;
function setupRoom(g){
 netPage='setup';online=true;
 const join=g===null;
 const opts=join?`<label class="stack">Código de la sala<input id="inviteCode" maxlength="6" autocomplete="off" autocapitalize="characters" value="${esc(codeFromLink())}" placeholder="ABC123"></label>`:
 g===2?talkSettings(true):(g?selector('netQty','Palabras por persona',ids(12).map(i=>i+1),4):selector('netCategory','Categoría',['Todas',...Object.keys(bank)],'Todas')+selector('netQty','Impostores',ids(14).map(i=>i+1),1))+
 selector('netSeconds',g?'Tiempo por turno':'Tiempo para debatir',g?[15,30,45,60,90,120,180]:[0,30,60,90,120,180],g?60:0)+
 (g?'<label class="field">Permitir pasar papelitos<input id="netFlag" type="checkbox" checked></label>':clueSwitch(true));
 roomFrame(g,title(join?'Unirme a una sala':'Crear sala',join?'':'')+
 `<div class="stack netform"><label class="stack">Tu apodo<input id="nickname" maxlength="20" autocomplete="off" placeholder="¿Cómo te llamas?"></label>${opts}${action(join?'netEnter':'netStart:'+g,join?'Entrar a la sala':'Crear y compartir')}</div><p class="small">La sala caduca tras 6 h sin jugar.</p>`);
 if(g===0)$('#netbody').classList.add('step-in');
 window.scrollTo(0,0)
}
function newSession(g,link=false){
 if(session){
  if(link&&session.code===codeFromLink())return recover();
  modal('Ya tienes una sala','<p>Puedes volver a tu sala o abrir otra en esta pestaña. Si cambias de sala, perderás tu acceso anterior en esta pestaña.</p>'+action('netRecover','Volver a '+esc(session.code))+action('netSwitch:'+(g===null?'join':g),'Cambiar de sala','link'));return
 }
 setupRoom(g)
}
function recover(){
 if(!session)return;
 dlg.close();netPage='room';roomFrame(null,title('Reconectando…'));sendNet('sync')
}
function schedule(){
 clearTimeout(pollTimer);
 if(netPage==='room'&&session&&!document.hidden)pollTimer=setTimeout(()=>sendNet('sync'),room?.step==='turn'?1400:room?.step==='talk'?3200:2600)
}
function networkStatus(message){
 if($('#netstatus'))$('#netstatus').textContent=message
}
async function sendNet(op,extra={}){
 if(busy){
  if(op!=='sync'&&busy==='sync')pending=[op,extra,room?.seq,room?.step];
  return
 }
 const first=op==='create'||op==='join';
 if(!first&&!session)return;
 const who=first?{code:extra.code,key:keyForRoom()}:session;
 busy=op;clearTimeout(pollTimer);
 let actionVersion=room?.seq, before=Date.now();
 if(op!=='sync')document.querySelectorAll('#netbody button').forEach(b=>b.disabled=true);
 try{
  const res=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({op,...who,seq:actionVersion,match:room?.match,...extra}),signal:AbortSignal.timeout(12000)});
  const answer=await res.json();
  if(answer.leftRoom||(!first&&[403,404].includes(res.status))){
   remember(null);dlg.close();leaveNet();toast(answer.error||'Saliste de la sala.');return
  }
  if(!res.ok){
   if(res.status>=500)throw new Error();
   toast(answer.error||'No se pudo completar.');return
  }
  if(first){
   remember({key:who.key,code:answer.code});netPage='room';online=true;
   history.replaceState(null,'','/?sala='+answer.code)
  }
  if(netPage!=='room')return;
  networkStatus('');
  offset=answer.now-(Date.now()+before)/2;
  const prior=room;
  room=answer;
  if(prior?.seq===room.seq)return;
  if(prior?.step===room.step&&prior.match===room.match&&prior.done===room.done&&['write','role','vote'].includes(room.step)){
   if($('#readyCount')){$('#readyCount').textContent=room.ready+' de '+room.names.length;if(room.g===0)spyMotion($('#readyCount'),[{scale:'.92'},{scale:'1'}])}
   return
  }
  shown=false;candidate=null;clearTimeout(redactTimer);
  if(prior?.step!==room.step||room.step==='lobby')dlg.close();
  showRoom(prior?.step===room.step);reaction(prior,room,op)
 }catch(e){
  networkStatus('Sin conexión con la sala. '+(first?'Revisa tu internet e inténtalo otra vez.':'Intentando reconectar…'))
 }finally{
  busy=false;
  document.querySelectorAll('#netbody button').forEach(b=>b.disabled=false);
  if(pending){
   const [o,x,seq,step]=pending;pending=null;
   if(netPage==='room'&&(seq===room?.seq||(['submit','read','cast'].includes(o)&&room?.step===step))){sendNet(o,x);return}
  }
  schedule()
 }
}
function lobby(){
 const {code,names,g,i,pairs,opt}=room,host=i===0;
 const group=g===1?ids(Math.ceil(pairs.length/2)).map(t=>'<div class="line">'+dot(t)+'<div class="grid" style="width:100%">'+[t*2,t*2+1].map(j=>j>=pairs.length?'<span>Falta pareja</span>':host?'<select aria-label="Posición '+(j+1)+'" data-seat="'+j+'">'+pairs.map((who,idx)=>'<option value="'+idx+'" '+(j===idx?'selected':'')+'>'+meName(who)+'</option>').join('')+'</select>':'<span>'+meName(pairs[j])+'</span>').join('')+'</div></div>').join(''):'';
 const ok=g===2?names.length>=2:g?names.length>=4&&names.length%2===0:names.length>opt.spies*2;
 return title('Sala de espera', g===2?esc(opt.bond)+' · '+Math.ceil(Math.max(names.length,opt.count)/3)*3+' tarjetas':g?opt.k+' por persona · '+opt.seconds+' s por turno':opt.cat+' · '+opt.spies+(opt.spies===1?' impostor':' impostores')+(opt.hint?' · Con pista':''))+
 `<div id="invitation"><canvas id="showQR" aria-label="QR de acceso a la sala"></canvas><div class="stack"><div class="codeword">${code}</div>${action('netCopy',ico('copy')+' Copiar enlace','link')}${action('netShare',ico('share-2')+' Compartir','link')}</div></div>`+
 row('<b>'+names.length+' en la sala</b>',host&&g===1?action('send:shuffle',ico('shuffle')+' Mezclar','link'):'')+
 (g===1?'<div>'+group+'</div>':'<div class="namelist">'+names.map((n,j)=>row('<span>'+esc(n)+(j===i?' (tú)':'')+'</span>',j===0?'<small>Anfitrión</small>':host?action('netKick:'+j,'Quitar','link'):'')).join('')+'</div>')+
 (!ok?waitFor(g===2?'Falta una persona.':g?'Faltan parejas completas.':'Faltan '+(opt.spies*2+1-names.length)+' para jugar.'):host?button('start',ico('play')+' Empezar partida'):waitFor('Esperando a que '+meName(0)+' inicie la partida.'))+
 (host&&g===1&&names.length>1?action('netPeople','Gestionar jugadores','link'):'')
}
function sharedTable(){
 return '<table><thead><tr><th>Pareja</th><th>R1</th><th>R2</th><th>R3</th><th>Total</th></tr></thead><tbody>'+room.points.map((p,i)=>'<tr class="'+(room.winners?.includes(i)?'winner':'')+'"><td>'+teamName(i)+'</td>'+p.map((v,j)=>'<td>'+(j<=room.round?v:'–')+'</td>').join('')+'<td>'+p.reduce((a,b)=>a+b)+'</td></tr>').join('')+'</tbody></table>'
}
function roomBody(){
 const {i,g,step,opt,ready,done,names,round:r,giver,team:t}=room,host=i===0,canPlay=i===giver;
 const status=row('<span>'+meName(i)+'</span>','<span class="pill" id="readyCount">'+ready+' de '+names.length+'</span>');
 const finishButtons=host?button('again',ico('refresh-cw')+' Revancha')+button('reset','Volver a la sala','btn ghost'):waitFor('Esperando revancha…');
 const wait=waitFor('Esperando…');
 const forHost=waitFor('Esperando a '+meName(0)+'…');
 const pair=()=>teamName(t);
 const goNext=(txt)=>host||canPlay?button('advance',txt):waitFor('Sigue '+pair());
 switch(step){
 case 'lobby':return lobby();
 case 'talk':case 'talkEnd':return talkScreen(room,true);
 case 'write':return status+(done?big('check')+title('¡Papelitos guardados!')+wait:title('Tus papelitos','')+ids(opt.k).map(j=>input('slip',j,'Papelito '+(j+1),'',50)).join('')+action('netSubmit',ico('lock')+' Guardar y ocultar'));
 case 'role':return status+(done?big('check')+title('¡Todo listo!')+wait:shown?roleCard(room.secret,room.category,room.clue)+button('read',ico('eye-off')+' Ocultar y confirmar'):big('eye-off')+title('Tu rol secreto','')+action('netShow',ico('eye')+' Ver mi rol'));
 case 'clues':return big('message-circle')+title('¡A dar pistas!','Una pista por persona.')+'<div class="row wrap">'+room.order.map((j,o)=>'<span class="pill">'+(o+1)+'. '+meName(j)+'</span>').join('')+'</div>'+
 (room.deadline?'<div id="rtimer" class="clock"></div>':host&&opt.seconds?button('debate','Iniciar debate · '+opt.seconds+' s','btn ghost'):'')+(host?button('vote','Iniciar votación'):forHost);
 case 'vote':return status+(done?big('check')+title('Voto registrado')+wait:title('¿De quién sospechas?','')+'<div class="grid">'+ids(names.length).filter(j=>j!==i).map(j=>action('netPick:'+j,meName(j),'option')).join('')+'</div>'+action('netCast','Confirmar voto'));
 case 'spyEnd':return big('trophy')+title(room.win?'¡Ganó el grupo!':opt.spies===1?'¡Ganó el impostor!':'¡Ganaron los impostores!',room.tie?'Hubo empate en la votación.':'La votación terminó.')+'<div class="secret"><small>La palabra era</small>'+esc(room.word)+'<small>'+room.hidden.map(meName).join(', ')+' · '+(opt.spies===1?'Impostor':'Impostores')+'</small></div><div>'+room.counts.map((v,j)=>'<div class="line"><span>'+meName(j)+'</span><b>'+v+'</b></div>').join('')+'</div>'+finishButtons;
 case 'ready':case 'paused':case 'turn':{
  const guess=room.pairs.slice(2*t,2*t+2).find(j=>j!==giver);
  const who=meName(giver)+(r===2?' hace mímica':' da pistas')+' · '+meName(guess)+' adivina';
  const tag=row('<span class="pill">Ronda '+(r+1)+' de 3</span>','<span>'+room.remaining+' en el vaso</span>');
  if(step==='ready')return tag+title(phase[r],rules[r])+big(r===2?'drama':'message-circle')+'<h3>'+who+'</h3>'+(canPlay?button('begin','Empezar · '+opt.seconds+' s'):waitFor('Esperando a '+meName(giver)+'…'))+action('netScores','Marcador','link');
  if(step==='paused')return tag+big('pause')+title('En pausa',who)+(canPlay?button('resume','Continuar · '+Math.ceil(room.left/1000)+' s'):waitFor('Esperando a '+meName(giver)))+(host||canPlay?button('end','Terminar turno','link'):'');
  return tag+'<h3>'+phase[r]+'</h3><div id="rtimer" class="clock"></div>'+progress(1,1)+(canPlay?'<div class="secret slipcard">'+esc(room.secret)+'</div>':big('eye-off')+'<b>'+who+'</b>')+'<p>'+pair()+' · '+room.hits+(room.hits===1?' acierto':' aciertos')+'</p>'+
  (canPlay?turnButtons(opt.skip,true):(host?button('pause','Pausar','link'):'')+sharedTable())
 }
 case 'timeout':return big('timer')+title('¡Tiempo!',duo(room.prev)+' · '+room.hits+(room.hits===1?' acierto':' aciertos'))+sharedTable()+goNext('Sigue '+duo(t));
 case 'roundEnd':return big('star')+title('¡Ronda '+(r+1)+' completa!','')+sharedTable()+goNext('Siguiente · '+phase[r+1]);
 case 'final':return big('trophy')+title(room.winners.length===1?'¡Ganó '+duo(room.winners[0])+'!':'¡Empate!',room.winners.length>1?room.winners.map(duo).join(' · '):names.length*opt.k*3+' aciertos en total')+sharedTable()+finishButtons
 }
}
function showRoom(keep=false){
 clearInterval(clockTimer);
 const top=window.scrollY;
 roomFrame(room.g,roomBody()+`<div class="subtle">Sala ${room.code} · ${meName(room.i)}${room.i===0?' · Anfitrión':''}</div>`,true);
 $('#netbody').dataset.step=room.step;
 if(room.g===0&&!keep)$('#netbody').classList.add('step-in');
 if($('#showQR')&&window.QR)QR.toCanvas($('#showQR'),invite(),{width:320,margin:3,color:{dark:'#282347'}},()=>{});
 if($('#rtimer')){
  function update(){
   const ms=room.deadline-Date.now()-offset;
   $('#rtimer').textContent=ms>0?Math.ceil(ms/1000)+' s':room.step==='turn'?'¡Tiempo!':'¡A votar!';
   $('#rtimer').classList.toggle('bad',ms<=10000);
   if($('.progress div'))$('.progress div').style.width=Math.max(0,Math.min(100,ms/room.opt.seconds/10))+'%';
   if(ms<=0){
    clearInterval(clockTimer);
    if(room.step==='clues')sound('clock');
    if(room.step==='turn'){
     if($('#netbody .secret'))$('#netbody .secret').textContent='¡Tiempo!';
     if(!busy)sendNet('sync')
    }
   }
  }
  clockTimer=setInterval(update,150);update()
 }
 window.scrollTo(0,keep?top:0)
}
async function netAction(a){
 const [op,k]=a.split(':');
 if(op==='netInstall'){dlg.close();
  if(s?.step==='turn')pause();
  if(privateOpen)draw();
  modal('En tu pantalla de inicio','<p><b>iPhone</b><br>Abre el enlace principal en Safari. Toca Compartir → Agregar a Inicio. Escribe Sunday Night y activa Abrir como app web.</p><p><b>Android</b><br>Abre el enlace en Chrome. En el menú ⋮, selecciona Instalar app o Agregar a la pantalla principal.</p><p>Para jugar desde varios celulares se necesita internet.</p>'+action('close','Listo'));return
 }
 if(busy&&busy!=='sync')return;
 switch(op){
 case 'netLocal':case 'netOnline':online=op==='netOnline';home();break;
 case 'netCreate':newSession(+k);break;
 case 'netJoin':newSession(null);break;
 case 'netRecover':recover();break;
 case 'netSwitch':dlg.close();remember(null);setupRoom(k==='join'?null:+k);break;
 case 'home':case 'netHome':leaveNet();break;
 case 'netEnter':case 'netStart':{
  const name=clean($('#nickname').value);
  if(!name)return toast('Escribe tu apodo.');
  if(op==='netEnter')return sendNet('join',{name,code:$('#inviteCode').value.trim().toUpperCase()});
  if(+k===2)return sendNet('create',{name,g:2,bond:$('#bond').value,count:+$('#count').value});
  const qty=+$('#netQty').value,flag=$('#netFlag').checked;
  return sendNet('create',{name,g:+k,seconds:+$('#netSeconds').value,...(+k?{k:qty,skip:flag}:{spies:qty,cat:$('#netCategory').value,hint:flag})})
 }
 case 'netLeave':{
  let host=room.i===0;
  modal(host?'¿Cerrar la sala?':'¿Salir de la sala?',host?'<p>La partida terminará para todos. Para conservarla, vuelve al inicio.</p>'+button('close','Cerrar para todos','btn danger')+(room.step!=='lobby'?button('reset','Reiniciar en la sala','btn ghost'):'')+action('netPark','Volver al inicio','link'):
  '<p>Puedes volver si conservas esta pestaña.</p>'+action('netPark','Volver al inicio')+(room.step==='lobby'?button('exit','Salir definitivamente','link'):''));break
 }
 case 'netPark':dlg.close();leaveNet();break;
 case 'netPeople':modal('Jugadores',room.names.map((v,j)=>j?row(meName(j),action('netKick:'+j,'Quitar','link')):'').join(''));break;
 case 'netKick':dlg.close();modal('¿Quitar a '+meName(+k)+'?',action('netRemove:'+k,'Quitar de la sala','btn danger')+action('close','Cancelar','link'));break;
 case 'netRemove':dlg.close();sendNet('remove',{target:+k});break;
 case 'netScores':modal('Marcador',sharedTable()+action('close','Listo'));break;
 case 'netShare':case 'netCopy':
  try{
   if(op==='netShare'&&navigator.share){await navigator.share({title:'Sunday Night',text:'Juguemos '+labels[room.g]+' en Sunday Night. Sala '+room.code,url:invite()});return}
   await navigator.clipboard.writeText(invite());toast('Enlace copiado')
  }catch(e){if(e.name!=='AbortError')modal('Enlace de la sala','<input aria-label="Enlace" readonly value="'+esc(invite())+'">')}
  break;
 case 'netSubmit':sendNet('submit',{words:Array.from(document.querySelectorAll('[data-field="slip"]'),el=>clean(el.value))});break;
 case 'netShow':shown=true;showRoom();redactTimer=setTimeout(()=>{if(room?.step==='role'&&shown){shown=false;showRoom()}},15000);break;
 case 'netPick':candidate=+k;markChoice(a);break;
 case 'netCast':if(candidate===null)return toast('Elige a alguien.');sendNet('cast',{target:candidate});break;
 case 'send':if(k==='read'){shown=false;clearTimeout(redactTimer);showRoom(true)}dlg.close();sendNet(k);break;
 }
}
document.addEventListener('change',e=>{
 if(e.target.dataset.seat!==undefined)sendNet('swap',{a:+e.target.dataset.seat,b:+e.target.value})
});
document.addEventListener('visibilitychange',()=>{
 if(netPage!=='room')return;
 if(document.hidden)clearTimeout(pollTimer);if(document.hidden&&shown){shown=false;showRoom()}
 if(!document.hidden)sendNet('sync')
});
try{session=JSON.parse(sessionStorage.getItem('partida')||'null')}catch{}
if(codeFromLink())newSession(null,true);else if(session)draw();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/sw.js').catch(()=>{});

