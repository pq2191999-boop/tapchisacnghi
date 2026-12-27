"use strict";
const issuePics={46:'assets/chim-lac.webp',47:'assets/ngoc-lu-motif.webp',48:'assets/giay-do.webp'};
function magCover(a){
 if(a.id===8)return '<img class="snMau" src="emagazine/tin-nguong-tho-mau/01-bia-2.webp" alt="">'

 const im=a.body.find(p=>p.opening);

 if(!im&&a.id>=29&&a.id<=35)return `<img loading="lazy" src="assets/${a.id}-1.webp" alt="">`;
 return im? `<img loading="lazy" src="${im.src}" alt="">`:`<img class="ornament" src="${issuePics[a.id]}" alt="">`;
}
function shelf(list){
 return `<div class="stories">${list.map(a=>`<a href="${articlePath(a)}"><div>${magCover(a)}</div><small>${a.id>42?a.genre:a.author||a.place}</small><h2>${esc(a.title)}</h2><p>${esc(a.lead)}</p></a>`).join('')}</div>`
}
function magazine(s){
 const list=issue.filter(a=>a.section===s.slug)
 return `<section class="shell section collection">${illustratedHeader(s)}${featureStory(list[0])}${shelf(list.slice(1))}${s.slug==='nguoi-giu-nep'?studioLink(36):s.slug==='khong-gian'?studioLink(22):''}</section>`
}
function newsPic(a,p,hero=false){
 return `<figure class="newsPhoto${hero?" openingPhoto":""}" style="--iw:${Math.min(hero?Math.max(560,Math.round(p.w*1.16)):p.w,Math.round((hero?685:660)*p.w/p.h),hero?750:740)}px"><button data-photo="${p.n}" data-article="${a.id}" aria-label="Phóng to ảnh ${p.n}"><img width="${p.w}" height="${p.h}" src="${p.src}" alt="${esc(p.text.split('Nguồn')[0])}" loading="${hero?'eager':'lazy'}"></button><figcaption>${esc(p.text)}</figcaption></figure>`
}
function storyTable(rows){
 return '<div class="matrix" tabindex="0"><table>'+rows.map((r,i)=>'<tr>'+r.map(s=>i?`<td>${esc(s)}</td>`:`<th>${esc(s)}</th>`).join('')+'</tr>').join('')+'</table></div>'
}
function snMagazinePath(id){
 const path={12:'emagazine/tin-nguong-nam-bo/index.html',8:'emagazine/tin-nguong-tho-mau/index.html',25:'emagazine/hoa-sen-may-dao-lua/index.html',38:'emagazine/dong-xam/index.html'}[id]
 return path
}

