const tr=(vi,en)=>isEN?en:vi
Object.assign(window.translation,{'Thuyết minh di tích':'Audio guides','Thuyết minh di tích →':'Audio guide →','Thông tin tòa soạn':'Editorial office','Đội ngũ thực hiện':'Editorial team','Tạp chí điện tử':'Digital magazine','36 Xuân Thủy, Hà Nội':'36 Xuân Thủy, Hanoi'})
Object.assign(definitions,{
'nhị thập tứ tiết khí':'Tên gọi hệ thống 24 mốc trong năm dựa trên vị trí biểu kiến của Mặt Trời.',
'tiết khí':'Một trong 24 mốc của năm theo chuyển động biểu kiến của Mặt Trời, dùng để nhận biết sự chuyển mùa.',
'âm lịch':'Cách gọi quen thuộc ở Việt Nam của âm dương lịch, tính tháng theo chu kỳ Mặt Trăng và thêm tháng nhuận để giữ nhịp mùa.',
'thanh minh':'Tiết khí vào đầu tháng tư dương lịch, gắn với tục đi thăm và sửa sang phần mộ.',
'tảo mộ':'Đến thăm, làm sạch và sửa sang phần mộ của người thân.',
'đoan ngọ':'Tên ngày lễ mùng 5 tháng 5 âm lịch. Tục ăn rượu nếp và hoa quả vào dịp này có ở nhiều vùng.',
'khai xuân':'Mở đầu các hoạt động của năm mới sau Tết.',
'xuất hành':'Rời nhà đi một nơi khác. Trong dịp Tết, từ này thường chỉ chuyến đi đầu năm.',
'bao sái':'Lau dọn, làm sạch bàn thờ và đồ thờ với thái độ trang trọng.',
'tháng chạp':'Tháng cuối cùng của năm âm lịch, tức tháng mười hai.',
'rằm':'Ngày mười lăm của một tháng âm lịch.',
'thờ mẫu':'Tín ngưỡng tôn kính các vị Mẫu, những nữ thần gắn với thiên nhiên và đời sống cộng đồng.',
'tam phủ':'Trong tín ngưỡng thờ Mẫu, ba miền thường được nhắc đến là trời, rừng núi và sông nước.',
'tứ phủ':'Bốn miền trời, đất, sông nước và rừng núi trong tín ngưỡng thờ Mẫu.',
'thanh đồng':'Người thực hành nghi lễ hầu đồng.',
'chầu văn':'Hình thức diễn xướng kết hợp lời ca, nhạc và tiết tấu, thường gắn với nghi lễ hầu đồng.',
'tứ pháp':'Bốn vị thần gắn với mây, mưa, sấm, chớp, thường được gọi là Pháp Vân, Pháp Vũ, Pháp Lôi và Pháp Điện.',
'văn khấn':'Lời trình bày trong lễ cúng, thường nêu người hành lễ, dịp lễ và điều muốn thưa gửi.',
'nhập trạch':'Nghi lễ đánh dấu việc chuyển tới nơi ở mới.',
'vàng mã':'Đồ mô phỏng tiền hoặc vật dụng, thường làm bằng giấy để dùng trong một số nghi thức dân gian.',
'bát hương':'Vật đựng tro hoặc chất nền để cắm hương trên bàn thờ.',
'mâm bồng':'Đĩa có chân đế, thường dùng bày hoa quả hoặc lễ vật trên bàn thờ.',
'ngũ sự':'Bộ năm đồ thờ, phổ biến gồm một đỉnh, đôi hạc và đôi chân nến.',
'đỉnh hương':'Đồ thờ có lòng chứa để đốt hương liệu, thường có nắp và chân đỡ.',
'nghê':'Linh vật thường gặp ở cổng, bậc thềm và đồ thờ Việt, có nhiều tạo hình khác nhau.',
'mâm ngũ quả':'Mâm trái cây dâng cúng, thường gắn với dịp Tết. Cách lựa chọn và sắp đặt thay đổi theo vùng.',
'thần tích':'Văn bản ghi lại lai lịch, sự tích và công trạng của vị thần được cộng đồng thờ phụng.',
'giáng sinh':'Trong các tích truyện về thần linh, từ này chỉ việc một vị thần sinh ra ở cõi người.',
'rước nước':'Nghi thức lấy nước từ nguồn được cộng đồng lựa chọn rồi đưa về nơi thờ tự để làm lễ.',
'bài vị':'Tấm thẻ ghi tên hoặc danh hiệu của người hay vị thần được thờ.',
'chóe':'Đồ đựng có thân phình, miệng hẹp, thường làm bằng gốm hoặc sứ.',
'linh cữu':'Quan tài có thi hài người đã mất bên trong.',
'thủy thần':'Tên gọi chung của những vị thần gắn với sông, biển hoặc nguồn nước trong tín ngưỡng dân gian.',
'thần phả':'Bản ghi chép về nguồn gốc và sự tích của các vị thần được thờ.',
'lễ phục':'Trang phục dành cho một nghi lễ, thường thể hiện vai trò của người mặc.',
'sơn son thếp vàng':'Kỹ thuật trang trí dùng sơn màu đỏ và những lá vàng mỏng phủ lên các chi tiết.',
'trầm hương':'Phần gỗ có nhựa thơm tích tụ trong một số cây thuộc chi Dó.',
'gia tiên':'Tổ tiên và các thế hệ người thân đã mất trong gia đình.',
'hương án':'Bàn đặt hương và lễ vật trong không gian thờ tự.',
'đình làng':'Công trình sinh hoạt chung của làng, thường là nơi thờ thành hoàng và tổ chức việc làng.',
'truyền thuyết':'Truyện dân gian về nhân vật hoặc sự kiện gắn với ký ức lịch sử, thường có yếu tố kỳ ảo.',
'di sản phi vật thể':'Tri thức, kỹ năng, tập quán và hình thức biểu đạt được cộng đồng trao truyền qua các thế hệ.'
})
const enTerms={'solar terms':'The 24 seasonal markers of the solar year.','lunar calendar':'In Vietnam, months follow the Moon and leap months keep the year aligned with the seasons.','ancestral altar':'A place in the home dedicated to remembering earlier generations.','guardian deity':'A spirit honoured as a protector of a community.','water procession':'A ceremonial journey to collect water for a ritual.','communal house':'A village meeting place that often also houses the altar of the guardian deity.','incense burner':'A vessel for burning fragrant materials.','five-fruit tray':'A fruit offering associated with Tết, arranged differently across regions.','mother goddess worship':'Traditions honouring female divinities associated with nature and community life.','legend':'A traditional narrative that may combine historical memory and supernatural elements.','ritual':'A sequence of actions performed for a ceremonial purpose.','festival':'A communal occasion often combining ritual observance and recreation.','hầu đồng':'A spirit medium ritual accompanied by music and changes of costume.'}
if(isEN)Object.assign(definitions,enTerms)
const termRX=new RegExp('(?<![\\p{L}\\p{M}])(' +Object.keys(isEN?enTerms:definitions).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\p{M}])','giu')
function paragraph(text,seen){
 return esc(text).replace(termRX,word=>{
 const key=word.toLowerCase()
 if(seen.has(key))return word
 seen.add(key)
 return `<button class="term" translate="no" data-term="${key}" aria-haspopup="dialog">${word}</button>`
 })
}
function tourBanner(){
 return `<a class="tourBanner" href="#/nghe"><span>${tr('Thuyết minh di tích','Audio guides')}</span><b>${tr('7 điểm đến · Quét mã QR','7 sites · Scan a QR code')} →</b></a>`
}
function siteActions(id){
 const [title,area,vi,en,route]=pins[id]
 return `<div class="siteInfo" translate="no"><strong>${title}</strong><small>${area}</small><p>${tr(vi,en)}</p><div class="mapActions"><a href="${esc(tours[id][3])}" target="_blank" rel="noopener">Google Maps ↗</a><a href="${esc(route)}" target="_blank" rel="noopener">${tr('Chỉ đường','Directions')} ↗</a><a download="Sac-Nghi-${storyById(+id).slug}.png" href="tour/map-${id}.png">${tr('Tải QR','Save QR')} ↓</a></div></div>`
}
function tourCard(id){
 const a=storyById(+id),name=pins[id][0]
 return `<div class="tourCard mapQR"><button type="button" data-qr-pin="${id}" aria-label="${tr('Phóng to mã QR','Enlarge QR code')} · ${name}"><img src="tour/map-${id}.png" alt="QR · ${name}"></button><div><small translate="no">${pins[id][1]}</small><strong translate="no">${name}</strong><a href="${esc(tours[id][3])}" target="_blank" rel="noopener">Google Maps ↗</a><div class="pinLinks"><a href="#/nghe/${a.slug}">${tr('Nghe ngay','Listen')}</a><button type="button" data-qr-pin="${id}">${tr('Xem QR','View QR')}</button><a download="Sac-Nghi-${a.slug}.png" href="tour/map-${id}.png">${tr('Tải QR','Save QR')}</a></div></div></div>`
}
main.addEventListener('click',e=>{
 const id=e.target.closest('[data-qr-pin]')?.dataset.qrPin
 if(!id||!pins[id])return
 dialog.classList.remove('photo-dialog','certificate-modal')
 dialogTitle.textContent=tr('Quét để mở Google Maps','Scan for Google Maps')
 dialogBody.innerHTML=`<div class="mapPoster"><a href="${esc(tours[id][3])}" target="_blank" rel="noopener"><img src="tour/map-${id}.png" alt="QR · ${pins[id][0]}"></a>${siteActions(id)}</div>`
 dialog.showModal();dialog.scrollTop=0
})
function readingSide(page,next,a){
 const side=document.createElement('div')
 side.className='marginNotes'
 const words=[...page.querySelectorAll('button.term')]
 const id=a.id
 side.innerHTML=`<section class="companion">${words.length?`<h3>${tr('Chạm để giải nghĩa','Tap for definitions')}</h3><div class="terms">${words.map(b=>`<button translate="no" data-term="${b.dataset.term}">${b.textContent}</button>`).join('')}</div>`:''}${tours[id]?tourCard(id):''}</section>`
 side.prepend(next)
 page.querySelector('.discussion').before(side)
 if(words.length){
  const quick=document.createElement('button')
  quick.className='glossOpen'
  quick.textContent=tr('Chạm để giải nghĩa','Tap for definitions')+' · '+words.length
  quick.onclick=()=>{
   dialog.classList.remove('photo-dialog','certificate-modal')
   dialogTitle.textContent=tr('Từ ngữ trong bài','Glossary')
   dialogBody.innerHTML=words.map(b=>`<details class="meaning"><summary>${b.textContent}</summary><p>${esc(definitions[b.dataset.term])}</p></details>`).join('')
   dialog.showModal()
  }
  page.querySelector('.readActions').append(quick)
 }
}
function tourPage(slug){
 const a=articles.find(a=>a.slug===slug&&tours[a.id]),id=a?.id
 const list=Object.keys(tours).map(Number).filter(n=>n!==id)
 return `<div class="shell tourPage"><p class="eyebrow"><a href="#/nghe">${tr('Thuyết minh di tích','Audio guides')}</a></p>${a?`<section class="tourHero"><img src="${imagePath(a,mapPlaces.find(p=>p.id===id).image)}" alt="${tours[id][0]}"><div><h1 translate="no">${tours[id][0]}</h1><p translate="no">${tours[id][isEN?2:1]}</p><div class="sound"><select data-speaker aria-label="Giọng đọc"><option value="f">Giọng nữ</option><option value="m">Giọng nam</option></select><audio controls preload="auto" class="audio-track" src="tour/${isEN?'e':'v'}f${id}.mp3"></audio></div><a href="${articlePath(a)}">${tr('Đọc toàn bài','Read the story')} →</a>　<button class="pinShow" data-qr-pin="${id}">${tr('Xem QR','View QR')}</button>${siteActions(id)}</div></section>`:`<h1>${tr('Bảy điểm dừng di sản','Seven heritage stops')}</h1><p>${tr('Quét mã để mở địa điểm trên Google Maps. Chọn “Nghe ngay” để nghe thuyết minh và xem thông tin di tích.','Scan a code for Google Maps. Choose Listen for the audio guide and site details.')}</p>`}<div class="tourList">${list.map(tourCard).join('')}</div><a href="#/ban-do">${tr('Bản đồ di sản','Heritage map')} →</a></div>`
}
main.addEventListener('change',e=>{
 if(!e.target.matches('[data-speaker]'))return
 const audio=e.target.nextElementSibling,play=!audio.paused
 audio.src=audio.src.replace(/([ev])[fm](\d+.mp3)$/,(_,lang,file)=>lang+e.target.value+file)
 if(play)audio.play().catch(()=>{})
})
