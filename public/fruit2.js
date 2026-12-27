
if(parent!==window&&window.ResizeObserver){
 const page=document.querySelector('main')
 new ResizeObserver(()=>parent.postMessage({trayHeight:page.offsetHeight+52},'*')).observe(page)
}
