import {mkdir,copyFile,readFile} from 'node:fs/promises'
import {Script} from 'node:vm'
const files=['pages.css','explore.js','explore.css',...Array.from({length:13},(_,i)=>'place'+i+'.jpg'),'index.html','sea.jpg','hybrid.js','hybrid.css','contact.js','app.js','v2.js','v2.css','fuji.jpg','0.jpg','1.jpg','2.jpg']
await mkdir('dist',{recursive:true})
for(const file of files){
 const source='public/'+file
 if(file.endsWith('.js'))new Script(await readFile(source,'utf8'))
 await copyFile(source,'dist/'+file)
}
console.log('Ready: dist/index.html and 27 static assets')
import {writeFile} from 'node:fs/promises'
const email=process.env.PLANNER_EMAIL?.trim()
if(email){
 if(!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))throw Error('Invalid public PLANNER_EMAIL')
 const code=await readFile('public/contact.js','utf8')
 await writeFile('dist/contact.js',code.replace('planner@amaraya.example',email))
}
const js=await readFile('public/explore.js','utf8')
const paths=JSON.parse(js.match(/^const paths=(\[.*\])$/m)[1].replaceAll("'",'"'))
const template=(await readFile('public/index.html','utf8')).replace('<meta charset=utf-8>','<meta charset=utf-8><base href="/">')
for(const route of paths){
 await mkdir('dist/'+route,{recursive:true})
 await writeFile('dist/'+route+'/index.html',template)
}
console.log('Built '+paths.length+' dedicated pages')
