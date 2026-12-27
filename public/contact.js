(()=>{
const email='planner@amaraya.example'
const demo=email.toLowerCase().endsWith('.example')
const label=tr('Contact a travel planner','Аяллын зөвлөхтэй холбогдох')
const services=[tr('eSIM inquiry','eSIM хүсэлт'),tr('Detailed itinerary','Дэлгэрэнгүй хөтөлбөр'),tr('Booking assistance','Захиалгын тусламж'),tr('Itinerary and booking assistance','Хөтөлбөр болон захиалгын тусламж')]
document.querySelector('.planner').insertAdjacentHTML('afterend','<section class="fine">'+tr('One free AI trip per browser each day · No sign-up required','Өдөр бүр нэг хөтөч дээр нэг AI аялал үнэгүй · Бүртгэл шаардлагагүй')+'</section>')
document.body.insertAdjacentHTML('beforeend',`
<footer><section><div class="support row"><div><h2>${tr('Want help with the details?','Аяллаа илүү нарийн төлөвлөмөөр байна уу?')}</h2>
<p>${tr('Ask a travel planner for a custom itinerary or help booking flights, hotels and tours.','Аяллын зөвлөхөөс дэлгэрэнгүй хөтөлбөр авах эсвэл нислэг, буудал, аялал захиалахад тусламж хүсээрэй.')}</p></div>
<button class="primary" id="askPlanner">${label} ↗</button></div>
<p>${tr('Check prices, opening hours, entry requirements and schedules with official sources before booking.','Захиалга өгөхийн өмнө үнэ, ажиллах цаг, хилээр нэвтрэх шаардлага болон хуваарийг албан ёсны эх сурвалжаас шалгаарай.')}</p>
<div class="row"><small>© ${new Date().getFullYear()} Amaraya · ${tr('Made in Mongolia','Монголд бүтээв')}</small><small>${demo?tr('Demo','Туршилт')+' · ':''}${email}</small></div></section></footer>
<dialog id="inquiry" aria-labelledby="inqTitle"><div class=row><h2 id=inqTitle>${label}</h2><button id=closeInquiry aria-label="${tr('Close','Хаах')}">✕</button></div>
<p>${demo?tr('Preview only. Email is unavailable until a real address is added.','Туршилтын хувилбар. Бодит хаяг оруулсны дараа имэйл илгээх боломжтой.') :tr('Review your request in your email app before sending.','Илгээхээсээ өмнө имэйл апп дээр хүсэлтээ шалгаарай.')}<br><b>${email}</b></p>
<label>${tr('How can we help?','Танд ямар тусламж хэрэгтэй вэ?')}<select id=service>${services.map(s=>'<option>'+s+'</option>').join('')}</select></label>
<label>${tr('Trip details · flexible dates welcome','Аяллын мэдээлэл · огноо уян хатан байж болно')}<textarea rows=3 maxlength=450 id=brief placeholder="${tr('Destination, travel dates, travelers and budget','Очих газар, хугацаа, хүний тоо, төсөв')}"></textarea></label>
<label>${tr('Additional requests','Нэмэлт хүсэлт')}<textarea id=extra rows=3 maxlength=550 placeholder="${tr('For example, a family room near the metro','Жишээ нь, метроны ойролцоо гэр бүлийн өрөө')}"></textarea></label>
<p>${tr('Leave out passport and payment details. An inquiry does not confirm a booking.','Паспорт болон төлбөрийн мэдээллээ бүү оруулаарай. Хүсэлт илгээснээр захиалга баталгаажихгүй.')}</p>
<div class=tools><button id=copyRequest>${tr('Copy request','Хүсэлт хуулах')}</button><button id=mailRequest ${demo?'disabled':''}>${tr('Open email app','Имэйл апп нээх')} ↗</button></div><small role=status id=copyStatus></small></dialog>`)
const el=id=>document.getElementById(id)
function open(p){
 el('service').selectedIndex=1
 el('brief').value=[p.city,p.flex||[p.start,p.end].filter(Boolean).join(' – '),p.people?p.people+tr(' traveler(s)',' хүн'):'',p.days?'USD '+p.rate*p.people*p.days.length:''].filter(Boolean).join(' · ')
 el('extra').value=''
 el('copyStatus').textContent=''
 el('inquiry').showModal()
}
el('askPlanner').onclick=()=>open(draft)
el('closeInquiry').onclick=()=>el('inquiry').close()
const message=()=>[el('service').value,el('brief').value.trim(),el('extra').value.trim()].filter(Boolean).join('\n\n')
el('copyRequest').onclick=async()=>{
 try{await navigator.clipboard.writeText(message());el('copyStatus').textContent=tr('Copied. Nothing was sent.','Хууллаа. Хүсэлт илгээгээгүй.')}
 catch{prompt(tr('Copy your request','Хүсэлтээ хуулна уу'),message())}
}
if(!demo)el('mailRequest').onclick=()=>{location.href='mailto:'+email+'?subject='+encodeURIComponent('Amaraya — '+el('service').value)+'&body='+encodeURIComponent(message())}
function addButton(){
 const tools=content.querySelector('.tools')
 if(!tools)return
 const btn=document.createElement('button')
 btn.textContent=label+' ↗'
 btn.onclick=()=>open(plan)
 tools.append(btn)
}
const render=view
view=()=>{render();addButton()}
if(box.open&&plan)addButton()
})()
