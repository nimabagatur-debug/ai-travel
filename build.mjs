import {mkdir,copyFile,readFile} from 'node:fs/promises'
import {Script} from 'node:vm'
const files=['index.html','app.js','v2.js','v2.css','fuji.jpg','0.jpg','1.jpg','2.jpg']
await mkdir('dist',{recursive:true})
for(const file of files){
 const source='public/'+file
 if(file.endsWith('.js'))new Script(await readFile(source,'utf8'))
 await copyFile(source,'dist/'+file)
}
console.log('Ready: dist/index.html and seven static assets')
