function featureStory(a){
 return `<a class="leadPick" href="${articlePath(a)}">${magCover(a)}<div><small>${tr('Bài nổi bật','Featured story')}</small><h2>${esc(a.title)}</h2><p>${esc(a.lead)}</p><span translate="no">${esc(a.author)} · ${readTime(a)} ${tr('phút đọc','min read')}</span></div></a>`
}
function picks(){
 return `<section class="selected"><header class="lineTitle"><h2>${tr('Bài chọn lọc','Editor’s picks')}</h2></header><div class="pickGrid">${[1,8,36,15,25,43].map((id,i)=>{
 const a=storyById(id),category=sections.find(s=>s.slug===a.section)
 return `<a class="pick ${i>2?'brief':''}" href="${articlePath(a)}">${magCover(a)}<div><small>${esc(category.title)}</small><h3>${esc(a.title)}</h3></div></a>`
 }).join('')}</div></section>`
}
const hubURL='#/chuyen-muc/trai-nghiem'
const activities=[
 ['mam',44,'Bày mâm ngũ quả','Five-fruit tray','Chọn quả theo ba miền','Explore three regions'],
 ['ban',22,'Sắp ban thờ nhà phố','Arrange a home altar','Kéo thả và tìm hiểu đồ thờ','Explore ritual objects'],
 ['tho',36,'Theo tay người thợ','In the artisan’s hands','Bốn công đoạn ở Sơn Đồng','Four stages in Sơn Đồng'],
 ['vong-nam',1,'Vòng năm Sắc Nghi','The Sắc Nghi year','Ngày lễ và sổ nếp nhà','Festivals and family journal'],
 ['lich',3,'Nhắc ngày âm lịch','Lunar reminders','Lưu ngày vào lịch cá nhân','Save dates to your calendar'],
 ['le',48,'Sổ chuẩn bị lễ','Ritual planner','Đánh dấu từng việc đã làm','Check off preparations'],
 ['the',46,'Xăm ngày mới','Today’s message','Một thẻ nhỏ, một lời hay','One card a day'],
 ['do',47,'Nếp xưa hay biến tướng?','Tradition or distortion?','Thử sức với 12 tình huống','Try 12 scenarios'],
 ['ho-chieu',29,'Hộ chiếu di sản','Heritage passport','Sưu tầm bảy con dấu','Collect seven stamps'],
 ['ban-do',31,'Bản đồ di sản','Heritage map','Tìm điểm đến theo vùng','Browse by region'],
 ['nghe',33,'Thuyết minh di tích','Audio guides','Nghe tại chỗ và quét mã QR','Listen and scan QR codes'],
 ['tu-lieu',43,'Sổ tư liệu','Archive','Tra cứu theo dòng thời gian','Explore the timeline'],
 ['chem',32,'Ba làng, ba chóe nước','Three villages, three jars','Theo đường rước nước hội Chèm','Follow the water procession'],
 ['dau',34,'Thử thách nhận dấu','Stamp challenge','Bảy câu hỏi về di sản','Seven heritage questions'],
 ['tu-dien',24,'Từ điển văn hóa','Cultural glossary','Tra nghĩa từ ngữ trong bài','Look up terms from stories']
]
function homeStories(){
 return '<section class="selected"><header class="lineTitle"><h2>'+tr('Đọc thêm','More stories')+'</h2></header><div class="pickGrid">'+[13,26,35,23,30,40].map((id,i)=>{
 const a=storyById(id);return '<a class="pick '+(i>2?'brief':'')+'" href="'+articlePath(a)+'">'+magCover(a)+'<div><small>'+esc(sections.find(s=>s.slug===(a.section||"chuyen-dan-gian"))?.title||tr("Chuyện dân gian","Folklore"))+'</small><h3>'+esc(a.title)+'</h3></div></a>'
 }).join('')+'</div></section>'
}
function deskCover(key){
 return '<img src="assets/trai-nghiem/'+key+'.webp" width="410" height="410" alt="">'
}
function prayerSpot(){
 return `<a class="prayerSpot" data-act="van-khan" href="${hubURL}/van-khan"><img src="assets/trai-nghiem/van-khan.webp" alt=""><div><small>${tr('SỔ TAY GIA ĐÌNH','FAMILY HANDBOOK')}</small><h2>${tr('Tra cứu văn khấn','Vietnamese family prayers')}</h2><span>${tr('76 bài và biến thể · 9 nhóm nghi lễ　›','76 texts · 9 categories　›')}</span></div><b>${tr('Tra cứu','Browse')}　›</b></a>`
}
function experienceHome(){
 return `<header class="deskTitle"><div><small>SẮC NGHI &nbsp; / &nbsp; 07</small><h1>${tr('Trải nghiệm','Experiences')}</h1></div></header><div class="duoSN">${prayerSpot()}<a class="riverLink" data-act="hoa-dang" href="${hubURL}/hoa-dang"><small>SẮC NGHI　/　TRẠM AN</small><h2>${tr('Thả hoa đăng','Lotus lanterns')}</h2><span>${tr('Gửi điều chưa nói','Words left unsaid')}　›</span>${deskCover("hoa-dang")}</a></div>
 ${[0,3,6,9,12].map((i,j)=>`<section class="deskGroup"><h2>${tr(['Tự tay thực hành','Theo lịch nhà','Vừa chơi vừa học','Đi và tìm hiểu','Giải mã di sản'][j],['Hands on','Family calendar','Learn through play','Explore heritage','Heritage in detail'][j])}</h2><div class="deskGrid">${activities.slice(i,i+3).map(([k,id,v,e,d,f])=>`<a data-act="${k}" href="${['ban-do','ho-chieu','nghe'].includes(k)?'#/':hubURL+'/'}${k}"><div class="deskImage">${deskCover(k)}</div><div><b>${tr(v,e)}</b><span>${tr(d,f)}</span></div><i aria-hidden="true">›</i></a>`).join('')}</div></section>`).join('')}
 <a class="tanHome" data-act="tan-vien" href="${articlePath(storyById(45))}"><div><small>MULTIMEDIA　/　03</small><h2>Tản Viên Sơn Thánh</h2><p>${tr('Khám phá sáu lớp tư liệu về Đức Thánh Tản','Explore six layers of heritage')}　→</p></div></a>
 ${heritageDirectory()}<section class="toolList">${[43,44,46,47,48].map(id=>{const a=storyById(id);return '<a href="'+articlePath(a)+'">'+esc(a.title)+' <span>→</span></a>'}).join('')}</section>`
}
function experienceKey(k,s,d,a){
 if(k==='chuyen-muc'&&s==='trai-nghiem')return d
 if(['vong-nam','ban-do','nghe','ho-chieu'].includes(k))return k
 if(a?.id===45&&d!=='doc')return 'tan-vien'
 if(a?.id===32&&d==='video')return 'chem'
 if(a&&d==='trai-nghiem')return ({22:'ban',23:'ban',24:'ban',36:'tho',44:'mam',46:'the',47:'do',48:'le'})[a.id]
}
function readingForActivity(k){
 const key=k.replace(/-\d+$/,'')
 const id=({mam:27,le:16,do:13,lich:2,'van-khan':17,chem:32,'vong-nam':1})[key] || (key==='dau'?Number(k.split('-')[1]||29):0)
 const a=id&&storyById(id)
 if(!a)return ''
 const category=sections.find(s=>s.slug===a.section)
 return '<aside class="snRelatedActivity"><h2>'+tr('Đọc tiếp trên Sắc Nghi','Read more on Sắc Nghi')+'</h2><a href="'+articlePath(a)+'">'+magCover(a)+'<span><small>'+esc(category?.title||tr('Chuyện dân gian','Folk tales'))+'</small>'+esc(a.title)+'</span><i aria-hidden="true">→</i></a>'+(key==='mam'?'<p>'+tr('Nguồn tham khảo','Sources')+': VOV · Mâm ngũ quả ba miền ngày Tết. VnExpress · Khác biệt mâm ngũ quả ba miền.</p>':'')+'</aside>'
}
function toolPanel(k){
 let content=''
 if(k==='tan-vien')return '<iframe title="Tản Viên Sơn Thánh · Hồ sơ di sản số" referrerpolicy="same-origin" class="tanFrame" src="tan.html?v=20&night='+Number(document.documentElement.classList.contains('night'))+'" ></iframe>'
 if(k==='hoa-dang')content=riverSN()
 if(/^van-khan(?:-\d+)?$/.test(k))content=prayerLibrary()
 if(k==='chem')content=jarPanel()+chemGuide()
 if(k==='tu-dien')content='<div class="glossary">'+Object.entries(isEN?enTerms:definitions).sort(([a],[b])=>a.localeCompare(b,isEN?'en':'vi')).map(([term,meaning])=>'<details><summary>'+esc(term)+'</summary><p>'+esc(meaning)+'</p></details>').join('')+'</div>'
 if(k==='dau'||/^dau-3[0-5]$|^dau-29$/.test(k)){
  const selected=Number(k.slice(4))||29
  content='<div class="stampRound"><nav>'+Object.keys(quizzes).map(id=>'<a href="'+hubURL+'/dau-'+id+'" aria-current="'+(+id===selected)+'">'+esc(storyById(+id).place)+(stamps.has(+id)?' ✓':'')+'</a>').join('')+'</nav>'+quiz(storyById(selected))+'</div>'
 }
 if(k==='mam')content='<sn-fruit-tray lang="'+(isEN?'en':'vi')+'" role="group" aria-label="'+tr('Mâm ngũ quả','Fruit tray')+'"></sn-fruit-tray>'

 if(k==='ban'||k==='tho')content=studioLink(k==='ban'?22:36).replace('<details','<details open')
 if(k==='vong-nam')content=yearWheel()
 if(k==='lich')content=calendarBox().replace('<details','<details open')
 const id=({the:46,do:47,le:48})[k]

 if(id)content=`<section class="playBox" data-play="${id}">${widget(id)}</section>`
 return content?'<section class="shell activity">'+content+readingForActivity(k)+'</section>':''
}
function enterTool(k){
 document.body.classList.add('exploring')
 if(main.querySelector('#prayerFind'))startPrayers(k)
 if(k==='hoa-dang')setupRiverSN()
 const item=activities.find(a=>a[0]===k.split(/-\d/)[0])
 main.insertAdjacentHTML('afterbegin',`<div class="exitBar"><div class="shell"><strong>${tr('Trải nghiệm','Experiences')}${item?'　/　'+tr(item[2],item[3]):''}</strong><button type="button" data-leave>×　${tr('Thoát','Exit')}</button></div></div>`)
 if(k==='tan-vien'){
  document.title='Tản Viên Sơn Thánh · Sắc Nghi'
  const bar=main.querySelector('.exitBar')
  bar.querySelector('strong').textContent='Sắc Nghi　/　03'
  bar.querySelector('strong').insertAdjacentHTML('afterend','<a href="'+articlePath(storyById(45))+'/doc">'+tr('Đọc & nghe bài','Read & listen')+'</a>')
  main.querySelector('.tanFrame').style.height='calc(100dvh - '+bar.offsetHeight+'px)'
 }
 main.querySelector('[data-leave]').onclick=leaveTool
}
function leaveTool(){
 const from=history.state?.originHub
 history.replaceState(null,'',hubURL)
 route(true)
 const place=[...main.querySelectorAll('a')].find(a=>a.getAttribute('href')===from?.href)
 place?.focus({preventScroll:true})
 window.scrollTo({top:from?.y||0,behavior:'instant'})
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&!dialog.open&&!e.defaultPrevented&&main.querySelector('[data-leave]'))leaveTool()
})

window.addEventListener('message',e=>{
 const frame=main.querySelector('.tanFrame')
 if(frame&&e.source===frame.contentWindow&&e.data==='tanExit')leaveTool()
})
