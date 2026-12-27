"use strict";

const exhibits = [
  { id: 32, image: 3, label: "Đình Chèm", title: "Ba chóe nước", subtitle: "ở đình Chèm" },
  { id: 34, image: 2, label: "Làng So", title: "Theo dấu ba vị", subtitle: "thành hoàng" },
  { id: 29, image: 1, label: "Phủ Dầy", title: "Hai dị bản", subtitle: "về Thánh Mẫu" },
  { id: 31, image: 3, label: "Đa Hòa", title: "Bên dòng", subtitle: "sông Hồng" },
  { id: 35, image: 3, label: "Cổ Loa", title: "Từ nỏ thần", subtitle: "đến mũi tên đồng" }
];

const timelineRecords = [
  { year: "1904", id: 30, image: 3, title: "Đền Kiếp Bạc", detail: "Ảnh chụp đền Kiếp Bạc của André Salles.", credit: "André Salles / Gallica, qua Wikimedia Commons" },
  { year: "1930", id: 32, image: 2, title: "Mặt tiền đình Chèm", detail: "Bức ảnh ghi lại mặt tiền sau lần nâng đình năm 1916.", credit: "Service photocinématographique de l’Indochine, qua Wikimedia Commons" },
  { year: "2008", id: 30, image: 2, title: "Cổng chính đền Kiếp Bạc", detail: "Một góc nhìn về cổng đền hơn một thế kỷ sau bức ảnh của André Salles.", credit: "Handyhuy / Wikimedia Commons" },
  { year: "2026", id: 32, image: 3, title: "Lễ rước nước đình Chèm", detail: "Đoàn thuyền lấy nước trên sông Hồng để đưa về đình làm lễ.", credit: "Cổng thông tin điện tử Hà Nội" }
];

const heritageTrails = [
  { slug: "ven-song", tab: "Lễ rước nước", title: "Theo dòng nước thiêng", summary: "Hai lễ rước nước trên sông Hồng, từ đình Chèm đến Đa Hòa.", stops: [
    { id: 32, image: 3, label: "Ba chóe nước ở đình Chèm", video: true },
    { id: 31, image: 3, label: "Đoàn thuyền hội Đa Hòa" }
  ] },
  { slug: "tuc-tho", tab: "Tục thờ", title: "Những nơi người Việt thờ phụng", summary: "Từ Phủ Dầy, đình So đến đền thờ Nguyễn Hữu Cảnh ở Cù lao Phố.", stops: [
    { id: 29, image: 1, label: "Hai dị bản về Thánh Mẫu" },
    { id: 34, image: 2, label: "Ba vị thành hoàng làng So" },
    { id: 33, image: 3, label: "Người mở cõi trong ký ức Cù lao Phố" }
  ] },
  { slug: "dau-tich", tab: "Dấu tích", title: "Đọc dấu tích người xưa", summary: "Từ ảnh chụp đền Kiếp Bạc năm 1904 đến mũi tên đồng ở Cổ Loa.", stops: [
    { id: 30, image: 3, label: "Kiếp Bạc trong ảnh năm 1904" },
    { id: 35, image: 3, label: "Mũi tên đồng ở Cổ Loa" }
  ] }
];

const heritagePath = trail => `${sectionPath("trai-nghiem")}/${trail.slug}`;
const heritageSelections = new Map();

let orbitIndex = 0;

