from pathlib import Path
import base64,json
D=Path('dist')
images={f.name:'data:image/jpeg;base64,'+base64.b64encode(f.read_bytes()).decode() for f in D.glob('*.jpg')}
s=(D/'index.html').read_text()
for css in ['v2.css','hybrid.css','explore.css','pages.css']:
 s=s.replace('<link rel=stylesheet href='+css+'>','<style>'+(D/css).read_text().replace('url(sea.jpg)','none')+'</style>')
for n in ['app.js','v2.js','contact.js','hybrid.js','explore.js']:
 j=(D/n).read_text()
 if n=='app.js':
  j='window.previewOnly=true;const localImages='+json.dumps(images)+';\n'+j.replace("${i===3?'fuji':i}.jpg","${localImages[(i===3?'fuji':i)+'.jpg']}")
 if n=='hybrid.js':
  j=j.replace('<option value=cloud>Claude AI</option>','').replace("if(used)selector.value='local'","selector.value='local'").replace("const used=Number(localStorage.roamlyReset)>Date.now()/1000","const used=false")
  j=j.replace("const L=tr","const L=tr;document.querySelector('.fine').textContent=tr('Preview · Local planning only · Booking inquiries disabled','Туршилт · Дотоод маршрут · Захиалга идэвхгүй')")
 if n=='explore.js':
  j=j.replace('let last=','photos.forEach((f,i)=>photos[i]=localImages[f]);let last=')
 s=s.replace('<script src='+('"app.js"' if n=='app.js' else n)+'></script>','<script>'+j+'</script>')
assert '<script src=' not in s
Path('dist/Amaraya-V5-Preview.html').write_text(s)
