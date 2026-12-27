"use strict";

const articles = [...window.editorialArticles,...issue];
const main = document.querySelector("main");
const nav = document.querySelector("#topnav");
const menu = document.querySelector(".menu-button");
const dialog = document.querySelector("#utility");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");
const goldEdition = document.body.classList.contains("gold-edition");
let photoSelection = null;

const sections = [
  { slug: "khoi-nghi", title: "Khởi nghi", text: "Đọc lịch tiết khí, tìm hiểu những ngày lễ và theo nhịp sinh hoạt của người Việt từ đầu xuân đến tháng Chạp.", ids: [1, 2, 3, 4, 5, 6, 7] },
  { slug: "tin-nguong", title: "Tín ngưỡng", text: "Từ đình làng đến điện thờ Mẫu, tìm hiểu những người được thờ phụng và những đổi thay trong đời sống tín ngưỡng.", ids: [8, 9, 10, 11, 12, 13, 14] },
  { slug: "nghi-le", title: "Nghi lễ", text: "Chuyện dâng hương, sắm lễ, giỗ chạp và cách giữ nếp thờ cúng trong gia đình hôm nay.", ids: [15, 16, 17, 18, 19, 20, 21] },
  { slug: "khong-gian", title: "Biểu tượng", text: "Từ bát hương trên bàn thờ đến hình nghê và sắc áo hầu đồng, mỗi chi tiết đều mang một câu chuyện.", ids: [22, 23, 24, 25, 26, 27, 28] },
  { slug: "chuyen-dan-gian", title: "Chuyện dân gian", text: "Huyền tích, giai thoại và những dấu tích còn lại trong đời sống hôm nay.", ids: [29, 30, 31, 32, 33, 34, 35] },
  { slug: "nguoi-giu-nep", title: "Người giữ nếp", text: "Gặp người thợ chạm gỗ, người làm hương và những gia đình gìn giữ phong tục qua nhiều thế hệ.", ids: [36, 37, 38, 39, 40, 41, 42] },
  { slug: "trai-nghiem", title: "Trải nghiệm", text: "Bày mâm ngũ quả, khám phá hồ sơ Đức Thánh Tản, thử sức với 12 tình huống và chuẩn bị cho ngày lễ.", ids: [43, 44, 45, 46, 47, 48] }
];
const goldSections = ["khoi-nghi", "tin-nguong", "nghi-le", "khong-gian", "chuyen-dan-gian", "nguoi-giu-nep", "trai-nghiem"]
  .map(slug => sections.find(section => section.slug === slug));

const shortLeads = {
  29: "Vân Cát và Vỉ Nhuế lưu giữ hai cách kể về lần đầu Thánh Mẫu Liễu Hạnh xuống trần.",
  30: "Từ một dấu ao dưới chân núi, lần theo ký ức Vạn Kiếp về những ngày quân Trần đóng trại.",
  31: "Từ bãi cát trong huyền tích đến lễ rước nước của các làng trên sông Hồng.",
  32: "Vì sao ba làng cùng ra sông Hồng lấy nước, mỗi làng lại giữ riêng một chóe và một chiếc gáo?",
  33: "Từ chuyện đón linh cữu bên bến sông đến lễ mở sắc phong ở đình Bình Kính.",
  34: "Mây vàng hay con thủy thần? Làng So lưu truyền hai câu chuyện về ba vị thành hoàng.",
  35: "Kho mũi tên đồng và dấu lò đúc đặt cạnh câu chuyện nỏ thần tại triển lãm Cổ Loa."
};

