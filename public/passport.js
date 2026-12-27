"use strict";

const folio = (() => {
  const get = key => {try{return localStorage.getItem('sac-nghi-'+key)}catch{return null}};
  function put(key, value) {
    try{localStorage.setItem('sac-nghi-'+key,value);return true}catch{return false}
  }
  const all = () => mapPlaces.every(p=>stamps.has(p.id));
  const clean = s => s.normalize('NFC').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ').slice(0,60);
  let owner=clean(get('owner')||''), sound=get('stamp-sound')!=='off', recent, context;
  const shortDate=()=>new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date());
  function stampSound(){
    if(!sound)return;
    try {
      context ||= new AudioContext();
      if(context.state==='suspended')context.resume().catch(()=>{});
      const t=context.currentTime+.14;
      for(const [delay,hz,volume,decay] of [[0,154,.32,.13],[.009,330,.1,.06],[.055,96,.12,.16]]){
        const osc=context.createOscillator(),env=context.createGain();
        osc.frequency.setValueAtTime(hz,t+delay);
        osc.frequency.exponentialRampToValueAtTime(hz*.58,t+delay+decay);
        env.gain.setValueAtTime(volume,t+delay);
        env.gain.exponentialRampToValueAtTime(.0001,t+delay+decay);
        osc.connect(env).connect(context.destination);osc.start(t+delay);osc.stop(t+delay+decay);
      }
      const b=context.createBuffer(1,Math.round(context.sampleRate*.09),context.sampleRate), samples=b.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=.1*(Math.random()*2-1)*Math.exp(-i/(context.sampleRate*.013));
      const noise=context.createBufferSource();noise.buffer=b;noise.connect(context.destination);noise.start(t);
    }catch{}
  }
  function record(id){
    recent=id;
    put("seal-"+id,shortDate());
    stampSound();
  }
  function audioToggle(){
    return `<button type="button" class="stamp-toggle" aria-pressed="${sound}" data-sound aria-label="Âm thanh đóng dấu">
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="on" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="off" d="m16 9 6 6m-6 0 6-6"/></svg>
      <span>${sound?'Tắt tiếng đóng dấu':'Bật tiếng đóng dấu'}</span></button>`;
  }
  const names={32:'Chóe nước',31:'Thuyền buồm',34:'Đình làng',29:'Hoa sen',30:'Cổng đền',35:'Nỏ thần',33:'Sắc phong'};
  const imageByPlace={32:"ruoc-nuoc",31:"da",34:"so",29:"phu",35:"loa",30:"30-3",33:"33-3"};
  function pages(n){
    const p=mapPlaces[n-1];
    if(!p) {
      const last=recent;recent=null;
      return `<div class="leaf left title-leaf">
        <img class="leaf-landscape" src="assets/song-viet.webp" alt="">
        <img class="leaf-logo" src="assets/sac-nghi.svg" alt="Sắc Nghi">
        <h1>Hộ chiếu di sản</h1>
        <button class="sign-line" data-owner type="button"><span>${owner?esc(owner):'Ghi tên của bạn'}</span>
          <svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1-5L17 3q1-1 3 1t1 3L8 20ZM15 5l4 4"/></svg>
        </button>
      </div><div class="leaf right stamp-leaf">
        <div class="leaf-heading"><h2>Dấu hành trình</h2><strong>${stamps.size} / 7 dấu</strong></div>
        <div class="count-line" aria-hidden="true">${mapPlaces.map((p,i)=>`<i class="${i<stamps.size?'filled':''}"></i>`).join('')}</div>
        <p>${all()?'Bạn đã sưu tập đủ bảy con dấu. Giấy chứng nhận “Người giữ nếp Việt” đã sẵn sàng.':'Chọn một địa danh, đọc bài và trả lời đúng câu hỏi ở cuối bài để nhận dấu son.'}</p>
        <div class="imprints">${mapPlaces.map((p,i)=>`<button data-page="${i+1}" class="imprint ${stamps.has(p.id)?'inked':''} ${p.id===last?'fresh':''}" aria-label="${p.name} · ${stamps.has(p.id)?'Đã nhận dấu':'Chưa nhận dấu'}">${emblem(p.id)}<span>${p.name}</span></button>`).join('')}</div>
        ${all()?'<button type="button" class="ink-btn" data-certificate>Nhận giấy chứng nhận</button>':'<div class="award-note"><svg aria-hidden="true" width="19" height="22" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="9" r="7"/><path d="M8 15 6 24l6-4 6 4-2-9"/></svg><span>Thu thập đủ 7 dấu để nhận giấy chứng nhận <b>“Người giữ nếp Việt”</b>.</span></div>'}
      </div>`;
    }
    const a=storyById(p.id),owned=stamps.has(p.id), date=get('seal-'+p.id);
    return `<div class="leaf left place-leaf">
        <p class="leaf-label">Sắc Nghi · Hộ chiếu di sản</p>
        <h1>${p.name}</h1>
        <img class="travel-picture" src="assets/${imageByPlace[p.id]}.webp" alt="${p.name}">
        <small>${[30,33].includes(p.id)?esc(imageCaption(a,p.image)):'Tranh minh họa bằng AI'}</small>
      </div>
      <div class="leaf right story-leaf">
        <div class="big-imprint ${owned?'inked':''}">${emblem(p.id)}</div>
        <p class="leaf-label">${owned?'Đã nhận dấu':'Dấu'} ${names[p.id]}${owned&&date?' · '+esc(date):''}</p>
        <h2>${esc(a.title)}</h2><p>${esc(shortLeads[p.id])}</p>
        <a href="${articlePath(a)}" class="ink-btn">${owned?'Đọc lại bài':'Đọc bài để nhận dấu'}</a>
        <a class="map-note" href="${mapPath(p.id)}">Xem trên bản đồ</a>
      </div>`;
  }
  function render(n=0){
    if(!Number.isInteger(n)||n<0||n>7)n=0;
    return `<article class="folio" data-current="${n}">
      <div class="book-tools"><a href="#/">Trang chủ</a>${audioToggle()}</div>
      <div class="binding" tabindex="0" aria-label="Hộ chiếu di sản, dùng phím trái hoặc phải để lật trang" role="group">
        <div class="spread">${pages(n)}</div>
      </div>
      <nav class="page-nav" aria-label="Lật trang hộ chiếu">
        <button type="button" data-turn="-1" ${n===0?'disabled':''}>Trang trước</button>
        <button type="button" data-page="0" aria-label="Về sổ dấu" ${n===0?'disabled':''}>${n?'Sổ dấu':'Trang đầu'}</button>
        <button type="button" data-turn="1">${n===7?'Về đầu sổ':n===0?'Lật trang':'Trang sau'}</button>
      </nav>
      <p class="sr" role="status">${n?mapPlaces[n-1].name:'Sổ dấu'}</p>
      <p class="book-privacy">Tên và con dấu chỉ được lưu trên trình duyệt này.</p>
    </article>`;
  }
  function flip(n,control){
    const book=main.querySelector('.folio');
    if(!book||n<0||n>7||n===+book.dataset.current)return;
    const old=+book.dataset.current, binding=book.querySelector('.binding'), spread=binding.querySelector('.spread');
    const back=n<old;
    const phone=matchMedia('(max-width:760px)').matches;
    const before=spread.cloneNode(true);
    binding.querySelectorAll('.turn-sheet,.last-leaf').forEach(node=>node.remove());
    spread.innerHTML=pages(n);
    book.dataset.current=n;
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      const sheet=document.createElement("div");
      sheet.className="turn-sheet "+(back?"reverse":"");
      sheet.inert=true;sheet.setAttribute("aria-hidden","true");
      let underneath;
      if(phone){
        sheet.append(before);
      }else{
        const front=before.querySelector(back?'.left':'.right');
        underneath=before.querySelector(back?'.right':'.left');
        underneath.classList.add('last-leaf');
        underneath.inert=true;underneath.setAttribute('aria-hidden','true');
        binding.append(underneath);
        const rear=spread.querySelector(back?'.right':'.left').cloneNode(true);
        rear.classList.add("verso");
        sheet.append(front,rear);
      }
      binding.append(sheet);
      const done=()=>{sheet.remove();underneath?.remove()};
      sheet.addEventListener('animationend',e=>{if(e.target===sheet)done()});
      setTimeout(done,900);
    }
    book.querySelector('[data-turn="-1"]').disabled=n===0;
    const home=book.querySelector('.page-nav [data-page]');
    home.disabled=n===0;home.textContent=n?'Sổ dấu':'Trang đầu';
    book.querySelector('[data-turn="1"]').textContent=n===7?'Về đầu sổ':n?'Trang sau':'Lật trang';
    book.querySelector('[role="status"]').textContent=n?mapPlaces[n-1].name+', điểm '+n+' trên 7':'Sổ dấu';
    if(!control?.isConnected||control.disabled) binding.focus({preventScroll:true});
    if(phone||binding.getBoundingClientRect().top<35)binding.scrollIntoView({block:"start"});
  }
  function ownerDialog(cert){
    if(cert&&!all())return;
    dialog.classList.remove('photo-dialog');
    dialog.classList.toggle('certificate-modal',cert);
    dialogTitle.textContent=cert?'Người giữ nếp Việt':'Tên trên hộ chiếu';
    dialogBody.innerHTML=`<form id="owner-entry" data-award="${cert}">
      <label for="pass-name">Tên hoặc bút danh</label>
      <input id="pass-name" maxlength="60" autocomplete="off" placeholder="Nhập tên bạn muốn hiển thị" value="${esc(owner)}" ${cert?'required':''}>
      <p>Tên này chỉ lưu trên thiết bị của bạn.</p>
      ${cert?'<canvas width="2400" height="1698" aria-label="Bản xem trước giấy chứng nhận"></canvas>':''}
      <div class="entry-actions">${cert?'<button type="submit" value="pdf" class="ink-btn">Tải PDF</button><button type="submit" value="png" class="plain-btn">Tải ảnh PNG</button>':'<button type="submit" class="ink-btn">Lưu tên</button>'+(owner?'<button type="button" data-clear-name class="plain-btn">Xóa tên</button>':'')}</div>
      <p role="status"></p>
    </form>`;
    const form=dialogBody.querySelector('form'), input=form.querySelector('input'), canvas=form.querySelector('canvas');
    const preview=()=>{input.setCustomValidity('');if(canvas)paint(canvas,clean(input.value)||"Tên của bạn")};
    preview();input.oninput=()=>{form.querySelector('[role=status]').textContent='';preview()};
    if(cert) document.fonts.ready.then(preview);
    form.querySelector('[data-clear-name]')?.addEventListener("click",()=>{input.value='';form.requestSubmit()});
    form.onsubmit=e=>{
      e.preventDefault();
      const name=clean(input.value);
      if(cert&&!name){input.setCustomValidity("Hãy điền tên trên giấy chứng nhận.");input.reportValidity();return}
      owner=name;
      const stored=put('owner',owner);
      const line=main.querySelector(".folio .sign-line span");
      if(line)line.textContent=owner||"Ghi tên của bạn";
      if(!stored&&line)main.querySelector('.book-privacy').textContent='Trình duyệt đang chặn lưu dữ liệu. Tên chỉ được giữ đến khi tải lại.';
      if(!cert){dialog.close();return}
      if(!all())return;
      const status=form.querySelector('[role=status]');
      if(form.hasAttribute("aria-busy"))return;
      const busy=value=>{
        if(!value)form.removeAttribute("aria-busy");
        if(value)form.setAttribute("aria-busy","true");
        input.readOnly=value;
        form.querySelectorAll("button[type=submit]").forEach(b=>b.disabled=value);
      };
      try{
        paint(canvas,name);
        const fmt=e.submitter?.value||"pdf";
        busy(true);
        status.textContent="Đang tạo giấy chứng nhận "+fmt.toUpperCase()+"…";
        const save=blob=>{
          busy(false);
          if(!blob){status.textContent="Không tạo được tệp. Hãy thử định dạng khác.";return}
          const link=document.createElement('a');
          link.download="Sac-Nghi-Nguoi-giu-nep-Viet."+fmt;
          link.href=URL.createObjectURL(blob);
          document.body.append(link);link.click();link.remove();
          setTimeout(()=>URL.revokeObjectURL(link.href),60000);
          status.textContent="Đã tạo giấy chứng nhận "+fmt.toUpperCase()+" cho "+name+".";
        };
        if(fmt==='pdf')save(makePdf(canvas));else canvas.toBlob(save,"image/png");
      }catch{busy(false);status.textContent="Không tạo được tệp. Hãy thử định dạng khác."}
    };
    dialog.showModal();dialog.scrollTop=0;
    if(!owner||!cert)input.focus();
  }


  function paint(canvas,name){
    const g=canvas.getContext('2d'),red='#92291f',gold='#a57a43',jade='#164c45';
    const w=canvas.width,h=canvas.height;
    g.fillStyle='#fff6df';g.fillRect(0,0,w,h);
    function label(txt,x,y,size,color,weight=500,max=2000,font='"Noto Serif", Georgia, serif'){
      g.textAlign="center";g.fillStyle=color;
      g.font=`${weight} ${size}px ${font}`;
      if(g.measureText(txt).width>max)g.font=`${weight} ${size*max/g.measureText(txt).width}px ${font}`;
      g.fillText(txt,x,y);
    }
    function rule(y,len){
      g.lineWidth=3;g.strokeStyle=gold;
      g.beginPath();g.moveTo(1200-len,y);g.lineTo(1170,y);g.moveTo(1230,y);g.lineTo(1200+len,y);g.stroke();
      g.save();g.translate(1200,y);g.rotate(Math.PI/4);g.fillStyle=gold;g.fillRect(-11,-11,22,22);g.restore();
    }
    for(const [gap,thick,color] of [[40,10,red],[60,3,gold],[82,4,gold]]){
      g.lineWidth=thick;g.strokeStyle=color;g.strokeRect(gap,gap,w-gap*2,h-gap*2);
    }
    for(const sx of [1,-1])for(const sy of [1,-1]){
      g.save();g.translate(sx>0?82:w-82,sy>0?82:h-82);g.scale(sx,sy);
      g.strokeStyle=red;g.lineWidth=5;
      g.stroke(new Path2D("M0 132H63V63H132V0 M22 110V22H110V41H41V110Z M87 87Q150 78 169 169Q78 150 87 87Z M87 87L169 169"));
      g.restore();
    }
    const logo=document.querySelector('.wordmark-lettering');
    if(logo?.naturalWidth)g.drawImage(logo,1050,123,300,190);
    else label("Sắc Nghi",1200,258,102,red,700);
    label('GIẤY CHỨNG NHẬN',1200,403,58,jade,600);
    label('Người giữ nếp Việt',1200,584,150,red,600);rule(655,490);
    label('Trân trọng ghi nhận',1200,765,52,jade);
    label(name,1200,927,120,red,600,1950);
    label('đã khám phá bảy địa danh và sưu tập đủ bảy con dấu của Sắc Nghi.',1200,1037,53,jade,400);
    mapPlaces.forEach((p,i)=>{
      const x=354+i*282;
      g.save();g.translate(x,1210);g.rotate((i%3-1)*.092);g.scale(3.2,3.2);g.translate(-30,-30);
      g.strokeStyle=red;g.lineCap="round";g.lineJoin="round";g.lineWidth=1.9;
      g.stroke(new Path2D(seals[p.id]));
      for(const r of [29,26.3]){
        if(r<29)g.setLineDash([1,3]);
        g.beginPath();g.arc(30,30,r,0,2*Math.PI);g.stroke();
      }
      g.restore();label(p.name,x,1377,39,red,600,263);
    });
    rule(1440,780);
    label("Kỷ niệm hành trình cùng Sắc Nghi   ·   "+shortDate(),1200,1539,45,jade);
  }
  // One landscape A4 page. Only the image stream contains non-ASCII bytes.
  function makePdf(canvas){
    const data=atob(canvas.toDataURL("image/jpeg",.95).split(",")[1]);
    const jpeg=Uint8Array.from(data,c=>c.charCodeAt(0));
    const parts=[],offsets=[0];let pos=0;
    function write(part){parts.push(part);pos+=part.length}
    function obj(...list){
      offsets.push(pos);write((offsets.length-1)+" 0 obj\n");
      list.forEach(write);write("\nendobj\n");
    }
    write("%PDF-1.4\n");
    obj("<< /Type /Catalog /Pages 2 0 R >>");
    obj("<< /Type /Pages /Count 1 /Kids [3 0 R] >>");
    obj("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Pic 4 0 R >> >> /Contents 5 0 R >>");
    obj(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,jpeg,"\nendstream");
    const stream="q 842 0 0 595 0 0 cm /Pic Do Q\n";
    obj("<< /Length "+stream.length+" >>\nstream\n"+stream+"endstream");
    const table=pos;
    write("xref\n0 6\n0000000000 65535 f \n");
    offsets.slice(1).forEach(x=>write(String(x).padStart(10,'0')+" 00000 n \n"));
    write("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+table+"\n%%EOF\n");
    return new Blob(parts,{type:'application/pdf'});
  }
  dialog.addEventListener('close',()=>dialog.classList.remove('certificate-modal'));
  main.addEventListener("click",e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-owner'))ownerDialog(false);
    if(b.hasAttribute('data-certificate'))ownerDialog(true);
    if(b.hasAttribute('data-sound')){
      sound=!sound;if(sound)stampSound();put('stamp-sound',sound?'on':'off');
      b.setAttribute('aria-pressed',String(sound));
      b.querySelector('span').textContent=sound?'Tắt tiếng đóng dấu':'Bật tiếng đóng dấu';
    }
    if(b.dataset.turn)flip((+b.closest('.folio').dataset.current+Number(b.dataset.turn))%8,b);
    if(b.hasAttribute('data-page'))flip(Number(b.dataset.page),b);
  });
  document.addEventListener('keydown',e=>{
    const book=main.querySelector('.folio');
    if(!book||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    if(!main.contains(e.target)&&e.target!==document.body)return;
    e.preventDefault();flip((+book.dataset.current+(e.key==='ArrowRight'?1:-1))%8);
  });
  let touch;
  main.addEventListener('touchstart',e=>{
    touch=e.touches.length===1&&e.target.closest('.binding')?e.touches[0]:null;
  },{passive:true});
  main.addEventListener('touchend',e=>{
    const book=e.target.closest('.folio');
    if(!book||!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    touch=null;
    if(Math.abs(dx)>72&&Math.abs(dx)>Math.abs(dy)*2)flip((+book.dataset.current+(dx<0?1:-1))%8);
  },{passive:true});
  return {render,record,audioToggle};
})();

