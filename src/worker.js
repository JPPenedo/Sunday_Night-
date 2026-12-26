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



const ids=n=>Array.from({length:n},(_,i)=>i);
const mix=a=>{const b=[...a];for(let j=b.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const norm=x=>x.toLocaleLowerCase('es').normalize('NFC');
class Invalid extends Error{}
function check(ok,reason='Esa acción ya no está disponible.'){if(!ok)throw new Invalid(reason)}
function clean(x,max=20){
 check(typeof x==='string'&&x.trim().length>0&&x.length<=max,'Revisa los campos vacíos o demasiado largos.');
 return x.trim().replace(/\s+/g,' ')
}
const active=r=>r.pairs[2*r.team+(r.turns[r.team]%2)];
function requireHost(i){check(i===0,'Solo puede hacerlo quien creó la sala.')}
function options(g,q){
 if(g===2){check(bonds.includes(q.bond)&&lengths.includes(q.count));return {bond:q.bond,count:q.count}}
 if(g){
  check([15,30,45,60,90,120,180].includes(q.seconds)&&Number.isInteger(q.k)&&q.k>=1&&q.k<=12);
  return {seconds:q.seconds,k:q.k,skip:!!q.skip}
 }
 check(q.cat==='Todas'||Object.hasOwn(bank,q.cat));
 check(Number.isInteger(q.spies)&&q.spies>=1&&q.spies<=14&&[0,30,60,90,120,180].includes(q.seconds));
 return {spies:q.spies,cat:q.cat,hint:!!q.hint,seconds:q.seconds}
}
function create(q){
 check(q.g===0||q.g===1||q.g===2);
 return {g:q.g,step:'lobby',keys:[q.key],names:[clean(q.name)],pairs:[0],opt:options(q.g,q),match:0}
}
function fresh(r){
 return {g:r.g,step:'lobby',keys:r.keys,names:r.names,pairs:r.pairs,opt:r.opt,match:r.match+1,rotation:r.rotation}
}
function start(r){
 const n=r.keys.length;r.match++;r.done=[];r.deadline=0;
 if(r.g===2){
  check(n>=2,'Falta una persona.');
  Object.assign(r,dealTalk(r.opt.bond,r.opt.count,n,mix,r.cards))
 }else if(r.g){
  check(n>=4&&n%2===0,'Se necesitan al menos cuatro personas y un número par.');
  r.step='write';r.words=[];r.points=ids(n/2).map(()=>[0,0,0]);r.turns=ids(n/2).map(()=>0);
  r.team=0;r.round=0;r.hits=0;
 }else{
  check(n>=3&&n>2*r.opt.spies,'Se necesitan más jugadores que el doble de impostores.');
  Object.assign(r,drawWord(r.rotation??={},r.opt.cat));
  r.hidden=mix(ids(n)).slice(0,r.opt.spies);r.order=mix(ids(n));r.step='role';r.counts=ids(n).map(()=>0)
 }
 return r
}
function finish(r){
 r.deadline=0;r.prev=r.team;r.turns[r.team]++;r.team=(r.team+1)%r.points.length;
 if(r.bag.length){r.step='timeout';r.bag=mix(r.bag)}
 else if(r.round<2)r.step='roundEnd';
 else {
  r.step='final';const totals=r.points.map(p=>p.reduce((a,b)=>a+b));
  r.winners=ids(totals.length).filter(j=>totals[j]===Math.max(...totals))
 }
}
function transition(r,q,seq,now){
 let i=r.keys.indexOf(q.key),n=r.keys.length,op=q.op;
 if(op==='join'&&i<0){
  check(r.step==='lobby','La partida ya empezó. Espera la siguiente.');check(n<30,'Sala llena.');
  const name=clean(q.name);
  check(!r.names.some(x=>norm(x)===norm(name)),'Ese nombre ya está en uso. Elige otro.');
  r.names.push(name);r.keys.push(q.key);r.pairs.push(n);return r
 }
 check(i>=0,'Ya no formas parte de esta sala.');
 if(op==='close'){requireHost(i);return null}
 if(op==='reset'){requireHost(i);check(q.match===r.match);return fresh(r)}
 if(r.step==='turn'&&now>=r.deadline){finish(r);return r}
 if(op==='sync'||op==='join')return false;
 check(q.match===r.match,'La partida cambió. Actualiza tu pantalla.');
 if(op==='exit'&&r.step==='lobby'&&i>0){
  r.names.splice(i,1);r.keys.splice(i,1);r.pairs=ids(n-1);return r
 }
 if(r.step==='lobby'){
  requireHost(i);check(seq===q.seq,'La sala cambió. Intenta otra vez.');
  if(op==='start')return start(r);
  if(op==='shuffle'&&r.g===1){r.pairs=mix(r.pairs);return r}
  if(op==='swap'&&r.g===1){
   const a=q.a,b=q.b;check(ids(n).includes(a)&&ids(n).includes(b));
   [r.pairs[a],r.pairs[b]]=[r.pairs[b],r.pairs[a]];return r
  }
  if(op==='remove'){
   check(Number.isInteger(q.target)&&q.target>0&&q.target<n);
   r.names.splice(q.target,1);r.keys.splice(q.target,1);r.pairs=ids(n-1);return r
  }
 }
 if(r.g===2){
  check(seq===q.seq,'La tarjeta ya cambió.');
  if(op==='talkAgain'&&r.step==='talkEnd'){requireHost(i);return start(r)}
  check(r.step==='talk'&&(i===0||i===r.index%n));
  if(op==='talkDeep'){r.deeper=true;return r}
  if(op==='talkFinish'){requireHost(i);r.step='talkEnd';return r}
  check(op==='talkPass'||op==='talkNext');
  r.deeper=false;
  if(++r.index>=r.cards.length)r.step='talkEnd';
  return r
 }
 if(op==='again'&&['spyEnd','final'].includes(r.step)){
  requireHost(i);
  if(!r.g)return start(r);
  const words=r.words;start(r);r.words=words;r.bag=mix(words);r.step='ready';return r
 }
 if(op==='read'&&r.step==='role'){
  if(r.done.includes(i))return false;
  r.done.push(i);if(r.done.length===n){r.step='clues';r.done=[]}return r
 }
 if(r.step==='clues'&&['debate','vote'].includes(op)){
  requireHost(i);
  if(op==='debate'){check(!r.deadline&&r.opt.seconds);r.deadline=now+r.opt.seconds*1000}
  else {r.step='vote';r.deadline=0}
  return r
 }
 if(r.step==='vote'&&op==='cast'){
  check(!r.done.includes(i)&&q.target!==i&&ids(n).includes(q.target));
  r.counts[q.target]++;r.done.push(i);
  if(r.done.length===n){
   r.step='spyEnd';const top=ids(n).filter(j=>r.counts[j]===Math.max(...r.counts));
   r.tie=top.length!==1;r.win=!r.tie&&r.hidden.includes(top[0])
  }
  return r
 }
 if(r.step==='write'&&op==='submit'){
  check(!r.done.includes(i)&&Array.isArray(q.words)&&q.words.length===r.opt.k);
  const words=q.words.map(x=>clean(x,50)),all=[...r.words,...words];
  check(new Set(all.map(norm)).size===all.length,'Hay un papelito repetido. Prueba con otra palabra.');
  r.words=all;r.done.push(i);if(r.done.length===n){r.step='ready';r.bag=mix(all)}return r
 }
 check(r.g&&r.bag&&q.seq===seq,'El turno cambió. Vuelve a intentarlo.');
 const giver=active(r);
 if(op==='advance'&&['timeout','roundEnd'].includes(r.step)){
  check(i===0||i===giver);
  if(r.step==='roundEnd'){r.bag=mix(r.words);r.round++}
  r.step='ready';return r
 }
 if(op==='begin'&&r.step==='ready'){
  check(i===giver);r.step='turn';r.actions=[];r.hits=0;r.deadline=now+r.opt.seconds*1000;return r
 }
 if(op==='pause'&&r.step==='turn'){
  check(i===giver||i===0);r.left=r.deadline-now;r.deadline=0;r.step='paused';return r
 }
 if(op==='end'&&r.step==='paused'){check(i===giver||i===0);finish(r);return r}
 if(op==='resume'&&r.step==='paused'){check(i===giver);r.deadline=now+r.left;r.step='turn';return r}
 check(i===giver&&r.step==='turn');
 if(op==='hit'){
  r.actions.push(r.bag.shift());r.hits++;r.points[r.team][r.round]++;
  if(!r.bag.length)finish(r)
 }else if(op==='skip'){
  check(r.opt.skip&&r.bag.length>1,'Solo queda un papelito.');r.actions.push(null);r.bag.push(r.bag.shift())
 }else if(op==='undo'){
  check(r.actions.length,'No hay nada que deshacer.');
  let w=r.actions.pop();
  if(w===null)r.bag.unshift(r.bag.pop());else{r.bag.unshift(w);r.hits--;r.points[r.team][r.round]--}
 }else check(false);
 if(r.actions.length>40)r.actions.shift();
 return r
}
// Only return what this device needs. Never expose other credentials, the bag, or interim votes.
function view(r,key){
 const i=r.keys.indexOf(key);check(i>=0);
 const {g,names,pairs,step,match,opt,deadline}=r;
 const v={i,g,names,pairs,step,match,opt,deadline,done:r.done?.includes(i),ready:r.done?.length};
 if(step==='talk')Object.assign(v,{total:r.cards.length,index:r.index,deeper:r.deeper,card:r.cards[r.index]});
 if(step==='role'&&!v.done){
  const spy=r.hidden.includes(i);
  v.secret=spy?'Impostor':r.word;v.category=spy&&!opt.hint?'':r.category;
  if(spy&&opt.hint)v.clue=clues[r.category]?.[r.word]||'';
 }
 if(step==='clues')v.order=r.order;
 if(step==='spyEnd')Object.assign(v,{word:r.word,hidden:r.hidden,counts:r.counts,tie:r.tie,win:r.win});
 if(g&&r.bag){
  Object.assign(v,{points:r.points,round:r.round,team:r.team,prev:r.prev,giver:active(r),left:r.left,remaining:r.bag.length,hits:r.hits,winners:r.winners});
  if(step==='turn'&&i===v.giver)v.secret=r.bag[0]
 }
 return v
}

                                                                                                                                                     
function ensure(value        )               {if(!value)throw Error('Datos de partida inválidos')}
function between(n       ,a       ,b       ){return Number.isInteger(n)&&n>=a&&n<=b}
function resultData(x       ,mode=0)       {
 const {game,ended,players,rounds}=x;
 ensure(typeof x.id==='string'&&/^[a-f0-9]{32}$/.test(x.id));
 const id=(mode?'r':'d')+x.id;
 ensure(between(game,0,1)&&between(ended,Date.UTC(2020,0,1),Date.now()+86400000));
 if(!mode&&x.legacy===1){
  if(game)ensure(between(x.score ,0,1080));
  else ensure(['group','spy'].includes(x.result));
  return {id,game,mode,ended,players:null,rounds:null,result:game?'best':x.result,score:game?x.score:null,legacy:1}
 }
 ensure(players&&between(players,game?4:3,30));
 if(game===0){
  ensure(['group','spy','tie'].includes(x.result));
  return {id,game,mode,ended,players,result:x.result,score:null,rounds:null,legacy:0}
 }
 ensure(Array.isArray(rounds)&&rounds.length*2===players);
 for(const p of rounds)ensure(Array.isArray(p)&&p.length===3&&p.every(n=>between(n,0,360)));
 const totals=[0,1,2].map(k=>rounds.reduce((sum,p)=>sum+p[k],0));
 ensure(totals.every(n=>n===totals[0])&&between(totals[0]/players,1,12));
 const scores=rounds.map(p=>p.reduce((a,b)=>a+b)),score=Math.max(...scores);
 return {id,game,mode,ended,players,rounds,score,legacy:0,result:scores.filter(n=>n===score).length>1?'draw':'best'}
}
function insertResult(db           ,x       ,room                          ){
 const stmt="INSERT OR IGNORE INTO results(id,ended,game,mode,players,result,score,rounds,legacy) SELECT ?,?,?,?,?,?,?,?,?";
 return db.prepare(stmt+(room?" WHERE EXISTS(SELECT 1 FROM rooms WHERE code=? AND seq=?)":"")).bind(
  x.id,x.ended,x.game,x.mode,x.players,x.result,x.score,x.rounds?JSON.stringify(x.rounds):null,x.legacy,...(room?[room.code,room.seq]:[]))
}
function roomResult(r                                                                       ){
 return resultData({id:crypto.randomUUID().replaceAll('-',''),ended:Date.now(),players:r.names.length,game:r.g,mode:1,legacy:0,score:null,rounds:r.points??null,result:r.win?'group':r.tie?'tie':'spy'},1)
}

function roomApi(env){



const life=6*3600*1000;
const reply=(data        ,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
function getCode(){return [...crypto.getRandomValues(new Uint8Array(6))].map(n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('')}
async function POST(req        ){
 try{
  const db=env.DB ;
  if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>6000)return reply({error:'Solicitud inválida.'},400);
  const body=await req.text();check(body.length<6000);
  const q=JSON.parse(body);
  check(typeof q?.key==='string'&&/^[a-f0-9]{32}$/.test(q.key));
  if(q.op==='create'){
   const data=create(q);
   await db.prepare("DELETE FROM rooms WHERE code IN (SELECT code FROM rooms WHERE expires <= ? LIMIT 60)").bind(Date.now()).run();
   for(let i=0;i<4;i++){
    const code=getCode();
    const res=await db.prepare('INSERT OR IGNORE INTO rooms(code,seq,expires,data) VALUES (?,1,?,?)').bind(code,Date.now()+life,JSON.stringify(data)).run();
    if(res.meta.changes)return reply({code,seq:1,now:Date.now(),...view(data,q.key)})
   }
   throw new Invalid('Vuelve a crear la sala.')
  }
  const code=q.code;check(typeof code==='string'&&/^[A-Z2-9]{6}$/.test(code),'Revisa el código de seis caracteres.');
  for(let retry=0;retry<6;retry++){
   const row=await db.prepare('SELECT seq,data FROM rooms WHERE code=? AND expires>?').bind(code,Date.now()).first                          ();
   if(!row)return reply({error:'La sala no existe, terminó o caducó.'},404);
   const r=JSON.parse(row.data);
   if(q.op!=='join'&&!r.keys.includes(q.key))return reply({error:'Ya no estás en la sala.'},403);
   const next=transition(r,q,row.seq,Date.now());
   if(next===false)return reply({code,seq:row.seq,now:Date.now(),...view(r,q.key)});
   if(next===null){
    const removed=await db.prepare('DELETE FROM rooms WHERE code=? AND seq=?').bind(code,row.seq).run();
    if(removed.meta.changes)return reply({leftRoom:true});
    continue
   }
   const write=db.prepare('UPDATE rooms SET data=?,seq=seq+1,expires=? WHERE code=? AND seq=?').bind(JSON.stringify(next),Date.now()+life,code,row.seq);
   // Only one request may commit a given transition. The same transaction saves the result.
   const finished=next.step==='spyEnd'||next.step==='final';
   const update=finished?(await db.batch([insertResult(db,roomResult(next),{code,seq:row.seq}),write]))[1]:await write.run();
   if(update.meta.changes){
    if(q.op==='exit')return reply({leftRoom:true});
    return reply({code,seq:row.seq+1,now:Date.now(),...view(next,q.key)})
   }
  }
  return reply({error:'Hay varios cambios en la sala. Vuelve a intentarlo.'},409);
 }catch(e){
  if(e instanceof Invalid)return reply({error:e.message},400);
  console.error(e instanceof Error?e.message:'room');
  return reply({error:'No se pudo actualizar la sala. Inténtalo de nuevo.'},503)
 }
}

return {POST}}
function historyApi(env){


const respond=(data        ,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
async function POST(req        ){
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>24000)return respond({},400);
 let statements;
 try{
  const body=await req.text();if(body.length>24000)throw Error();
  const entries=JSON.parse(body);
  if(!Array.isArray(entries)||!entries.length||entries.length>20)throw Error();
  statements=entries.map(x=>insertResult(env.DB ,resultData(x)))
 }catch{return respond({error:'Datos inválidos'},400)}
 await env.DB .batch(statements);
 return respond({ok:true})
}
async function GET(req        ){
 const db=env.DB ,params=new URL(req.url).searchParams;
 const where=['game','mode'].filter(k=>['0','1'].includes(params.get(k)||'')).map(k=>k+'='+Number(params.get(k)));
 const filter=where.length?' WHERE '+where.join(' AND '):'';
 const offset=Math.max(0,Math.floor(Number(params.get('offset'))||0));
 const limit=params.get('export')==='1'?250:8;
 const [counts,entries]=await db.batch([
  db.prepare('SELECT count(*) total,coalesce(sum(game),0) paper,coalesce(sum(mode),0) online FROM results'+filter),
  db.prepare('SELECT ended,game,mode,players,result,score,rounds,legacy FROM results'+filter+' ORDER BY ended DESC,id DESC LIMIT ? OFFSET ?').bind(limit,offset)
 ]);
 return respond({...(counts.results[0]                         ),rows:entries.results})
}

return {GET,POST}}
const schema=["CREATE TABLE IF NOT EXISTS `rooms` (\n\t`code` text PRIMARY KEY NOT NULL,\n\t`seq` integer NOT NULL,\n\t`expires` integer NOT NULL,\n\t`data` text NOT NULL\n)","CREATE INDEX IF NOT EXISTS `expired` ON `rooms` (`expires`)","CREATE TABLE IF NOT EXISTS `results` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`ended` integer NOT NULL,\n\t`game` integer NOT NULL,\n\t`mode` integer NOT NULL,\n\t`players` integer,\n\t`result` text NOT NULL,\n\t`score` integer,\n\t`rounds` text,\n\t`legacy` integer DEFAULT 0 NOT NULL\n)","CREATE INDEX IF NOT EXISTS `results_time` ON `results` (`ended`)","CREATE INDEX IF NOT EXISTS `game_mode_time` ON `results` (`game`,`mode`,`ended`)"];
let ready=false;
 export default {
 async fetch(request,env){
 const path=new URL(request.url).pathname;
 if(!path.startsWith('/api/'))return env.ASSETS.fetch(request);
 const respond=(status,error)=>Response.json({error},{status,headers:{'Cache-Control':'no-store'}});
 if(!env.DB)return respond(503,'La base de datos aún no está vinculada.');
 const api=path==='/api/room'?roomApi(env):path==='/api/history'?historyApi(env):null;
 if(!api)return respond(404,'Ruta desconocida.');
 if(!Object.hasOwn(api,request.method))return respond(405,'Método no admitido.');
 try{
 if(!ready){
 const tables=await env.DB.prepare("SELECT count(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('rooms','results')").first();
 if(tables.n!==2)await env.DB.batch(schema.map(sql=>env.DB.prepare(sql)));
 ready=true;
 }
 return await api[request.method](request)
 }catch(e){return respond(503,'No fue posible conectar con las partidas.')}
 }}