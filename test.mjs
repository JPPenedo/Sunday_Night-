import './build.mjs';
const {handle}=await import('./fixture.mjs');
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const clues=JSON.parse(readFileSync('pistas.json'));
const base='https://test.invalid/api/';
const players=Array.from({length:5},(_,i)=>({key:String(i+1).repeat(32),name:'Jugador '+(i+1)}));
let seq,match,code;
async function room(op,i=0,opts={}){
 const resp=await handle(new Request(base+'room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,seq,match,code,...players[i],...opts})}));
 const v=await resp.json();
 assert.equal(resp.status,200,JSON.stringify(v));
 ({seq,match,code}=v);return v
}
async function begin(opts,n){
 await room('create',0,opts);for(let i=1;i<n;i++)await room('join',i);
 return room('start')
}
for(const cat of Object.keys(clues)){
 for(const hint of [true,false]){
  await begin({g:0,spies:2,seconds:0,cat,hint},5);
  let spies=[],word;
  for(let i=0;i<5;i++){
   const v=await room('sync',i);
   assert(!('word' in v||'hidden' in v||'keys' in v));
   if(v.secret==='Impostor'){
    spies.push(v);assert.equal(v.category,hint?cat:'');
   }else{
    word??=v.secret;assert.equal(word,v.secret);assert(!v.clue);
   }
  }
  assert.equal(spies.length,2);
  assert(clues[cat][word]);
  for(const spy of spies)assert.equal(spy.clue,hint?clues[cat][word]:undefined);
  for(let i=0;i<5;i++)await room('read',i);
  await room('vote');
  for(let i=0;i<5;i++){const v=await room('cast',i,{target:i?0:1});if(i===4)assert.equal(v.word,word)}
  await room('close')
 }
}
const log=await (await handle(new Request(base+'history'))).json();assert.equal(log.total,40);
assert.equal((await begin({g:2,bond:'Familia',count:12},2)).step,'talk');await room('close');
assert.equal((await begin({g:1,seconds:60,k:1,skip:true},4)).step,'write');
for(let i=0;i<4;i++)await room('submit',i,{words:['Prueba '+i]});
assert.equal((await room('sync')).remaining,4);await room('close');
console.log('40 partidas con cinco jugadores, pistas activadas y desactivadas, votación, historial, Entre nosotros y Papelitos OK');

// Exercise the actual render helpers without requiring a browser in the deploy job.
import vm from 'node:vm';
const web=readFileSync('dist/index.html','utf8');
const script=web.split('<script>\'use strict\';')[1].split('</script>')[0];
const stub=()=>{};
const nodes={};
const el=()=>({dataset:{},classList:{toggle:stub,add:stub,remove:stub},addEventListener:stub,innerHTML:''});
const context=vm.createContext({document:{body:el(),querySelector:k=>nodes[k]??=el(),addEventListener:stub},navigator:{},window:{addEventListener:stub,scrollTo:stub},location:new URL(base),URL,URLSearchParams,crypto,clearInterval:stub,setInterval:stub,setTimeout:stub,clearTimeout:stub,assert});
vm.runInContext("'use strict';"+script,context);
vm.runInContext(`
for(const flag of [false,true]){
 start(0);
 assert($('#stage').innerHTML.includes('Pista para el impostor'));
 s.hint=flag;handle('confirm');
 for(let j=0;j<6;j++){
  handle('reveal');
  const card=$('#stage').innerHTML;
  const spy=s.hidden.includes(j);
  assert.equal(card.includes('private-clue'),spy&&flag);
  if(spy&&flag)assert(card.includes(clues[s.category][s.word]));
  if(!spy)assert(card.includes(esc(s.word)));
  handle('hide');assert(!$('#stage').innerHTML.includes('role-card'));
 }
 assert.equal(s.step,'clues');
 setupRoom(0);assert(main.innerHTML.includes('Pista para el impostor'));
 room={i:0,names:['Ana','Pau','Sol'],g:0,step:'role',opt:{hint:flag},secret:'Impostor',category:flag?'Comida':'',clue:flag?'Rebanada':undefined,ready:0};
 shown=true;assert.equal(roomBody().includes('private-clue'),flag);
 shown=false;assert(!roomBody().includes('Rebanada'));
}
`,context);
console.log('Tarjetas privadas y controles de ambos modos OK');
