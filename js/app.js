// Giao diện, định tuyến và tương tác
{
/* ---- SVG illustrations ---- */
const P={bep:['#8e0e0e','#f6ad1a'],dinh:['#005f73','#f6ad1a'],quat:['#8e0e0e','#4d8055'],but:['#f7eedb','#8e0e0e'],huong:['#4d8055','#f6ad1a'],sac:['#f6ad1a','#8e0e0e'],ngua:['#005f73','#f7eedb'],dan:['#4d8055','#8e0e0e'],song:['#005f73','#f6ad1a'],nui:['#4d8055','#005f73'],thap:['#8e0e0e','#f6ad1a'],banh:['#4d8055','#f6ad1a']};
const motif={
 bep:(a,b)=>`<circle cx="200" cy="170" r="70" fill="${b}"/><path d="M150 210h100l-14 50h-72z" fill="#2a1a12"/><path d="M175 205c-10-30 20-40 10-70 30 20 30 50 15 70zM205 205c-5-20 15-30 10-50 20 15 18 35 8 50z" fill="#f7eedb"/><path d="M120 260h160" stroke="#2a1a12" stroke-width="10" stroke-linecap="round"/>`,
 dinh:(a,b)=>`<path d="M60 180Q200 90 340 180l-20 4H80z" fill="#2a1a12"/><path d="M58 182q-14-4-18-20M342 182q14-4 18-20" stroke="#2a1a12" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="95" y="184" width="210" height="70" fill="#f7eedb"/><rect x="120" y="184" width="12" height="70" fill="#8e0e0e"/><rect x="268" y="184" width="12" height="70" fill="#8e0e0e"/><rect x="175" y="200" width="50" height="54" rx="25" fill="${b}"/><rect x="60" y="254" width="280" height="14" fill="#2a1a12"/>`,
 quat:(a,b)=>`<path d="M200 250L90 140A150 150 0 0 1 310 140z" fill="${b}"/><path d="M200 250L90 140A150 150 0 0 1 310 140z" fill="none" stroke="#f6ad1a" stroke-width="4"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M200 250L${90+i*36.6} ${140-Math.sin(i/6*Math.PI)*44}" stroke="#f6ad1a" stroke-width="2"/>`).join('')}<circle cx="200" cy="250" r="10" fill="#f6ad1a"/>`,
 but:(a,b)=>`<rect x="110" y="70" width="180" height="200" fill="#fffaf0" stroke="${b}" stroke-width="4"/><path d="M160 120q40-10 70 10t-20 60q-40 30 10 60" fill="none" stroke="#2a1a12" stroke-width="16" stroke-linecap="round"/><rect x="248" y="226" width="26" height="26" fill="${b}"/><path d="M300 60l-70 120" stroke="#4d8055" stroke-width="10" stroke-linecap="round"/>`,
 huong:(a,b)=>`<path d="M140 200h120l-14 60h-92z" fill="${b}"/><rect x="130" y="190" width="140" height="16" rx="6" fill="#8e0e0e"/>${[180,200,220].map(x=>`<path d="M${x} 190V100" stroke="#8e0e0e" stroke-width="4"/><path d="M${x} 96c-12-18 12-24 0-44" stroke="#f7eedb" stroke-width="3" fill="none"/>`).join('')}`,
 sac:(a,b)=>`<rect x="80" y="90" width="240" height="160" rx="6" fill="#fffaf0"/><rect x="80" y="90" width="240" height="160" rx="6" fill="none" stroke="${b}" stroke-width="6"/>${[0,1,2,3,4].map(i=>`<path d="M${270-i*40} 115v110" stroke="#2a1a12" stroke-width="6" stroke-dasharray="14 8"/>`).join('')}<rect x="110" y="190" width="40" height="40" fill="${b}"/>`,
 ngua:(a,b)=>`<path d="M120 240l30-70q10-40 60-40l40-30 10 20-20 20q30 10 30 50l10 50h-20l-10-40-60 10-20 50z" fill="#f6ad1a"/><circle cx="252" cy="108" r="4" fill="#2a1a12"/><path d="M210 132q-10-30 20-40" stroke="#8e0e0e" stroke-width="10" fill="none"/>`,
 dan:(a,b)=>`<circle cx="180" cy="200" r="70" fill="#f6ad1a"/><circle cx="180" cy="200" r="16" fill="#2a1a12"/><rect x="236" y="70" width="18" height="120" rx="4" transform="rotate(35 245 130)" fill="#2a1a12"/><path d="M160 150l90-60M168 156l90-60" stroke="#f7eedb" stroke-width="2"/>`,
 song:(a,b)=>`<path d="M0 220q50-30 100 0t100 0 100 0 100 0v80H0z" fill="#004454"/><path d="M110 200q90-60 180 0q-60 30-180 0z" fill="${b}"/><path d="M280 200l40-26v52z" fill="${b}"/><circle cx="150" cy="196" r="6" fill="#2a1a12"/><circle cx="320" cy="80" r="30" fill="#f7eedb"/>`,
 nui:(a,b)=>`<path d="M0 260L110 120l70 80 70-120 150 180z" fill="${b}"/><path d="M0 300L140 190l80 60 80-40 100 90z" fill="#2a1a12" opacity=".55"/><circle cx="300" cy="90" r="28" fill="#f6ad1a"/>`,
 thap:(a,b)=>`${[0,1,2,3,4].map(i=>`<rect x="${160+i*6}" y="${250-i*38}" width="${80-i*12}" height="30" fill="${b}"/><path d="M${148+i*6} ${250-i*38}h${104-i*12}" stroke="#2a1a12" stroke-width="8" stroke-linecap="round"/>`).join('')}<path d="M200 60v34" stroke="#2a1a12" stroke-width="6"/>`,
 banh:(a,b)=>`<rect x="130" y="120" width="140" height="140" fill="#2f6b3a"/><path d="M130 165h140M130 215h140M175 120v140M225 120v140" stroke="#f7eedb" stroke-width="5"/><rect x="130" y="120" width="140" height="140" fill="none" stroke="#1d4a26" stroke-width="6"/>`
};
const art=(k,w=400,h=300)=>{const [a,b]=P[k]||P.dinh;return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label=""><rect width="400" height="300" fill="${a}"/><g style="fill:#ffffff1f;--c2:${a}"><use href="#may" x="-20" y="10" width="160" height="80"/><use href="#may" x="270" y="200" width="150" height="75"/></g>${motif[k]?motif[k](a,b):''}</svg>`};

