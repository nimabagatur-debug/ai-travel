const mn=localStorage.language==='mn',tr=(en,m)=>mn?m:en
function toggleLang(){localStorage.language=mn?'en':'mn';location.reload()}
lang.textContent=mn?'EN':'MN'
document.documentElement.lang=mn?'mn':'en'
const dict={
'Explore':'Нээх','My trips':'Аяллууд','Saved':'Хадгалсан','AI travel planner':'Аялал төлөвлөгч AI','Where to':'Дараагийн','next?':'аялал?','Turn your travel ideas into a personalized, day-by-day plan.':'Өөрийн сонирхолд тохируулж аяллын өдөр бүрээ төлөвлөөрэй.',
'Destination':'Очих газар','Where to?':'Хаашаа?','Travel dates':'Хугацаа','Add dates':'Огноо сонгох','Travelers':'Аялагчид','1 traveler':'1 хүн','Plan my trip':'Төлөвлөх','Get inspired':'Аяллын санаа','Plan your trip':'Аяллаа төлөвлөх','Start date':'Эхлэх огноо','End date':'Дуусах огноо','USD / person / day':'Өдрийн төсөв ($/хүн)','Daily pace':'Өдрийн хуваарь','Relaxed · 2 stops':'Тайван · 2 газар','Active · 3 stops':'Идэвхтэй · 3 газар','What do you enjoy?':'Та юу сонирхдог вэ?','Create itinerary':'Хөтөлбөр гаргах','Morning':'Өглөө','Afternoon':'Өдөр','Evening':'Орой','Edit':'Засах','Replan':'Дахин төлөвлөх','Save trip':'Хадгалах','Update trip':'Шинэчлэх','Remove':'Устгах','Saved destinations':'Хадгалсан газрууд','Tap a heart to save a destination.':'Зүрхэн дээр дарж газраа хадгалаарай.','Create an itinerary and tap Save trip to keep it here.':'Аяллын хөтөлбөр үүсгээд хадгалаарай.','Check opening times, reservations and routes before traveling. Saved trips stay in this browser.':'Явахаасаа өмнө цагийн хуваарь, захиалга, маршрутаа шалгаарай. Аялал зөвхөн энэ хөтөч дээр хадгалагдана.'}
function translate(root){
 if(!mn)return
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){const n=walk.currentNode,k=n.nodeValue.trim();if(Object.hasOwn(dict,k))n.nodeValue=n.nodeValue.replace(k,dict[k]);else if(/^Day \d+ ·/.test(k))n.nodeValue=k.replace(/^Day (\d+)/,'Өдөр $1')}
}
translate(document.querySelector('header'));translate(document.querySelector('.hero'));translate(document.querySelector('.planner'));translate(ideas)
const previousSetup=setup,localGenerate=generate,baseView=view,oldLibrary=libraryView
libraryView=b=>{oldLibrary(b);translate(box)}
setup=f=>{
 previousSetup(f)
 const form=document.getElementById('form')
 form.querySelector('p').textContent=tr('Local routes cover 17 destinations. Select Claude for worldwide planning. Maximum 30 days.','Дотоод хувилбарт 8 чиглэл бий. Бусад хотод Claude сонгоорой. Дээд хугацаа 30 хоног.')
 const used=Number(localStorage.roamlyReset)>Date.now()/1000
 form.querySelector('button').insertAdjacentHTML('beforebegin','<label>'+tr('Planning mode','Төлөвлөх арга')+'<select id=engine><option value=cloud>Claude AI</option><option value=local>'+tr('Local routes · unlimited','Дотоод маршрут · хязгааргүй')+'</option></select></label><p id=allowance></p>')
 const engine=document.getElementById('engine')
 if(used)engine.value='local'
 engine.onchange=()=>{document.getElementById('allowance').textContent=(used?tr('Free plan used.','Үнэгүй эрхээ ашигласан байна.'):tr('One free AI plan per browser each day.','Өдөр бүр нэг хөтөч дээр нэг AI аялал үнэгүй.'))+tr(' Resets at midnight in Ulaanbaatar.',' Улаанбаатарын цагаар 00:00-д эрх шинэчлэгдэнэ.')+(engine.value==='cloud'?tr(' Trip details go to Anthropic.',' Аяллын мэдээллийг Anthropic руу илгээнэ.'):'')}
 engine.onchange()
 if(mn){form.elements.city.placeholder='Хот эсвэл бүс';form.elements.wish.placeholder='Урлаг, далайн эрэг, хоол…';translate(box)}
 const sync=form.oninput
 form.oninput=()=>{sync();if(mn){count.textContent=draft.people+' хүн';translate(document.querySelector('.planner'))}}
 form.oninput()
}
generate=async p=>{
 if(document.getElementById('method')?.value==='local')return localGenerate(p)
 try{
 const visitor=localStorage.roamlyVisitor ||= crypto.randomUUID()
 const r=await fetch('/api/plan',{method:'POST',headers:{'Content-Type':'application/json','x-roamly-visitor':visitor},body:JSON.stringify({...p,mn}),signal:AbortSignal.timeout(61000)})
 const result=await r.json()
 if(r.ok&&result.reset)localStorage.roamlyReset=result.reset
 if(!r.ok)throw Error(String(r.status))
 if(result.selected)p.city=result.selected;p.days=result.days;p.mode='Claude AI'
 }catch(e){
 await localGenerate(p)
 p.warning=e.message==='429'?tr('Your daily AI plan is used or in progress. Local routes are unlimited. Next reset at midnight in Ulaanbaatar.','Өнөөдрийн AI эрх ашиглагдсан эсвэл төлөвлөгөө боловсруулж байна. Дотоод маршрут хязгааргүй. Эрх 00:00-д шинэчлэгдэнэ.'):tr('Claude unavailable. Check host settings or try again. Showing local results.','Claude ажиллахгүй байна. Серверийн тохиргоог шалгана уу. Дотоод хувилбарыг харуулав.')
 }
}
const enc=encodeURIComponent
function link(url,label,cls=''){return '<a class="'+cls+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+label+' ↗</a>'}
view=()=>{
 baseView()
 const p=plan
 if(mn){
 const ps=content.querySelectorAll('p')
 ps[0].textContent=ps[0].textContent.replace('traveler(s)','хүн').replace('Local route planner','Дотоод маршрут').replace('General template','Ерөнхий загвар').replace('On-device AI','Хөтчийн AI').replace(/template days from day (\d+) need your review/,'$1 дэх өдрөөс хойших загварыг шалгана уу')
 content.querySelector('b').textContent='Нийт төсөв · $'+(p.days.length*p.rate*p.people).toLocaleString()
 ps[1].innerHTML=ps[1].innerHTML.replace('Suggested split excluding flights','Нислэг ороогүй төсөв').replace('Stay','Байр').replace('Food','Хоол').replace('Transit &amp; activities','Унаа ба үзвэр')
 translate(box)
 }
 if(p.warning)content.insertAdjacentHTML('afterbegin','<p id=tripWarning>'+esc(p.warning)+'</p>')
 content.querySelectorAll('article').forEach((a,j)=>{
 const d=p.days[j].map(s=>enc(s+(p.city.includes(' → ')?'':', '+p.city)))
 a.insertAdjacentHTML('beforeend',link('https://www.google.com/maps/dir/?api=1&origin='+d[0]+'&destination='+d.at(-1)+(d.length===3?'&waypoints='+d[1]:''),tr('Open day route','Маршрут харах'),'route'))
 })
 const q=enc(p.city),dates=p.flex?'':'&checkin='+p.start+'&checkout='+p.end+'&group_adults='+p.people
 content.querySelector('article').insertAdjacentHTML('beforebegin','<div class=tools><button onclick="printTrip()">PDF / '+tr('Print','Хэвлэх')+'</button><button onclick="shareTrip()">'+tr('Share','Хуваалцах')+'</button><button onclick="weather(this)">'+tr('Weather','Цаг агаар')+'</button></div><div id=weatherBox></div><details><summary>'+tr('Compare flights & stays','Нислэг, буудал харьцуулах')+'</summary><div class=tools>'+link('https://www.google.com/travel/flights?q='+enc('Flights to '+p.city+(p.flex?'':' on '+p.start+' returning '+p.end)),'Google Flights')+link('https://www.skyscanner.net/','Skyscanner')+link('https://www.booking.com/searchresults.html?ss='+q+dates,'Booking.com')+link('https://www.google.com/travel/hotels/'+q,'Google Hotels')+'</div><small>'+tr('Confirm origin, dates, guests and prices on each provider.','Сайт бүрд явах хот, огноо, хүний тоо болон үнийг шалгана уу.')+'</small></details>')
}
function printTrip(){
 const page=content.cloneNode(true);page.id='paper';page.querySelectorAll('details,button,.tools,.route,.atlas,.daybar').forEach(n=>n.remove())
 const h=document.createElement('h1');h.textContent=plan.city;page.prepend(h)
 document.body.append(page);box.close();window.print();page.remove();box.showModal()
}
async function weather(btn){
 const target=document.getElementById('weatherBox'),city=plan.city.split(' → ')[0]
 target.textContent=tr('Loading…','Уншиж байна…')
 try{
 const get=async u=>(await fetch(u,{signal:AbortSignal.timeout(9000)})).json()
 const loc=(await get('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+enc(city.split(',')[0]))).results[0]
 const f=await get('https://api.open-meteo.com/v1/forecast?latitude='+loc.latitude+'&longitude='+loc.longitude+'&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto')
 target.innerHTML='<p id=weather>'+esc(loc.name+', '+loc.country)+' · '+tr('Now','Одоо')+' '+Number(f.current.temperature_2m)+'°C<br>'+f.daily.time.map((s,i)=>date(s)+' · '+Number(f.daily.temperature_2m_min[i])+'–'+Number(f.daily.temperature_2m_max[i])+'°C · ☂ '+Number(f.daily.precipitation_probability_max[i])+'%').join('<br>')+'<br>'+link('https://open-meteo.com/','Open-Meteo')+'</p>'
 }catch{target.textContent=tr('Weather unavailable. Try a city name.','Цаг агаарын мэдээлэл алга. Хотын нэрээр хайна уу.')}
}
async function shareTrip(){
 if(!confirm(tr('Anyone with this link can see dates, destination, party size, budget and stops. Continue?','Холбоос авсан хүн огноо, хот, хүний тоо, төсөв, маршрутыг харна. Үргэлжлүүлэх үү?')))return
 const {city,start,end,people,rate,pace,days,flex}=plan
 const url=location.href.split('#')[0]+'#trip='+btoa(Array.from(new TextEncoder().encode(JSON.stringify({city,start,end,people,rate,pace,days,flex})),x=>String.fromCharCode(x)).join(''))
 try{if(navigator.share)return await navigator.share({url});await navigator.clipboard.writeText(url);alert(tr('Link copied','Холбоос хуулагдлаа'))}catch(e){if(e.name!=='AbortError')prompt(tr('Copy link','Холбоос хуулах'),url)}
}
if(location.hash.startsWith('#trip=')){
 try{
 const hash=location.hash.slice(6);if(hash.length>90000)throw Error()
 const {city,start,end,people,rate,pace,days,flex}=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(hash),x=>x.charCodeAt(0))))
 if(typeof city!=='string'||city.length>200||![start,end].every(s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s))||!Array.isArray(days)||days.length<1||days.length>30||days.length!==1+(Date.parse(end)-Date.parse(start))/86400000||![2,3].includes(+pace)||!days.every(d=>Array.isArray(d)&&d.length===+pace&&d.every(s=>typeof s==='string'&&s.length<500))||!(+people>0&&+people<=50&&+rate>0&&+rate<=10000))throw Error()
 plan={city,start,end,people:+people,rate:+rate,pace:+pace,flex:typeof flex==="string"?flex.slice(0,100):"",days,wish:'',id:Date.now(),mode:tr('Shared trip','Хуваалцсан аялал')};draft={city,start,end,people,rate,pace,wish:''};view()
 }catch{alert(tr('Invalid trip link','Холбоос буруу байна'))}
}
