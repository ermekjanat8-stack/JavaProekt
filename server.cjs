const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js'};
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;const file=files[pathname];if(!file){res.writeHead(404);res.end('Not found');return;}fs.readFile(path.join(__dirname,file),(error,data)=>{if(error){res.writeHead(500);res.end('Server error');return;}res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-cache'});res.end(data);});});
server.listen(Number(process.env.PORT)||5173,'127.0.0.1',()=>console.log(`FORMA: http://127.0.0.1:${server.address().port}`));