/* ---- helpers ---- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat=k=>C.find(c=>c.k===k);
const fd=s=>{const [y,m,d]=s.split('-');return `${d}/${m}/${y}`};
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=new Date();today.setHours(0,0,0,0);
const card=(x,cls='card')=>`<a class="${cls}" href="#bai-${x.id}"><div class="im">${art(x.a)}</div><div><span class="tag">${esc(cat(x.c).n)}</span>${cls==='row'?`<h3>${esc(x.t)}</h3><p>${esc(x.s)}</p><div class="m">${esc(x.ty)} · ${esc(x.loc)} · ${fd(x.dt)}</div>`:`<h3 style="margin-top:8px">${esc(x.t)}</h3><p>${esc(x.s)}</p><div class="m">${esc(x.au)} · ${fd(x.dt)}</div>`}</div></a>`;
let saved=[];try{saved=JSON.parse(localStorage.getItem('sacnghi-saved')||'[]')}catch(e){}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)};

/* header dates */
const W=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
$('#dDuong').textContent=`${W[today.getDay()]}, ${today.getDate()}/${today.getMonth()+1}/${today.getFullYear()}`;
// Âm lịch: các tháng âm quanh mùa lễ Tết 2026–2027 (ngày mùng 1 theo dương lịch)
{const M=[['2026-11-09','tháng Mười'],['2026-12-09','tháng Mười Một'],['2027-01-08','tháng Chạp'],['2027-02-06','tháng Giêng'],['2027-03-08','tháng Hai']];
 let lab='';for(let i=M.length-1;i>=0;i--){const s=pd(M[i][0]);if(today>=s){const dd=Math.round((today-s)/864e5)+1;lab=`${dd} ${M[i][1]}, ${i>=3?'Đinh Mùi':'Bính Ngọ'}`;break}}
 if(lab)$('#dAm').textContent=lab;}

