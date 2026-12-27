const cities=['Seoul','Bali','Shenzhen','Mount Fuji','Tokyo','Beijing','Kyoto','Bangkok'],countries=['South Korea','Indonesia','China','Japan']
const routes=[
'Gyeongbokgung Palace/Bukchon Hanok Village/Insadong|Seoul Forest/Seongsu cafés/Ttukseom Hangang Park|Gwangjang Market/Dongdaemun Design Plaza/Cheonggyecheon|Namsan Park/N Seoul Tower/Myeongdong|Hongdae/Yeonnam-dong/Mangwon Market',
'Ubud Palace/Ubud Art Market/Saraswati Temple|Tegallalang Rice Terraces/Tirta Empul/Gunung Kawi Tampaksiring|Jimbaran Beach/Garuda Wisnu Kencana/Uluwatu Temple|Sanur Beach/Le Mayeur Museum/Sindhu Night Market|Seminyak Beach/Petitenget Temple/Eat Street Seminyak',
'Nantou Ancient City/Zhongshan Park Shenzhen/OCT Loft|Lianhuashan Park/Shenzhen Museum of History and Folk Culture/Civic Center Square|Dongmen Pedestrian Street/People’s Park Shenzhen/Luohu Commercial City|Dafen Oil Painting Village/Dafen Art Museum/Dafen painting workshop|Shenzhen Bay Park/Shenzhen Talent Park/Coastal City|Sea World Culture and Arts Center/Sea World Shekou/Shekou Fishing Port|Dameisha Beach/Dameisha Outlets/Xiaomeisha|Huaqiangbei Electronics Market/Shenzhen Central Park/UpperHills|Splendid China Folk Village/OCT Harbour/Shenzhen Bay waterfront|Dapeng Fortress/Jiaochangwei Beach/Dongshan Temple Shenzhen|Fairy Lake Botanical Garden/Hongfa Temple/Liantang|Ping An Finance Centre/COCO Park/Shuiwei Village|Shenzhen Safari Park/Xili Lake/University Town Shenzhen|Bao’an Library/Bay Glory Ferris Wheel/OH Bay',
'Chureito Pagoda/Honcho Street/Kitaguchi Hongu Fuji Sengen Shrine|Lake Kawaguchiko/Oishi Park/Kawaguchiko Music Forest|Oshino Hakkai/Lake Yamanaka/Panorama Dai',
'Senso-ji/Nakamise Street/Tokyo Skytree|Meiji Jingu/Harajuku/Shibuya Crossing|Tsukiji Outer Market/Hamarikyu Gardens/Ginza|Ueno Park/Tokyo National Museum/Ameyoko|Shinjuku Gyoen/Tokyo Metropolitan Government Building/Omoide Yokocho',
'Forbidden City/Jingshan Park/Beihai Park|Temple of Heaven/Qianmen Street/Dashilan|Mutianyu Great Wall/Huairou/Yanqi Lake|Summer Palace/Old Summer Palace/Wudaokou|Lama Temple/Wudaoying Hutong/Houhai',
'Kiyomizu-dera/Ninenzaka/Gion|Arashiyama Bamboo Grove/Tenryu-ji/Togetsukyo Bridge|Fushimi Inari/Tofuku-ji/Kyoto Station|Nijo Castle/Nishiki Market/Pontocho',
'Grand Palace/Wat Pho/Wat Arun|Lumphini Park/Silom/Asiatique|Jim Thompson House/Siam Square/CentralWorld|Wat Traimit/Chinatown Bangkok/Yaowarat Road']
let fav=JSON.parse(localStorage.fav||'[]'),trips=JSON.parse(localStorage.trips||'[]'),offset=0,draft={city:'',people:1,start:'',end:'',rate:80,pace:3,wish:''},plan
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),date=(s,n=0)=>new Date(Date.parse(s)+86400000*n).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
function rotate(n){offset=(offset+n+4)%4;cards.innerHTML=[0,1,2,3].map(j=>{let i=(offset+j)%4;return `<div class=card><img src="${i===3?'fuji':i}.jpg" alt=""><button class=open onclick="choose(${i})">${cities[i]}<small>${countries[i]}</small></button><button aria-label="Save ${cities[i]}" aria-pressed="${fav.includes(i)}" class="heart ${fav.includes(i)?'liked':''}" onclick="favorite(${i})">${icon('heart')}</button></div>`}).join('')}
rotate(0)
function favorite(i){fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];localStorage.fav=JSON.stringify(fav);rotate(0)}
function show(t,h){box.className="";title.textContent=t;content.innerHTML=h;if(!box.open)box.showModal();box.scrollTop=0}
function choose(i){draft.city=cities[i];setup('start')}
function setup(f){
show('Plan your trip',`<form id=form><label>Destination<input required name=city id=city list=places placeholder="City or region" maxlength=75><datalist id=places>${cities.map(c=>'<option>'+c+'</option>').join('')}</datalist></label>
<div class=row><label>Start date<input required type=date name=start></label><label>End date<input required type=date name=end></label></div>
<div class=row><label>Travelers<input required name=people type=number min=1 max=50></label><label>USD / person / day<input required name=rate type=number min=1 max=10000></label></div>
<label>Daily pace<select name=pace><option value=2>Relaxed · 2 stops</option><option value=3>Active · 3 stops</option></select></label>
<label>What do you enjoy?<textarea name=wish maxlength=250 placeholder="Art, local food, beaches…"></textarea></label>
<p>Built-in routes for ${cities.join(', ')}. Other cities use on-device AI when available or a general planning template. Up to 30 days.</p><button class=primary>${icon('star')} Create itinerary</button><p id=statusLine></p></form>`)
const el=form.elements
for(let k in draft)el[k].value=draft[k]
function sync(){draft=Object.fromEntries(new FormData(form));dest.textContent=draft.city||'Where to?';count.textContent=draft.people+' traveler'+(draft.people==1?'':'s');dates.textContent=draft.start?date(draft.start)+(draft.end?' – '+date(draft.end):''):'Add dates';el.end.min=draft.start;el.end.max=draft.start?new Date(Date.parse(draft.start)+29*86400000).toISOString().slice(0,10):''}
form.oninput=sync;sync();el[f].focus();form.onsubmit=async e=>{e.preventDefault();sync();let p={...draft,id:Date.now()},btn=e.target.querySelector('button');if(!p.city.trim())return el.city.focus();btn.disabled=true;btn.textContent=tr('Planning…','Төлөвлөж байна…');await generate(p);if(btn.isConnected&&box.open){plan=p;view()}}}
async function generate(p){
if(p.city.includes(' → ')){
 const names=p.city.split(' → '),total=1+(Date.parse(p.end)-Date.parse(p.start))/86400000
 p.days=[];let generic=false
 for(const [i,city] of names.entries()){
  const days=Math.floor(total/names.length)+(i<total%names.length?1:0)
  const part={...p,city,start:'2000-01-01',end:'2000-01-'+String(days).padStart(2,'0')}
  await generate(part)
  if(part.mode!=='Local route planner')generic=true
  p.days.push(...part.days.map(d=>d.map(stop=>city+' · '+stop)))
 }
 p.mode='Local multi-city'+(generic?' · includes general templates':'')
 return
}
let n=1+(Date.parse(p.end)-Date.parse(p.start))/86400000,i=cities.findIndex(c=>c.toLowerCase()===p.city.split(',')[0].trim().toLowerCase())
let groups=(routes[i]||'').split('|').filter(Boolean).map(x=>x.split('/'))
let tags=[['art gallery galleries painting design creative','museum|art|painting|design|loft'],['nature hiking outdoors park gardens','park|lake|garden|forest|mountain|terrace'],['food shopping markets street coffee','market|street|café|night|mall|outlet|dongmen|huaqiangbei'],['beaches swimming ocean sea coast','beach|bay|sea|waterfront'],['culture history temples architecture','temple|palace|shrine|ancient|fortress|castle'],['family children kids animals','safari|wheel|skytree|park|beach']]
let words=p.wish.toLowerCase().match(/[a-z]{3,}/g)||[]
function score(g){return tags.reduce((a,[w,r])=>a+words.filter(x=>w.includes(x)).length*g.filter(s=>new RegExp(r,'i').test(s)).length,0)+words.filter(x=>g.join(' ').toLowerCase().includes(x)).length}
groups.sort((a,b)=>score(b)-score(a))
let generic=['Historic center','Waterfront','Arts district','Old town','Central market','City park','Shopping district']
p.days=Array.from({length:n},(_,j)=>(groups[j]||[generic[j%7]+' walk','Explore '+(p.wish||'local cafés')+' nearby','Neighborhood dinner']).slice(0,+p.pace))
p.mode=groups.length?'Local route planner':'General template'
if(n>groups.length)p.mode+=' · template days from day '+(groups.length+1)+' need your review'

}
function view(){
let p=plan,total=p.days.length*p.rate*p.people
show(p.city,`<p>${p.flex?esc(p.flex):date(p.start)+' – '+date(p.end)} · ${p.people} traveler(s) · ${p.mode}</p><b>Budget target · $${total.toLocaleString()} USD</b><p>Suggested split excluding flights<br>Stay $${Math.round(total*.45)} · Food $${Math.round(total*.25)} · Transit & activities $${total-Math.round(total*.45)-Math.round(total*.25)}</p><div class=row><button onclick="setup('city')">Replan</button><button id=save onclick="saveTrip()">${trips.some(t=>t.id===p.id)?'Update trip':'Save trip'}</button></div>`+p.days.map((d,j)=>`<article><b>Day ${j+1}${p.flex?'':' · '+date(p.start,j)}</b>${d.map((s,k)=>`<div class=row><div><small>${['Morning','Afternoon','Evening'][k]}</small><br><a target=_blank rel=noopener href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s+(p.city.includes(' → ')?'':', '+p.city))}">${esc(s)}</a></div><button onclick="editStop(${j},${k})">Edit</button></div>`).join('')}</article>`).join('')+'<p>Check opening times, reservations and routes before traveling. Saved trips stay in this browser.</p>')}
function editStop(j,k){let s=prompt(tr('Replace stop','Газрыг солих'),plan.days[j][k]);if(s?.trim()){let y=box.scrollTop;plan.days[j][k]=s.trim().slice(0,130);view();box.scrollTop=y}}
function saveTrip(){trips=[structuredClone(plan),...trips.filter(t=>t.id!==plan.id)];localStorage.trips=JSON.stringify(trips);save.textContent=tr('Saved ✓','Хадгаллаа ✓')}
function libraryView(b){show(b?'Saved destinations':'My trips',(b?fav:trips).map((t,i)=>`<article class=row><button onclick="${b?'choose('+t+')':'plan=structuredClone(trips['+i+']);draft=Object.fromEntries(Object.keys(draft).map(k=>[k,plan[k]]));view()'}">${b?cities[t]:esc(t.city)+' · '+(t.flex?esc(t.flex):date(t.start))}</button><button onclick="removeItem(${b},${i})">Remove</button></article>`).join('')||'<p>'+(b?'Tap a heart to save a destination.':'Create an itinerary and tap Save trip to keep it here.')+'</p><button class=primary onclick="setup(\'city\')">Plan my trip</button>')}
function removeItem(b,i){if(b)favorite(fav[i]);else if(confirm(tr('Remove this trip?','Аяллыг устгах уу?'))){trips.splice(i,1);localStorage.trips=JSON.stringify(trips)}libraryView(b)}
