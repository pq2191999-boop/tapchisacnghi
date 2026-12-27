"use strict";
const icons={
 react:'<circle cx="12" cy="12" r="12" fill="#1384ed" stroke="none"/><path fill="white" stroke="none" d="M5 10h3v8H5zm4 0c3-2 3-4 4-6 2 .4 2.4 2 .9 5H18c1.2 0 1.6.9 1.3 2.2l-1.5 5.5c-.2.8-.7 1.3-1.6 1.3H9z"/>',
 comments:'<path d="M6 3h12q3 0 3 3v10q0 3-3 3h-7l-5 4v-4q-3 0-3-3V6q0-3 3-3Z M7 9h10M7 13h6"/>',
 share:'<path d="M2 20c1-7 4-11 11-12V3l9 9-9 8v-5q-7-1-11 5Z"/>',
 save:'<path d="M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-4Z"/>',
 print:'<path d="M6 9V3h12v6M6 18H4q-2 0-2-2v-5q0-2 2-2h16q2 0 2 2v5q0 2-2 2h-2M6 15h12v7H6zM17 12h1"/>',
 google:'<g stroke="none" transform="scale(.5)"><path fill="#4285f4" d="M46 24.5q0-2.6-.5-4.5H24v8.5h12.4q-.9 4.4-4.7 6.9v5.8h7.4Q46 35 46 24.5"/><path fill="#34a853" d="M24 47q9 0 15.1-5.8l-7.4-5.8C24 41 14 37 10.8 28.5H3.2v6Q9 47 24 47"/><path fill="#fbbc05" d="M10.8 28.5q-1.7-4.5 0-9v-6H3.2q-5 10.5 0 21Z"/><path fill="#ea4335" d="M10.8 19.5Q13.7 10 24 10q5.3 0 9 3.5l6.5-6.4Q33.2 1 24 1 9 1 3.2 13.5Z"/></g>'
};
const reactionList=['Bổ ích','Xúc động','Cảm hứng','Độc đáo'];
const faces=['👍','🥹','💡','⭐'];
const readerMemory=new Map();
function readLocal(k,fallback){
 if(readerMemory.has(k))return readerMemory.get(k);
 try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}
}
function setLocal(k,value){
 readerMemory.set(k,value);
 try{localStorage.setItem(k,JSON.stringify(value));return true}catch{return false}
}
function toolIcon(key){return `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`}
function syncSaved(id){
 const b=main.querySelector('[data-tool=save]');if(!b)return;
 const on=saved.has(id);
 b.setAttribute('aria-pressed',on);
 b.dataset.label=on?'Bỏ lưu bài viết':'Lưu bài viết';
 b.setAttribute('aria-label',b.dataset.label)
}
function attachTools(a){
 const page=main.querySelector('article.reader,article.news');
 if(!page)return;
 const key='sn-react-'+a.id,ck='sn-comments-'+a.id;
 const names=['Tương tác bài viết','Bình luận','Chia sẻ','Lưu bài viết','In bài viết','Chọn Sắc Nghi làm nguồn ưu tiên trên Google'];
 const rail=document.createElement('div');
 rail.className='reader-rail';
 rail.innerHTML='<div class="rail-content" role="group" aria-label="Tương tác bài viết">'+Object.keys(icons).map((id,i)=>`<button type="button" data-tool="${id}" aria-label="${names[i]}" data-label="${names[i]}">${toolIcon(id)}</button>`).join('')+'</div>';
 page.prepend(rail);
 const sourceSave=page.querySelector('[data-save]');
 sourceSave.hidden=true;
 syncSaved(a.id);
 const reaction=rail.querySelector('[data-tool=react]');
 function popup(title,html){
  dialog.classList.remove('photo-dialog','certificate-modal');
  dialogTitle.textContent=title;dialogBody.innerHTML='<section class="sn-action">'+html+'</section>';
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  return dialogBody.querySelector('.sn-action')
 }
 const social=community(page,a,rail,popup);
 rail.onclick=e=>{
  const button=e.target.closest('[data-tool]');if(!button)return;
  const tool=button.dataset.tool;
  if(tool==='react')social.react();
  if(tool==='save'){sourceSave.click();return}
  if(tool==='comments')social.scroll();
  if(tool==='print'){page.querySelectorAll('img').forEach(im=>im.loading='eager');window.print()}
  if(tool==='google'){
   const site=location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)?'tai-sac-nghi-zip.kh-ng-gian-l-6365.chatgpt.site':location.hostname;
   window.open('https://www.google.com/preferences/source?q='+encodeURIComponent(site),'_blank','noopener,noreferrer')
  }
  if(tool==='share'){
   const offline=location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname);
   const url=(offline?'https://tai-sac-nghi-zip.kh-ng-gian-l-6365.chatgpt.site/doc/':location.origin+location.pathname)+(isEN?"?lang=en":"?lang=vi")+articlePath(a);
   const u=encodeURIComponent(url);
   const targets={Facebook:'https://www.facebook.com/sharer/sharer.php?u='+u,X:'https://twitter.com/intent/tweet?url='+u+'&text='+encodeURIComponent(a.title),LinkedIn:'https://www.linkedin.com/sharing/share-offsite/?url='+u};
   const view=popup('Chia sẻ bài viết',`<h3>${esc(a.title)}</h3><div class="network">${Object.entries(targets).map(([name,link])=>`<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}</div><input aria-label="Liên kết bài viết" readonly value="${esc(url)}"><button>Sao chép link</button><p role="status">Người nhận cần có quyền truy cập tạp chí.</p>`);
   view.querySelector('button').onclick=async()=>{const input=view.querySelector('input');input.select();let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}view.querySelector('[role=status]').textContent=ok?'Đã sao chép liên kết.':'Hãy sao chép phần liên kết đã chọn.'}
  }
 }
}
