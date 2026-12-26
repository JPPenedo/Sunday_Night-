import {readFileSync,writeFileSync,cpSync,rmSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(f,'utf8');
const clues=JSON.parse(read('pistas.json'));
const terms=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const bank={};let total=0;
for(const [cat,list] of Object.entries(clues)){
 const words=Object.keys(list);
 assert(words.length>=2 && !/[<>|]/.test(cat));
 for(const word of words){
  const cue=list[word], label=cat+' / '+word+' / '+cue;
  assert(cue.trim() && word.trim() && !/[<>|]/.test(word+cue),label);
  assert(!terms(cue).some(t=>t.length>=4&&terms(word).includes(t)),label);
  assert(!(' '+terms(cue).join(' ')+' ').includes(' '+terms(word).join(' ')+' '),label);
  assert(cue.length<=58 && cue!==cat,label);
  total++;
 }
 bank[cat]=words.join('|')
}
assert(total>=1264 && Object.keys(clues).length>=20);
const deck='const bank='+JSON.stringify(bank)+';\nconst clues='+JSON.stringify(clues)+';\n';
const insert=(text,slot,value)=>{assert(text.includes(slot),slot);return text.replace(slot,()=>value)};
const bundle=name=>insert(read('src/'+name+'.js'),'/*DECK*/',deck);
const app=insert(bundle('app'),'/*ROLE*/',read('src/role.js'));
const html=insert(insert(read('src/base.html'),'/*APP*/',app),'/*IMPOSTOR*/',read('src/impostor.css'));
new Function(app); // Parse before publishing.
rmSync('dist',{recursive:true,force:true}); cpSync('static','dist',{recursive:true});
for(const name of ['index','offline'])writeFileSync('dist/'+name+'.html',html);
writeFileSync('dist/_worker.js',bundle('worker'));
console.log(total+' pistas en '+Object.keys(bank).length+' categorías');
