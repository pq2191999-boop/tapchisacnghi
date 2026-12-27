"use strict";
const coverArt = ["ruoc-nuoc", "so", "phu", "da", "loa"];
const storyById = id => articles.find(a=>a.id===id);
const artPath = i => "assets/"+coverArt[i]+".webp";
const mapPath = id => "#/ban-do/"+storyById(id).slug;
const passportPath = "#/ho-chieu";
const chapterInfo = {
 "khoi-nghi":["Mùa vụ và tiết khí","Cánh đồng lúa","#82511a","#f6e5ba"],
 "tin-nguong":["Chuyện thờ Mẫu","Minh họa Thánh Mẫu","#94261b","#f9e3cf"],
 "nghi-le":["Nếp nhà","Hương án và lễ vật","#83491d","#f3e5c6"],
 "khong-gian":["Kiến trúc và đời sống","Gian thờ trong nhà Việt","#17554a","#e1ebdb"],
 "nguoi-giu-nep":["Làng nghề và nếp nhà","Người thợ chạm gỗ","#7f3e26","#f5e3ce"],
 "chuyen-dan-gian":["Bảy địa danh","Chử Đồng Tử và Tiên Dung","#8f3223","#faebd0"],
 "trai-nghiem":["Di sản tương tác","Đoàn rước kiệu","#164c45","#e4ebd9"]
};
function illustratedHeader(section) {
 const [label,alt,ink,paper]=chapterInfo[section.slug];
 return `<header class="collection-mast chapter" data-chapter="${section.slug}" style="--accent:${ink};--tint:${paper}">
   <div><a class="chapter-back" href="#/">Trang chủ</a><span> / ${label}</span>
   <h1 class="collection-title" id="collection-title">${esc(section.title)}</h1>
   <p class="collection-intro">${esc(section.text)}</p></div>
   <div class="chapter-art" role="img" aria-label="${alt}, tranh minh họa bằng AI"></div>
 </header>`;
}
function featuredSection(section,feature,detail){
 return `<article class="section-feature" id="gioi-thieu">
 <p class="eyebrow">Trích đoạn · ${esc(section.title)}</p>
 <h2>${esc(feature.title)}</h2><p class="feature-lead">${esc(feature.lead)}</p>
 <details ${detail==="trich-doan"?"open":""}><summary>Đọc trích đoạn</summary>
 ${feature.excerpt.map(p=>p.length<105?`<h3>${esc(p)}</h3>`:`<p>${esc(p)}</p>`).join("")}
 </details></article>`;
}
function searchSite(query){
 const matches = value=>normalize(value).includes(query);
 const extra=sections.filter(s=>matches(s.title)).map(s=>`<a class="result" href="${sectionPath(s.slug)}"><small>Chuyên mục</small>${esc(s.title)}</a>`);
 const links=articles.filter(a=>matches([a.title,a.author,a.place,a.theme,a.lead,...a.body.map(p=>p.rows?.flat().join(" ")||p.text)].join(' '))).map(a=>`<a class="result" href="${articlePath(a)}"><small>${a.genre} · ${esc(a.place)}</small>${esc(a.title)}</a>`);
 const pages=[["Bản đồ di sản","#/ban-do"],["Hộ chiếu di sản",passportPath],["Sổ tư liệu",sectionPath("trai-nghiem")+"/tu-lieu"],...heritageTrails.map(t=>[t.title,heritagePath(t)])];
 return [...links,...extra,...pages.filter(([title])=>matches(title)).map(([title,path])=>`<a class="result" href="${path}"><small>Trải nghiệm</small>${title}</a>`)].join("")||'<p class="empty">Không tìm thấy bài phù hợp. Thử tên địa danh hoặc từ khóa ngắn hơn.</p>';
}
const seals={
 32:'M19 9h22l-2 5H21z M23 14q1 6-5 10Q9 36 21 50h18Q51 36 42 24q-6-4-5-10 M18 24q12 5 24 0M18 45q12 4 24 0 M30 42q-8-7 0-13q8 6 0 13m0 0q-8 1-11-8l7 2m4 6q8 1 11-8l-7 2',
 31:'M7 38h46l-8 7H16z M30 38V8Q12 21 14 34l16-3m4-18 12 20-12-2z M10 50q5-5 10 0t10 0t10 0t10 0',
 29:'M30 44Q12 31 30 10Q48 31 30 44ZM30 44Q12 46 10 20l12 7M30 44Q48 46 50 20l-12 7M13 45q17 8 34 0M16 51h28',
 30:'M8 48h44M12 46V25h36v21M23 48V36a7 7 0 0 1 14 0v12M7 22q12-1 23-12 11 11 23 12zM15 19l-8-2m38 2 8-2M17 29v11m26-11v11',
 35:'M30 7 24 19l6-3 6 3zM30 16V51M8 37q22-34 44 0L30 47zM20 30q10-5 20 0M26 51h8',
 34:'M8 24q12 0 22-14 10 14 22 14zM17 26v16m26-16v16M10 43h40M6 47h48M24 41V28h12v13M30 11V7M14 22l-6-3m38 3 6-3',
 33:'M12 14h34a4 4 0 0 1 0 8H17q-8 0-5-8M17 22v25h28V22M23 28h16m-16 5h9m-9 5h6M12 47h37M35 37h6v6h-6z'
};
function emblem(id){
 return `<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="30" cy="30" r="29"/><circle cx="30" cy="30" r="26.3" stroke-dasharray="1 3"/><path d="${seals[id]}"/></svg>`;
}
const stamps=new Set();
const stampKey='sac-nghi-stamps-v1';
try{for(const id of JSON.parse(localStorage.getItem(stampKey)||'[]')) if(Number.isInteger(id)&&Object.hasOwn(seals,id))stamps.add(id)}catch{}
function passLink(){
 return `<a class="pass-link" href="#/ho-chieu">${emblem(32)}Hộ chiếu di sản <span data-count>${stamps.size}/7</span></a>`;
}
const quizzes={
 29:["Theo thần tích Phủ Nấp, Thánh Mẫu giáng sinh lần đầu ở đâu?",["Vân Cát","Vỉ Nhuế","Kiếp Bạc"],1,"Thần tích Phủ Nấp kể lần đầu ở Vỉ Nhuế, lần thứ hai ở Vân Cát."],
 30:["Theo sự tích, nước được dẫn về Ao Cháo để làm gì?",["Nấu cháo cho quân lính bị thương","Đúc mũi tên","Làm lễ rước nước"],0,"Tương truyền, Trần Hưng Đạo cho dẫn nước về đây để nấu cháo cho quân lính bị thương."],
 31:["Bao nhiêu làng cùng rước nước về đền Đa Hòa sáng 29/3/2026?",["Ba làng","Sáu làng","Chín làng"],2,"Đại diện chín làng cùng ra sông Hồng lấy nước."],
 32:["Làng nào trông nom chóe của Đức Bà?",["Hoàng Liên","Hoàng Xá","Chèm"],1,"Hoàng Xá lo chóe của Đức Bà, Chèm lo chóe của Đức Ông, Hoàng Liên lo chóe của ông Sứ."],
 33:["Đình Bình Kính ở Cù lao Phố gắn với nhân vật nào?",["Nguyễn Hữu Cảnh","Trần Hưng Đạo","Lý Ông Trọng"],0,"Người Cù lao Phố lưu truyền câu chuyện đón linh cữu Nguyễn Hữu Cảnh."],
 34:["Theo một dị bản ở làng So, điều gì đã hạ xuống thuyền của người mẹ?",["Một đàn chim","Một nhành sen","Một đám mây vàng"],2,"Một bản kể nhắc tới đám mây vàng, bản kia kể về thủy thần."],
 35:["Bản vẽ nào tại triển lãm gợi liên hệ với truyền thuyết nỏ thần?",["Mặt tiền đình Chèm","Kho mũi tên đồng Cầu Vực","Cổng đền Kiếp Bạc"],1,"Bản vẽ kho mũi tên đồng Cầu Vực được giới thiệu cùng sơ đồ lò đúc gần đền Thượng."]
};
function quiz(a) {
 const [question,options]=quizzes[a.id];
 return `<section class="reader-quiz ${stamps.has(a.id)?'earned':''}" data-quiz="${a.id}">
 <div class="quiz-top"><div><p class="eyebrow">${stamps.has(a.id)?'Đã nhận dấu':'Nhận dấu'} · ${a.place}</p><h3>${question}</h3></div>${emblem(a.id)}</div>
 <div class="answers">${options.map((o,i)=>`<button data-answer="${i}">${o}</button>`).join('')}</div>
 <p role="status"></p><div class="quiz-actions">${passLink()}${folio.audioToggle()}</div>
 <button type="button" data-certificate class="ink-btn" ${stamps.size===7?'':'hidden'}>Nhận giấy chứng nhận</button></section>`;
}
function answerQuiz(btn){
 const box=btn.closest('[data-quiz]'), id=Number(box.dataset.quiz), [, ,correct,note]=quizzes[id];
 box.querySelector(".claim")?.remove();const pass=correct===Number(btn.dataset.answer);
 box.querySelectorAll('[data-answer]').forEach(b=>b.removeAttribute('data-status'));
 btn.dataset.status=pass?'yes':'no';
 let msg="Chưa đúng. Bạn thử lại nhé.";
 if(pass){
   const isNew=!stamps.has(id);
   if(isNew&&!btn.dataset.claim){
     box.querySelector('[role=status]').textContent="Chính xác! "+note;
     const claim=document.createElement('button');claim.className="claim";claim.textContent="Nhận dấu · "+storyById(id).place;
     box.querySelector('[role=status]').after(claim);
     claim.onclick=()=>{btn.dataset.claim='yes';answerQuiz(btn);delete btn.dataset.claim};
     return;
   }
   stamps.add(id);
   let stored=true;
   try { localStorage.setItem(stampKey,JSON.stringify([...stamps])) }catch{stored=false}
   box.classList.add('earned');
   if(isNew){folio.record(id);box.classList.add('just-pressed')}
   if(stamps.size===7)box.querySelector('[data-certificate]').hidden=false;
   box.querySelector('.eyebrow').textContent="Đã nhận dấu · "+storyById(id).place;
   document.querySelectorAll('[data-count]').forEach(n=>n.textContent=stamps.size+"/7");
   msg="Chính xác! "+note+(stamps.size===7?' Bạn đã có đủ 7 dấu để nhận giấy chứng nhận “Người giữ nếp Việt”.':'')+(stored?'':' Dấu chỉ được giữ tới khi tải lại trang.');
 }
 box.querySelector('[role=status]').textContent=msg;
}


