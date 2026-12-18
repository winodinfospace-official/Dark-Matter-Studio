import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
export function createPreview(){
 return createServer(async(req,res)=>{
 const path=req.url.split('?')[0]
 const file=path==='/'?'index.html':path.slice(1)
 const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',mjs:'text/javascript',png:'image/png',webp:'image/webp',woff2:'font/woff2',txt:'text/plain'}
 if(!/^(index\.html|style\.css|app\.js|content\.mjs|[a-z-]+\.(?:png|webp|woff2|txt))$/.test(file))return res.writeHead(404).end()
 try{
 const data=await readFile(new URL(file,import.meta.url))
 res.setHeader('Content-Type',types[file.split('.').pop()])
 res.end(data)
 }catch{res.writeHead(404).end()}
 })
}
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 createPreview().listen(5174,'127.0.0.1',()=>console.log('http://localhost:5174'))
}

