// Both modes use the same card. On the network, the worker decides which fields to send.
function roleCard(secret,category,clue){
 const spy=secret==='Impostor';
 const tag=category?'<span class="role-category">'+esc(category)+'</span>':'';
 const tip=spy&&clue?'<div class="private-clue"><span>'+ico('lightbulb')+' Tu pista</span><strong>'+esc(clue)+'</strong></div>':'';
 return '<div class="secret role-card"><div class="role-label">'+ico(spy?'drama':'key-round')+(spy?'Tu rol':'Tu palabra')+'</div><div class="role-value">'+esc(secret)+'</div>'+tag+tip+'</div>'
}
function clueSwitch(remote){
 const attr=remote?'id="netFlag"':'data-pref="hint"'+(s.hint?' checked':'');
 return '<label class="field clue-setting"><span>'+ico('lightbulb')+' Pista para el impostor</span><input type="checkbox" '+attr+'></label>'
}
function spyMotion(node,keyframes,ms=180){
 if(node&&db.prefs.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&node.animate){
  node.animate(keyframes,{duration:ms,easing:'cubic-bezier(.22,.68,.25,1)'})
 }
}
function markChoice(a){
 document.querySelectorAll('.option').forEach(el=>{
  const selected=el.dataset.a===a;
  el.classList.toggle('on',selected);
  el.setAttribute('aria-pressed',String(selected));
  if(selected)spyMotion(el,[{scale:'.965'},{scale:'1.016'},{scale:'1'}],210);
 });
}
document.addEventListener('change',e=>{
 if(e.target.matches('.spy-panel select'))spyMotion(e.target,[{backgroundColor:'#e9defe',borderColor:'#7d51dd'},{backgroundColor:'#faf9fe',borderColor:'#e7e3f4'}],390)
});
