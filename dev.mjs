import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {handle} from './fixture.mjs';
createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname.startsWith('/api/')){
  let body='';for await(const chunk of req)body+=chunk;
  const out=await handle(new Request(url,{method:req.method,body:body||undefined,headers:req.headers}));
  res.writeHead(out.status,Object.fromEntries(out.headers));res.end(await out.text());return;
 }
 const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
 if(!/^[a-zA-Z0-9.-]+$/.test(file)){res.writeHead(404);res.end();return}
 try{const data=readFileSync('dist/'+file);res.setHeader('Content-Type',({'js':'text/javascript',html:'text/html; charset=utf-8',png:'image/png',webmanifest:'application/manifest+json'})[file.split('.').pop()]||'application/octet-stream');res.end(data)}catch{res.writeHead(404);res.end()}
}).listen(4897,'127.0.0.1');