/* menu: chuyên mục + chuyên mục con */
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const subUrl=(k,s)=>`#cm-${k}--${slug(s)}`;
$('#menuList').innerHTML=`<li><a href="#home" class="hm" data-k="home" aria-label="Trang chủ"><svg viewBox="0 0 24 24"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg></a></li>`+C.map(c=>`<li><a href="#cm-${c.k}" data-k="${c.k}">${c.n}</a><ul class="subm">${c.sub.map(s=>`<li><a href="${subUrl(c.k,s)}">${s}</a></li>`).join('')}</ul></li>`).join('');
$('#sitemap').innerHTML=`<li><a href="#home">Trang chủ</a></li>`+C.map(c=>`<li><a href="#cm-${c.k}">${c.n}</a></li>`).join('')+`<li><a href="#lich">Lịch lễ hội</a></li><li><a href="#an-pham">Ấn phẩm E-Magazine</a></li>`;
$('#burger').onclick=e=>{const m=$('#menu');m.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',m.classList.contains('open'))};

/* dải Sự kiện dưới menu */
{const nx=EV.find(e=>pd(e.d)>=today);
 $('#evStrip').innerHTML=`<a href="#bai-ong-cong-ong-tao">Chuyên đề “Tết trong nếp nhà”</a>`+(nx?`<a href="#lich">${nx.n} · ${nx.am} (${fd(nx.d)}) · còn ${Math.round((pd(nx.d)-today)/864e5)} ngày</a>`:'')+`<a href="#an-pham">E-Magazine số ${ISSUES[0].no}: ${ISSUES[0].t}</a>`;}

/* search */
const doSearch=q=>{q=q.trim().toLowerCase();const r=q?A.filter(x=>(x.t+' '+x.s+' '+x.loc+' '+x.sub+' '+cat(x.c).n).toLowerCase().includes(q)):[];
 $('#sres').innerHTML=q?(r.length?r.map(x=>`<li><a href="#bai-${x.id}">${esc(x.t)}</a><small>${esc(cat(x.c).n)} · ${esc(x.sub)} · ${esc(x.ty)}</small></li>`).join(''):`<li>Không tìm thấy bài phù hợp với “${esc(q)}”.</li>`):''};
const openDrop=()=>{$('#drop').classList.add('open');$('#q2').focus()};
$('#bTim').onclick=()=>{$('#drop').classList.toggle('open');if($('#drop').classList.contains('open'))$('#q2').focus()};
$('#fTim1').onsubmit=e=>{e.preventDefault();$('#q2').value=$('#q1').value;openDrop();doSearch($('#q1').value)};
$('#fTim2').onsubmit=e=>{e.preventDefault();doSearch($('#q2').value)};
$('#q2').oninput=e=>doSearch(e.target.value);
$('#bLich').onclick=()=>{location.hash==='#lich'?$('#lich')?.scrollIntoView({behavior:'smooth'}):location.hash='lich'};

/* khối dùng chung */
const byNew=[...A].sort((a,b)=>b.dt.localeCompare(a.dt));
const byView=[...A].sort((a,b)=>b.v-a.v);
const thumb=x=>`<a class="th" href="#bai-${x.id}"><div class="im">${art(x.a)}</div><div><h3>${esc(x.t)}</h3><p>${esc(x.s)}</p></div></a>`;
const mostRead=(list,n=10,title='Đọc nhiều')=>`<div class="most"><h2>${title}</h2><ol>${list.slice(0,n).map(x=>`<li><a href="#bai-${x.id}">${esc(x.t)}</a><small>${esc(cat(x.c).n)} · ${x.v.toLocaleString('vi-VN')} lượt đọc</small></li>`).join('')}</ol></div>`;
const sendBox=`<div class="send"><h3>Gửi tin bài</h3><p>Bạn có tư liệu, ảnh lễ hội hay câu chuyện về nếp xưa ở quê mình? Hãy cộng tác cùng Sắc Nghi.</p><a class="btn y" href="#home">Hướng dẫn gửi bài</a></div>`;
const catBlock=c=>{const it=byNew.filter(x=>x.c===c.k);if(!it.length)return '';
 return `<section class="cb"><div class="cbh"><h2><a href="#cm-${c.k}">${c.n}</a></h2><nav class="cbs" aria-label="${c.n}">${c.sub.map(s=>`<a href="${subUrl(c.k,s)}">${s}</a>`).join('')}</nav></div>
 <div class="cbb"><div class="big">${card(it[0])}</div><div>${it.slice(1,4).map(thumb).join('')}</div></div></section>`};
const cover=(i)=>`<svg viewBox="0 0 300 400" role="img" aria-label="Bìa E-Magazine số ${i.no}"><rect width="300" height="400" fill="${i.col}"/><g style="fill:#ffffff22;--c2:${i.col}"><use href="#may" x="-30" y="250" width="220" height="110"/><use href="#may" x="150" y="60" width="180" height="90"/></g><use href="#trien" x="22" y="22" width="54" height="54"/><text x="278" y="44" text-anchor="end" font-family="Be Vietnam Pro,sans-serif" font-size="15" font-weight="600" fill="#f7eedb">Số ${i.no}</text><text x="278" y="64" text-anchor="end" font-family="Be Vietnam Pro,sans-serif" font-size="13" fill="#f7eedbcc">${i.m}</text><circle cx="150" cy="200" r="62" fill="#f6ad1a"/><circle cx="150" cy="200" r="62" fill="none" stroke="#f7eedb" stroke-width="2" stroke-dasharray="3 6"/>${i.t.split(' ').reduce((L,w)=>{const l=L[L.length-1];(l+' '+w).trim().length>16?L.push(w):L[L.length-1]=(l+' '+w).trim();return L},['']).map((l,j)=>`<text x="22" y="${318+j*28}" font-family="Noto Serif,serif" font-size="24" font-weight="700" fill="#fff">${esc(l)}</text>`).join('')}</svg>`;

/* ---- HOME ---- */
const heroArt=`<svg class="art" viewBox="0 0 640 460" role="img" aria-label="Minh họa cổng tam quan, đèn lồng và mây lành">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a7187"/><stop offset="1" stop-color="#005f73"/></linearGradient></defs>
<rect width="640" height="460" rx="24" fill="url(#sky)"/>
<circle cx="470" cy="130" r="86" fill="#f6ad1a"/><circle cx="470" cy="130" r="86" fill="none" stroke="#f7eedb" stroke-width="2" stroke-dasharray="4 8"/>
<g fill="#0b7a90" style="--c2:#005f73"><use href="#may" x="20" y="70" width="200" height="100"/><use href="#may" x="420" y="210" width="220" height="110"/></g>
<path d="M0 380q160-40 320 0t320 0v80H0z" fill="#4d8055"/>
<!-- cổng tam quan -->
<g>
<rect x="160" y="250" width="320" height="150" fill="#f7eedb"/>
<rect x="160" y="250" width="320" height="150" fill="#000" opacity="0"/>
<rect x="282" y="290" width="76" height="110" rx="38" fill="#2a1a12"/>
<rect x="190" y="310" width="52" height="90" rx="26" fill="#2a1a12" opacity=".8"/>
<rect x="398" y="310" width="52" height="90" rx="26" fill="#2a1a12" opacity=".8"/>
<rect x="160" y="250" width="14" height="150" fill="#8e0e0e"/><rect x="466" y="250" width="14" height="150" fill="#8e0e0e"/><rect x="262" y="250" width="12" height="150" fill="#8e0e0e"/><rect x="366" y="250" width="12" height="150" fill="#8e0e0e"/>
<path d="M130 256Q320 200 510 256l-14 10H144z" fill="#8e0e0e"/>
<path d="M132 256q-20-2-26-24M508 256q20-2 26-24" stroke="#8e0e0e" stroke-width="10" fill="none" stroke-linecap="round"/>
<rect x="240" y="196" width="160" height="50" fill="#f7eedb"/>
<rect x="290" y="206" width="60" height="30" fill="#8e0e0e"/><text x="320" y="227" font-family="Noto Serif,serif" font-size="15" font-weight="700" fill="#f6ad1a" text-anchor="middle">SẮC NGHI</text>
<path d="M210 200Q320 150 430 200l-12 8H222z" fill="#8e0e0e"/>
<path d="M212 200q-18-2-22-22M428 200q18-2 22-22" stroke="#8e0e0e" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="320" cy="158" r="9" fill="#f6ad1a"/>
<rect x="130" y="398" width="380" height="16" fill="#2a1a12"/>
</g>
<!-- đèn lồng -->
<g><path d="M110 40v70M540 40v40" stroke="#f7eedb" stroke-width="2"/>
<ellipse cx="110" cy="132" rx="26" ry="32" fill="#8e0e0e"/><rect x="98" y="96" width="24" height="8" fill="#f6ad1a"/><rect x="98" y="160" width="24" height="8" fill="#f6ad1a"/><path d="M110 168v22" stroke="#f6ad1a" stroke-width="3"/>
<ellipse cx="540" cy="100" rx="20" ry="25" fill="#8e0e0e" opacity=".9"/><rect x="531" y="72" width="18" height="6" fill="#f6ad1a"/><path d="M540 125v18" stroke="#f6ad1a" stroke-width="3"/></g>
<!-- cây đa -->
<g><rect x="560" y="300" width="18" height="90" fill="#2a1a12"/><circle cx="570" cy="290" r="54" fill="#3d6b44"/><circle cx="535" cy="310" r="34" fill="#4d8055"/></g>
</svg>`;

const home=()=>{
 const pool=byNew.filter(x=>!x.mm&&x.ty!=='Tin'&&x.id!=='ong-cong-ong-tao');
 const lead=pool[0],side=pool.slice(1,4);
 const cd=A.filter(x=>x.cd);const cdLead=cd.find(x=>x.id==='ong-cong-ong-tao');
 return `
<section class="hero"><div class="wrap">
 <div>
  <span class="tag">E-Magazine · Chuyên đề tháng Chạp</span>
  <h1>Tết trong nếp nhà</h1>
  <p>Từ gian bếp tiễn ông Táo đến mâm cỗ giao thừa: chuyên đề 12 kỳ đi qua những nghi lễ cuối năm, đầu xuân và ý nghĩa còn lại trong đời sống hôm nay.</p>
  <div class="cta"><a class="btn y" href="#bai-emag-tet">Đọc E-Magazine</a><a class="btn o" href="#bai-ong-cong-ong-tao">Kỳ 1: Tiễn ông Táo</a></div>
  <p class="meta" style="margin-top:18px">Longform · Podcast · Infographic</p>
 </div>
 ${heroArt}
</div></section>

<section class="band"><div class="wrap top">
 <div class="big">${card(lead)}</div>
 <div>${side.map(thumb).join('')}</div>
 <div class="latest"><h2>Mới nhất</h2><ul>${byNew.slice(0,6).map(x=>`<li><a href="#bai-${x.id}">${esc(x.t)}</a><small>${esc(cat(x.c).n)} · ${fd(x.dt)}</small></li>`).join('')}</ul></div>
</div>
<div class="wrap"><p class="note">Bài viết, lượt đọc, lịch và ấn phẩm trên trang là nội dung mẫu để trình bày giao diện.</p></div></section>

<section class="band" id="lich" style="background:var(--paper)"><div class="wrap">
 <div class="sec-h"><h2>Lịch nghi lễ &amp; lễ hội</h2><p>Các lễ tiết và lễ hội sắp diễn ra. Lọc theo vùng miền, chuyển tháng để xem ngày.</p></div>
 <div class="cal">
  <div class="month"><h3><button type="button" id="mPrev" aria-label="Tháng trước">‹</button><span id="mTit"></span><button type="button" id="mNext" aria-label="Tháng sau">›</button></h3><div class="mg" id="mGrid"></div></div>
  <div><div class="evf" id="evf"></div><div class="evs" id="evs"></div></div>
 </div>
 <p class="note">Ngày lễ được quy đổi Âm – Dương cho mùa Tết Đinh Mùi 2027.</p>
</div></section>

<section class="band guides"><div class="wrap">
 <div class="sec-h"><h2>Chỉ dẫn thực hành</h2><p>Các bước ngắn gọn, đúng nếp cho những nghi lễ trong gia đình.</p><a href="${subUrl('nghi-le','Chỉ dẫn thực hành')}">Tất cả chỉ dẫn →</a></div>
 <div class="gg">${GUIDES.map(g=>`<a class="gc" href="#bai-${g.id}"><span class="n">Chỉ dẫn · ${g.st.length} bước</span><h3>${g.t}</h3><ol>${g.st.map(s=>`<li>${s}</li>`).join('')}</ol></a>`).join('')}</div>
</div></section>

<section class="band"><div class="wrap main2">
 <div>${C.filter(c=>c.k!=='trai-nghiem').map(catBlock).join('')}</div>
 <aside>${mostRead(byView)}${sendBox}</aside>
</div></section>

<section class="band cdband"><div class="wrap">
 <div class="sec-h"><h2>Chuyên đề: Tết trong nếp nhà</h2><p>Loạt bài, podcast và infographic về nghi lễ cuối năm, đầu xuân.</p></div>
 <div class="cdl"><a class="im" href="#bai-${cdLead.id}">${art(cdLead.a)}</a><div><span class="tag">Kỳ 1</span><a href="#bai-${cdLead.id}"><h3>${esc(cdLead.t)}</h3></a><p>${esc(cdLead.s)}</p><a class="btn y" href="#bai-${cdLead.id}">Đọc bài</a></div></div>
 <div class="g4">${cd.filter(x=>x!==cdLead).slice(0,4).map(x=>card(x)).join('')}</div>
</div></section>

<section class="band mm"><div class="wrap">
 <div class="sec-h"><h2>Multimedia</h2><p>Video, podcast, photo story, infographic, E-Magazine và trải nghiệm tương tác.</p><a href="#cm-trai-nghiem">Vào Trải nghiệm →</a></div>
 <div class="tabs" id="mmTabs"></div>
 <div class="mmw" id="mmGrid"></div>
</div></section>

<section class="band" id="an-pham" style="background:var(--paper)"><div class="wrap">
 <div class="sec-h"><h2>Ấn phẩm E-Magazine</h2><p>Mỗi số một chủ đề theo nhịp lễ tiết trong năm.</p></div>
 <div class="issues">${ISSUES.map(i=>`<a class="iss" href="${i.id?'#bai-'+i.id:'#an-pham'}"><div class="cv">${cover(i)}</div><b>Số ${i.no} · ${esc(i.t)}</b><small>${i.m}${i.id?'':' · sắp phát hành'}</small></a>`).join('')}</div>
</div></section>

<section class="band"><div class="wrap">
 <div class="sec-h"><h2>Xem thêm</h2></div>
 <div class="list" id="xmList"></div>
 <div class="more"><button type="button" id="xmMore">Xem thêm bài</button></div>
</div></section>`;
};
let mmTab='Tất cả',xmN=6;
const drawMM=()=>{const tabs=['Tất cả',...cat('trai-nghiem').sub];
 $('#mmTabs').innerHTML=tabs.map(t=>`<button type="button" class="chip${t===mmTab?' on':''}" data-mm="${t}">${t}</button>`).join('');
 const it=byNew.filter(x=>x.mm&&(mmTab==='Tất cả'||x.sub===mmTab)).slice(0,3);
 const ic={Podcast:'♪',Video:'▶','VR 360°':'◎'};
 $('#mmGrid').innerHTML=it.length?it.map(x=>`<a class="mmc" href="#bai-${x.id}">${art(x.a)}<span class="play" aria-hidden="true">${ic[x.mm]||'▣'}</span><div><span class="tag">${x.mm}</span><h3>${esc(x.t)}</h3></div></a>`).join(''):'<div class="empty" style="grid-column:1/-1">Chưa có nội dung ở mục này.</div>';
};
const drawXM=()=>{const shown=byNew.filter(x=>!x.mm&&x.ty!=='Tin'&&x.id!=='ong-cong-ong-tao').slice(0,4).map(x=>x.id);const rest=byNew.filter(x=>!x.mm&&!shown.includes(x.id));$('#xmList').innerHTML=rest.slice(0,xmN).map(x=>card(x,'row')).join('');$('#xmMore').hidden=xmN>=rest.length};
const drawHome=()=>{drawCal();drawMM();drawXM()};


let mOff=0,reg='Tất cả';
const drawCal=()=>{const base=EV.find(e=>pd(e.d)>=today)||EV[0];const b=pd(base.d);const m=new Date(b.getFullYear(),b.getMonth()+mOff,1);
 $('#mTit').textContent=`Tháng ${m.getMonth()+1}/${m.getFullYear()}`;
 const first=(m.getDay()+6)%7,days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
 const evd=EV.filter(e=>{const d=pd(e.d);return d.getMonth()===m.getMonth()&&d.getFullYear()===m.getFullYear()}).map(e=>pd(e.d).getDate());
 let h=['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<b>${x}</b>`).join('')+'<span></span>'.repeat(first);
 for(let d=1;d<=days;d++){const isT=m.getFullYear()===today.getFullYear()&&m.getMonth()===today.getMonth()&&d===today.getDate();h+=`<span class="${evd.includes(d)?'ev':''}${isT?' td':''}">${d}</span>`}
 $('#mGrid').innerHTML=h;
 const regs=['Tất cả','Toàn quốc','Miền Bắc','Miền Trung','Miền Nam'];
 $('#evf').innerHTML=regs.map(r=>`<button type="button" class="chip${r===reg?' on':''}" data-r="${r}">${r}</button>`).join('');
 const list=EV.filter(e=>pd(e.d)>=today&&(reg==='Tất cả'||e.r===reg));
 $('#evs').innerHTML=list.length?list.map(e=>{const d=pd(e.d);return `<div class="ev"><div class="d"><big>${d.getDate()}</big><small>Th ${d.getMonth()+1}</small></div><div><h4>${e.n}</h4><p>${e.am} · ${e.p}</p></div><div class="l">${e.l}</div></div>`}).join(''):'<div class="empty">Chưa có lễ hội nào cho vùng này.</div>';
};

/* ---- CATEGORY ---- */
let F={};
const catPage=k=>{const c=cat(k);if(!c)return home();
 const items=A.filter(x=>x.c===k);const pool=items.length?items:A;
 const opts=f=>[...new Set(pool.map(x=>x[f]).filter(Boolean))];
 const sel=(id,lab,f)=>`<label for="${id}">${lab}<select id="${id}" data-f="${f}"><option value="">Tất cả</option>${opts(f).map(v=>`<option${F[f]===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
 const sn=c.sub.find(s=>slug(s)===F.sub);
 return `
<section class="cath" style="background:${c.col}"><svg class="cl" viewBox="0 0 120 60" aria-hidden="true"><use href="#may"/></svg><div class="wrap">
 <div class="crumb"><a href="#home">Trang chủ</a> / <a href="#cm-${c.k}">${c.n}</a>${sn?' / '+sn:''}</div>
 <h1>${sn||c.n}</h1><p>${c.d}</p>
 <nav class="subs" aria-label="Chuyên mục con"><a href="#cm-${c.k}"${sn?'':' class="on"'}>Tất cả</a>${c.sub.map(s=>`<a href="${subUrl(c.k,s)}"${slug(s)===F.sub?' class="on"':''}>${s}</a>`).join('')}</nav>
</div></section>
<section class="band"><div class="wrap cols">
 <div>
  <div id="catFeat"></div>
  <div class="sec-h" style="margin:34px 0 4px"><h2 style="font-size:24px">${sn?'Bài viết':'Bài mới'}</h2><p id="cnt"></p></div>
  <div class="list" id="catList"></div>
 </div>
 <aside style="display:grid;gap:22px;align-self:start">
  <div class="filters" aria-label="Bộ lọc" style="position:static">
   <h3>Lọc nội dung</h3>
   ${sel('fTy','Loại hình','ty')}
   ${sel('fLoc','Địa phương','loc')}
   ${sel('fR','Vùng miền','r')}
   ${c.f?sel('fHt','Hệ thống tín ngưỡng','ht'):''}
   <label for="fT">Thời gian<select id="fT" data-f="tm"><option value="">Mọi lúc</option><option value="7"${F.tm==='7'?' selected':''}>7 ngày qua</option><option value="30"${F.tm==='30'?' selected':''}>30 ngày qua</option></select></label>
   <button type="button" id="fClr">Xóa bộ lọc</button>
  </div>
  ${mostRead(byView.filter(x=>x.c===k),5,'Đọc nhiều trong mục')}
 </aside>
</div></section>
<section class="band" style="background:var(--paper)"><div class="wrap">
 <div class="sec-h"><h2>Nội dung liên quan</h2></div>
 <div class="grid">${A.filter(x=>x.c!==k&&!x.mm).slice(0,4).map(x=>card(x)).join('')}</div>
</div></section>`;
};
const catKey=()=>location.hash.slice(4).split('--')[0];
const drawCat=k=>{const items=byNew.filter(x=>x.c===k).filter(x=>(!F.sub||slug(x.sub)===F.sub)&&(!F.ty||x.ty===F.ty)&&(!F.loc||x.loc===F.loc)&&(!F.r||x.r===F.r)&&(!F.ht||x.ht===F.ht)&&(!F.tm||(today-pd(x.dt))/864e5<=+F.tm));
 const any=Object.entries(F).some(([f,v])=>f!=='sub'&&v);
 $('#catFeat').innerHTML=items[0]&&!any?`<div class="feat" style="grid-template-columns:1fr"><div class="big">${card(items[0])}</div></div>`:'';
 const rest=any?items:items.slice(1);
 $('#cnt').textContent=`${items.length} bài viết`;
 $('#catList').innerHTML=rest.length?rest.map(x=>card(x,'row')).join(''):(items.length?'':'<div class="empty">Chưa có bài phù hợp. Thử bỏ bớt điều kiện lọc hoặc chọn mục khác.</div>');
};

/* ---- ARTICLE ---- */
const BODY={
1:`<h2>Vì sao là ngày 23 tháng Chạp</h2>
<p>Theo quan niệm dân gian, Táo quân là vị thần cai quản gian bếp, chứng kiến mọi việc trong nhà suốt một năm. Đến ngày 23 tháng Chạp, các ngài cưỡi cá chép về trời tâu với Ngọc Hoàng chuyện tốt xấu của gia chủ, và trở lại vào đêm giao thừa.</p>
<p>Bởi thế, lễ tiễn ông Công ông Táo vừa là lời cảm tạ ngọn lửa đã giữ ấm căn nhà, vừa là dịp gia đình nhìn lại một năm đã qua trước khi bước vào Tết.</p>
<blockquote>Gian bếp là nơi giữ lửa, mà lửa là nếp nhà. Tiễn ông Táo cũng là dọn lại lòng mình trước năm mới.<cite>Một thủ từ ở làng Đình Bảng, Bắc Ninh</cite></blockquote>
<h2>Sắm lễ: đủ và vừa</h2>
<ol class="steps"><li>Bộ mũ áo Táo quân: hai mũ ông, một mũ bà, kèm áo và hia giấy.</li><li>Cá chép sống thả trong chậu nước, làm “phương tiện” đưa ông Táo về trời.</li><li>Hương, hoa, đèn nến, trầu cau, rượu, nước và đĩa ngũ quả.</li><li>Mâm cỗ mặn hoặc chay tùy nếp nhà; nhà giản tiện có thể chỉ cúng hoa quả.</li></ol>
<figure class="fig">${art('banh')}<figcaption>Infographic: mâm lễ tiễn Táo quân theo nếp Bắc Bộ (minh họa).</figcaption></figure>
<h2>Thời điểm và cách cúng</h2>
<p>Lễ thường làm trong ngày 23, phần nhiều gia đình cúng trước giờ Ngọ. Mâm lễ có thể đặt ở bếp hoặc ban thờ gia tiên. Sau khi hương tàn, gia chủ hóa vàng mã và thả cá chép ra ao, hồ — nên chọn nơi nước sạch, không thả cả túi ni-lông xuống nước.</p>
<h2>Giữ nếp trong đời sống hôm nay</h2>
<p>Nhiều gia đình ở đô thị đã giản lược lễ vật, thay cá thả bằng cách góp vào các điểm tiếp nhận cá của địa phương. Điều cốt lõi vẫn là sự thành tâm và gian bếp được dọn dẹp sạch sẽ để đón năm mới.</p>`,
2:`<h2>Ngôi nhà chung của làng</h2>
<p>Đình vừa là nơi thờ Thành hoàng, vừa là nơi hội họp, xử việc làng và mở hội. Bố cục thường gặp gồm đại đình phía trước và hậu cung phía sau, tạo nên các mặt bằng chữ Nhất, chữ Đinh hay chữ Công.</p>
<blockquote>Đất có lề, quê có thói.<cite>Tục ngữ</cite></blockquote>
<h2>Đọc kiến trúc như đọc trật tự</h2>
<p>Các gian, chái và sàn gỗ từng phân chia chỗ ngồi theo ngôi thứ trong làng. Trên các vì kèo là thế giới chạm khắc: rồng, phượng, cảnh sinh hoạt thôn quê — kho tư liệu về đời sống của người xưa.</p>`
};
const artPage=id=>{const x=A.find(a=>a.id===id);if(!x)return home();const c=cat(x.c);const sv=saved.includes(x.id);
 const rel=A.filter(a=>a.id!==x.id&&(a.c===x.c||a.r===x.r)).slice(0,4);
 return `
<article>
 <header class="art-h">
  <div class="crumb"><a href="#cm-${c.k}">${c.n}</a> / <a href="${subUrl(c.k,x.sub)}">${esc(x.sub)}</a> · ${esc(x.ty)}</div>
  <h1>${esc(x.t)}</h1>
  <p class="sapo">${esc(x.s)}</p>
  <div class="byl"><span><b>${esc(x.au)}</b></span><span>${fd(x.dt)}</span><span>${esc(x.loc)}</span><span class="sp"></span>
   <button type="button" class="tool${sv?' on':''}" id="bSave">${sv?'Đã lưu':'Lưu bài'}</button>
   <button type="button" class="tool" id="bCopy">Sao chép liên kết</button>
   <button type="button" class="tool" id="bSize">Cỡ chữ A+</button></div>
 </header>
 <figure class="cover">${art(x.a)}<figcaption>Ảnh mở đầu (minh họa) · ${esc(x.loc)}</figcaption></figure>
 <div class="body" id="body">
  <div class="audio"><button type="button" id="bPlay" aria-label="Nghe bài">▶</button><span>Nghe bản audio</span><div class="tr"><i id="aTr"></i></div><span id="aT">0:00 / 6:40</span></div>
  ${BODY[x.full]||`<p>${esc(x.s)}</p><p style="color:var(--mute);font-style:italic">Phần thân bài đang được biên tập. Bản hoàn chỉnh sẽ có tiêu đề phụ, trích dẫn, tư liệu hình ảnh${x.mm?' và nội dung '+esc(x.mm):''} theo cấu trúc bài ${esc(x.ty.toLowerCase())}.</p>`}
  <div class="src"><b>Chú thích &amp; nguồn tham khảo</b><ol><li>Tư liệu điền dã của nhóm phóng viên Sắc Nghi.</li><li>Các công trình nghiên cứu văn hóa dân gian sẽ được dẫn đầy đủ khi xuất bản.</li></ol></div>
 </div>
</article>
<section class="band" style="background:var(--paper);margin-top:30px"><div class="wrap main2">
 <div><div class="sec-h"><h2>Nội dung liên quan</h2></div><div class="grid">${rel.map(a=>card(a)).join('')}</div></div>
 <aside>${mostRead(byView,5)}</aside>
</div></section>`;
};

/* ---- router ---- */
const route=()=>{const h=location.hash.slice(1)||'home';const v=$('#view');
 const ak=h.startsWith('cm-')?h.slice(3).split('--')[0]:h.startsWith('bai-')?A.find(x=>'bai-'+x.id===h)?.c:'home';
 document.querySelectorAll('#menuList>li>a').forEach(a=>a.classList.toggle('on',a.dataset.k===ak&&(ak!=='home'||h==='home')));
 $('#menu').classList.remove('open');$('#drop').classList.remove('open');
 if(h.startsWith('cm-')){const [k,s]=h.slice(3).split('--');F=s?{sub:s}:{};v.innerHTML=catPage(k);if(cat(k))drawCat(k);else drawHome();window.scrollTo(0,0)}
 else if(h.startsWith('bai-')){v.innerHTML=artPage(h.slice(4));if(!$('#body'))drawHome();window.scrollTo(0,0)}
 else{v.innerHTML=home();drawHome();const t=document.getElementById(h);if(t&&h!=='home')t.scrollIntoView();else window.scrollTo(0,0)}
};
addEventListener('hashchange',route);
let fs=18,playT;
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.id==='mPrev'){mOff--;drawCal()}
 else if(t.id==='mNext'){mOff++;drawCal()}
 else if(t.dataset.r){reg=t.dataset.r;drawCal()}
 else if(t.dataset.mm){mmTab=t.dataset.mm;drawMM()}
 else if(t.id==='xmMore'){xmN+=6;drawXM()}
 else if(t.id==='fClr'){F=F.sub?{sub:F.sub}:{};document.querySelectorAll('.filters select').forEach(s=>s.value='');drawCat(catKey())}
 else if(t.id==='bSave'){const id=location.hash.slice(5);const on=saved.includes(id);saved=on?saved.filter(s=>s!==id):[...saved,id];try{localStorage.setItem('sacnghi-saved',JSON.stringify(saved))}catch(err){}t.classList.toggle('on',!on);t.textContent=on?'Lưu bài':'Đã lưu';toast(on?'Đã bỏ lưu bài':'Đã lưu bài vào mục của bạn')}
 else if(t.id==='bCopy'){navigator.clipboard?.writeText(location.href).then(()=>toast('Đã sao chép liên kết'),()=>toast('Không sao chép được trong khung này'))}
 else if(t.id==='bSize'){fs=fs>=22?16:fs+2;$('#body').style.fontSize=fs+'px';t.textContent=fs>=22?'Cỡ chữ A−':'Cỡ chữ A+'}
 else if(t.id==='bPlay'){if(playT){clearInterval(playT);playT=0;t.textContent='▶';return}let s=0;t.textContent='❚❚';playT=setInterval(()=>{s=Math.min(s+5,400);$('#aTr')&&($('#aTr').style.width=s/4+'%');$('#aT')&&($('#aT').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} / 6:40`);if(s>=400||!$('#aTr')){clearInterval(playT);playT=0}},1000)}
});
document.addEventListener('change',e=>{const s=e.target.closest('.filters select');if(!s)return;F[s.dataset.f]=s.value;drawCat(catKey())});
route();
}
