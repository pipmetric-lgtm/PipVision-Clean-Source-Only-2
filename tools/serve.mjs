import http from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = await realpath(fileURLToPath(new URL('../work/', import.meta.url)));
const args = process.argv.slice(2);
const rawPort = args.find(x=>x.startsWith('--port='))?.split('=')[1] ?? (args.includes('--port') ? args[args.indexOf('--port')+1] : undefined) ?? process.env.PORT ?? '32100';
const port = Number(rawPort);
if(!Number.isInteger(port)||port<1||port>65535) throw new Error('Invalid port');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.csv':'text/csv; charset=utf-8','.woff2':'font/woff2'};
const server = http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD'});return res.end();}
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname==='/favicon.ico'){res.writeHead(204);return res.end();}
    const relative=pathname==='/'||pathname==='/index.html'?'PipVision-Working.html':pathname.slice(1);
    if(relative.split(/[\\/]/).some(x=>!x||x.startsWith('.'))||relative.includes('\\')){res.writeHead(404);return res.end();}
    const target=await realpath(resolve(root,relative));
    if(!target.startsWith(root+sep)||!mime[extname(target).toLowerCase()]||!(await stat(target)).isFile()){res.writeHead(404);return res.end();}
    const data=await readFile(target);
    res.writeHead(200,{'Content-Type':mime[extname(target).toLowerCase()],'Content-Length':data.length});
    res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(404);res.end('Not found');}
});
server.on('error',e=>{console.error(e.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`PipVision ready at http://127.0.0.1:${port}/`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