const definitions={
 "tam sự":"Bộ ba đồ thờ, thường gồm một đỉnh hương cùng đôi chân nến hoặc đôi hạc.",
 "hầu đồng":"Nghi lễ trong tín ngưỡng thờ Mẫu, trong đó thanh đồng tái hiện các giá đồng qua trang phục, động tác và âm nhạc.",
 "mộc dục":"Nghi lễ tắm tượng. Ở đình Chèm, người làm lễ dùng nước rước từ sông Hồng.",
 "phục y":"Lễ thay áo cho tượng thờ.",
 "bồi bái":"Người phụ lễ, hỗ trợ chủ tế. Trong hội đình Chèm, làng Hoàng Xá cử người đảm nhiệm việc này.",
 "thủ hiệu":"Người đánh trống lớn ra hiệu cho đoàn rước.",
 "dị bản":"Một cách kể khác của cùng một câu chuyện.",
 "thành hoàng":"Vị thần được cộng đồng làng thờ phụng, coi là người bảo hộ của làng.",
 "sắc phong":"Văn bản của nhà vua ban phong chức tước hoặc phong tặng danh hiệu cho thần được thờ."
};
const jars=[
 ["Chèm","Đức Ông","Làng anh cả giữ đình thờ chính và cử chủ tế."],
 ["Hoàng Xá","Đức Bà","Làng anh hai cử người phụ lễ, còn gọi là bồi bái."],
 ["Hoàng Liên","ông Sứ","Làng anh ba cùng hai làng kết nghĩa trông nom nước lễ."]
];
function jarCaption(i){
 const [village,person,detail]=jars[i];
 return `<strong>${village} giữ chóe của ${person}.</strong> ${detail}`;
}
function jarPanel(){
 return `<section class="jar-panel"><h3>Ba làng, ba chóe nước</h3><p>Chọn một chóe để biết làng nào trông nom.</p>
 <div class="jars">${jars.map(([village],i)=>`<button type="button" data-jar="${i}" aria-pressed="${i===0}">
 <svg viewBox="0 0 90 105" aria-hidden="true" stroke="#284a6c" stroke-width="2.3" fill="#fff9e8"><path d="M30 14h30v9Q95 42 64 92H26Q-5 42 30 23Z"/><ellipse cx="45" cy="13" rx="20" ry="5"/><path d="M23 30q22 9 44 0M20 36q25 10 50 0M22 81q23 7 46 0M25 87q20 7 40 0" fill="none"/><g transform="translate(22 38) scale(.76)" fill="none" stroke-width="3"><path d="${seals[[29,31,34][i]]}"/></g><path d="M29 21q16 5 32 0l3 6q-19 6-38 0Z" fill="#a73625" stroke="none"/></svg>${village}</button>`).join("")}</div>
 <p aria-live="polite">${jarCaption(0)}</p></section>`;
}
function words(a){return [a.title,a.lead,...a.body.filter(p=>p.type!=="figure").map(p=>p.text)].join(". ")}
function readTime(a){return Math.ceil(words(a).split(/\s+/).length/220)}
function stopVoice(){main.querySelector('audio.audio-track')?.pause()}
window.addEventListener("pagehide",stopVoice);
main.addEventListener('play',e=>{if(e.target.matches("video"))stopVoice();else if(e.target.matches("audio"))main.querySelector('video')?.pause()},true);
main.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.answer)answerQuiz(b);
 if(b.dataset.jar){
   const panel=b.closest(".jar-panel");
   panel.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",String(t===b)));
   panel.querySelector("[aria-live]").innerHTML=jarCaption(+b.dataset.jar);
 }
 if(b.dataset.term){
   dialog.classList.remove("photo-dialog");
   dialogTitle.textContent=b.textContent;
   dialogBody.innerHTML=`<p class="definition">${esc(definitions[b.dataset.term])}</p>`;
   dialog.showModal();
 }
});
function travelNav(){
 return `<div class="travel-nav"><a class="view-link" href="#/ban-do">Bản đồ di sản</a>${passLink()}</div>`;
}
function wireArticle(){
 if(!main.querySelector('.rite-guide')||!window.IntersectionObserver)return;
 const io=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
     main.querySelector('.rite-guide')?.classList.add('seen');
     io.disconnect();
   }
 },{threshold:0.05});
 io.observe(main.querySelector('.rite-guide'));
 return io;
}