function goldHome(state=null) {
  const selected = exhibits[orbitIndex];
  const current = articles.find(article => article.id === selected.id);

  return `<section class="gallery" aria-labelledby="gallery-title" aria-roledescription="bộ ảnh tương tác">
    <div class="cover-spread">
      <div class="gallery-inner shell">
        <div class="gallery-copy" aria-live="polite" aria-atomic="true">
          <p class="gallery-label">Chuyện dân gian</p>
          <h1 id="gallery-title"><span>${esc(selected.title)}</span> <em>${esc(selected.subtitle)}</em></h1>
          <p class="gallery-intro">${esc(shortLeads[current.id])}</p>
          <div class="gallery-actions">
            <a class="gallery-read" href="${articlePath(current)}"><i class="book-icon" aria-hidden="true"></i>Đọc câu chuyện</a>
            <a class="gallery-map-link" href="${mapPath(current.id)}"><i class="pin-icon" aria-hidden="true"></i>Bản đồ di sản</a>
          </div>
        </div>
      </div>
      <div class="orbit-view" role="group" aria-label="Tranh và ảnh trang bìa">
        <div class="orbit">
        ${exhibits.map((item,index)=>{
          const a=articles.find(candidate=>candidate.id===item.id);
          const slot=orbitSlot(index);
          const src=imagePath(a,item.image);
          return `<a class="orbit-card" draggable="false" data-orbit-cover="${index}" data-slot="${slot}" href="${articlePath(a)}" aria-label="Đọc về ${esc(item.label)}" ${slot!==0?'tabindex="-1" aria-hidden="true"':''}>
            <img src="${src}" fetchpriority="${slot === 0 && index !== 0 ? 'high' : 'low'}" alt="${esc(imageCaption(a,item.image).split(" Nguồn:")[0])}" draggable="false">
            <img src="${artPath(index)}" class="woodcut" alt="Tranh minh họa bằng AI · ${item.label}" fetchpriority="${slot===0?'high':'low'}" draggable="false">
          </a>`;
        }).join("")}
        </div>
        <button class="flip-cover" type="button"  aria-pressed="false"><i aria-hidden="true"></i><span>Xem ảnh tư liệu</span></button>
      </div>
    </div>
    <div class="orbit-toolbar">
      <div class="shell orbit-rail">
        <button type="button" data-orbit-step="-1" aria-label="Địa danh trước"></button>
        <div class="orbit-names" role="group" aria-label="Địa danh trong bộ ảnh">
          ${exhibits.map((item,index)=>`<button type="button" data-orbit-index="${index}" aria-pressed="${orbitIndex===index}"><img src="${artPath(index)}" alt=""><span>${item.label}</span></button>`).join("")}
        </div>
        <button type="button" data-orbit-step="1" aria-label="Địa danh tiếp theo"></button>
      </div>
    </div>
  </section>
  <div class="shell editorial-home">
    ${snMagazineShelf()}
    ${picks()}
    ${homeStories()}
  </div>`;
}

function archivePanel(home = false) {
  const records = [timelineRecords[0], timelineRecords[2]];
  const article = articles.find(a => a.id === records[0].id);
  return `<section class="archive" aria-labelledby="archive-title">
      <div class="archive-panes" aria-live="polite">
        ${records.map((record, index) => `<figure data-archive-image="${record.year}" ${index ? "hidden" : ""}>
          <div class="archive-image">${heritagePhoto(article, record.image, `Phóng to ảnh năm ${record.year}`)}</div>
          <figcaption><strong>${record.year} · ${esc(record.title)}</strong><br>${esc(record.credit)}</figcaption>
        </figure>`).join("")}
      </div>
      <div class="wipe" hidden>
        <div class="wipe-frame"><img fetchpriority="low" src="assets/30-2.webp" alt="Cổng đền Kiếp Bạc năm 2008"><img fetchpriority="low" src="assets/30-3.webp" alt="Đường vào đền Kiếp Bạc năm 1904">
        <span>1904</span><span>2008</span><i aria-hidden="true"></i>
        <input type="range" min="0" max="100" value="50" aria-label="Kéo để so sánh ảnh năm 1904 và 2008"></div>
        <p>Hai góc chụp khác nhau · André Salles / Gallica và Handyhuy, qua Wikimedia Commons</p>
      </div>
      <div class="archive-copy">
        <p class="eyebrow">Ảnh tư liệu</p>
        <h2 id="archive-title">Kiếp Bạc qua hai thời</h2>
        <p>Từ con đường dẫn vào đền đến những nét chạm trên cổng, hãy nhìn kỹ hai bức ảnh cách nhau 104 năm.</p>
        <div class="archive-tabs" role="group" aria-label="Chọn năm chụp">
          <button type="button" data-archive-year="1904" aria-pressed="true">1904</button>
          <button type="button" data-archive-year="2008" aria-pressed="false">2008</button>
          <button type="button" data-archive-year="slide" aria-pressed="false">Kéo so sánh</button>
          <button type="button" data-archive-year="both" aria-pressed="false">Đặt cạnh nhau</button>
        </div>
        ${home ? `<a class="view-link" href="${sectionPath("trai-nghiem")}/tu-lieu">Mở sổ tư liệu qua bốn mốc năm <span aria-hidden="true">↗</span></a>` : '<a class="view-link" href="#/bai/ao-chao">Đọc sự tích Ao Cháo <span aria-hidden="true">↗</span></a>'}
      </div>
    </section>`;
}

