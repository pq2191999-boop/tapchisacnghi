function community(page,a,rail,popup){
 clearInterval(window.socialTimer)
 let token=readLocal('sn-reader',null)
 if(!/^[a-f0-9-]{36}$/.test(token)){
  token=Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,'0')).join('')
  setLocal('sn-reader',token)
 }
 const area=document.createElement('section')
 area.className='discussion'
 const reaction=rail.querySelector('[data-tool=react]'),jump=rail.querySelector('[data-tool=comments]')
 ;(page.querySelector('.stampLink,.reader-quiz,.playBox,.tray')||page.querySelector('.prose,.stampLink,.article-body')).after(area)
 area.innerHTML=`<div class="moods"></div><h2>Bình luận <small></small></h2>
 <form><input required name="nick" placeholder="Tên hiển thị" maxlength="50" aria-label="Tên hiển thị"><button type="button" hidden class="cancel"></button>
 <textarea required rows="3" maxlength="1500" placeholder="Chia sẻ suy nghĩ của bạn…" aria-label="Bình luận"></textarea>
 <button class="submit">Gửi bình luận</button></form><p role="status"></p><div class="thread"></div>`
 const find=s=>area.querySelector(s),form=find('form'),nick=find('input'),body=find('textarea'),note=find('[role=status]'),cancel=find('.cancel'),thread=find('.thread')
 const draft='sn-draft-'+a.id
 try{body.value=sessionStorage.getItem(draft)||''}catch{}
 body.oninput=()=>{try{sessionStorage.setItem(draft,body.value)}catch{}}
 nick.value=readLocal('sn-nick','')
 let parent=0,data=null,pending=false,version=0
 cancel.onclick=()=>{parent=0;cancel.hidden=true;cancel.textContent=''}
 function moods(){
  return `<div class="reaction-row">${reactionList.map((name,i)=>`<button aria-pressed="${i===data.own}" data-mood="${i}"><span>${faces[i]}</span><b>${name}</b> ${data.counts[i]}</button>`).join('')}</div>`
 }
 function drawNext(next){data=next;draw()}
 function draw(){
  const {own,comments,counts}=data,num=comments.filter(x=>x.body).length,total=counts.reduce((x,y)=>x+y,0)
  reaction.innerHTML=(faces[own]||toolIcon('react'))+'<small>'+total+'</small>'
  reaction.setAttribute('aria-pressed',String(own!==-1))
  jump.innerHTML=toolIcon('comments')+'<small>'+num+'</small>'
  find('h2 small').textContent=num
  find('.moods').innerHTML='<h3><span>Cảm xúc</span> · '+total+'</h3>'+moods()
  function row(c){
   return `<div class="entry">${c.body?`<strong translate="no">${esc(c.name)}</strong> <time>${new Date(c.created).toLocaleString(document.documentElement.lang,{dateStyle:'short',timeStyle:'short'})}</time><p translate="no">${esc(c.body)}</p>${!c.parent?`<button data-reply="${c.id}">Trả lời</button>`:''}${c.mine?`<button data-remove="${c.id}">Xóa</button>`:''}`:'<i>Bình luận đã xóa</i>'}${c.parent?'':comments.filter(x=>x.parent===c.id).reverse().map(row).join('')}</div>`
  }
  thread.innerHTML=comments.filter(c=>!c.parent).map(row).join('')||'<p>Hãy là người đầu tiên chia sẻ cảm nhận.</p>'
 }
 async function sync(change){
  if(pending||location.protocol==='file:')return false
  const seq=++version
  if(change)pending=true
  try{
   const url='/api/articles/'+a.id
   const request=async(get=false)=>{
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
    try{
     const res=await fetch(url,{method:get?'GET':'POST',headers:get?{'X-Reader':token}:{'Content-Type':'application/json'},body:get?undefined:JSON.stringify({reader:token,...(change||{action:'read'})}),cache:'no-store',signal:controller.signal})
     if(!res.ok)throw Error(res.status)
     const result=await res.json()
     if(!Array.isArray(result.counts)||!Array.isArray(result.comments))throw Error('format')
     return result
    }finally{clearTimeout(timer)}
   }
   const next=change?await request():await request().catch(()=>request(true))
   if(seq!==version||!area.isConnected)return false
   if(!next.counts)throw Error()
   if(JSON.stringify(next)!==JSON.stringify(data)){drawNext(next)}
   note.textContent=''
   return true
  }catch(e){
   if(seq===version&&area.isConnected){
    const staticHost=['404','405','501','format'].includes(e.message)||e.name==='SyntaxError'
    note.textContent=staticHost?tr('Máy chủ này chỉ phục vụ trang tĩnh. Để bình luận, hãy chạy node local.mjs trong thư mục tạp chí và mở localhost:8127. ','This host has no discussion service. Run node local.mjs and open localhost:8127. '):e.message==='429'?tr('Bạn gửi quá nhanh. Vui lòng đợi một phút.','Please wait a minute.'):tr('Mất kết nối. Nội dung đang nhập vẫn được giữ lại. ','Connection lost. Your draft is still here. ')
    if(e.message!=='429'){
     const retry=document.createElement('button');retry.type='button';retry.textContent=tr('Kết nối lại','Reconnect');retry.onclick=()=>sync();note.append(retry)
    }
   }
   return false
  }
  finally{if(change)pending=false}
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  if(!nick.value.trim()||!body.value.trim()){note.textContent='Vui lòng nhập tên và nội dung.';return}
  if(await sync({action:'post',name:nick.value,text:body.value,parent})){
   setLocal('sn-nick',nick.value);body.value='';body.oninput();cancel.click()
  }
 }
 function choose(el){const i=+el.dataset.mood;return sync({action:'react',value:data.own===i?-1:i})}
 area.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.mood)choose(b)
  if(b.dataset.reply){parent=+b.dataset.reply;cancel.hidden=false;cancel.textContent='↩ '+data.comments.find(c=>c.id===parent).name+' ×';body.focus()}
  if(b.dataset.remove&&confirm(isEN?'Delete your comment?':'Xóa bình luận của bạn?'))sync({action:'delete',id:+b.dataset.remove})
 }
 if(location.protocol==='file:'){
  note.textContent='Mở tạp chí trên máy chủ để cùng bình luận và thả cảm xúc.'
  form.hidden=true
 }else{
  sync();window.socialTimer=setInterval(()=>{if(!document.hidden&&page.isConnected)sync()},10000)
 }
 const scroll=()=>{area.scrollIntoView({behavior:'smooth'});if(!form.hidden)body.focus({preventScroll:true})}
 return {scroll,react(){
  if(!data)return scroll()
  const v=popup('Cảm xúc',moods()+'<p>Chọn lại để bỏ cảm xúc.</p>')
  v.onclick=e=>{const b=e.target.closest('[data-mood]');if(b){choose(b);dialog.close()}}
 }}
}