const esc = value => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[ch]);
const articlePath = article => snMagazinePath(article.id) || "#/bai/" + article.slug;
const sectionPath = slug => "#/chuyen-muc/" + slug;
const imagePath = (article, n) => article.section ? article.body.find(p=>p.n===n)?.src : "assets/" + article.id + "-" + n + ".webp";
const imageCaption = (article, n) => article.body.find(item => item.type === "figure" && item.n === n)?.text || article.place;
const normalize = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const topicLabels = ["Tất cả", "Tín ngưỡng", "Nghi lễ", "Nhớ ơn tiền nhân"];
const sourceLinks = {
  "Cổng thông tin điện tử tỉnh Hưng Yên, tư liệu về đền Hóa Dạ Trạch và đoàn rước": "https://hungyen.gov.vn/den-hoa-da-trach-c27755.html",
  "Cục Di sản văn hóa, hồ sơ lễ hội đình Chèm, lễ phục y và nghi thức rước nước": "https://dsvh.gov.vn/le-hoi-dinh-chem-1274",
  "Ban Quản lý Khu di tích Cổ Loa, triển lãm trực tuyến và tư liệu khảo cổ": "https://trungbayonline.thanhcoloa.vn/Event5/Index",
  "Trung tâm Di sản Thế giới UNESCO, hồ sơ Cổ Loa trong Danh sách dự kiến": "https://whc.unesco.org/en/tentativelists/7056/"
};

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem("sac-nghi-saved") || "[]");
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

let saved = new Set(readSaved());
let readerSize = 18;
let activeCollection = [];