function heritagePhoto(article, image, label) {
  const caption = imageCaption(article, image).split(" Nguồn:")[0];
  return `<button class="open-photo" type="button" data-photo="${image}" data-article="${article.id}" aria-label="${esc(label)}">
    <span aria-hidden="true">⤢</span><img src="${imagePath(article, image)}" loading="lazy" alt="${esc(caption)}">
  </button>`;
}

function heritageDirectory(){
 return `<section class="deskGroup trailGroup" aria-labelledby="heritage-title"><h2 id="heritage-title">Hành trình di sản</h2><div class="deskGrid">${heritageTrails.map((trail,i)=>`<a href="${heritagePath(trail)}"><div class="deskImage"><img loading="lazy" src="assets/${["32-3","33-3","35-2"][i]}.webp" alt=""></div><div><b>${esc(trail.title)}</b><span>${esc(trail.summary)}</span></div><i aria-hidden="true">›</i></a>`).join('')}</div><a class="archiveSN" href="${sectionPath('trai-nghiem')}/tu-lieu">Xem sổ tư liệu →</a></section>`
}
function heritageStop(stop) {
  const article = articles.find(a => a.id === stop.id);
  return `<figure>
    ${heritagePhoto(article, stop.image, `Phóng to ảnh ${article.place}`)}
    <figcaption>${esc(imageCaption(article, stop.image))}</figcaption>
  </figure><div class="heritage-stop-copy">
    <p class="eyebrow">${esc(article.place)}</p><h3>${esc(stop.label)}</h3><p>${esc(shortLeads[article.id])}</p>
    <div class="heritage-stop-links"><a class="view-link" href="${articlePath(article)}">Đọc câu chuyện <span aria-hidden="true">↗</span></a>
    ${stop.video ? `<a class="view-link" href="${articlePath(article)}/video">Xem video rước nước <span aria-hidden="true">↗</span></a>` : ""}</div>
  </div>`;
}

function heritageExhibit(trail) {
  const selected = heritageSelections.get(trail.slug) ?? 0;
  return `<section class="heritage-exhibit" data-heritage-trail="${trail.slug}" aria-labelledby="heritage-exhibit-title">
    <div class="heritage-exhibit-heading">
      <nav aria-label="Chọn hành trình">${heritageTrails.map(item => `<a href="${heritagePath(item)}" ${item === trail ? 'aria-current="page"' : ""}>${esc(item.tab)}</a>`).join("")}</nav>
      <h2 id="heritage-exhibit-title">${esc(trail.title)}</h2><p>${esc(trail.summary)}</p>
    </div>
    <div class="heritage-stops" role="group" aria-label="Điểm dừng trong hành trình">
      ${trail.stops.map((stop, index) => `<button type="button" data-heritage-stop="${index}" aria-pressed="${index === selected}">${esc(articles.find(a => a.id === stop.id).place)}</button>`).join("")}
    </div>
    <div class="heritage-stop" aria-live="polite">${heritageStop(trail.stops[selected])}</div>
  </section>`;
}

function experiences(section, trailSlug) {
  const trail=heritageTrails.find(t=>t.slug===trailSlug)
  const content=trail?heritageExhibit(trail):trailSlug==='tu-lieu'?timelinePanel()+archivePanel():experienceHome(section)
  return `<section class="shell section collection experience-collection">${trail||trailSlug==='tu-lieu'?`<a class="backHub" href="#/chuyen-muc/trai-nghiem">← ${tr('Trải nghiệm','Experiences')}</a>`:''}${content}</section>`
}

function articleTrail(article) {
  const trail = heritageTrails.find(item => item.stops.some(stop => stop.id === article.id));
  return trail ? `<p class="article-heritage"><a href="${heritagePath(trail)}"><span>Trong hành trình</span>${esc(trail.title)} <span aria-hidden="true">↗</span></a></p>` : "";
}

