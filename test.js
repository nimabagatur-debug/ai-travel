import test from 'node:test'
import assert from 'node:assert/strict'
import handler from './api/plan.js'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const body={city:'Shenzhen',start:'2027-01-03',end:'2027-01-16',people:1,rate:80,pace:3,wish:'art'}
import {randomUUID} from 'node:crypto'
import {windowFor} from './quota.js'
const call=async(visitor,params=body)=>{
 let status,data
 await handler({method:'POST',headers:{'x-roamly-visitor':visitor},body:params},{setHeader(){},writeHead(n){status=n},end(raw){data=JSON.parse(raw)}})
 return {status,data}}
test('Ulaanbaatar midnight resets the counter',()=>{
 const midnight=Date.parse('2027-01-03T16:00:00Z')
 assert.equal(windowFor(midnight-1).reset,midnight/1000)
 assert.equal(windowFor(midnight).reset,midnight/1000+86400)
})
test('atomic daily allowance, retries and separate visitors',async t=>{
 const id=randomUUID(),other=randomUUID()
 process.env.ANTHROPIC_API_KEY=''
 assert.equal((await call(id)).status,503)
 process.env.ANTHROPIC_API_KEY='test'
 delete process.env.ROAMLY_LOCAL_DIR
 delete process.env.UPSTASH_REDIS_REST_URL
 assert.equal((await call(id)).status,503)
 process.env.UPSTASH_REDIS_REST_URL='https://redis.invalid'
 process.env.UPSTASH_REDIS_REST_TOKEN='test'
 const db=new Set()
 let fail=true,calls=0,select=false
 t.mock.method(globalThis,'fetch',async(url,opt)=>{
 if(url==='https://redis.invalid'){
 const [op,k,v,nx,ex,reset]=JSON.parse(opt.body)
 if(op==='DEL')return Response.json({result:Number(db.delete(k))})
 assert.deepEqual([op,v,nx,ex],['SET','1','NX','EXAT'])
 assert.ok(reset>Date.now()/1000)
 if(db.has(k))return Response.json({result:null})
 db.add(k);return Response.json({result:'OK'})
 }
 calls++
 const days=fail?[]:Array.from({length:14},()=>['A','B','C'])
 return Response.json({content:[{type:'text',text:JSON.stringify(select?{days,selected:'Bali'}:days)}]})
 })
 assert.equal((await call('invalid')).status,400)
 assert.equal((await call(id,{...body,end:'2027-02-28'})).status,400)
 assert.equal((await call(id)).status,502)
 assert.equal(db.size,0)
 fail=false
 const results=await Promise.all([call(id),call(id)])
 assert.deepEqual(results.map(x=>x.status).sort(),[200,429])
 assert.equal((await call(id)).status,429)
 assert.equal((await call(other)).status,200)
 assert.equal(calls,3);select=true;assert.equal((await call(randomUUID(),{...body,options:['Bali','Shenzhen']})).data.selected,'Bali');assert.equal((await call(randomUUID(),{...body,options:['Tokyo']})).status,502)
})
test('local Shenzhen itinerary',async()=>{
 const ctx=vm.createContext({localStorage:{},cards:{},icon:()=>'',window:{},p:{...body}})
 vm.runInContext(readFileSync('public/app.js','utf8'),ctx)
 await vm.runInContext('generate(p)',ctx)
 assert.equal(ctx.p.days.length,14)
 assert.equal(new Set(ctx.p.days.flat()).size,42)
})
test('Multi-city days stay in the selected order',async()=>{
 const ctx=vm.createContext({localStorage:{},cards:{},icon:()=>'',window:{},p:{...body,city:'Beijing → Seoul → Shenzhen',end:'2027-01-08'}})
 vm.runInContext(readFileSync('public/app.js','utf8'),ctx)
 await vm.runInContext('generate(p)',ctx)
 assert.deepEqual(Array.from(ctx.p.days,d=>d[0].split(' · ')[0]),['Beijing','Beijing','Seoul','Seoul','Shenzhen','Shenzhen'])
})
