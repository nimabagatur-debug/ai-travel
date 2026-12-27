import http from 'node:http'
import {readFile} from 'node:fs/promises'
import plan from './api/plan.js'
http.createServer(async(req,res)=>{
 const path=req.url.split('?')[0]
 if(path==='/api/plan')return plan(req,res)
 const name=path==='/'?'index.html':path.slice(1)
 if(/^[\w-]+\.(html|css|js|jpg)$/.test(name))try{
 const data=await readFile(new URL('./public/'+name,import.meta.url))
 res.setHeader('Content-Type',({js:'text/javascript',css:'text/css',html:'text/html',jpg:'image/jpeg'})[name.split('.').pop()])
 return res.end(data)
 }catch{}
 res.writeHead(404);res.end()
}).listen(Number(process.env.PORT||3000))
