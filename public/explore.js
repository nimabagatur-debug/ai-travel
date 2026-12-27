(()=>{
const $=id=>document.getElementById(id),T=tr,E=esc
const photos=['sea.jpg','fuji.jpg',...Array.from({length:8},(_,i)=>'place'+i+'.jpg')]
const data=[
['Krabi','Thailand',8.09,98.91,58,'110011','11 12 1 2 3 4','Sea caves and limestone bays','Далайн агуй, шохойн чулуун хад'],
['Mount Fuji','Japan',35.49,138.76,125,'011010','3 4 5 10 11 12','Lakeside views and mountain walks','Нуурын эрэг, уулын аялал'],
['Positano','Italy',40.63,14.49,205,'110110','4 5 6 9 10','Clifftop streets and coastal views','Эргийн тосгон, далайн үзэмж'],
['Interlaken','Switzerland',46.68,7.86,190,'010010','5 6 7 8 9 12 1 2','Alpine lakes and scenic railways','Альпийн нуур, галт тэрэг'],
['Bali','Indonesia',-8.5,115.26,60,'111110','4 5 6 7 8 9 10','Rice terraces, temples and beaches','Цагаан будааны талбай, сүм, далай'],
['Zhangjiajie','China',29.12,110.48,65,'010010','4 5 6 9 10 11','Sandstone pillars and forest trails','Хадан багана, ойн жим'],
['Santorini','Greece',36.4,25.43,165,'101100','4 5 6 9 10','Volcanic coast and hilltop villages','Галт уулын эрэг, толгодын тосгон'],
['Maldives','Maldives',4.17,73.51,185,'110010','11 12 1 2 3 4','Lagoons and snorkeling','Шүрэн арлын усан аялал'],
['Cappadocia','Türkiye',38.64,34.83,92,'011000','4 5 6 9 10','Cave churches and balloon views','Агуйн сүм, агаарын бөмбөлөг'],
['Khuvsgul','Mongolia',50.44,100.15,55,'010010','2 3 6 7 8','Lake shores, forests and winter ice','Нуурын эрэг, ой, өвлийн мөс'],
['Seoul','South Korea',37.57,126.98,98,'001111','3 4 5 9 10 11','Palaces, markets and street food','Ордон, зах, гудамжны хоол'],
['Shenzhen','China',22.54,114.06,72,'011111','10 11 12 1 2 3','Art villages, shopping and bay parks','Урлан, худалдаа, эргийн парк'],
['Tokyo','Japan',35.68,139.69,125,'001111','3 4 5 10 11 12','Food alleys and gardens','Хоолны гудамж, цэцэрлэг'],
['Beijing','China',39.9,116.4,76,'001111','4 5 9 10','Imperial landmarks and hutongs','Хааны ордон, хуучин гудамж'],
['Kyoto','Japan',35.01,135.76,110,'011110','3 4 5 10 11','Historic streets and temples','Түүхэн гудамж, сүмүүд'],
['Bangkok','Thailand',13.75,100.5,55,'001111','11 12 1 2','Floating markets and temples','Усан зах, сүмүүд'],
['Ulaanbaatar','Mongolia',47.92,106.92,60,'011111','6 7 8 9','Museums and steppe day trips','Музей, хээрийн аялал']]
photos.push('0.jpg','2.jpg',...Array.from({length:5},(_,i)=>'place'+(8+i)+'.jpg'))
let last=Number(localStorage.lastScene??-1),scene=Math.floor(Math.random()*10)
if(scene===last)scene=(scene+1+Math.floor(Math.random()*9))%10
localStorage.lastScene=scene
document.querySelector('.cover').style.setProperty('--scene','url("'+photos[scene]+'")')
document.querySelector('.hero h1').innerHTML=T('Explore the world, <i>build the trip that fits you.</i>','Дэлхийг зорь, <i>өөрт тохирох аяллаа бүтээ.</i>')
document.querySelector('.hero p').textContent=T('Plan any trip with AI for free, follow checked city routes, and let us book flights, hotels and eSIMs. Travel your way.','AI-аар ямар ч аяллаа үнэгүй төлөвлө, шалгасан хотын маршрутаар яв, нислэг, буудал, eSIM-ээ бидэнд захиалуул. Өөрийнхөөрөө аял.')
document.querySelector('.credit').outerHTML='<button class=credit>'+icon('pin')+data[scene].slice(0,2).join(', ')+' ↗</button>'
document.querySelector('.credit').onclick=()=>start(scene)
const tabs=mn?['Сараар хайх','Гэнэтийн аялал','Хаашаа явах вэ?','Харьцуулах','Олон хот','Төсөв','Бэлтгэл','Амралтын өдрүүд','Миний ойролцоо','Хэтэвч','Паспорт']:['By month','Surprise me','Where can I go?','Destination battle','Multi-city','Budget simulator','Checklist','Weekend escape','Near me now','Travel wallet','Travel passport']
const titles=mn?['Хэзээ аялах вэ?','Санамсаргүй чиглэл','Төсөвт тохирох аялал','Хоёр газрыг харьцуулах','Олон хотын маршрут','Аяллын төсвөө тооцоолох','Аяллын бэлтгэл','Богино аялал','Ойролцоох газрууд','Захиалга ба зардал','Миний аяллын паспорт']:['Where to go by month','Your surprise destination','Where can I go?','Compare destinations','Build a multi-city route','Make your budget work','Your travel checklist','A few days away','Explore nearby','Your travel wallet','Your travel passport']
const months=Array.from({length:12},(_,i)=>new Date(2026,i,1).toLocaleString(mn?'mn-MN':'en',{month:'long'}))
const extras={
'Krabi':'Ao Nang Beach/Nopparat Thara Beach/Ao Nang Landmark Night Market|Railay West Beach/Phra Nang Beach/Railay East Beach|Wat Kaew Korawaram/Thara Park/Krabi Town Night Market',
'Positano':'Spiaggia Grande/Santa Maria Assunta/Fornillo Beach|Piazza dei Mulini/MAR Positano/Via Cristoforo Colombo',
'Interlaken':'Höhematte Park/Höheweg/Unterseen|Lake Brienz/Giessbach Falls/Iseltwald|Lake Thun/Spiez Castle/Spiez Bay',
'Zhangjiajie':'Golden Whip Stream/Huangshi Village/Wulingyuan|Yuanjiajie/Tianzi Mountain/Ten Mile Gallery|Tianmen Mountain/Tianmen Cave/Dayong Ancient City',
'Santorini':'Fira Museum of Prehistoric Thera/Firostefani/Imerovigli|Oia Maritime Museum/Oia Castle/Ammoudi Bay|Akrotiri Archaeological Site/Megalochori/Pyrgos',
'Maldives':'Malé Fish Market/Sultan Park/Malé Artificial Beach|Hulhumalé Central Park/Hulhumalé Beach/Hulhumalé Central Square',
'Cappadocia':'Göreme Open Air Museum/Rose Valley/Göreme Sunset Point|Uçhisar Castle/Pigeon Valley/Göreme|Paşabağ/Zelve Open Air Museum/Avanos',
'Khuvsgul':'Khatgal village/Khatgal harbour/Lake Khövsgöl shoreline',
'Ulaanbaatar':'Gandan Monastery/National Museum of Mongolia/Sukhbaatar Square|Bogd Khan Palace Museum/Zaisan Memorial/National Garden Park|Choijin Lama Temple Museum/Chinggis Khaan National Museum/State Department Store'
}
for(const [c,r] of Object.entries(extras)){cities.push(c);routes.push(r)}
const all=data.map((_,i)=>i),money=x=>'$'+Math.round(x).toLocaleString('en-US'),season=(i,m)=>data[i][6].split(' ').includes(String(m)),dist=(a,b)=>{const r=Math.PI/180,A=data[a],B=data[b];return 12742*Math.asin(Math.min(1,Math.sqrt(Math.sin((B[2]-A[2])*r/2)**2+Math.cos(A[2]*r)*Math.cos(B[2]*r)*Math.sin((B[3]-A[3])*r/2)**2)))}
const select=(id,label,list,v)=>'<label>'+label+'<select id="'+id+'">'+list.map((s,i)=>'<option value="'+i+'" '+(i==v?'selected':'')+'>'+E(s)+'</option>').join('')+'</select></label>'
const citiesList=data.map(d=>d[0]),city=(id,label,v)=>select(id,label,citiesList,v)
const num=(id,label,v,min=1,max=1000000)=>'<label>'+label+'<input type=number min="'+min+'" max="'+max+'" id="'+id+'" value="'+v+'"></label>'
const val=id=>Math.max(+$(id).min||0,Math.min(+$(id).max||1e8,Number($(id).value)||0))
const btn=(s,act)=>'<button type=button class=hubaction data-act="'+act+'">'+s+'</button>',inputs=h=>'<div class=inputs>'+h+'</div>',note=h=>'<div class=note>'+h+'</div>'
const hub=$('hub')
hub.innerHTML='<div id=panel></div>'
const panel=$('panel')
let shortlist=[];let current=0,month=new Date().getMonth(),pick=-1,route=[13,11,10],days=4,group=1,origin=16,cap=1000
const estimate=T('Illustrative USD estimates per person, not live prices. Confirm transport, availability and seasonal conditions.','Жишиг тооцоо ам.доллараар. Үнэ, тээвэр, улирлын нөхцөлийг нягтална уу.')
function start(i,n=0,period='',count=0,rate=0){
 const name=data[i][0];promptInput.value=name;info={city:name,raw:name}
 if(n)Object.assign(info,flexible(n,period))
 if(count)info.people=count
 if(rate)info.rate=rate
 if(n&&current<2)return
 ask()
}
const tile=(i,detail='')=>{
 const d=data[i]
 return '<div class=tile>'+(photos[i]?'<img loading=lazy alt="'+d[0]+'" src="'+photos[i]+'">':'')+'<div class=pad><small>'+d[1]+'</small><h3>'+d[0]+'</h3>'+d[mn?8:7]+'<p>'+money(d[4])+T(' / person per day',' / хүн өдөрт')+'</p>'+detail+btn(T('Plan this trip →','Аяллаа төлөвлөх →'),'go:'+i)+'</div></div>'
}
const grid=html=>'<div class=grid>'+html+'</div>'
const category=mn?['Бүгд','Далай','Байгаль','Соёл','Хоол','Гэр бүл','Худалдаа']:['All interests','Beach','Nature','Culture','Food','Family','Shopping']
function destinations(){
 month=val('month')
 const filtered=all.filter(i=>season(i,month+1)&&(!val('interest')||data[i][5][val('interest')-1]==='1')&&data[i][4]<=val('maxdaily')).sort((a,b)=>data[a][4]-data[b][4])
 shortlist=filtered.map(i=>citiesList[i]);if(current===1&&filtered.length){const pool=filtered.filter(i=>i!==pick);pick=pool.length?pool[Math.floor(Math.random()*pool.length)]:filtered[0]}
 $('out').innerHTML=filtered.length?grid((current===1?[pick]:filtered).map(i=>tile(i)).join('')):note(T('Try a higher budget or another month.','Төсөв эсвэл сараа өөрчилнө үү.'))
}
function budgetSearch(){
 origin=val('origin');days=val('duration');group=val('party');cap=val('cap')
 const fixed=val('fare')
 const results=all.filter(i=>i!==origin).map(i=>{
 const km=dist(i,origin),fare=fixed||Math.round(90+km*.084),total=(fare+days*data[i][4])*group
 return {i,km,fare,total}
 }).filter(x=>x.total<=cap&&(current!==7||x.km<=val('radius'))).sort((a,b)=>current===7?a.km-b.km:a.total-b.total)
 $('out').innerHTML=results.length?grid(results.map(x=>tile(x.i,'<div class=metric>'+money(x.total)+T(' total',' нийт')+'</div><p>'+Math.round(x.km)+' km · '+money(x.fare)+T(' return / person',' хоёр тал / хүн')+'</p>')).join('')):note(T('No matches. Try increasing your budget or distance.','Төсөв эсвэл зайгаа нэмээрэй.'))
}
function compare(){
 let a=val('first'),b=val('second')
 if(a===b){$('out').textContent=T('Choose two different places.','Хоёр өөр газар сонгоно уу.');return}
 $('out').innerHTML='<div class="grid pair">'+[a,b].map(i=>tile(i,'<b>'+money(data[i][4]*val('duration'))+T(' excluding travel',' тээвэргүй')+'</b><p>'+T('Suggested months','Тохиромжтой сар')+' · '+data[i][6].split(' ').map(n=>months[n-1]).join(', ')+'</p>')).join('')+'</div>'+note(T('Difference per person','Нэг хүний зөрүү')+' · '+money(Math.abs(data[a][4]-data[b][4])*val('duration')))
}
const length=r=>r.slice(1).reduce((s,c,i)=>s+dist(r[i],c),0)
function optimize(r){
 if(r.length<3)return r
 let best=r
 function visit(prefix,rest){
 if(!rest.length){if(length(prefix)<length(best))best=prefix;return}
 rest.forEach((c,i)=>visit([...prefix,c],rest.filter(x=>x!==c)))
 }
 visit([r[0]],r.slice(1));return best
}
const remove=(action,i)=>'<button data-act="'+action+':'+i+'" aria-label="'+T('Remove','Устгах')+'">×</button>'
function citiesView(){
 const names=route.map(i=>citiesList[i])
 const url='https://www.google.com/maps/dir/'+names.map(encodeURIComponent).join('/')
 $('out').innerHTML=route.map((i,j)=>'<div class="entryrow row"><b>'+(j+1)+'</b><span>'+citiesList[i]+'</span>'+(j?'<small>'+Math.round(dist(route[j-1],i))+' km</small><button data-act="up:'+j+'">↑</button>':'')+remove('drop',j)+'</div>').join('')+note(Math.round(length(route))+' km · '+T('Straight-line distance. Optimization keeps the first city fixed. Check actual connections.','Шулуун зай. Эхний хот өөрчлөгдөхгүй. Тээврийн боломжийг шалгана уу.'))+(route.length>1?inputs(btn(T('Optimize order','Дарааллыг оновчлох'),'sort')+btn(T('Plan this route','Маршрут төлөвлөх'),'multi')+'<a target=_blank rel=noopener href="'+url+'">Google Maps ↗</a>'):'')
}
function simulate(){
 const n=val('duration'),g=val('party'),cost=[val('air')*g,val('rooms')*val('hotel')*(n-1),val('food')*g*n,val('ground')*g*n,val('fun')*g*n],total=cost.reduce((x,y)=>x+y,0),remain=val('cap')-total
 $('out').innerHTML=note('<b class=metric>'+money(total)+'</b> · '+money(total/g)+T(' per traveler',' нэг хүнд')+' · '+money(Math.abs(remain))+(remain<0?T(' over budget',' хэтэрсэн'):T(' left',' үлдсэн')))+cost.map((v,i)=>'<div class="entryrow row"><span>'+[T('Flights','Нислэг'),T('Accommodation','Байр'),T('Meals','Хоол'),T('Local transit','Унаа'),T('Activities','Үзвэр')][i]+'</span><b>'+money(v)+'</b></div>').join('')
}
const read=k=>JSON.parse(localStorage.getItem('amaraya.'+k)||'[]'),write=(k,v)=>localStorage.setItem('amaraya.'+k,JSON.stringify(v))
let checks=read('checks'),wallet=read('wallet'),passport=read('passport'),custom=read('custom')
const localNotice=T('Saved in this browser only. Do not enter payment details, passport numbers or ticket codes.','Зөвхөн энэ хөтөч дээр хадгална. Карт, паспортын дугаар, тасалбарын код бүү оруулаарай.')
function checklist(){
 const mode=val('kind'),n=val('duration')
 const base=mn?['Бичиг баримт, визээ шалгах','Тээвэр, байр баталгаажуулах','Даатгал','Цэнэглэгч, залгуур','Офлайн газрын зураг, eSIM','Эм, хувийн хэрэгсэл']:['Check documents and entry requirements','Confirm transport and stays','Review travel insurance','Pack charger and adapter','Offline map and eSIM','Personal essentials and medication']
 const extra=mn?[[],['Усны хувцас','Нарны тос'],['Дулаан хувцас','Бээлий, гутал'],['Алхалтын гутал','Усны сав'],['Хүүхдийн бичиг баримт','Зууш, тоглоом']]:[[],['Swimwear','Sunscreen'],['Warm layers','Gloves and boots'],['Walking shoes','Water bottle'],['Children’s travel documents','Snacks and games']]
 const items=[...base,...extra[mode],...(n>6?[T('Plan laundry','Хувцас угаах төлөвлөгөө')]:[]),...custom]
 const done=items.filter(s=>checks.includes(s)).length
 $('out').innerHTML='<b>'+done+' / '+items.length+'</b><progress max="'+items.length+'" value="'+done+'"></progress>'+items.map((s,i)=>'<div class="entryrow row"><label><input type=checkbox '+(checks.includes(s)?'checked':'')+'><span>'+E(s)+'</span></label>'+(i>=items.length-custom.length?remove('custom',i-items.length+custom.length):'')+'</div>').join('')
 $('out').querySelectorAll('input').forEach((x,i)=>x.onchange=()=>{checks=checks.filter(s=>s!==items[i]);if(x.checked)checks.push(items[i]);write('checks',checks);checklist()})
}
const textField=(id,label)=>'<label>'+label+'<input id="'+id+'" maxlength=110></label>'
const kinds=mn?['Зардал','Захиалга','Тасалбар']:['Expense','Reservation','Ticket']
function walletView(){
 const total=wallet.reduce((s,x)=>s+(x.type===0?x.cost:0),0)
 $('out').innerHTML=note(T('Recorded expenses','Бүртгэсэн зардал')+' · '+money(total)+T(' · Enter payments as expenses once.',' · Төлбөрийг нэг удаа бүртгэнэ.'))+wallet.map((x,i)=>'<div class="entryrow row"><span><small>'+kinds[x.type]+' · '+E(x.date)+'</small><br>'+E(x.name)+'</span><b>'+money(x.cost)+'</b>'+remove('wallet',i)+'</div>').join('')
}
function passportView(){
 const count=new Set(passport.map(x=>x.country.toLowerCase())).size,cityCount=new Set(passport.map(x=>(x.city+x.country).toLowerCase())).size
 $('out').innerHTML=note('<b class=metric>'+count+'</b> '+T(count===1?'country':'countries','улс')+' · <b class=metric>'+cityCount+'</b> '+T(cityCount===1?'city':'cities','хот')+' · '+(count>=10?T('World explorer','Дэлхийн аялагч'):count>=3?T('Border crosser','Хил дамнасан аялагч'):count?T('First stamp','Анхны тамга'):T('Add your first visit','Анхны аяллаа нэмээрэй')))+grid(passport.map((x,i)=>'<div class="tile pad"><small>'+E(x.date)+'</small><h3>'+E(x.city)+'</h3><div class=row>'+E(x.country)+remove('passport',i)+'</div></div>').join(''))
}
let coords=''
const nearby=mn?['Үзвэр','Ресторан','Кафе','Музей','Цэцэрлэгт хүрээлэн']:['Attractions','Restaurants','Cafés','Museums','Parks']
function nearbyView(){
 const place=coords||$('manual').value.trim()
 if(!place){$('out').textContent=T('Enter a city or allow location access.','Хот оруулах эсвэл байршлаа зөвшөөрнө үү.');return}
 const term=['tourist attractions','restaurants','cafes','museums','parks'][val('nearKind')]
 const query=encodeURIComponent(term+' near '+place)
 $('out').innerHTML='<a target=_blank rel=noopener href="https://www.google.com/maps/search/?api=1&query='+query+'">'+T('Open nearby results in Google Maps','Google Maps дээр нээх')+' ↗</a><iframe title="Nearby" src="https://www.google.com/maps?q='+query+'&output=embed"></iframe>'
}
const D=T('Days','Хоног'),P=T('Travelers','Хүн'),B=T('Total budget $','Нийт төсөв $'),C=T('City','Хот'),add=T('Add','Нэмэх')
function render(i){
 current=i;coords=''
 document.querySelectorAll('#tabs button').forEach((b,j)=>b.classList.toggle('chosen',j===i))
 let html='',run=()=>{}
 if(i<2){
 html=inputs(select('month',T('Travel month','Аялах сар'),months,month)+select('interest',T('Interest','Сонирхол'),category,0)+num('maxdaily',T('Daily limit $','Өдөрт $'),250)+(i?btn(T('Try another','Дахин сонгох'),'random')+(window.previewOnly?'':btn(T('Let AI choose & plan','AI-аар сонгуулж төлөвлөх'),'ai')):''))+'<p>'+estimate+'</p>';run=destinations
 }else if(i===2||i===7){
 html=inputs(city('origin',T('From','Хаанаас'),origin)+num('duration',D,i===7?3:5,i===7?2:1,i===7?4:30)+num('party',P,group,1,50)+num('cap',B,cap)+num('fare',T('Return fare $ (0 = estimate)','Тээвэр $ (0 = тооцоо)'),0,0)+(i===7?num('radius',T('Max km','Зай км'),2500):''))+'<p>'+estimate+' '+T('Default return fare = $90 + $0.084 per km of one-way distance. No schedule or direct route is assumed.','Хоёр талын тээвэр = $90 + нэг талын км тутам $0.084. Шууд нислэг, хуваарь баталгаажаагүй.')+'</p>';run=budgetSearch
 }else if(i===3){html=inputs(city('first',C+' A',10)+city('second',C+' B',4)+num('duration',D,5,1,30))+'<p>'+estimate+'</p>';run=compare
 }else if(i===4){html=inputs(city('newcity',C,15)+btn(add,'addcity')+num('stay',T('Days per city','Хот бүрд хоног'),2,1,10))+'<p>'+T('Choose 2–7 cities. The itinerary allows up to 30 days.','2–7 хот сонгоно уу. Нийт 30 хүртэл хоног.')+'</p>';run=citiesView
 }else if(i===5){html=inputs(num('cap',B,1500)+num('duration',D,5,1,30)+num('party',P,2,1,50)+num('air',T('Flight / person $','Нислэг / хүн $'),300,0)+num('rooms',T('Rooms','Өрөө'),1,0)+num('hotel',T('Room / night $','Өрөө / шөнө $'),80,0))+inputs(num('food',T('Meals / day $','Хоол / өдөр $'),25,0)+num('ground',T('Transit / day $','Унаа / өдөр $'),10,0)+num('fun',T('Activities / day $','Үзвэр / өдөр $'),15,0))+'<small>'+T('Daily costs per traveler. Rooms charged for days minus one night.','Өдрийн зардал нэг хүнийх. Буудлын шөнө нь хоногоос нэгээр цөөн.')+'</small>';run=simulate
 }else if(i===6){html=inputs(select('kind',T('Trip style','Аяллын төрөл'),mn?['Хот','Далай','Өвөл','Явган аялал','Гэр бүл']:['City','Beach','Winter','Hiking','Family'],localStorage.packType||0)+num('duration',D,localStorage.packDays||5,1,30))+inputs(textField('item',T('Your own item','Нэмэлт зүйл'))+btn(add,'item'));run=checklist
 }else if(i===8){html='<p>'+T('Use your location only when requested, or search by city. Google Maps receives the search location. We do not store it.','Байршлаа зөвшөөрөх эсвэл хот оруулна уу. Хайх байршлыг Google Maps руу илгээнэ. Байршлыг хадгалахгүй.')+'</p>'+inputs(select('nearKind',T('Find','Хайх'),nearby,0)+textField('manual',C)+btn(T('Search','Хайх'),'search')+btn(T('Use my location','Миний байршил'),'gps'))
 }else{const dateInput='<label>'+T('Date','Огноо')+'<input id=logged type=date value="'+new Date().toISOString().slice(0,10)+'"></label>'
 html='<p>'+localNotice+'</p>'+inputs((i===9?select('type',T('Type','Төрөл'),kinds,0)+textField('entryName',T('Description','Тайлбар'))+num('cost','USD',0,0):textField('country',T('Country','Улс'))+textField('town',C))+dateInput+btn(add,'record'));run=i===9?walletView:passportView
 }
 panel.innerHTML='<h2>'+titles[i]+'</h2>'+html+'<div id=out aria-live=polite></div>'
 panel.oninput=e=>{if(e.target.closest('#out'))return;if(i===6){localStorage.packType=val('kind');localStorage.packDays=val('duration')}if(i===8&&e.target.id==='nearKind'&&(coords||$('manual').value))nearbyView();else run()}
 run()
}
hub.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.tab!==undefined){render(+b.dataset.tab);b.scrollIntoView({block:'nearest',inline:'center'});return}
 const [cmd,index]=(b.dataset.act||'').split(':'),i=+index
 if(cmd==='go'){
 const active=current===2||current===7
 start(i,active?days:current===3?val('duration'):5,current<2?months[month]:'',active?group:0,data[i][4])
 if(current<2&&val('interest'))info.wish=category[val('interest')]
 if(current<2)ask('when')
 }
 if(cmd==='random')destinations()
 if(cmd==='ai'){
  if(!shortlist.length)return
  info={city:data[pick][0],raw:T('AI may choose another destination from this shortlist: ','AI эдгээр газраас сонгоно: ')+shortlist.join(', '),options:shortlist,...flexible(5,months[month])}
  if(val('interest'))info.wish=category[val('interest')]
  ask('when')
 }
 if(cmd==='addcity'){
 if(route.length>=7||route.includes(val('newcity')))return alert(T('Choose a new city, up to seven.','Давхардалгүй 7 хүртэл хот сонгоно уу.'))
 route.push(val('newcity'));citiesView()
 }
 if(cmd==='drop'){route.splice(i,1);citiesView()}
 if(cmd==='up'){[route[i-1],route[i]]=[route[i],route[i-1]];citiesView()}
 if(cmd==='sort'){route=optimize(route);citiesView()}
 if(cmd==='multi'){
 const per=val('stay'),n=per*route.length
 if(n>30||!Number.isInteger(per))return alert(T('Choose whole days, 30 total or fewer.','Бүхэл хоног сонгоно уу. Нийт 30 хүртэл.'))
 const names=route.map(j=>citiesList[j]),name=names.join(' → ')
 promptInput.value=name;info={city:name,raw:name,stops:names,...flexible(n)};ask()
 }
 if(cmd==='item'&&$('item').value.trim()){custom.push($('item').value.trim());write('custom',custom);$('item').value='';checklist()}
 if(cmd==='record'){
 const date=$('logged').value
 if(!date)return
 if(current===9){
 const name=$('entryName').value.trim();if(!name)return $('entryName').focus()
 wallet.unshift({name,date,cost:val('cost'),type:val('type')});write('wallet',wallet);$('entryName').value='';walletView()
 }else{
 const country=$('country').value.trim(),city=$('town').value.trim()
 if(!country||!city)return $(country?'town':'country').focus()
 passport.unshift({country,city,date});write('passport',passport);$('town').value='';passportView()
 }}
 if(['wallet','passport','custom'].includes(cmd)&&confirm(T('Remove this entry?','Устгах уу?'))){
 const array={wallet,passport,custom}[cmd];array.splice(i,1);write(cmd,array);({wallet:walletView,passport:passportView,custom:checklist})[cmd]()
 }
 if(cmd==='search'){coords='';nearbyView()}
 if(cmd==='gps'){
 const target=$('out')
 const fail=()=>target.textContent=T('Location unavailable. Enter a city to continue.','Байршил тодорхойгүй. Хот оруулна уу.')
 if(!navigator.geolocation)return fail()
 target.textContent=T('Finding your location…','Байршлыг тодорхойлж байна…')
 navigator.geolocation.getCurrentPosition(p=>{if(!target.isConnected)return;coords=p.coords.latitude.toFixed(3)+','+p.coords.longitude.toFixed(3);nearbyView()},fail,{timeout:10000})
 }
}
// Each route is also emitted as its own static page by build.mjs.
const paths=['explore/by-month','explore/surprise-me','explore/by-budget','explore/compare','plan/multi-city','plan/budget','plan/checklist','explore/weekend','my-trips/nearby','my-trips/wallet','my-trips/passport','my-trips/itineraries','my-trips/saved','services/flights','services/hotels','services/esim','services/planner']
const labels=[...tabs,T('Saved itineraries','Миний аяллууд'),T('Saved destinations','Хадгалсан газрууд'),T('Flights','Нислэг'),T('Hotels','Буудал'),'eSIM',T('Personal travel planner','Аяллын зөвлөх')]
labels[0]=T('Best by month','Сараар хайх')
const groups=[[0,1,2,3,7],[4,5,6],[11,12,9,10,8],[13,14,15,16]]
const heads=mn?['Нээх','Төлөвлөх','Аяллууд','Үйлчилгээ']:['Explore','Plan','My trips','Services']
const home=T('Home','Нүүр'),href=i=>(window.previewOnly?'#/':'/')+(paths[i]||'')
const arrow='<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>'
const menu=g=>groups[g].map(i=>'<a href="'+href(i)+'">'+labels[i]+arrow+'</a>').join('')
const nav=document.querySelector('header nav'),language=$('lang')
nav.innerHTML='<a href="'+href(-1)+'">'+home+'</a>'+heads.map((h,g)=>'<details><summary>'+h+arrow+'</summary><div>'+menu(g)+'</div></details>').join('')
nav.append(language)
const logo=document.querySelector('.logo'),brand=document.createElement('a')
brand.href=href(-1);brand.className='logo';brand.innerHTML=logo.innerHTML;logo.replaceWith(brand)
function dismiss(){nav.querySelectorAll('details').forEach(d=>d.open=false)}
document.addEventListener('click',e=>nav.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target))d.open=false}))
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
const icons=['M3 10 12 3l9 7v11h-6v-7H9v7H3z','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2 6-6 2 2-6z','M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2','M3 7h18v14H3zM9 7V3h6v4M7 8v12M17 8v12','M3 6h18M3 12h18M3 18h18']
const dock=document.createElement('div');dock.id='dock'
dock.innerHTML=[home,...heads.slice(0,3),T('More','Бусад')].map((t,i)=>'<button data-dock="'+i+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+t+'</button>').join('')
const sheet=document.createElement('dialog');sheet.id='sheet'
document.body.append(dock,sheet)
dock.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const g=Number(b.dataset.dock)-1
 if(g<0){location.href=href(-1);scrollTo(0,0);return}
 sheet.innerHTML='<div class=row><h2>'+heads[g]+'</h2><button aria-label="Close">×</button></div>'+(g===1?'<button class=primary id=beginNow>'+icon('star')+T('Plan my trip','Аялал төлөвлөх')+'</button>':'')+menu(g)
 sheet.querySelector('button').onclick=()=>sheet.close()
 if(g===1)$('beginNow').onclick=()=>{sheet.close();begin()}
 sheet.showModal()
}
sheet.addEventListener('click',e=>{if(e.target.closest('a'))sheet.close()})
const services=T('Travel services','Аяллын үйлчилгээ')
const homeSections=document.createElement('section');homeSections.id='collections';$('ideas').after(homeSections)
$('ideas').querySelector('h2').textContent=T('Trending destinations','Онцлох чиглэлүүд')
const featured=all.filter(i=>season(i,month+1)).sort((a,b)=>Number(!!photos[b])-Number(!!photos[a])).slice(0,3)
const serviceText=mn?['Нисэх хот, огноо, ачаагаа тодруулна уу.','Байршил, өрөө, төсвөө сонгоно уу.','Аялах улс, хугацаа, дата хэрэглээгээ хэлээрэй.','Өөрийн хүсэлд тохирсон хөтөлбөр хүсээрэй.']:['Compare routes, dates and baggage needs.','Find a stay for your group and budget.','Choose coverage for your destination and dates.','Request a tailored day-by-day itinerary.']
const svIcons=['M2 10l19-7-7 19-3-9zM11 13 21 3','M3 20V4M3 16h18v4M3 9h6v7M9 10h9q3 0 3 3v3','M5 3h10l5 5v13H5zM9 11h7v6H9z','M2 4h20v13H9l-5 4v-4H2zM6 9h11M6 13h7']
const serviceIcon=j=>'<svg viewBox="0 0 24 24"><path d="'+svIcons[j]+'"/></svg>'
homeSections.innerHTML='<div class=row><h2>'+T('Best in ','')+months[month]+T('',' аялах газрууд')+'</h2><a href="'+href(0)+'">'+T('All months','Бүх сар')+' →</a></div><div class=featureGrid>'+featured.map(i=>'<button data-place="'+i+'"><img loading=lazy src="'+photos[i]+'" alt=""><strong>'+data[i][0]+'</strong><span>'+data[i][mn?8:7]+'</span></button>').join('')+'</div><h2>'+services+'</h2><div class=featureGrid>'+[0,1,2].map(j=>'<a class=serviceLink href="'+href(j+13)+'">'+serviceIcon(j)+'<strong>'+labels[j+13]+' ↗</strong><span>'+serviceText[j]+'</span></a>').join('')+'</div>'
homeSections.onclick=e=>{const b=e.target.closest('[data-place]');if(b){start(+b.dataset.place,5,months[month]);ask('when')}}
function libraryPage(i){
 const saved=i===12,rows=saved?fav:trips
 panel.innerHTML='<h2>'+labels[i]+'</h2><p>'+T('Saved in this browser.','Энэ хөтөч дээр хадгалсан.')+'</p>'+ (rows.length?rows.map((x,j)=>'<div class="entryrow row"><button data-open="'+j+'">'+(saved?cities[x]:E(x.city)+' · '+(x.flex?E(x.flex):date(x.start)))+'</button><button data-delete="'+j+'">'+T('Remove','Устгах')+'</button></div>').join(''):'<div class=note>'+T('Nothing saved yet.','Хадгалсан зүйл алга.')+' <a href="'+href(-1)+'">'+home+' →</a></div>')
 panel.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const x=rows[+b.dataset.open];if(saved)choose(x);else{plan=structuredClone(x);draft={...plan};view()}})
 panel.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(!confirm(T('Remove this entry?','Устгах уу?')))return;const j=+b.dataset.delete;if(saved)favorite(rows[j]);else{trips.splice(j,1);localStorage.trips=JSON.stringify(trips)}libraryPage(i)})
}
function servicePage(i){
 const j=i-13
 panel.innerHTML='<div class=servicePage>'+serviceIcon(j)+'<h2>'+labels[i]+'</h2><p>'+serviceText[j]+'</p><button class=primary id=requestHelp>'+T('Prepare an inquiry','Хүсэлт бэлтгэх')+' →</button><p>'+T('Requests are reviewed by a planner. No automatic booking or payment.','Зөвлөхөд хүсэлт бэлтгэнэ. Захиалга, төлбөр автоматаар хийгдэхгүй.')+'</p></div>'
 $('requestHelp').onclick=()=>{$('askPlanner').click();$('service').selectedIndex=[2,2,0,1][j];$('extra').value=labels[i]+' — '}
}
const crumbs=document.createElement('div');crumbs.className='breadcrumbs';hub.prepend(crumbs)
function routePage(){
 const slug=(window.previewOnly?location.hash.slice(1):location.pathname).replace(/^\/|\/$/g,'')
 const i=paths.indexOf(slug),g=groups.findIndex(a=>a.includes(i))
 dismiss()
 document.body.classList.toggle('interior',i>=0)
 document.title='Amaraya · '+(i<0?T('Travel planner','Аялал төлөвлөгч'):labels[i])
 for(const a of nav.querySelectorAll('a'))a.classList.toggle('here',a.getAttribute('href')===href(i))
 nav.querySelectorAll('summary').forEach((s,k)=>s.classList.toggle('here',g===k))
 dock.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('here',k===g+1))
 panel.oninput=null;panel.innerHTML=''
 if(i>=0){
 crumbs.innerHTML='<a href="'+href(-1)+'">'+home+'</a> / '+heads[g]
 if(i<11)render(i);else if(i<13)libraryPage(i);else servicePage(i)
 }
 window.scrollTo(0,0)
}
box.addEventListener('close',()=>{if(document.body.classList.contains('interior')&&panel.querySelector('[data-open]'))routePage()})
if(window.previewOnly)window.addEventListener('hashchange',routePage)
routePage()
})()
