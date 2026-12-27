const flowerColors=['#fa7899','#ffb423','#fff7df','#b583fc','#57c9d8']
function lotusSN(col){
 const c=flowerColors[col]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-90 -96 180 140" aria-hidden="true"><ellipse rx="68" ry="11" cy="20" fill="#efa047" opacity=".49"/>${[-55,-32,0,32,55].map(r=>`<path d="M0 19Q-39-13 0-61Q39-13 0 19" transform="rotate(${r} 0 19)" fill="${c}" stroke="#ffd19a" stroke-width="2"/>`).join('')}<ellipse cy="-14" rx="28" ry="26" fill="#ffbd42"/><path d="M-12-16L-14-36H14L11-16Z" fill="#ffe693"/><path d="M0-34Q-17-39 2-73Q3-61 10-50Q15-38 0-34" fill="#fff7b4"/>${[-63,-27,15,60].map(r=>`<path d="M0 25Q-39 4 0-26Q39 4 0 25" transform="rotate(${r} 0 25)" fill="${c}" stroke="#ffe7ac" stroke-width="2"/>`).join('')}</svg>`
}
function riverSN(){
 return `<section class="riverSN" translate="no"><div class="nightScene"><small>SẮC NGHI　/　TRẠM AN</small><h1>${tr('Thả hoa đăng','Lotus lanterns')}</h1><p>${tr('Gửi điều chưa nói','Words left unsaid')}</p><button type="button" data-water aria-pressed="false">${tr('Bật âm thanh','Sound on')}</button><div class="moonSN"></div><svg class="shoreSN" viewBox="0 0 800 180" preserveAspectRatio="none"><path fill="#213955" d="M0 40Q140 0 240 102Q360 35 520 126Q650 58 800 30V180H0Z"/><path fill="#101e30" d="M0 80Q120 53 320 146Q550 170 800 77V180H0Z"/><path fill="#081826" d="M0 138Q300 197 800 137V180H0Z"/>${[0,1,2].map(i=>`<g transform="translate(176 ${55+i*38}) scale(${.75+i*.18} 1)"><path d="M-46 8H46V50H-46Z" fill="#2f2229"/>${[-34,-12,10,32].map(x=>`<path d="M${x} 15v22" stroke="#efa94c" stroke-width="10"/>`).join('')}<path fill="#080f20" stroke="#955637" d="M-95-6Q-72 15-8-27L0-47L8-27Q72 15 95-6Q82 15 62 14H-62Q-82 15-95-6Z"/></g>`).join('')}</svg><div class="waterSN">${Array.from({length:74},(_,i)=>`<i style="left:${(i*43)%96}%;top:${i*67%96}%;width:${2+(i*23)%8}%;opacity:${i%5*.06}"></i>`).join('')}${[0,1,2,3,4,5,6].map(i=>`<div class="floatSN" style="left:${5+i*13}%;top:${10+(i*37)%65}%;width:${4+i%3*2}%;animation-delay:-${i}s">${lotusSN(i%5)}</div>`).join('')}<div class="myLotus">${lotusSN(0)}</div></div></div>
 <form><h2>${tr('Điều bạn muốn gửi','Your message')}</h2><textarea required maxlength="200" placeholder="${tr('Viết điều bạn muốn gửi gắm…','Write a wish…')}" aria-label="${tr('Lời ước','Wish')}"></textarea><output>0 / 200</output>
 <div class="paletteSN">${flowerColors.map((c,i)=>`<button type="button" data-shade="${i}" style="background:${c}" aria-label="${(isEN?['Pink','Yellow','White','Purple','Blue']:['Hồng','Vàng','Trắng','Tím','Xanh'])[i]}" aria-pressed="${!i}"></button>`).join('')}</div>
 <label><input type="checkbox" name="publish"> ${tr('Chia sẻ ẩn danh với độc giả. Bỏ trống để giữ riêng tư.','Share anonymously with readers. Leave unchecked for a private wish.')}</label>
 <button class="sendLotus" disabled>${tr('Thả hoa đăng','Release lantern')}</button><p role="status"></p></form></section>
 <details class="sharedSN"><summary>${tr('Dòng sông cộng đồng','Community river')}</summary><div></div></details>`
}
function setupRiverSN(){
 const area=main.querySelector('.riverSN'),form=area.querySelector('form'),input=form.querySelector('textarea'),flower=area.querySelector('.myLotus'),send=form.querySelector('.sendLotus'),notice=form.querySelector('[role=status]'),common=main.querySelector('.sharedSN'),list=common.querySelector('div')
 const sound=area.querySelector('[data-water]')
 const song=document.createElement('audio')
 song.loop=true
 song.preload='none'
 song.src='hoa-dang.mp3'
 song.volume=.65
 area.append(song)
 function reflect(){
  sound.textContent=song.paused?tr('Bật nhạc','Play music'):tr('Tắt nhạc','Pause music')
  sound.setAttribute('aria-pressed',String(!song.paused))
 }
 reflect()
 song.onplaying=()=>{
  if(!area.isConnected){song.pause();return}
  reflect()
  const watcher=new MutationObserver(()=>{if(!area.isConnected)song.pause()})
  watcher.observe(main,{childList:true,subtree:true})
  const stop=()=>song.pause()
  window.addEventListener('pagehide',stop)
  song.onpause=()=>{watcher.disconnect();window.removeEventListener('pagehide',stop);reflect()}
 }
 sound.onclick=async()=>{
  if(!song.paused){song.pause();reflect();return}
  try{await song.play()}catch(e){
   if(e.name!=='AbortError'){reflect();sound.textContent=tr('Thử bật lại nhạc','Retry music')}
  }
 }
 let shade=0,posted='',paint=0,busy=false
 let reader=readLocal('river-reader','')
 if(!reader){reader=Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,'0')).join('');setLocal('river-reader',reader)}
 input.oninput=()=>{form.querySelector('output').textContent=input.value.length+' / 200';send.disabled=busy||!input.value.trim()}
 form.onclick=e=>{
 const b=e.target.closest('[data-shade]');if(!b||busy)return
 shade=+b.dataset.shade;flower.innerHTML=lotusSN(shade)
 form.querySelectorAll('[data-shade]').forEach(a=>a.setAttribute('aria-pressed',a===b))
 }
 async function sync(op,id){
  const res=await fetch('/api/river',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,id,reader,...(op==='send'?{body:posted,colour:paint}:{})}),signal:AbortSignal.timeout(10000)})
  if(!res.ok)throw Error(res.status)
  const data=await res.json()
  area.querySelectorAll('.floatSN').forEach((f,i)=>{
   const r=data.rows[i];f.replaceChildren()
   if(!r){f.innerHTML=lotusSN(i%5);return}
   const link=document.createElement('button')
   link.type='button';link.innerHTML=lotusSN(r.colour);link.setAttribute('aria-label',tr('Lời ước','Wish')+' '+r.id)
   link.onclick=()=>{const row=list.querySelectorAll('details')[i];if(row){common.open=true;row.open=true;row.scrollIntoView({block:'center'})}}
   f.append(link)
  })
  list.innerHTML=`<p>${data.n} ${tr('hoa đăng công khai','public lanterns')}</p>`+data.rows.map(r=>`<details><summary>${lotusSN(r.colour)} ${tr('Lời ước','Wish')} #${r.id}　♡ ${r.hearts}</summary><p>${esc(r.body)}</p><button data-op="${r.liked?'undo':'love'}" value="${r.id}">${r.liked?'♥':'♡'} ${r.hearts}</button> <button data-op="${r.mine?'delete':'report'}" value="${r.id}">${r.mine?tr('Xóa','Delete'):tr('Báo cáo','Report')}</button></details>`).join('')
 }
 function failed(){list.textContent=tr('Cần kết nối máy chủ để mở dòng sông chung.','Connect to the server to see shared wishes.')}
 common.ontoggle=()=>{if(common.open){if(!list.querySelector('details[open]'))sync('list').catch(failed)}else area.querySelectorAll('.floatSN').forEach((f,i)=>f.innerHTML=lotusSN(i%5))}
 list.onclick=e=>{const b=e.target.closest('[data-op]');if(b&&(!['report','delete'].includes(b.dataset.op)||confirm(b.textContent+'?')))sync(b.dataset.op,+b.value).catch(failed)}
 form.onsubmit=async e=>{
  e.preventDefault();if(!input.value.trim()||busy)return
  busy=true;send.disabled=true;posted=input.value.trim();paint=shade
  if(form.elements.publish.checked)try{await sync('send')}catch(err){notice.textContent=err.message==='400'?tr('Hãy bỏ liên kết và thông tin liên hệ.','Remove links and contact information.'):tr('Chưa đăng được. Chờ một chút hoặc chọn giữ riêng tư.','Could not post. Wait or keep it private.');busy=false;input.oninput();return}
  const slow=!matchMedia('(prefers-reduced-motion: reduce)').matches
  flower.classList.add('sail');flower.scrollIntoView({behavior:slow?'smooth':'instant',block:'center'})
  notice.textContent=tr('Hoa đăng đang trôi…','Your lantern is drifting…')
  input.value='';input.oninput();form.elements.publish.checked=false
  setTimeout(()=>{busy=false;input.oninput();notice.textContent=tr('Chúc bạn một ngày bình an.','Wishing you peace.');flower.classList.remove('sail')},slow?10000:350)
 }
}