function timelinePanel() {
  const first = timelineRecords[0];
  const article = articles.find(a => a.id === first.id);
  return `<section class="timeline" aria-labelledby="timeline-title">
    <div class="timeline-heading"><p class="eyebrow">Ảnh và câu chuyện</p><h2 id="timeline-title">Sổ tư liệu</h2></div>
    <div class="timeline-choices" role="group" aria-label="Chọn năm tư liệu">
      ${timelineRecords.map(record => `<button type="button" aria-pressed="${record === first}" data-timeline-year="${record.year}"><span>${record.year}</span><small>${esc(articles.find(a => a.id === record.id).place)}</small></button>`).join("")}
    </div>
    <div class="timeline-record" aria-live="polite">
      <figure><img src="${imagePath(article, first.image)}" alt="${esc(first.title + " năm " + first.year)}"><figcaption>${esc(first.credit)}</figcaption></figure>
      <div class="timeline-copy"><p class="timeline-year">${first.year}</p><h3>${esc(first.title)}</h3><p class="timeline-detail">${esc(first.detail)}</p><a class="view-link" href="${articlePath(article)}">Đọc câu chuyện ↗</a></div>
    </div>
  </section>`;
}

function selectRecord(button) {
  const active = timelineRecords.find(record => record.year === button.dataset.timelineYear);
  if (!active) return;
  const article = articles.find(a => a.id === active.id);
  const panel = button.closest(".timeline");
  panel.querySelectorAll("[data-timeline-year]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  const img = panel.querySelector(".timeline-record img");
  img.src = imagePath(article, active.image);
  img.alt = active.title + " năm " + active.year;
  panel.querySelector("figcaption").textContent = active.credit;
  panel.querySelector(".timeline-year").textContent = active.year;
  panel.querySelector("h3").textContent = active.title;
  panel.querySelector(".timeline-detail").textContent = active.detail;
  panel.querySelector(".timeline-copy a").href = articlePath(article);
}

function orbitSlot(index) {
  const offset = (index - orbitIndex + exhibits.length) % exhibits.length;
  return offset > 2 ? offset - exhibits.length : offset;
}

function selectExhibit(index) {
  orbitIndex = (index + exhibits.length) % exhibits.length;
  const item = exhibits[orbitIndex];
  const article = articles.find(candidate => candidate.id === item.id);
  const gallery = main.querySelector(".gallery");
  if (!gallery) return;
  gallery.querySelector("#gallery-title span").textContent = item.title;
  gallery.querySelector("#gallery-title em").textContent = item.subtitle;
  gallery.querySelector(".gallery-intro").textContent = shortLeads[article.id];
  gallery.querySelector(".gallery-read").href = articlePath(article);
  const flip=gallery.querySelector(".flip-cover");
  gallery.querySelector(".gallery-map-link").href=mapPath(item.id);
  flip.setAttribute("aria-pressed","false");
  flip.querySelector("span").textContent="Xem ảnh tư liệu";
  gallery.classList.remove("is-photo");
  gallery.querySelector(".gallery-copy").getAnimations().forEach(a=>a.cancel());
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) gallery.querySelector(".gallery-copy").animate([{opacity:.35,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:330});
  gallery.querySelectorAll("[data-orbit-index]").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.orbitIndex) === orbitIndex));
  });
  gallery.querySelectorAll("[data-orbit-cover]").forEach(cover => {
    const slot = orbitSlot(Number(cover.dataset.orbitCover));
    cover.dataset.slot = slot;
    cover.tabIndex = slot === 0 ? 0 : -1;
    if (slot === 0) cover.removeAttribute("aria-hidden");
    else cover.setAttribute("aria-hidden", "true");


  });
}

