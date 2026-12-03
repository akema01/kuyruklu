const http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'www');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const fp=path.join(root,p);
 if(!fp.startsWith(root))return s.end();fs.readFile(fp,(e,d)=>{if(e){s.writeHead(404);return s.end('404')}s.writeHead(200,{'Content-Type':T[path.extname(fp)]||'application/octet-stream','Cache-Control':'no-store'});s.end(d)})}).listen(process.env.PORT||5178);
