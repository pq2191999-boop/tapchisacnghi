const isEN=(new URLSearchParams(location.search).get('lang')||readLocal('language','vi'))==='en'
document.documentElement.lang=isEN?'en':'vi'
const lng=document.querySelector('#lang'),night=document.querySelector('#night')
lng.textContent=isEN?'VI':'EN'
lng.onclick=()=>{const u=new URL(location.href);u.searchParams.set('lang',isEN?'vi':'en');setLocal('language',isEN?'vi':'en');location.assign(u)}
function theme(on){
 document.documentElement.classList.toggle('night',on);night.textContent=on?'☀':'☾';night.setAttribute('aria-pressed',String(on))
}
theme(readLocal('night',false))
night.onclick=()=>{theme(!document.documentElement.classList.contains('night'));setLocal('night',document.documentElement.classList.contains('night'))}
const aliases='Cẩm Tú|Trần Trung|Linh Trang|Thương Hà|Ngọc Hà|Trang Nhung|Kim Tiền|Minh Châu|Vân Khánh|Thùy Dương|Trúc An|Nhật Hạ|Hà Chi|An Nhiên|Hải Yến|Mai Chi|Bảo Trâm|Phương Ly|Hoài Nam|Đan Thanh|Gia Hân'.split('|')
const lookup=t=>window.translation?.[t]||t
for(const a of [...articles].sort((a,b)=>a.id-b.id)){
 if(!a.author){a.author=aliases.shift();a.alias=true}
 if(isEN){
  a.title=lookup(a.title);a.lead=lookup(a.lead)
  for(const p of a.body){if(p.text)p.text=lookup(p.text);if(p.rows)p.rows=p.rows.map(row=>row.map(lookup))}
 }else if(a.id===14)a.lead=a.lead.split(' - ').pop()
}
function credit(a){
 const label=({29:'Dị bản dân gian',30:'Truyền thuyết',33:'Tín ngưỡng địa phương',34:'Dị bản địa phương',35:'Truyền thuyết và khảo cổ',45:'Truyền thuyết'})[a.id]||(a.id>=46?'Trải nghiệm':a.id>=36?'Ghi chép':a.id>=15?'Phong tục và thực hành':a.id>=8?'Tín ngưỡng dân gian':'Lịch và phong tục')
 return `<div class="credits"><strong translate="no" title="${a.alias?'Bút danh':'Tác giả'}">${esc(a.author)}</strong><span>${readTime(a)} ${isEN?'min read':'phút đọc'}</span><em>${label}</em><button hidden data-save="${a.id}"></button><span class="save-hint"></span></div>
 <div class="readActions"><button class="listenToggle" aria-expanded="false"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 17V11a9 9 0 0118 0v6M3 14h4v7H5a2 2 0 01-2-2zm18 0h-4v7h2a2 2 0 002-2z"/></svg>${tr('Nghe bài','Listen')}</button></div><div class="sound" hidden title="${isEN?'AI narration · Microsoft Neural':'Giọng đọc AI · Microsoft Neural'}"><select aria-label="Giọng đọc"><option value="f">Giọng nữ</option><option value="m">Giọng nam</option></select><audio class="audio-track" aria-label="Nghe bài" controls preload="auto"></audio><span role="status"></span></div>`
}
function setupEdition(a){
 const page=main.querySelector('article'),audio=page.querySelector('audio.audio-track'),select=page.querySelector('.sound select')
 select.value=readLocal('voice','f')
 function choose(play){
  const ratio=audio.duration&&!audio.ended?audio.currentTime/audio.duration:0
  const speed=audio.playbackRate
  audio.onloadedmetadata=()=>{
   if(ratio>0&&isFinite(audio.duration))audio.currentTime=ratio*audio.duration
   audio.playbackRate=speed
  }
  audio.nextElementSibling.textContent=''
  audio.src='voice/'+(isEN?'e':'v')+select.value+String(a.id).padStart(2,'0')+'.ogg'
  if(play)audio.play().catch(()=>{})
 }
 audio.onerror=()=>{if(audio.isConnected)audio.nextElementSibling.textContent=isEN?'Audio unavailable. Select a voice to retry.':'Chưa mở được âm thanh. Chọn lại giọng để thử lại.'}
 select.onchange=()=>{setLocal('voice',select.value);choose(!audio.paused)}
 choose(false)
 const toggle=page.querySelector('.listenToggle')
 toggle.onclick=()=>{
  const panel=audio.closest('.sound')
  panel.hidden=!panel.hidden
  toggle.setAttribute('aria-expanded',String(!panel.hidden))
  if(panel.hidden)audio.pause()
  else audio.play().catch(()=>{})
 }
 const next=document.createElement('aside')
 next.className='continue'
 const more=articles.filter(b=>b.id!==a.id&&b.id<46).sort((b,c)=>Number(c.section===a.section)-Number(b.section===a.section)||(b.id-a.id+48)%48-(c.id-a.id+48)%48).slice(0,4)
 next.innerHTML='<h2><img src="assets/sac-nghi.svg" alt="">Đọc tiếp</h2>'+more.map(b=>`<a href="${articlePath(b)}"><img src="${b.section?b.body.find(p=>p.opening)?.src||issuePics[b.id]:imagePath(b,1)}" alt=""><span>${esc(b.title)}</span></a>`).join('')
 readingSide(page,next,a)
}
if(isEN){
 const names=new Set(articles.map(a=>a.author))
 const translate=s=>{
  const k=s.trim()
  if(k.startsWith('Đã chuẩn bị '))return s.replace('Đã chuẩn bị','Prepared')
  if(k.startsWith('Bạn trả lời đúng '))return k.replace(/Bạn trả lời đúng (.*) câu/,'Correct answers · $1')
  if(k.startsWith('Thẻ '))return s.replace(/^Thẻ /,'Card ')
  if(k.startsWith('Chính xác · ')||k.startsWith('Cùng xem lại · '))return (k.startsWith('Chính xác')?'Correct':'Take another look')+' · '+(k.includes('NẾP XƯA')?'Tradition':'Distortion')
  if(k.startsWith('Đã nhận dấu · '))return s.replace('Đã nhận dấu','Stamp collected')
  if(!k||names.has(k))return s
  const val=lookup(k)
  if(val!==k)return s.replace(k,()=>val)
  return s.replace(/Trong bài · (\d+) đề mục/,'Contents · $1 sections').replace(/^Đọc thêm · /,'Related · ').replace(/^Phóng to ảnh /,'Enlarge image ').replace(/^(Nhận dấu|Đã nhận dấu) · /,(_,a)=>lookup(a)+' · ').replace(/^Chính xác! (.*)$/,(_,v)=>'Correct! '+lookup(v))
 }
 function localize(n){
  if(n.nodeType===3){if(!n.parentElement?.closest('script,style,[translate=no],textarea,.sign-line,.entry p,.entry strong')){const v=translate(n.data);if(v!==n.data)n.data=v}return}
  if(n.nodeType!==1||n.matches('script,style,[translate=no]'))return
  for(const key of ['aria-label','title','placeholder','data-label'])if(n.hasAttribute(key)){
    const t=n.getAttribute(key),v=translate(t);if(v!==t)n.setAttribute(key,v)
  }
  n.childNodes.forEach(localize)
 }
 localize(document.body)
 new MutationObserver(events=>events.forEach(e=>e.addedNodes.forEach(localize))).observe(document.body,{childList:true,subtree:true})
}
function calendarBox(){
 return `<details class="lunar"><summary>${isEN?'Lunar calendar reminders':'Nhắc ngày âm lịch'}</summary>
 <p>${isEN?'Choose a lunar day and add the upcoming dates to your calendar. Vietnamese time, reminder one day before.':'Chọn ngày âm để thêm các dịp sắp tới vào lịch cá nhân. Lịch tính theo giờ Việt Nam, nhắc trước một ngày.'}</p>
 <form><label>${isEN?'Day':'Ngày'} <select name="day">${Array.from({length:30},(_,i)=>`<option ${i===14?'selected':''}>${i+1}</option>`).join('')}</select></label>
 <label>${isEN?'Month':'Tháng'} <select name="month"><option value="0">${isEN?'Every month':'Hằng tháng'}</option>${Array.from({length:12},(_,i)=>'<option>'+(i+1)+'</option>').join('')}</select></label>
 <input aria-label="${isEN?'Event':'Tên sự kiện'}" maxlength="40" placeholder="${isEN?'Event name':'Tên sự kiện (tùy chọn)'}">
 <button>${isEN?'Find dates':'Xem ngày'}</button></form><output></output>
 <a href="${articlePath(storyById(1))}">${esc(storyById(1).title)} ↗</a></details>`
}
function lunarDates(day,month,now=new Date()){
 const start=new Date(now.toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh'}))
 const list=[]
 for(let i=1;i<=400;i++){
  const d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i,12)
  const lunar=new LichViet.SolarDate(d).toLunarDate()
  if(lunar.day===day&&(!month||(month===lunar.month&&!lunar.leap_month)))list.push(d)
  if(list.length===(month?1:12))break
 }
 return list
}
main.addEventListener('submit',e=>{
 const form=e.target,box=form.closest('.lunar')
 if(!box)return
 e.preventDefault()
 const day=+form.day.value,month=+form.month.value,dates=lunarDates(day,month)
 const title=form.querySelector('input').value.trim()||(isEN?'Lunar day '+day:day===15?'Ngày rằm':day===1?'Mùng một':'Ngày '+day+' âm lịch')
 const out=box.querySelector('output')
 if(!dates.length){out.textContent=isEN?'No matching day in the next 400 days.':'Không có ngày tương ứng trong 400 ngày tới.';return}
 out.innerHTML='<p>'+dates.map(d=>d.toLocaleDateString(isEN?'en-GB':'vi-VN')).join(' · ')+'</p><button type="button">'+(isEN?'Download calendar (.ics)':'Tải lịch (.ics)')+'</button>'
 out.querySelector('button').onclick=()=>{
  const events=dates.map(d=>{
   const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('')
   return ['BEGIN:VEVENT','UID:'+date+'-'+Date.now()+'@sacnghi','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+date+'T010000Z','DURATION:PT30M','SUMMARY:'+title.replace(/[\\;,]/g,'\\$&'),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Sac Nghi','END:VALARM','END:VEVENT'].join('\r\n')
  })
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sac Nghi//VN//VI',...events,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}))
  link.download='Sac-Nghi.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
})
