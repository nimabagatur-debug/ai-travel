import { createHash } from 'node:crypto'
import { mkdir, rmdir } from 'node:fs/promises'
import { join } from 'node:path'

export function windowFor(now=Date.now()){
  const day=Math.floor((now+8*3600000)/86400000)
  return {day,reset:(day+1)*86400-8*3600}
}
async function command(args){
  const {UPSTASH_REDIS_REST_URL:url,UPSTASH_REDIS_REST_TOKEN:token}=process.env
  if(!url?.startsWith('https://')||!token)throw Error('Quota store missing')
  const response=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(3000)})
  const answer=await response.json()
  if(!response.ok||answer.error||!Object.hasOwn(answer,'result'))throw Error('Quota unavailable')
  return answer.result
}
export async function reserve(id){
  const {day,reset}=windowFor()
  const key='roamly-'+day+'-'+createHash('sha256').update(id).digest('hex')
  const dir=process.env.ROAMLY_LOCAL_DIR
  if(dir&&!process.env.VERCEL){
    await mkdir(dir,{recursive:true})
    const path=join(dir,key)
    try{await mkdir(path)}catch(e){if(e.code==='EEXIST')return {reset};throw e}
    return {reset,release:()=>rmdir(path)}
  }
  const result=await command(['SET',key,'1','NX','EXAT',reset])
  if(result===null)return {reset}
  if(result!=='OK')throw Error('Quota unavailable')
  return {reset,release:()=>command(['DEL',key])}
}
