window.translation['Vòng năm Sắc Nghi']='The Sắc Nghi year'
const monthsVI='Giêng Hai Ba Tư Năm Sáu Bảy Tám Chín Mười 11 Chạp'.split(' ')
const cycle=[
 ['Mở cửa đón xuân','Welcoming spring',5,27,2],
 ['Từ sân đình đến hội làng','Village festivals',9,34,31],
 ['Thanh minh và Giỗ Tổ','Thanh Minh and the Hùng Kings',3,10,19],
 ['Nước và mùa màng','Water and the harvest',11,31,1],
 ['Đoan Ngọ và nhịp mùa hè','The midyear festival',4,32,1],
 ['Đọc những dấu hiệu của đất trời','Reading the seasons',1,11,12],
 ['Một mùa tưởng nhớ','In remembrance',20,21,42],
 ['Nếp nhà trong đêm rằm','Traditions under a full moon',2,41,27],
 ['Từ làng nghề đến gian thờ','From craft villages to the altar',36,38,39],
 ['Chuyện kể quanh đình làng','Stories of village guardians',34,33,9],
 ['Sửa soạn gian thờ','Preparing the family altar',22,23,24],
 ['Bao sái, tạ mộ và đón Tết','Cleaning the altar and tending graves',6,19,7]
]
function lunarNow(){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date())
 const now=Object.fromEntries(parts.map(p=>[p.type,+p.value]))
 return new LichViet.SolarDate(new Date(now.year,now.month-1,now.day,12)).toLunarDate()
}
function monthName(n){return isEN?'Month '+n:'Tháng '+monthsVI[n-1]}
const festivals=[
 [[1,'Tết Nguyên đán','Lunar New Year'],[15,'Tết Nguyên tiêu','First full moon festival']],
 [[1,'Mùng một tháng Hai','Second lunar month begins'],[15,'Rằm tháng Hai','Second full moon']],
 [[3,'Tết Hàn thực','Cold Food Festival'],[10,'Giỗ Tổ Hùng Vương','Hùng Kings Commemoration'],[15,'Rằm tháng Ba','Third full moon']],
 [[8,'Lễ hội chùa Dâu','Dâu Pagoda festival'],[15,'Rằm tháng Tư','Fourth full moon']],
 [[5,'Tết Đoan Ngọ','Đoan Ngọ Festival'],[15,'Rằm tháng Năm','Fifth full moon']],
 [[1,'Mùng một tháng Sáu','Sixth lunar month begins'],[15,'Rằm tháng Sáu','Sixth full moon']],
 [[7,'Thất tịch','Seventh Night Festival'],[15,'Vu lan · Rằm tháng Bảy','Vu Lan Festival']],
 [[15,'Tết Trung thu','Mid-Autumn Festival'],[22,'Ngày giỗ Lê Thái Tổ','Anniversary of Lê Thái Tổ']],
 [[9,'Tết Trùng cửu','Double Ninth Festival'],[15,'Rằm tháng Chín','Ninth full moon']],
 [[10,'Tết Trùng thập','Double Tenth Festival'],[15,'Rằm tháng Mười','Tenth full moon']],
 [[1,'Mùng một tháng 11','Eleventh lunar month begins'],[15,'Rằm tháng 11','Eleventh full moon']],
 [[1,'Đầu tháng Chạp','Last lunar month begins'],[15,'Rằm tháng Chạp','Last full moon'],[23,'Tết ông Công ông Táo','Kitchen Gods Festival']]
]
const actions=[
 [44,'Thử bày mâm ngũ quả ba miền','Arrange a regional fruit tray','Nhà mình thường bày những quả gì?','Which fruits does your family offer?'],
 [34,'Nghe chuyện đình So','Listen to the story of So village','Bạn nhớ nhất điều gì ở hội làng?','What do you remember about village festivals?'],
 [19,'Tìm hiểu tục tạ mộ','Explore graveside remembrance','Ai thường kể bạn nghe về tổ tiên?','Who tells you about your ancestors?'],
 [31,'Nghe câu chuyện rước nước','Hear about the water procession','Nơi bạn sống có lễ hội nào gắn với nước?','Is there a water festival where you live?'],
 [4,'Khám phá phong tục Đoan Ngọ','Explore Đoan Ngọ customs','Sáng Đoan Ngọ, nhà mình ăn món gì?','What does your family eat on Đoan Ngọ?'],
 [1,'Đọc mùa qua 24 tiết khí','Read the seasons','Dấu hiệu nào báo mùa mưa ở quê bạn?','What marks the rainy season in your hometown?'],
 [21,'Tìm hiểu cách giảm vàng mã','Explore alternatives to paper offerings','Bạn muốn lưu lại kỷ niệm nào về ông bà?','Which memory of your grandparents would you keep?'],
 [41,'Khám phá nếp nhà hôm nay','Explore family life today','Bạn từng tự làm đèn Trung thu thế nào?','How did you make a festival lantern?'],
 [36,'Vào xưởng tạc tượng Sơn Đồng','Visit the carving workshop','Gia đình bạn còn giữ món đồ thủ công nào?','What handmade heirloom does your family keep?'],
 [33,'Nghe chuyện đình Bình Kính','Listen to the story of Bình Kính','Bạn từng nghe chuyện gì về ngôi đình quê mình?','What story do you know about the local communal house?'],
 [22,'Thử sắp ban thờ nhà phố','Try arranging a home altar','Nhà bạn thường chuẩn bị gì trước tháng Chạp?','What do you prepare before the last lunar month?'],
 [48,'Lập danh sách chuẩn bị đồ lễ','Make an offering checklist','Việc gì cả nhà cùng làm trước Tết?','What do you do together before Tết?']
]
let calendarCache
function comingDates(){
 const d=new Date(new Date().toLocaleString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).slice(0,10)+'T12:00:00Z')
 const key=d.toISOString().slice(0,10)
 if(calendarCache?.key===key)return calendarCache.dates
 const dates=[],seen=new Set()
 for(let offset=0;offset<=400;offset++){
  const date=new Date(d.getTime()+offset*86400000)
  const l=new LichViet.SolarDate(new Date(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),12)).toLunarDate()
  if(l.leap_month)continue
  const event=festivals[l.month-1].find(e=>e[0]===l.day)
  const id=l.day+'-'+l.month
  if(!event||seen.has(id))continue
  seen.add(id)
  dates.push({id,month:l.month,day:l.day,year:l.year,label:event[isEN?2:1],offset,iso:date.toISOString().slice(0,10),date:date.toLocaleDateString(isEN?'en-GB':'vi-VN',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'})})
 }
 calendarCache={key,dates}
 return dates
}
const countdown=e=>e.offset===0?tr('Hôm nay','Today'):e.offset===1?tr('Ngày mai','Tomorrow'):tr('Còn '+e.offset+' ngày',e.offset+' days left')
function seasonTool(n,selected){
 const all=comingDates(),first=all[0],dates=all.filter(e=>e.month===n)
 const event=dates.find(e=>e.id===selected)||dates[0]
 const [id,v,e,hint,enHint]=actions[n-1],a=storyById(id)
 const href=[31,33,34].includes(id)?'#/nghe/'+a.slug:articlePath(a)+([22,36,44,48].includes(id)?'/trai-nghiem':'')
 const saved=readLocal('seasonNote'+n,'')
 return `<div class="seasonTools">
 <div class="eventTabs">${dates.map(m=>`<button data-occasion="${m.id}" aria-pressed="${event===m}">${m.day}/${n} · ${m.label}</button>`).join('')}</div>
 <div class="occasion"><div><strong>${event.label}</strong><div>${event.day}/${n}/${event.year} ${tr('âm lịch','lunar')} · ${event.date} ${tr('dương lịch','solar')}</div></div>
 <div><b>${countdown(event)}</b><button data-export-date="${event.id}">＋ ${tr('Thêm vào lịch','Add to calendar')}</button></div></div>
 <output class="calNote"></output>
 <div class="seasonLinks"><a href="${href}">${tr(v,e)} →</a>
 <details><summary>${tr('Sổ nếp nhà','Family journal')}${saved?' ✓':''}</summary>
 <label>${tr(hint,enHint)}<textarea maxlength="1200" rows="3" data-memory="${n}">${esc(saved)}</textarea></label>
 <button data-save-memory>${tr('Lưu trên máy','Save on device')}</button> <button data-book>${tr('Tải sổ 12 tháng','Export journal')}</button><output></output></details></div>
 ${event!==first?`<button class="nextDate" data-next-date="${first.month}">${tr('Gần nhất','Up next')} · ${first.label} · ${first.date} →</button>`:''}
 </div>`
}
function saveSeasonFile(name,type,content){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([content],{type}));link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),20000)
}
function monthReads(n){
 const [v,e,...ids]=cycle[n-1]
 return seasonTool(n)+`<details class="moreSeason"><summary>${tr(v,e)} · 3 ${tr('bài đọc','stories')}</summary>${ids.map(id=>{
 const a=storyById(id)
 return `<a href="${articlePath(a)}"><img src="${a.section?a.body.find(p=>p.opening).src:imagePath(a,1)}" alt="" loading="lazy"><span>${esc(a.title)}</span><b>→</b></a>`
 }).join('')}${n===3?'<small>'+tr('Thanh minh theo tiết khí, không có ngày âm cố định.','Thanh Minh follows the solar calendar and has no fixed lunar date.')+'</small>':''}</details>`
}
main.addEventListener('click',e=>{
 const b=e.target.closest('.seasonTools button')
 if(!b)return
 const panel=b.closest('.seasonTools'),d=b.dataset
 if(d.occasion){
  const n=+d.occasion.split('-')[1]
  panel.outerHTML=seasonTool(n,d.occasion)
 }else if(d.nextDate){
  main.querySelector('[data-month="'+d.nextDate+'"]').click()
 }else if(d.exportDate){
  const m=comingDates().find(v=>v.id===d.exportDate)
  if(!m)return
  const key=m.iso.replaceAll('-','')
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sac Nghi//Calendar//VI','BEGIN:VEVENT','UID:'+key+'@sacnghi','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+key,'SUMMARY:'+m.label,'DESCRIPTION:'+m.day+'/'+m.month+' · '+tr('Âm lịch Việt Nam','Vietnamese lunar calendar')]
  if(m.offset>0)lines.push('BEGIN:VALARM','TRIGGER:-PT16H','ACTION:DISPLAY','DESCRIPTION:'+m.label,'END:VALARM')
  lines.push('END:VEVENT','END:VCALENDAR','')
  saveSeasonFile('Sac-Nghi-'+key+'.ics','text/calendar;charset=utf-8',lines.join('\r\n'))
  panel.querySelector('.calNote').textContent=tr('Mở tệp .ics vừa tải để thêm vào ứng dụng lịch.','Open the downloaded .ics file in your calendar.')
 }else{
  const input=panel.querySelector('textarea'),n=+input.dataset.memory
  const ok=setLocal('seasonNote'+n,input.value.trim())
  const status=panel.querySelector('details output')
  status.textContent=ok?tr('Đã lưu riêng trên trình duyệt này.','Saved in this browser.'):tr('Chưa lưu được. Hãy tải sổ.','Storage unavailable. Export the journal.')
  panel.querySelector('summary').textContent=tr('Sổ nếp nhà','Family journal')+(ok&&input.value.trim()?' ✓':'')
  if('book'in d)saveSeasonFile('Sac-Nghi.txt','text/plain;charset=utf-8','\ufeff'+tr('SỔ NẾP NHÀ · SẮC NGHI','FAMILY JOURNAL · SẮC NGHI')+'\n\n'+actions.map((item,i)=>monthName(i+1)+' — '+item[isEN?4:3]+'\n'+readLocal('seasonNote'+(i+1),'')).join('\n\n'))
 }
})
function yearWheel(){
 const d=lunarNow(),n=comingDates()[0].month
 return `<section id="vong-nam" class="yearWheel" translate="no"><div class="yearArt">
 <div class="dial" style="--angle:${(1-n)*30}deg" role="group" aria-label="${tr('Chọn tháng âm lịch','Choose a lunar month')}">
 <div class="bronze"></div>${monthsVI.map((m,i)=>`<button data-month="${i+1}" style="--i:${i}" aria-label="${monthName(i+1)}" aria-pressed="${n===i+1}"><span>${isEN?i+1:m}</span></button>`).join('')}
 <div class="yearCore"><small>${tr('Âm lịch','Lunar calendar')}</small><strong>${monthName(n)}</strong><button data-now>${tr('Hôm nay','Today')} · ${d.day}/${n}${d.leap_month?tr(' nhuận',' leap'):''}</button></div></div></div>
 <div class="yearInfo"><div class="yearHeading"><h2>${tr('Vòng năm Sắc Nghi','The Sắc Nghi year')}</h2><div><button aria-label="${tr('Tháng trước','Previous month')}" data-rotate="-1">‹</button><button aria-label="${tr('Tháng sau','Next month')}" data-rotate="1">›</button></div></div><p class="dialHelp">${tr('Chọn tháng để xem ngày lễ và lưu lời nhắc.','Choose a month to find festivals and set reminders.')}</p><div class="yearReads" aria-live="polite">${monthReads(n)}</div></div></section>`
}
main.addEventListener('click',e=>{
 const btn=e.target.closest('[data-month],[data-rotate],[data-now]');if(!btn)return
 const zone=btn.closest('.yearWheel'),ring=zone.querySelector('.dial'),old=+ring.querySelector('[aria-pressed=true]').dataset.month
 const n=btn.hasAttribute('data-now')?lunarNow().month:+btn.dataset.month||((old-1+Number(btn.dataset.rotate)+12)%12)+1
 const diff=(n-old+18)%12-6
 ring.style.setProperty('--angle',parseInt(ring.style.getPropertyValue('--angle'))-diff*30+'deg')
 ring.querySelectorAll('[data-month]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.month===n))
 ring.querySelector('strong').textContent=monthName(n);zone.querySelector('.yearReads').innerHTML=monthReads(n)
})
const craftSteps=[
 [39,'Tạo dáng từ gỗ','Shaping the wood','Búa và đục lấy đi từng phần gỗ. Hãy nhìn những mảng gỗ còn thô bên cạnh đường nét đã thành hình.','Mallet and chisel remove wood little by little. Notice the rough areas alongside the carved forms.','VOV'],
 [33,'Chăm chút từng nét','Working the details','Ở khoảng cách rất gần, người thợ chỉnh từng đường nét tạo nên vẻ mặt và dáng tay của pho tượng.','At close range the artisan refines the facial features and gesture of the hands.','VietnamPlus'],
 [48,'Thếp vàng','Laying gold leaf','Trên nền đã sơn, người thợ đặt từng lá vàng mỏng. Những nếp áo và đường cong đòi hỏi thao tác nhẹ tay.','The craftsperson lays thin sheets of gold over the prepared surface, carefully following folds and curves.','Trần Việt / TTXVN'],
 [57,'Trong xưởng hoàn thiện','In the finishing workshop','Đứng lùi lại một chút để nhìn toàn thể. Ánh sáng trên bề mặt thếp vàng làm hiện rõ những khối nổi và phần lõm của nếp áo.','Step back to see the whole form. Light on gilded surfaces brings out the folds of the robes.','Báo Điện tử']
]
function craftStory(){
 return `<div class="woodStory" translate="no"><div class="woodStage"><div class="woodFrame">${craftSteps.map(([i,v,e],j)=>`<img src="anh/7-${i}.webp" alt="${tr(v,e)}" class="${j?'':'active'}" loading="lazy">`).join('')}</div><div class="frameNav">${craftSteps.map((s,i)=>`<button data-frame="${i}" aria-pressed="${!i}">0${i+1}</button>`).join('')}</div><small></small></div><div class="steps">${craftSteps.map(([i,v,e,a,b],j)=>`<section data-step="${j}"><small>0${j+1} / 04</small><h3>${tr(v,e)}</h3><p>${tr(a,b)}</p></section>`).join('')}</div></div>`
}
function studioLink(id){
 const wood=id===36
 return `<details class="studioBox" id="${wood?'tho':'ban-tho'}"><summary><span><small>${tr('Trải nghiệm','Interactive')}</small><b>${wood?tr('Theo tay người thợ','In the artisan’s hands'):tr('Sắp ban thờ nhà phố','Arrange a home altar')}</b></span><span class="studioPlus">+</span></summary>
 <p class="studioNote">${wood?tr('Cuộn qua bốn ảnh tư liệu ở Sơn Đồng. Các ảnh ghi lại nhiều pho tượng khác nhau.','Scroll through four photographs of different sculptures in Sơn Đồng.'):tr('Gợi ý tham khảo. Cách bài trí tùy không gian và nếp nhà, không chấm đúng sai.','For inspiration only. Arrangements vary by family and space. There is no score.')}</p>
 ${wood?craftStory():altarRoom()}
 <div class="studioRelated">${(wood?[36]:[22,23,24]).filter(i=>!location.hash.startsWith(articlePath(storyById(i)))).map(i=>`<a href="${articlePath(storyById(i))}">${esc(storyById(i).title)} →</a>`).join('')}</div></details>`
}
function frameAt(story,i){
 if(!story||story.dataset.active===String(i))return
 story.dataset.active=i
 story.querySelectorAll('[data-step]').forEach((step,j)=>step.dataset.current=String(j===i))
 story.querySelectorAll('.woodFrame img').forEach((img,j)=>img.classList.toggle('active',i===j))
 story.querySelectorAll('[data-frame]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const src=storyById(36).body.find(p=>p.src==='anh/7-'+craftSteps[i][0]+'.webp').text
 story.querySelector('.woodStage small').textContent=tr('Ảnh · ','Photo · ')+(i===3?src.split(/Nguồn:|Source:/i).pop():craftSteps[i][5])
}
function followCraft(){
 const story=main.querySelector('.studioBox[open] .woodStory')
 if(!story)return
 const center=innerWidth<=700?innerHeight*.74:innerHeight*.53
 let best=Infinity,index=0
 story.querySelectorAll('[data-step]').forEach((s,i)=>{const r=s.getBoundingClientRect(),delta=Math.abs(r.top+r.height/2-center);if(delta<best){best=delta;index=i}})
 frameAt(story,index)
}
window.addEventListener('scroll',followCraft,{passive:true})
main.addEventListener('toggle',e=>{if(e.target.matches('.studioBox[open]'))followCraft()},true)
main.addEventListener('click',e=>{
 const b=e.target.closest('[data-frame]');if(!b)return
 const story=b.closest('.woodStory'),r=story.querySelector('[data-step="'+b.dataset.frame+'"]').getBoundingClientRect()
 scrollBy({top:r.top+r.height/2-innerHeight*(innerWidth<=700?.74:.53),behavior:'instant'});frameAt(story,+b.dataset.frame)
})
function altarItems(){
 const lamp=`<path fill="#aa692d" d="M20 94q0-5 18-8l7-17-9-7h28l-9 7 7 17q18 3 18 8z"/><path fill="#603019" d="M22 95h56v4H22zM29 59h42v5H29z"/><path d="M34 58Q17 39 38 21l-2-15h28l-2 15q21 18 4 37Z" fill="#fbe3b8" stroke="#91562c" stroke-width="2"/><path d="M49 55q-14-7 1-30-2 12 7 15 6 11-8 15" fill="#d44714"/><ellipse cx="50" cy="49" rx="4" ry="7" fill="#fff7ae"/><path d="M31 88h38M43 72h14" stroke="#ffd885" stroke-width="3"/>`
 return [
 [tr('Bát hương','Incense bowl'),tr('Nơi cắm hương khi tưởng nhớ tổ tiên. Khi lựa chọn, hãy cân nhắc độ vững và khoảng thoáng phía trên.','Holds incense in remembrance of ancestors. A stable base and clear space above are important.'),`<path stroke="#a74721" stroke-width="2" d="M49 60V7m-5 53L35 13m20 47 9-46"/><path d="M10 46h80l-6 43q-32 14-68 0Z" fill="#fff4d5" stroke="#344d69" stroke-width="2"/><g fill="none" stroke="#254e76" stroke-width="3"><ellipse cx="50" cy="46" rx="41" ry="6" fill="#b59d7c"/><path d="M12 53q36 9 76 0M17 84q30 8 66 0M18 90q31 9 64 0M23 73q14-26 27 6 16-32 27-6M30 74l20 5 20-5"/><circle cx="50" cy="68" r="6"/></g>`,50,53],
 [tr('Đèn trái','Left lamp'),tr('Ánh đèn gợi sự ấm áp và lòng tưởng nhớ. Có thể thử đặt hai đèn ở hai phía để tạo thế cân bằng.','Light suggests warmth and remembrance. Try a lamp on either side for balance.'),lamp,21,50],
 [tr('Đèn phải','Right lamp'),tr('Đèn tạo điểm sáng cho gian thờ. Trong nhà phố, đèn điện là một lựa chọn để hạn chế lửa trần.','The lamp brings light to the altar. Electric lamps are an option for avoiding open flames.'),lamp,79,50],
 [tr('Mâm bồng','Offering stand'),tr('Đĩa có chân dùng bày hoa quả hoặc lễ vật. Có thể đặt gần mép trong tầm tay để thuận tiện thay lễ.','A raised plate for fruit and offerings. Keep it within easy reach for replacing fruit.'),`<path fill="#b47839" stroke="#80441d" d="M38 58h24q-12 28 14 32v5H24v-5q26-4 14-32"/><ellipse cx="50" cy="53" rx="48" ry="10" fill="#fce7b0"/><circle fill="#b34424" cx="24" cy="39" r="15"/><circle fill="#e5911c" cx="74" cy="36" r="17"/><circle fill="#9d9c36" cx="49" cy="27" r="22"/><path fill="#425f32" d="M49 12Q33 17 24 2q19-4 25 10 8-16 22-9l-22 9"/><path fill="#976124" d="M2 53q48 12 96 0-8 21-48 18T2 53"/>`,38,63],
 [tr('Lọ hoa','Flower vase'),tr('Hoa tươi mang sắc màu theo mùa. Thử chọn một vị trí không che khuất các vật phía sau.','Fresh flowers add seasonal colour. Try a position that leaves objects behind them visible.'),`<path d="M50 65Q54 24 20 18M50 57 64 8M47 53 78 23" fill="none" stroke="#2d5736" stroke-width="3"/><path fill="#527b39" d="M50 52Q32 26 14 36q5 14 36 16 26-3 34-16-19-7-34 16"/>${[[20,17],[63,9],[80,22]].map(([x,y])=>`<path transform="translate(${x} ${y})" fill="#b94844" stroke="#f5a17b" d="M0 9Q-17 6-12-8L-5-3 0-13 5-3 13-8Q14 6 0 9"/>`).join('')}<path fill="#f8e7bb" stroke="#264c69" stroke-width="3" d="M37 45h26q-7 9 4 21t-4 29H37Q22 78 33 66t4-21M33 67h34M32 84h36"/>`,65,57],
 [tr('Chén nước','Water cups'),tr('Đặt nơi dễ thay nước, chừa lối để nhấc cả khay.','Leave enough room to lift the tray and change the water.'),'<path fill="#653517" d="M4 79Q50 86 96 79L90 91H10Z"/>'+[7,38,69].map(x=>`<g transform="translate(${x} 0)"><path fill="#fdf6dd" stroke="#315878" stroke-width="2" d="M0 50H24L20 75H4Z"/><ellipse cx="12" cy="50" rx="12" ry="4" fill="#bdced0" stroke="#315878"/><path stroke="#315878" fill="none" stroke-width="2" d="M2 57Q12 70 22 57"/></g>`).join(''),53,64],
 [tr('Ống hương','Incense holder'),tr('Để hương chưa dùng ở chỗ khô, xa nguồn nhiệt.','Store unused incense away from heat.'),'<path stroke="#9b5421" stroke-width="3" d="M40 10L50 73M51 5V75M60 12L55 80M45 4L51 80"/><path d="M32 42Q50 47 68 42L64 94Q50 101 36 94Z" fill="#eee2c3" stroke="#305272" stroke-width="2"/><path stroke="#305272" stroke-width="3" fill="none" d="M33 48Q50 52 67 48M36 88Q50 92 64 88M40 69Q54 45 58 72T40 69"/>',34,49],
 [tr('Đĩa trầu','Betel plate'),tr('Trầu cau gợi lời thăm hỏi và sự gắn bó. Có thể dùng khi gia đình giữ tục này.','Betel and areca recall hospitality. Include them if customary in your home.'),'<ellipse cx="50" cy="84" rx="45" ry="13" fill="#e6dac4" stroke="#315878" stroke-width="3"/><path d="M17 83Q9 42 40 53Q65 22 80 75L42 87Z" fill="#48672f"/><path d="M22 81L67 55" stroke="#d2cc75" stroke-width="2"/><circle cx="68" cy="72" r="13" fill="#a6ad4a"/><circle cx="48" cy="75" r="11" fill="#829137"/>',70,64]
 ]
}
function altarRoom(){
 const items=altarItems()
 return `<div class="altarGame" translate="no"><div class="roomTask"><label>${tr('Không gian thực hành','Practice setting')} <select data-room><option>${tr('Tự do','Free arrangement')}</option><option>${tr('Căn hộ nhỏ · 4 món','Apartment · 4 pieces')}</option><option>${tr('Ngày giỗ · 6 món','Anniversary · 6 pieces')}</option></select></label><p data-brief></p></div><div class="altarScene"><svg viewBox="0 0 640 380" aria-hidden="true">
 <defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#efd4a1"/><stop offset="1" stop-color="#b57342"/></linearGradient><linearGradient id="desk" x2="0" y2="1"><stop stop-color="#a8552b"/><stop offset="1" stop-color="#582516"/></linearGradient><pattern id="slats" width="11" height="10" patternUnits="userSpaceOnUse"><rect width="11" height="10" fill="#632f1d"/><rect width="7" height="10" fill="#925332"/></pattern></defs>
 <rect width="640" height="380" fill="url(#wall)"/><path fill="#bb7949" d="M0 322H640V380H0Z"/><path d="M0 340H640M0 369H640M38 322 0 374M151 322l-30 58M320 322v58M489 322l30 58M602 322l38 52" stroke="#8a4d2d" fill="none"/>
 <path d="M0 0H107V323H0ZM533 0H640V323H533Z" fill="url(#slats)"/>
 <path d="M131 0V300H509V0M139 0V292H501V0" fill="none" stroke="#b6763f" stroke-width="3"/>
 <rect x="240" y="10" width="160" height="115" rx="3" fill="#70351c"/><rect x="248" y="18" width="144" height="99" fill="#f2d59c" stroke="#d79c51"/>
 <g transform="translate(320 68)" stroke="#92412b" stroke-width="2" fill="none"><circle r="40"/><circle r="36"/>${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 0Q-12-15 0-32Q12-15 0 0"/>`).join('')}<circle r="8" fill="#a34727"/></g>
 <path fill="url(#desk)" d="M63 252H577V278H554V354H522V287H118V354H86V278H63Z"/>
 <path fill="#7c3a1d" d="M90 270H550L485 308H155Z"/><rect x="136" y="269" width="368" height="27" rx="6" stroke="#cc8641" fill="none" stroke-width="2"/>
 <path d="M53 250 100 175H540L587 250Z" fill="#b16a39" stroke="#6c301d" stroke-width="4"/><path d="M70 243 106 182H534L570 243Z" stroke="#e0a55e" fill="none"/><path d="M54 253H586" stroke="#d9a050" stroke-width="5"/>
 </svg></div><div class="objects">${items.map(([name,,shape],i)=>`<button data-piece="${i}" aria-pressed="false"><svg viewBox="0 0 100 100" aria-hidden="true">${shape}</svg>${name}</button>`).join('')}</div>
 <div class="roomActions" data-arrows>${['←','↑','↓','→'].map((s,i)=>'<button data-nudge="'+i+'">'+s+'</button>').join('')}<button data-check>${tr('Xem bố cục','Review layout')}</button></div><p data-review role="status"></p><div class="roomActions"><button data-demo>${tr('Xem gợi ý','Example')}</button><button data-take disabled>${tr('Cất món','Remove')}</button><button data-empty>${tr('Làm lại','Reset')}</button></div>
 <div aria-live="polite" class="objectNote">${tr('Kéo hoặc chạm một món để đặt lên ban thờ. Chạm lại để đọc ý nghĩa, dùng phím mũi tên để dịch chuyển.','Drag or tap an object to place it. Select it for details and use arrow keys to move it.')}</div></div>`
}
function roomSelect(box,i){
 box.querySelector("[data-review]").textContent=""
 box.dataset.selected=i
 box.querySelectorAll('[data-piece]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.piece===i)))
 const a=altarItems()[i]
 box.querySelector('[data-take]').disabled=!a
 box.querySelector('.objectNote').innerHTML=a?'<strong>'+a[0]+'</strong> · '+a[1]:tr('Chọn đồ thờ để bắt đầu.','Choose an object to start.')
}
function placePiece(box,i,x,y){
 const scene=box.querySelector('.altarScene'),a=altarItems()[i]
 let b=scene.querySelector('[data-piece="'+i+'"]')
 if(!b){
  b=box.querySelector('[data-piece="'+i+'"]').cloneNode(true)
  b.lastChild.remove();b.setAttribute('aria-label',a[0]);scene.append(b)
 }
 y=Math.max(48,Math.min(64,y??parseFloat(b.style.top||a[4])))
 const edge=21-(y-48)*.43
 x=Math.max(edge,Math.min(100-edge,x??parseFloat(b.style.left||a[3])))
 b.style.cssText='left:'+x+'%;top:'+y+'%;z-index:'+Math.round(y*10)
 roomSelect(box,i)
 return b
}
let dragPiece=null
main.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-piece]');if(!b||e.button!==0||dragPiece)return
 const box=b.closest('.altarGame')
 dragPiece={id:e.pointerId,box,i:+b.dataset.piece,x:e.clientX,y:e.clientY,b}
 b.setPointerCapture(e.pointerId)
})
main.addEventListener('pointermove',e=>{
 const s=dragPiece;if(!s||s.id!==e.pointerId)return
 if(!s.ghost&&Math.hypot(e.clientX-s.x,e.clientY-s.y)<5)return
 if(!s.ghost){s.ghost=s.b.querySelector('svg').cloneNode(true);s.ghost.classList.add('pieceDrag');document.body.append(s.ghost)}
 s.ghost.style.left=e.clientX+'px';s.ghost.style.top=e.clientY+'px'
})
function endPiece(e){
 const s=dragPiece;if(!s||s.id!==e.pointerId)return
 dragPiece=null;s.ghost?.remove()
 if(e.type!=='pointerup')return
 if(!s.ghost){placePiece(s.box,s.i);return}
 const r=s.box.querySelector('.altarScene').getBoundingClientRect()
 if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)placePiece(s.box,s.i,100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height+9)
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])main.addEventListener(ev,endPiece)
main.addEventListener('keydown',e=>{
 const b=e.target.closest('[data-piece]');if(!b||!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const box=b.closest('.altarGame'),p=placePiece(box,+b.dataset.piece)
 placePiece(box,+b.dataset.piece,parseFloat(p.style.left)+({ArrowRight:2,ArrowLeft:-2}[e.key]||0),parseFloat(p.style.top)+({ArrowUp:-2,ArrowDown:2}[e.key]||0)).focus()
})
main.addEventListener('click',e=>{
 const b=e.target.closest('button'),box=b?.closest('.altarGame');if(!box)return
 if(b.hasAttribute('data-piece')&&e.detail===0)placePiece(box,+b.dataset.piece)
 if(b.hasAttribute('data-demo')){
 box.querySelectorAll('.altarScene button').forEach(x=>x.remove())
 const mode=box.querySelector('[data-room]').selectedIndex
 const list=mode===1?[[0,50,50],[3,32,62],[4,71,50],[5,54,64]]:[[0,50,50],[1,23,50],[2,77,50],[3,33,63],[4,63,51],[5,54,64]]
 list.forEach(a=>placePiece(box,...a));roomSelect(box,0)
 }
 if(b.dataset.nudge){
 const i=+box.dataset.selected,p=box.querySelector('.altarScene [aria-pressed=true]')
 if(p){const [x,y]=[[-2,0],[0,-2],[0,2],[2,0]][+b.dataset.nudge];placePiece(box,i,parseFloat(p.style.left)+x,parseFloat(p.style.top)+y)}
 else box.querySelector('[data-review]').textContent=tr('Chọn món cần di chuyển trước.','Select a piece first.')
 }
 if(b.hasAttribute('data-check')){
 const pts=[...box.querySelectorAll('.altarScene button')].map(p=>[parseFloat(p.style.left),parseFloat(p.style.top),+p.dataset.piece])
 const overlap=pts.some(([x,y],i)=>pts.slice(i+1).some(([a,b])=>Math.hypot(x-a,(y-b)*.6)<8))
 const mode=box.querySelector('[data-room]').selectedIndex
 const need=[0,4,6][mode]
 const cups=pts.find(a=>a[2]===5)
 box.querySelector('[data-review]').textContent=(!pts.length?tr('Chọn đồ vật để bắt đầu.','Choose your objects.'):overlap?tr('Hai chân đế đang sát nhau. Thử tách ra để dễ nhấc từng món.','Two bases are close. Move them apart for easier access.'):need&&pts.length!==need?tr('Thử bố trí đúng số món trong đề bài.','Try the requested number of objects.'):mode&&(!cups||cups[1]<60)?tr('Đặt chén nước ở hàng trước để tiện thay nước.','Place water cups at the front for easy access.'):tr('Các chân đế đã tách nhau. Khi làm thật, kiểm tra độ vững và khoảng cách với vật dễ cháy.','The bases are apart. In real life check stability and fire safety.'))
 }
 if(b.hasAttribute('data-empty')){box.querySelectorAll('.altarScene button').forEach(x=>x.remove());roomSelect(box,-1)}
 if(b.hasAttribute('data-take')){box.querySelector('.altarScene [aria-pressed=true]')?.remove();roomSelect(box,-1)}
})
let wheelObserver
function initWheel(){
 wheelObserver?.disconnect()
 const dial=main.querySelector('.dial')
 if(!dial||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const angle=dial.style.getPropertyValue('--angle')
 dial.style.setProperty('--angle',parseInt(angle)+60+'deg')
 function arrive(){
  if(!dial.classList.contains('waiting'))return
  dial.classList.remove('waiting')
  dial.style.setProperty('--angle',angle)
  wheelObserver.disconnect()
 }
 dial.classList.add('waiting')
 dial.addEventListener('click',arrive,{capture:true,once:true})
 wheelObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))arrive()},{threshold:.22})
 wheelObserver.observe(dial)
}

main.addEventListener('change',e=>{
 if(!e.target.matches('[data-room]'))return
 const box=e.target.closest('.altarGame'),mode=e.target.selectedIndex
 box.querySelector('[data-empty]').click()
 box.querySelector('[data-brief]').textContent=[ '',tr('Chọn 4 món, có chén nước ở hàng trước. Giữ khoảng trống giữa các chân đế.','Use 4 items, cups in front. Keep the bases apart.'),tr('Chọn 6 món có chén nước phía trước. Tự sắp để có thể nhấc từng món mà không vướng.','Use 6 items, cups in front. Leave room to lift each piece.')][mode]
 box.querySelector('[data-demo]').hidden=mode===2
})
