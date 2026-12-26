// Test-only D1 adapter. No Cloudflare credentials, no production data.
import {DatabaseSync} from 'node:sqlite';
import worker from './dist/_worker.js';
const sqlite=new DatabaseSync(':memory:');
function prepare(sql,params=[]){
 const statement=()=>sqlite.prepare(sql);
 return {
  bind:(...values)=>prepare(sql,values),
  first:()=>statement().get(...params),
  run:()=>({meta:statement().run(...params)}),
  execute:()=>/^SELECT/i.test(sql)?{results:statement().all(...params)}:{meta:statement().run(...params)}
 };
}
const DB={prepare,batch(items){
 sqlite.exec('BEGIN');
 try{const result=items.map(stmt=>stmt.execute());sqlite.exec('COMMIT');return result}
 catch(error){sqlite.exec('ROLLBACK');throw error}
}};
export const handle=req=>worker.fetch(req,{DB});