main.addEventListener("click", event => {
  const cover = event.target.closest("[data-orbit-cover]");
  if (cover && cover.dataset.slot !== "0") {
    event.preventDefault();
    selectExhibit(Number(cover.dataset.orbitCover));
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  if(button.matches(".flip-cover")){
    const photo=button.closest(".gallery").classList.toggle("is-photo");
    button.setAttribute("aria-pressed",String(photo));
    button.querySelector("span").textContent=photo?"Xem tranh minh họa":"Xem ảnh tư liệu";
  }
  if (button.hasAttribute("data-timeline-year")) selectRecord(button);
  if (button.hasAttribute("data-archive-year")) {
    const archive = button.closest(".archive");
    const year = button.dataset.archiveYear;
    archive.querySelectorAll("[data-archive-year]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    archive.querySelector(".archive-panes").hidden=year==="slide";
    archive.querySelector(".wipe").hidden=year!=="slide";
    archive.classList.toggle("archive-compare", year === "both");
    archive.querySelectorAll("[data-archive-image]").forEach(figure => {
      figure.hidden = year !== "both" && figure.dataset.archiveImage !== year;
    });
  }
  if (button.hasAttribute("data-heritage-stop")) {
    const exhibit = button.closest(".heritage-exhibit");
    const trail = heritageTrails.find(item => item.slug === exhibit.dataset.heritageTrail);
    const selected = Number(button.dataset.heritageStop);
    heritageSelections.set(trail.slug, selected);
    exhibit.querySelectorAll("[data-heritage-stop]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    exhibit.querySelector(".heritage-stop").innerHTML = heritageStop(trail.stops[selected]);
  }
  if (button.hasAttribute("data-orbit-step")) selectExhibit(orbitIndex + Number(button.dataset.orbitStep));
  if (button.hasAttribute("data-orbit-index")) selectExhibit(Number(button.dataset.orbitIndex));
});

main.addEventListener("keydown", event => {
  if (event.target.matches("[data-timeline-year]") && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    const buttons = Array.from(event.target.closest(".timeline-choices").querySelectorAll("button"));
    const index = buttons.indexOf(event.target);
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
      : (index + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[next].focus();
    selectRecord(buttons[next]);
    return;
  }
  if (!event.target.closest(".gallery") || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const fromCard = event.target.closest(".orbit-card");
  selectExhibit(orbitIndex + (event.key === "ArrowRight" ? 1 : -1));
  if(event.target.closest("[data-orbit-index]"))main.querySelector('[data-orbit-index="'+orbitIndex+'"]').focus({preventScroll:true});
  if (fromCard) main.querySelector('.orbit-card[data-slot="0"]').focus({ preventScroll: true });
});

main.addEventListener("input", e=>{
  if (!e.target.matches(".wipe input")) return;
  const frame = e.target.parentElement;
  const value = e.target.valueAsNumber;
  frame.style.setProperty("--split", value+"%");
  const x = frame.clientWidth * value / 100;
  frame.classList.toggle("near-left", x < 70);
  frame.classList.toggle("near-right", frame.clientWidth - x < 70);
});
let swipe = null;
main.addEventListener("pointerdown", event => {
  if (!event.target.closest(".orbit-card") || event.button !== 0) return;
  swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
window.addEventListener("pointerup", event => {
  if (!swipe || swipe.id !== event.pointerId) return;
  const delta = event.clientX - swipe.x;
  const horizontal = Math.abs(delta) > 44 && Math.abs(delta) > Math.abs(event.clientY - swipe.y) * 1.25;
  swipe = null;
  if (!horizontal) return;
  const cancelClick = click => {
    if (!click.target.closest(".orbit-view")) return;
    click.preventDefault();
    click.stopImmediatePropagation();
  };
  main.addEventListener("click", cancelClick, { capture: true, once: true });
  window.setTimeout(() => main.removeEventListener("click", cancelClick, true), 180);
  selectExhibit(orbitIndex + (delta < 0 ? 1 : -1));
});
window.addEventListener("pointercancel", () => { swipe = null; });

document.querySelector(".masthead-actions").insertAdjacentHTML("beforeend",`<a href="#/ho-chieu" aria-label="Hộ chiếu di sản" class="head-pass">${emblem(32)}<span>Hộ chiếu</span></a>`);
document.querySelector("#sn-links").innerHTML=sections.map(s=>`<a href="${sectionPath(s.slug)}">${esc(s.title)}</a>`).join("");
document.querySelector("#sn-team").content.querySelector("#writers").textContent=[...new Set(articles.map(a=>a.author).filter(Boolean))].join(" · ");
document.querySelector(".colophon").addEventListener("click",event=>{
  const key=event.target.closest("[data-info]")?.dataset.info;
  if(!key)return;
  dialog.classList.remove("photo-dialog","certificate-modal");
  dialogTitle.textContent={mission:"Về Sắc Nghi",team:"Đội ngũ thực hiện",credits:"Bản quyền & nguồn tư liệu"}[key];
  const body=document.createElement("div");
  body.className="sn-notes";
  body.append(document.getElementById("sn-"+key).content.cloneNode(true));
  dialogBody.replaceChildren(body);
  dialog.showModal();
  dialog.scrollTop=0;
});
document.querySelector("#sn-up").onclick=()=>{
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
};
window.renderGoldHome = goldHome;
window.renderExperiences = experiences;
window.renderArticleTrail = articleTrail;
route();
