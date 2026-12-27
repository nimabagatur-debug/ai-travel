const L=tr
const promptInput=document.getElementById('idea')
if(mn){promptInput.placeholder='Мөрөөдлийн аяллаа бичээрэй…';dest.textContent='Хаашаа ч болно';dates.textContent='Уян хатан огноо';document.querySelector('.credit').lastChild.textContent=' Краби, Тайланд'}
const fields=['city','when','people','rate','wish']
const labels=mn?['Очих газар','Хугацаа','Аялагчид','Өдрийн төсөв','Сонирхол']:['Destination','Dates & length','Travelers','Budget per person','Interests']
const questions=mn?['Хаашаа аялмаар байна?','Хэзээ, хэд хоног аялах вэ?','Нийт хэдэн хүн явах вэ?','Нэг хүний өдрийн төсөв хэд вэ? Нислэгийн зардал орохгүй.','Та юу үзэж, хийх дуртай вэ?']:['Where would you like to go?','When would you like to travel, and for how long?','How many people are going, including you?','How much per person per day, excluding flights?','What would you like to do there?']
let info={},selectedDay=0,lastId,turn=0
function parseIdea(raw){
 const t=raw.trim(),s=t.toLowerCase(),out={}
 const c=cities.find(x=>s.includes(x.toLowerCase()))||['Paris','London','Krabi','Singapore','Hong Kong','Osaka','Sydney','Dubai','Hanoi','Da Nang','Phuket','Rome','Ulaanbaatar','Hohhot','Shanghai','Busan','Taipei'].find(x=>s.includes(x.toLowerCase()))
 if(c)out.city=c
 let n=Number(s.match(/(\d+)\s*[- ]?\s*(?:days?|өдөр|хоног)/)?.[1])||(/\b(a |one )?week\b|долоо хоног/.test(s)?7:0)
 const iso=t.match(/\d{4}-\d\d-\d\d/g)
 if(iso?.length===2&&validRange(...iso))Object.assign(out,{start:iso[0],end:iso[1],when:iso.join(' – '),flex:''})
 else if(n>=1&&n<=30){let period=t.match(/(?:January|February|March|April|May|June|July|August|September|October|November|December|summer|winter|spring|autumn|\d+\s*сар)(?:\s+20\d\d)?/i)?.[0];Object.assign(out,flexible(n,period))}
 const a=s.match(/(\d+)\s*(?:adults?|people|travelers?|хүн|том)/),kids=s.match(/(\d+)\s*(?:kids?|children|хүүхэд)/)
 const count=a?+a[1]+Number(kids?.[1]||0):/solo|ганцаар/.test(s)?1:/couple|хоёул/.test(s)?2:0
 if(count>0&&count<=50)out.people=count
 let amount=s.match(/\$([\d,]+)\s*(?:per day|a day|daily|\/day)/)?.[1]?.replaceAll(',','')
 if(+amount>0&&+amount<=10000)out.rate=+amount
 if(/food|art\b|beach|shopping|nature|culture|museum|уул|хоол|музей|далай/.test(s))out.wish=t
 out.raw=t
 return out
}
function validRange(a,b){return !!a&&!!b&&Date.parse(b)>=Date.parse(a)&&Date.parse(b)-Date.parse(a)<30*86400000}
function flexible(n,period){
 const flex=(period||L('Flexible','Уян хатан'))+' · '+n+L(' days',' хоног')
 return {when:flex,flex,period:period||'',start:'2000-01-01',end:'2000-01-'+String(n).padStart(2,'0')}
}
function begin(key){
 info={...parseIdea(promptInput.value),...info,raw:promptInput.value.trim()}
 if(key==='new')info={raw:''}
 ask(key==='new'?null:key)
}
function valueOfField(k){
 const v=info[k]
 return k==='rate'?'$'+v+L(' / day',' / өдөр'):k==='people'?v+L(' travelers',' хүн'):String(v||'')
}
function refresh(){
 dest.textContent=info.city||L('Anywhere','Хаашаа ч болно')
 dates.textContent=info.when||L('Flexible dates','Уян хатан огноо')
 count.textContent=info.people?valueOfField('people'):L('Travelers','Аялагчид')
 draft={...draft,...info}
}
intro.onsubmit=e=>{e.preventDefault();begin()}
promptInput.oninput=()=>{info={};refresh()}
document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>begin(b.dataset.key))
choose=i=>{promptInput.value=cities[i];info={city:cities[i]};begin()}
function ask(key){
 refresh()
 const i=key?fields.indexOf(key):fields.findIndex(k=>!info[k])
 if(i<0)return review()
 const k=fields[i],prev=fields.filter(x=>x!==k&&info[x])
 const user=info.raw?'<div class=answer>'+esc(info.raw)+'</div>':''
 const history=prev.map(x=>'<button class=answer data-edit="'+x+'">'+labels[fields.indexOf(x)]+' · '+esc(valueOfField(x))+' ✎</button>').join('')
 const quick=arr=>'<div class=quick>'+arr.map(([name,v])=>'<button type=button data-v="'+esc(v)+'">'+esc(name)+'</button>').join('')+'</div>'
 const num=(val,max)=>'<input aria-label="'+labels[i]+'" name=val type=number min=1 max='+max+' value="'+esc(val||'')+'" required>'
 let input=''
 if(k==='city')input='<input required name=val maxlength=75 aria-label="'+labels[i]+'" placeholder="'+L('City or region','Хот эсвэл бүс')+'" value="'+esc(info.city||'')+'">'+quick(cities.map(c=>[c,c]))
 if(k==='people')input=quick([[L('Solo','Ганцаараа'),1],[L('Two','Хоёул'),2],[L('Three','Гурав'),3],[L('Four','Дөрөв'),4]])+num(info.people,50)
 if(k==='rate')input=quick([40,80,150,250].map(v=>['$'+v,v]))+num(info.rate,10000)
 if(k==='wish')input='<textarea aria-label="'+labels[i]+'" name=val maxlength=220 placeholder="'+L('Food, art, quiet beaches…','Хоол, урлаг, далайн эрэг…')+'">'+esc(info.wish||'')+'</textarea>'+quick((mn?['Хоол','Байгаль','Дэлгүүр','Урлаг','Гэр бүл']:['Food','Nature','Shopping','Art','Family']).map(x=>[x,x]))
 if(k==='when')input=`<select aria-label="${labels[i]}" name=kind><option value=flex>${L('Flexible dates','Уян хатан огноо')}</option><option value=exact>${L('Exact dates','Тодорхой огноо')}</option></select>
 <div id=loose><label>${L('Number of days · up to 30','Аяллын хоног · 30 хүртэл')}${num(info.flex?(Date.parse(info.end)-Date.parse(info.start))/86400000+1:5,30)}</label><input name=period aria-label="Season" maxlength=58 placeholder="${L('Optional month or season','Сар эсвэл улирал (заавал биш)')}" value="${esc(info.period||'')}"></div>
 <div id=fixed class=row><label>${L('Start','Эхлэх')}<input type=date name=start></label><label>${L('End','Дуусах')}<input type=date name=end></label></div>`
 show(L('Let’s plan your trip','Аяллаа төлөвлөе'),`<div class=thread>${user}${history}<div class=ask>${icon('star')}${questions[i]}</div></div><form id=step>${input}<button class=primary>${L('Continue','Үргэлжлүүлэх')} →</button></form>`)
 box.className='chat'
 const f=document.getElementById('step'),e=f.elements
 if(k==='when'){
 e.kind.onchange=()=>{const exact=e.kind.value==='exact';loose.style.display=exact?'none':'block';fixed.style.display=exact?'flex':'none';e.val.disabled=exact;e.start.required=e.end.required=exact;e.start.disabled=e.end.disabled=!exact}
 if(info.when&&!info.flex){e.kind.value='exact';e.start.value=info.start;e.end.value=info.end}
 e.kind.onchange()
 }
 content.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>ask(b.dataset.edit))
 f.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const v=b.dataset.v
 if(k==='wish'){const list=e.val.value.split(', ').filter(Boolean);e.val.value=(list.includes(v)?list.filter(x=>x!==v):[...list,v]).join(', ').slice(0,220);b.classList.toggle('picked',e.val.value.includes(v))}
 else{e.val.value=v;f.requestSubmit()}})
 f.onsubmit=ev=>{
 ev.preventDefault()
 if(k==='when'){
 if(e.kind.value==='flex')Object.assign(info,flexible(+e.val.value,e.period.value.trim()))
 else{const start=e.start.value,end=e.end.value;if(!validRange(start,end))return alert(L('Choose 1–30 days in order.','1–30 хоногийн зөв огноо сонгоно уу.'));Object.assign(info,{start,end,when:start+' – '+end,flex:''})}
 }else{if(!e.val.value.trim()&&k!=='wish')return e.val.focus();if(k==='city'&&info.options){delete info.options;info.raw=''};info[k]=e.val.value.trim()||L('A mix of highlights','Онцлох газрууд')}
 ask()
 }
 box.scrollTop=box.scrollHeight
}
function review(){
 const used=Number(localStorage.roamlyReset)>Date.now()/1000
 const duration=(Date.parse(info.end)-Date.parse(info.start))/86400000+1
 show(L('Your trip at a glance','Аяллын тойм'),`<div class=summary>${fields.map((k,i)=>'<button data-edit="'+k+'">'+labels[i]+' <strong>'+esc(valueOfField(k))+' ✎</strong></button>').join('')}</div>
 <b>${L('Budget excluding flights','Нислэг ороогүй төсөв')} · $${(duration*info.rate*info.people).toLocaleString()}</b>
 <label>${L('Daily pace','Өдрийн хуваарь')}<select id=speed><option value=3>${L('Active · 3 stops','Идэвхтэй · 3 газар')}</option><option value=2>${L('Relaxed · 2 stops','Тайван · 2 газар')}</option></select></label>
 <label>${L('Planner','Төлөвлөгч')}<select id=method><option value=cloud>Claude AI</option><option value=local>${L('Local routes · unlimited','Дотоод маршрут · хязгааргүй')}</option></select></label>
 <p id=notice></p><button class=primary id=make>${icon('star')}${L('Create itinerary','Хөтөлбөр гаргах')}</button>`)
 box.className='chat'
 content.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>ask(b.dataset.edit))
 const selector=document.getElementById('method'),btn=document.getElementById('make');if(info.raw&&info.raw!==info.wish){const note=document.createElement('p');note.textContent=L('Original request · ','Анхны хүсэлт · ')+info.raw;content.prepend(note)}
 if(used)selector.value='local'
 selector.onchange=()=>{notice.textContent=(used?L('Daily plan used. Resets at midnight in Ulaanbaatar. ','Эрх 00:00-д шинэчлэгдэнэ. '):'')+(selector.value==='cloud'?L('Uses your daily plan. These details go to Anthropic.','Өдрийн эрх ашиглана. Мэдээллийг Anthropic руу илгээнэ.'):L('Local routes for '+cities.join(', ')+'. Other places use a general template.','Дотоод маршруттай хотууд: '+cities.join(', ')+'. Бусад хотод ерөнхий загвар ашиглана.'))}
 selector.onchange()
 btn.onclick=async()=>{
 const p={city:info.city,start:info.start,end:info.end,flex:info.flex||'',people:+info.people,rate:+info.rate,pace:+speed.value,wish:info.wish,description:info.raw||'',options:info.options,id:Date.now()}
 if(p.city.split(' → ').length>duration)return alert(L('Allow at least one day per city.','Хот бүрд дор хаяж нэг өдөр сонгоно уу.'))
 draft={...p};btn.disabled=true;btn.textContent=L('Building your itinerary…','Төлөвлөж байна…')
 content.querySelectorAll('select,button').forEach(el=>el.disabled=true)
 const current=++turn
 try{if(selector.value==='local')await localGenerate(p);else await generate(p)
 if(current===turn&&btn.isConnected&&box.open){plan=p;view()}else{trips.unshift(p);localStorage.trips=JSON.stringify(trips)}}
 catch{btn.textContent=L('Try again','Дахин оролдох');content.querySelectorAll('select,button').forEach(el=>el.disabled=false)}
 }
}
setup=()=>{if(box.classList.contains('results')&&plan){const p=plan;info={city:p.city,when:p.flex||p.start+' – '+p.end,flex:p.flex||'',start:p.start,end:p.end,people:p.people,rate:p.rate,wish:p.wish||''};ask()}else begin('new')}
const renderPlan=view
function decorate(){
 box.className='results'
 if(lastId!==plan.id){selectedDay=0;lastId=plan.id}
 const list=[...content.querySelectorAll('article')]
 const bar=document.createElement('div');bar.className='daybar';list[0].before(bar)
 const atlas=document.createElement('aside');atlas.className='atlas'
 atlas.innerHTML='<div class=row></div><iframe referrerpolicy="no-referrer" title="'+L('Stop map','Газрын зураг')+'" allowfullscreen></iframe><small>'+L('Select a stop to see it on the map. Open the day route for directions.','Газраа сонгон зураг дээр харна уу. Чиглэл авахдаа маршрутаа нээнэ үү.')+'</small>'
 list.at(-1).after(atlas)
 function pickDay(j){
 selectedDay=j
 list.forEach((a,i)=>{a.hidden=i!==j;bar.children[i].classList.toggle('active',j===i)})
 const pins=atlas.firstChild; pins.replaceChildren()
 plan.days[j].forEach((stop,i)=>{
 const b=document.createElement('button');b.textContent=(i+1)+' · '+stop
 b.onclick=()=>{[...pins.children].forEach(x=>x.classList.toggle('active',x===b));atlas.querySelector('iframe').src='https://www.google.com/maps?q='+encodeURIComponent(stop+(plan.city.includes(' → ')?'':', '+plan.city))+'&z=14&output=embed'}
 pins.append(b)
 })
 pins.firstChild.click()
 bar.scrollLeft=Math.max(0,bar.children[j].offsetLeft-bar.offsetLeft-70)
 }
 list.forEach((_,j)=>{const b=document.createElement('button');b.textContent=L('Day ','Өдөр ')+(j+1);b.onclick=()=>pickDay(j);bar.append(b)})
 pickDay(selectedDay)
}
view=()=>{renderPlan();decorate()}
if(plan&&box.open&&content.querySelector('article'))decorate()