function longRead(a){
 const hero=a.body.find(p=>p.opening),units=a.body.filter(p=>p.type==='heading');
 const others=issue.filter(x=>x.section===a.section&&x.id!==a.id);
 const savedNow=saved.has(a.id);
 const seen=new Set();const content=a.body.map(p=>{
 if(p===hero)return '';
 if(p.src)return newsPic(a,p);
 if(p.rows)return storyTable(p.rows);
 if(p.type==='heading')return `<h2 id="part-${units.indexOf(p)}">${esc(p.text)}</h2>`;
 const related=p.related&&storyById(p.related);
 return `<p>${paragraph(p.text,seen)}</p>${related?`<a class="also" href="${articlePath(related)}">Đọc thêm · ${esc(related.title)} ↗</a>`:''}`
 }).join('');
 const refs=a.refs.map(x=>'<li>'+esc(x).replace(/https?:\/\/[^\s]+/g,url=>`<a href="${url}" target="_blank" rel="noopener">Mở nguồn ↗</a>`)+'</li>').join('');
 return `<div class="progress"></div><article class="shell news">
 <header><a class="eyebrow" href="${sectionPath(a.section)}">${esc(a.place)}</a>
 <h1>${esc(a.title)}</h1><p>${esc(a.lead)}</p>
 ${credit(a)}</header>
 ${hero?newsPic(a,hero,true):''}
 ${units.length>1?`<details class="newsIndex"><summary>Trong bài · ${units.length} đề mục</summary>${units.map((p,i)=>`<button data-jump="part-${i}">${esc(p.text)}</button>`).join('')}</details>`:''}

 <div class="article-body prose" style="--reader-size:${readerSize}px">${content}
 ${refs?`<details id="sources"><summary>Tài liệu tham khảo</summary><ul>${refs}</ul></details>`:''}</div>


 <header class="section-header"><h2>Đọc cùng chuyên mục</h2><a class="view-link" href="${sectionPath(a.section)}">Xem tất cả ↗</a></header>
 ${shelf(others.sort((x,y)=>(y.id-a.id+50)%50-(x.id-a.id+50)%50).slice(0,3))}</article>`
}
function widget(id,i=0,score=0){
 if(id===46)return dailySN()
 if(id===47){
 const q=interact.quiz[i];
 if(!q)return `<h2>Bạn trả lời đúng ${score}/12 câu</h2><button data-next="0" data-score="0">Thử lại</button>`;
 return `<small>${esc(q[0])} · ${i+1}/12</small><h2>${esc(q[1])}</h2><button data-choice="1">Nếp xưa</button><button data-choice="0">Biến tướng</button><div role="status" data-question="${i}" data-score="${score}"></div>`
 }
 const [name,intro,items,prayers]=interact.rituals[i];
 return `<label>Chọn dịp lễ <select data-ritual>${interact.rituals.map(([label],j)=>`<option value="${j}" ${j===i?'selected':''}>${esc(label)}</option>`).join('')}</select></label><p>${intro.map(t=>esc(isEN?lookup(t):t)).join(' ')}</p><div class="checklist">${items.map((x,j)=>x.endsWith(':')?`<h3>${esc(x)}</h3>`:`<label><input type="checkbox" data-item="${i}-${j}" ${checkedItem(i+'-'+j)?'checked':''}>${esc(x)}</label>`).join('')}</div><output></output><p><a href="${hubURL}/van-khan">${tr('Tra cứu văn khấn','Vietnamese prayers')} →</a></p><button data-print>In danh sách</button>`
}
function checkedItem(k){try{return localStorage.getItem('sn-list-'+k)==='1'}catch{return false}}
function tally(box){
 const out=box?.querySelector('output');
 if(out)out.textContent='Đã chuẩn bị '+box.querySelectorAll('input:checked').length+' / '+box.querySelectorAll('input').length;
}
main.addEventListener('change',e=>{
 const b=e.target,box=b.closest('.playBox');if(!box)return;
 if(b.matches('[data-ritual]'))box.innerHTML=widget(48,+b.value);
 if(b.dataset.item)try{localStorage.setItem('sn-list-'+b.dataset.item,b.checked?'1':'0')}catch{}
 tally(box)
});
main.addEventListener('click',e=>{
 const b=e.target.closest('button'),box=b?.closest('.playBox');if(!box)return;
 const d=b.dataset;
 if('choice'in d){
 const status=box.querySelector('[data-question]'),i=+status.dataset.question,q=interact.quiz[i],ok=q[2].includes('NẾP XƯA')===Boolean(+d.choice);
 box.querySelectorAll('[data-choice]').forEach(x=>x.disabled=true);
 status.innerHTML=`<h3>${ok?'Chính xác':'Cùng xem lại'} · ${esc(q[2].slice(2))}</h3><p>${esc(q[3])}</p><p>${esc(q[4])}</p><button data-next="${i+1}" data-score="${Number(status.dataset.score)+Number(ok)}">${i===11?'Xem kết quả':'Câu tiếp theo'}</button>`;
 }
 if('next'in d)box.innerHTML=widget(47,+d.next,+d.score);
 if('print'in d)window.print();
 if('next'in d||'choice'in d||'draw'in d)box.scrollIntoView({block:'start'});
});
window.addEventListener('message',e=>{
 const tray=main.querySelector('iframe.tray')
 if(tray&&e.source===tray.contentWindow&&Number.isFinite(e.data?.trayHeight)){
  tray.style.height=Math.max(300,Math.min(3600,e.data.trayHeight))+'px'
 }
})

function snMagazineShelf(){
 const covers=[
  [8,'Tín ngưỡng thờ Mẫu Tam phủ, Tứ phủ','Mother Goddess worship','2-111'],
  [25,'Hoa sen, mây đao lửa trên đồ thờ Việt','Lotuses and flame motifs on ritual objects','4-135'],
  [38,'Người giữ lửa nghề chế tác đồ thờ ở Đồng Xâm','Keeping the craft alive in Đồng Xâm','8-5'],
  [12,'Tín ngưỡng dân gian Nam Bộ','Folk beliefs of Southern Vietnam','2-221']
 ]
 return '<section class="snShelf" aria-labelledby="snShelfTitle"><header><span aria-hidden="true">✦</span><h2 id="snShelfTitle" translate="no">eMagazine</h2><span aria-hidden="true">✦</span></header><div class="snIssues">'+covers.map(([id,vi,en,image],i)=>{
 const a=storyById(id),label=sections.find(s=>s.slug===a.section).title
 return '<a class="snIssue" href="'+snMagazinePath(id)+'"><img loading="lazy" src="'+(id===8?"emagazine/tin-nguong-tho-mau/01-bia-2.webp":"anh/"+image+".webp")+'" alt=""><span class="snFolio">0'+(i+1)+' · eMagazine</span><div><small>'+esc(label)+'</small><h3>'+esc(tr(vi,en))+'</h3><span class="snRead">'+tr('Đọc eMagazine','Read eMagazine')+' <span aria-hidden="true">↗</span></span></div></a>'
 }).join('')+'</div></section>'
}