const photoSizes = {"29-1": [960, 720], "29-2": [1440, 1080], "29-3": [825, 1100], "30-1": [359, 450], "30-2": [1440, 1080], "30-3": [1440, 1043], "31-1": [1440, 1080], "31-2": [826, 1100], "31-3": [1024, 560], "32-1": [1440, 960], "32-2": [1440, 1078], "32-3": [1440, 960], "33-1": [825, 1100], "33-2": [1440, 1080], "33-3": [1440, 899], "34-1": [960, 597], "34-2": [1440, 945], "34-3": [960, 640], "35-1": [1440, 960], "35-2": [825, 1100], "35-3": [1440, 1080]};
function figure(article, n, className = "") {
  const caption = imageCaption(article, n);
  const [w,h]=photoSizes[article.id+"-"+n]||[4,3];
  const image = `<img style="aspect-ratio:${w+' / '+h}" src="${imagePath(article, n)}" alt="${esc(caption.split(" Nguồn:")[0])}" ${className ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const preview = goldEdition ? `<button class="open-photo" type="button" data-photo="${n}" data-article="${article.id}" aria-label="Phóng to ảnh ${n}"><span aria-hidden="true">⤢</span>${image}</button>` : image;
  return `<figure class="${className}" style="--natural:${className?Math.min(750,Math.round(685*w/h),Math.max(560,Math.round(w*1.16))):Math.min(w,680,Math.round(660*w/h))}px">${preview}<figcaption>${esc(caption)}</figcaption></figure>`;
}

function renderCards(list) {
  return list.map(article => `<article>
    <a class="card-image" href="${articlePath(article)}" aria-label="${esc(article.title)}"><img loading="lazy" src="${imagePath(article, article.cover)}" alt=""></a>
    <div class="card-meta">${esc(article.place)} <span aria-hidden="true">·</span> <span>${article.genre}</span></div>
    <h3><a href="${articlePath(article)}">${esc(article.title)}</a></h3>
    <p>${esc(shortLeads[article.id])}</p>
  </article>`).join("");
}

function listing(list, max, heading = "") {
  activeCollection = list;
  const tags = topicLabels.filter(tag => tag === "Tất cả" || list.some(a => a.theme === tag));
  const size = max ?? list.length;
  return `${heading ? `<h2 class="collection-list-title">${esc(heading)}</h2>` : ""}<div class="filters" role="group" aria-label="Lọc bài theo chủ đề" data-limit="${size}">
    ${tags.map((tag, i) => `<button type="button" class="filter" data-filter="${esc(tag)}" aria-pressed="${i === 0}">${esc(tag)}</button>`).join("")}
  </div><div class="cards" id="cards">${renderCards(list.slice(0, size))}</div>`;
}

function home() {
  const lead = articles.find(a => a.id === 32);
  const featured = [articles[0], articles[2], articles[5], articles[1], articles[4], articles[6], lead];
  return `<div class="shell">
    <section class="hero" aria-labelledby="feature-title">
      <div class="hero-copy">
        <a class="eyebrow" href="${sectionPath("chuyen-dan-gian")}">Chuyện dân gian <span aria-hidden="true">·</span> Ký sự</a>
        <h1 id="feature-title">${esc(lead.title)}</h1>
        <p class="hero-summary">${esc(shortLeads[lead.id])}</p>
        <a class="read-button" href="${articlePath(lead)}">Đọc ký sự <span aria-hidden="true">→</span></a>
      </div>
      <figure class="hero-photo">
        <img fetchpriority="high" src="${imagePath(lead, 3)}" alt="Đoàn thuyền lấy nước sông Hồng trong lễ hội đình Chèm">
        <figcaption>Rước nước ở đình Chèm · Cổng thông tin điện tử Hà Nội</figcaption>
      </figure>
    </section>
    <section class="section" aria-labelledby="selected-title">
      <header class="section-header"><div><p class="eyebrow">Chuyên mục</p><h2 id="selected-title">Chuyện dân gian</h2></div><a class="view-link" href="${sectionPath("chuyen-dan-gian")}">Xem 7 bài <span aria-hidden="true">↗</span></a></header>
      ${listing(featured, 3)}
      <section class="place-strip" aria-labelledby="place-title">
        <h2 id="place-title">Theo dấu di sản</h2>
        <nav aria-label="Tìm bài theo địa danh">${articles.map(a => `<a href="${articlePath(a)}">${esc(a.place)} <span aria-hidden="true">↗</span></a>`).join("")}</nav>
      </section>
    </section>
  </div>`;
}

function collection(section, detail) {
  if(section.slug!=="trai-nghiem" && section.slug!=="chuyen-dan-gian") return magazine(section);
  const list = section.ids.map(id => articles.find(a => a.id === id));
  if (goldEdition && section.slug === "trai-nghiem" && window.renderExperiences) return window.renderExperiences(section, detail);
  const feature = goldEdition && window.sectionFeatures?.[section.slug];
  return `<section class="shell section collection" aria-labelledby="collection-title">
    ${illustratedHeader(section)}
    ${feature ? featuredSection(section,feature,detail) : ""}
    ${listing(list, undefined, goldEdition ? (feature ? "Đọc liên quan" : "Các bài trong chuyên mục") : "")}
  </section>`;
}

function readArticle(article) {
  if(article.section)return longRead(article);
  const seen=new Set();
  const contents = article.body.filter(item => item.type === "heading");
  const galleryCover = article.body.find(item => item.type === "figure" && item.n===1);
  const isSaved = saved.has(article.id);
  let headingIndex = 0;
  const enhanced = goldEdition && article.id === 32;
  const body = article.body.filter(item => item !== galleryCover).map(item => {
    if (item.type === "figure") return figure(article, item.n);
    if (item.type === "heading") {
      const index = headingIndex++;
      return `<h2 id="part-${index}">${esc(item.text)}</h2>`;
    }
    return `<p>${paragraph(item.text,seen)}</p>`;
  }).join("");
  const sources = article.refs.map(ref => `<li>${sourceLinks[ref] ? `<a href="${sourceLinks[ref]}" target="_blank" rel="noopener noreferrer">${esc(ref)}</a>` : esc(ref)}</li>`).join("");
  const articleSection = `<a class="eyebrow" href="${sectionPath("chuyen-dan-gian")}">Chuyện dân gian</a>`;
  return `<div class="progress" aria-hidden="true"></div><article class="shell reader${enhanced ? " reader-feature" : ""}">
    <header class="article-mast">
      ${goldEdition ? `<nav class="article-trail" aria-label="Đường dẫn đến bài"><a class="eyebrow" href="#/">Trang chủ</a><span aria-hidden="true">/</span>${articleSection}</nav>` : articleSection}
      <h1>${esc(article.title)}</h1>
      <p class="lead">${esc(article.lead)}</p>
      ${credit(article)}</header>
    ${galleryCover ? figure(article, galleryCover.n, "article-topfigure") : ""}
    <div class="article-layout">
      <details class="article-toc"><summary>Trong bài</summary>
        <ul>${contents.map((h, i) => `<li><button type="button" data-jump="part-${i}">${esc(h.text)}</button></li>`).join("")}<li><button type="button" data-jump="sources">Tài liệu tham khảo</button></li></ul>
      </details>
      <div class="article-body" style="--reader-size:${readerSize}px">
        ${body}<details id="sources"><summary>Tài liệu tham khảo</summary><ul>${sources}</ul></details>
        <a class="stampLink" href="${hubURL}/dau-${article.id}">${tr("Trải nghiệm · Nhận dấu","Experiences · Collect a stamp")} →</a>${nextReading(article)}
        ${goldEdition && window.renderArticleTrail ? window.renderArticleTrail(article) : ""}
      </div>
    </div>
  </article>`;
}

function chemGuide() {
  return `<section class="rite-guide" aria-labelledby="rite-title">
    <h3 id="rite-title">Theo đường rước nước</h3>
    <ol>
      <li><strong>Sân đình</strong><span>Đoàn làm lễ trước khi xuống bến.</span></li>
      <li><strong>Giữa sông Hồng</strong><span>Chủ tế múc nước vào ba chóe.</span></li>
      <li><strong>Trở về đình</strong><span>Nước được đưa vào dùng trong lễ mộc dục.</span></li>
    </ol>
    <span class="rite-source">Theo hồ sơ của Cục Di sản văn hóa</span>
    <figure id="rite-film" class="rite-film" tabindex="-1">
      <video controls playsinline preload="none" poster="assets/32-3.webp" aria-label="Tư liệu năm 2017 về lễ rước nước hội đình Chèm">
        <source src="https://cdn-v.vtcnews.vn/files/video_new/2017/06/10/20170608155844-dinh-chem-1000.mp4" type="video/mp4">
      </video>
      <figcaption>Đoàn rước xuống thuyền, lấy nước giữa sông Hồng rồi đưa về đình. Video tư liệu năm 2017 của VietNamNet, đăng trên VTC News.
        
      </figcaption>
    </figure>
  </section>`;
}

function nextReading(article) {
  const next = storyById(({29:34,34:33,33:32,32:31,31:30,30:35,35:29})[article.id]);
  return `<aside class="next-reading"><p class="eyebrow">Đọc tiếp</p><a href="${articlePath(next)}">
    <img src="${imagePath(next, 3)}" loading="lazy" alt="">
    <span><strong>${esc(next.title)}</strong><span>${esc(shortLeads[next.id])}</span></span>
    <span aria-hidden="true">↗</span>
  </a></aside>`;
}

let guideObserver;
history.scrollRestoration = "manual";
// Keep live controls and their listeners per browser history entry.
const activityViews = new Map();
let activeView = null, viewCounter=0;
function suspendActivity(){
 if (!activeView || !main.querySelector('.activity')) return;
 const content=document.createDocumentFragment();
 content.append(...main.childNodes);
 activityViews.set(activeView,{content,lang:isEN});
 if(activityViews.size>12)activityViews.delete(activityViews.keys().next().value);
 activeView=null;
}
function checkpoint(){
  const selected=attr=>main.querySelector("["+attr+"][aria-pressed=true]")?.getAttribute(attr);
  const snapshot={activity:activeView,y:scrollY, page:Number(main.querySelector(".folio")?.dataset.current||0), cover:orbitIndex, photo:!!main.querySelector(".is-photo"), filter:selected("data-filter"),
    archive:selected("data-archive-year"), split:main.querySelector(".wipe input")?.value, year:selected("data-timeline-year"),
    excerpt:main.querySelector(".section-feature details")?.open, sources:main.querySelector("#sources")?.open,
    geo:mapState.place.id, view:mapState.view, jar:selected("data-jar"),stop:selected("data-heritage-stop")};
  history.replaceState({...history.state,reader:snapshot},"");
}
function restorePage(state) {
  if(!state)return;
  const pick=(key,value)=>{if(value!=null)main.querySelector('['+key+'="'+CSS.escape(String(value))+'"]')?.click()};
  pick("data-filter",state.filter);
  pick("data-archive-year",state.archive);
  pick("data-timeline-year",state.year);
  pick("data-heritage-stop",state.stop);
  pick("data-jar",state.jar);
  if(state.photo)main.querySelector('.flip-cover')?.click();
  const range=main.querySelector('.wipe input');
  if(range&&state.split){range.value=state.split;range.dispatchEvent(new Event("input",{bubbles:true}))}
  for(const [selector,val] of [['.section-feature details',state.excerpt],['#sources',state.sources]]){
   const el=main.querySelector(selector);if(el)el.open=!!val;
  }
}
function route(moveFocus = false,state=null) {
  guideObserver?.disconnect();
  stopVoice();
  if(state)orbitIndex=state.cover;
  const requested = location.hash.replace(/^#\/?/, "");
  const [kind, slug, detail] = requested.split("/");
  const article = kind === "bai" && articles.find(a => a.slug === slug);
  if(article && snMagazinePath(article.id)){
    location.replace(snMagazinePath(article.id));
    return;
  }
  const section = kind === "chuyen-muc" && sections.find(s => s.slug === slug);
  const map = goldEdition && kind === "ban-do" && window.renderHeritageMap;
  const missing = goldEdition && requested && !article && !section && !map && requested!=="ho-chieu" && kind!=="vong-nam";
  const tool=experienceKey(kind,slug,detail,article)
  const current = tool?'trai-nghiem':section?.slug || article?.section || (article && "chuyen-dan-gian");
  const homeLink = goldEdition ? `<a class="nav-home" aria-label="Trang chủ" href="#/" ${!requested ? 'aria-current="page"' : ""}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/></svg><span>Trang chủ</span></a>` : "";
  nav.innerHTML = homeLink + (goldEdition ? goldSections : sections).map(s => `<a href="${sectionPath(s.slug)}" ${s.slug === current ? 'aria-current="page"' : ""}>${esc(s.title)}</a>`).join("");
  nav.insertAdjacentHTML("beforeend",'<a class="mobile-shortcut" href="#/ban-do">Bản đồ di sản</a><a class="mobile-shortcut" href="#/ho-chieu">Hộ chiếu di sản</a>');
  closeMenu();
  const showHome = window.renderGoldHome || home;

  suspendActivity();
  const savedView=tool && state?.activity && activityViews.get(state.activity);
  const resume=savedView && savedView.lang===isEN;
  if(resume){
    activityViews.delete(state.activity);
    main.replaceChildren(savedView.content);
    document.body.classList.add('exploring');
  }else{
  main.innerHTML = tool && toolPanel(tool) || (kind==="nghe" ? tourPage(slug) : article ? readArticle(article) : section ? collection(section, detail) : map ? map(slug,false,state) : requested==="ho-chieu" ? folio.render(state?.page) : missing
    ? '<section class="shell missing-page"><h1>Không tìm thấy trang</h1><p>Đường dẫn có thể sai hoặc bài chưa có trong bản này.</p><a class="view-link" href="#/">← Về trang chủ</a> <button type="button" class="bare" data-open="search">Tìm bài</button></section>'
    : showHome(state));
  if(tool)enterTool(tool,state)
  else document.body.classList.remove('exploring')
  }
  activeView=tool&&main.querySelector('.activity')?(state?.activity||location.hash+'@'+performance.timeOrigin+':'+(++viewCounter)):null;
  document.title = kind==="nghe" ? "Thuyết minh di tích · Sắc Nghi" : article || section ? `${(article || section).title} — Sắc Nghi` : map ? "Bản đồ di sản — Sắc Nghi" : requested==="ho-chieu" ? "Hộ chiếu di sản — Sắc Nghi" : missing ? "Không tìm thấy trang — Sắc Nghi" : "Sắc Nghi — Tạp chí văn hóa & di sản";
  if(tool&&tool!=='tan-vien')document.title=tr("Trải nghiệm","Experiences")+" · Sắc Nghi";
  if (dialog.open) dialog.close();
  if(article&&!tool){attachTools(article);setupEdition(article)}else clearInterval(window.socialTimer);
  if(!resume){restorePage(state);initWheel()}
  const demo=!tool&&detail==="trai-nghiem"&&article?main.querySelector('.studioBox,.tray,.playBox'):null
  if(demo?.matches("details"))demo.open=true
  const target = tool?null:kind==="vong-nam"?main.querySelector('.yearWheel'):demo?demo:article && detail==="video" ? main.querySelector("#rite-film") : detail==="trich-doan" ? main.querySelector("#gioi-thieu") : null;
  if(moveFocus)main.focus({preventScroll:true});
  if(target&&!state)target.scrollIntoView({block:"start"});
  else window.scrollTo({top:state?.y ?? (tool?main.getBoundingClientRect().top+scrollY:0),behavior:"instant"});
  if(resume){
    const view=activeView, y=state.y;
    // Let the browser finish restoring history before setting the reading position.
    requestAnimationFrame(()=>{if(view===activeView)window.scrollTo({top:y,behavior:'instant'})});
  }
  guideObserver=wireArticle();tally(main.querySelector(".playBox"));
}
document.addEventListener("click",e=>{
 const direct=e.target.closest('a[href]');
 if(direct && [8,25,38,12].some(id=>snMagazinePath(id)===direct.getAttribute("href"))){
   if(dialog.open)dialog.close();
   checkpoint();
   history.replaceState({...history.state,magReturn:true},'')
   return;
 }
 const link=e.target.closest('a[href^="#/"]');
 if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 if(dialog.open)dialog.close();
 checkpoint();
 const href=link.getAttribute("href");
 if(location.hash!==href){
 const from=location.hash===hubURL?{y:scrollY,href}:history.state?.originHub
 history.pushState({originHub:from},"",href)
 }
 route(true);
});
window.addEventListener("popstate",event=>route(true,event.state?.reader));
function resultList(list, empty) {
  return list.length ? list.map(a => `<a class="result" href="${articlePath(a)}">${esc(a.title)}</a>`).join("") : `<p class="empty">${empty}</p>`;
}

function openUtility(type) {
  dialog.classList.remove("photo-dialog");
  photoSelection = null;
  if (type === "saved") {
    dialogTitle.textContent = "Bài đã lưu";
    dialogBody.innerHTML = resultList(articles.filter(a => saved.has(a.id)), "Chưa có bài nào được lưu.");
    dialog.showModal();
    return;
  }
  dialogTitle.textContent = "Tìm bài";
  dialogBody.innerHTML = '<label class="sr" for="search-input">Từ khóa tìm kiếm</label><input id="search-input" type="search" autocomplete="off" placeholder="Tên bài, tác giả, địa danh, chuyên mục…"><div id="results" aria-live="polite"></div>';
  const input = dialogBody.querySelector("input");
  const results = dialogBody.querySelector("#results");
  const update = () => {
    const query = normalize(input.value.trim());
    const prayerResults=prayerLinks(query)
    const normalResults=searchSite(query)
    results.innerHTML=prayerResults+(prayerResults&&normalResults.includes('class="empty"')?'':normalResults);
  };
  input.addEventListener("input", update);
  update();
  dialog.showModal();
  input.focus();
  dialog.scrollTop=0;
}

function showPhoto(article, n, open = false) {
  photoSelection = { article, n };
  dialog.classList.add("photo-dialog");
  dialogTitle.textContent = article.place;
  const photo = imageCaption(article, n);
  const position = article.body.filter(item => item.type === "figure").findIndex(item => item.n === n) + 1;
  dialogBody.innerHTML = `<figure><img src="${imagePath(article, n)}" alt="${esc(photo.split(" Nguồn:")[0])}"><figcaption>${esc(photo)}</figcaption></figure>
    <div class="photo-controls" aria-label="Đổi ảnh">
      <button type="button" data-photo-step="-1" aria-label="Ảnh trước">←</button><span aria-live="polite">${position} / ${article.body.filter(item => item.type === "figure").length}</span><button type="button" data-photo-step="1" aria-label="Ảnh tiếp theo">→</button>
    </div>`;
  if (open) dialog.showModal();
}

function stepPhoto(direction) {
  if (!photoSelection) return;
  const { article, n } = photoSelection;
  const numbers = article.body.filter(item => item.type === "figure").map(item => item.n);
  const next = (numbers.indexOf(n) + direction + numbers.length) % numbers.length;
  showPhoto(article, numbers[next]);
  dialogBody.querySelector('[data-photo-step="' + direction + '"]').focus();
}

function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("click", event => {
  if (nav.classList.contains("open") && !menu.contains(event.target)) closeMenu();
  if (event.target.closest("[data-skip]")) {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
    return;
  }
  const button = event.target.closest("button");
  if (!button) {
    if (dialog.open && event.target.closest(".result")) dialog.close();
    return;
  }
  const { open, filter, save, jump } = button.dataset;
  if (open) openUtility(open);
  if (button.hasAttribute("data-close")) dialog.close();
  if (button.dataset.photo) showPhoto(articles.find(a => a.id === Number(button.dataset.article)), Number(button.dataset.photo), true);
  if (button.dataset.photoStep) stepPhoto(Number(button.dataset.photoStep));
  if (button === menu) {
    const expanded = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(expanded));
  }
  if (filter) {
    const bar = button.parentElement;
    bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    const items = filter === "Tất cả" ? activeCollection : activeCollection.filter(a => a.theme === filter);
    main.querySelector("#cards").innerHTML = renderCards(items.slice(0, Number(bar.dataset.limit)));
  }
  if (save) {
    const id = Number(save);
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    const notice = main.querySelector(".save-hint");
    try {
      localStorage.setItem("sac-nghi-saved", JSON.stringify([...saved]));
      notice.textContent = "";
    } catch {
      notice.textContent = "Không thể lưu trên thiết bị. Thay đổi chỉ có hiệu lực đến khi tải lại trang.";
    }
    button.setAttribute("aria-pressed", String(saved.has(id)));
    button.textContent = saved.has(id) ? "Đã lưu" : "Lưu bài";syncSaved(id);
  }
  if (jump) {
    const target = document.getElementById(jump);
    if (jump === "sources") target.open = true;
    target.scrollIntoView({ block: "start" });
  }
});

dialog.addEventListener("keydown", event => {
  if (!photoSelection || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  stepPhoto(event.key === "ArrowRight" ? 1 : -1);
});
dialog.addEventListener("close", () => { photoSelection = null; });


window.addEventListener("scroll", () => {
  const progress = main.querySelector(".progress");
  const available = document.documentElement.scrollHeight - innerHeight;
  if (progress && available > 0) progress.style.width = (scrollY / available * 100) + "%";
}, { passive: true });

window.addEventListener("pageshow",e=>{
 const entry=history.state
 if(entry?.magReturn && entry.reader && (e.persisted||performance.getEntriesByType("navigation")[0]?.type==="back_forward")){
   const dest=location.href, y=entry.reader.y
   history.replaceState({...entry,magReturn:false},'')
   if(!e.persisted)route(false,entry.reader)
   let cancel=false
   const stop=()=>{cancel=true}
   const inputs=['touchstart','pointerdown','keydown','wheel']
   inputs.forEach(n=>window.addEventListener(n,stop,{once:true,passive:true}))
   function restore(){if(!cancel&&location.href===dest)scrollTo({top:y,behavior:'instant'})}
   requestAnimationFrame(()=>requestAnimationFrame(restore))
   document.fonts.ready.then(restore)
   setTimeout(()=>{restore();inputs.forEach(n=>window.removeEventListener(n,stop))},320)
   return
 }
 if(!e.persisted && history.state?.reader && performance.getEntriesByType("navigation")[0]?.type==="back_forward")route(false,history.state.reader)
});
if (!goldEdition) route();
