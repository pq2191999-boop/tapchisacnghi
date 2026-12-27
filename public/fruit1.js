
if(location.search.includes('lang=en')){
 document.documentElement.lang='en'
 function en(n){
 if(n.nodeType===3){
  const k=n.data.trim(),v=window.translation[k]||window.translation[k.replace(/:$/,'')]
  if(v)n.data=n.data.replace(k,()=>v+(k.endsWith(':')?':':''))
 }else if(n.nodeType===1&&!n.matches('script,style'))n.childNodes.forEach(en)
 }
 en(document.body)
 new MutationObserver(events=>events.forEach(e=>e.addedNodes.forEach(en))).observe(document.body,{childList:true,subtree:true})
}
