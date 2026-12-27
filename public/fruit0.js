function mountFruitTray(root,surface,english){

const $=id=>root.getElementById(id);
const fruits={banana:['Chuối xanh','#a2b84e','#526b26','Nải chuối nâng đỡ, gợi sự sum vầy.'],pomelo:['Bưởi','#d8ca65','#87913c','Dáng tròn tạo điểm nhấn trung tâm.'],hand:['Phật thủ','#efd15a','#b28e29','Gửi gắm mong ước bình an.'],orange:['Cam','#ffa42e','#c76b16','Sắc cam làm mâm lễ tươi sáng.'],mandarin:['Quýt','#ffb039','#d47b19','Quả nhỏ điểm xen.'],persimmon:['Hồng','#ed7537','#a93819','Sắc đỏ cam nổi bật.'],apple:['Táo','#e74e40','#942a25','Tạo sự phong phú về màu sắc.'],kumquat:['Quất','#ffbc31','#ce7c12','Nhiều quả nhỏ điểm xuyết.'],dragon:['Thanh long','#ed5987','#ad2457','Sắc hồng đỏ tạo điểm nhấn.'],melon:['Dưa hấu','#76a34d','#28592c','Dáng tròn đầy gợi không khí Tết.'],pineapple:['Dứa','#e1ba49','#997127','Hình dáng đặc trưng tạo chiều cao.'],custard:['Mãng cầu','#a6bd79','#638048','Chữ cầu gợi mong ước.'],fig:['Sung','#a5b65b','#627b36','Gợi sự sung túc.'],coconut:['Dừa','#aab875','#6e8141','Liên hệ với chữ vừa.'],papaya:['Đu đủ','#e9c34e','#a78b30','Gửi gắm mong ước đủ đầy.'],mango:['Xoài','#f4cf50','#c59421','Liên hệ với chữ xài.']};
const regions=[['Miền Bắc',['banana','pomelo','hand','orange','mandarin','persimmon','apple','kumquat'],['banana','pomelo','orange','persimmon','kumquat'],'Hài hòa sắc quả, trọn vẹn sum vầy.'],['Miền Trung',['dragon','melon','banana','custard','pineapple','orange','mandarin','papaya','mango'],['dragon','melon','pineapple','orange','mandarin'],'Sản vật quê nhà, gửi trọn lòng thành.'],['Miền Nam',['custard','fig','coconut','papaya','mango','melon','pineapple'],['custard','fig','coconut','papaya','mango'],'Gửi lời chúc vào từng thức quả.']];
const extraFruit={
 grape:['Nho tím','#9962aa','#47255e','Chùm nho tím rủ nhẹ ở mép mâm.','Purple grapes','Let the bunch drape over the edge.'],
 pear:['Lê','#e1d65c','#96862d','Dáng quả thon ở cuống, đầy ở đáy.','Pear','A slender neck and a rounded base.'],
 peach:['Đào','#ffab94','#c13d48','Sắc hồng phớt nổi bật giữa những quả xanh.','Peach','A blush of pink among the greens.'],
 plum:['Mận hậu','#b44868','#641834','Quả tròn nhỏ, vỏ đỏ tím.','Plum','A small round fruit with deep red skin.'],
 guava:['Ổi','#b3d653','#598436','Quả xanh nhạt với đài hoa nhỏ ở đáy.','Guava','Pale green skin and a small calyx.'],
 star:['Khế','#f6db47','#b8901f','Những múi khế tạo đường gờ dọc thân quả.','Star fruit','Long ridges run down the fruit.'],
 lime:['Chanh','#97c84c','#3d7627','Quả xanh nhỏ có thể đặt xen giữa các quả lớn.','Lime','A small green accent between larger fruits.'],
 pomegranate:['Lựu','#e14b42','#8c1b22','Đài hoa ôm lấy đầu quả như chiếc vương miện.','Pomegranate','A crown of sepals tops the fruit.'],
 longan:['Nhãn','#dcb169','#986231','Chùm nhãn có nhiều quả nhỏ màu nâu vàng.','Longan','A cluster of golden brown fruit.'],
 bell:['Roi','#f25b60','#ad1c30','Quả có dáng chuông, phần đáy xòe rộng.','Wax apple','A bell-shaped fruit with a flared base.'],
 passion:['Chanh leo','#a35170','#56203c','Vỏ tím sẫm điểm những đốm nhỏ.','Passion fruit','Small speckles dot the purple skin.'],
 cantaloupe:['Dưa lưới','#c8c67b','#838345','Vân lưới mảnh phủ khắp vỏ quả.','Melon','A fine net pattern covers the skin.'],
 mangosteen:['Măng cụt','#784461','#34172e','Đài xanh nổi rõ trên vỏ tím sẫm.','Mangosteen','A green crown above dark purple skin.'],
 milk:['Vú sữa','#bb8aad','#754373','Quả tròn với vỏ tím pha xanh.','Star apple','A round fruit with purple and green skin.'],
 rambutan:['Chôm chôm','#e54a35','#962113','Những sợi gai mềm quanh vỏ tạo đường viền đỏ.','Rambutan','Soft spines form a red fringe.'],
 sapodilla:['Hồng xiêm','#bc885b','#845130','Dáng thuôn, vỏ nâu nhạt.','Sapodilla','An oval fruit with tan skin.']
}
for(const [key,[vi,c,d,note,en,desc]] of Object.entries(extraFruit))fruits[key]=[english?en:vi,c,d,english?desc:note]
const additions=[
 'grape pear peach plum guava star lime pomegranate longan bell passion sapodilla',
 'grape pear guava star lime pomegranate longan bell passion cantaloupe sapodilla',
 'grape guava star longan bell cantaloupe mangosteen milk rambutan sapodilla dragon pomelo pomegranate'
]
regions.forEach((r,i)=>r[1].push(...additions[i].split(' ')))
function labelFor(k){
 if(english)return fruits[k][0]
 if(region===2)return ({bell:'Mận',sapodilla:'Sa pô chê'})[k]||fruits[k][0]
 return fruits[k][0]
}
let region=0,selected=[],uid=0;
function fruit(k,x=0,y=0,s=1,r=0){const [n,c,d]=fruits[k],id='g'+(++uid),fill=`url(#${id})`;let p='';const ellipse=(rx,ry)=>`<ellipse rx="${rx}" ry="${ry}" fill="${fill}" stroke="${d}"/>`;const leaf='<path d="M0 -30 Q18 -49 29 -36 Q16 -23 0 -30" fill="#527b35"/>';
if(extraFruit[k]){
 const path=q=>'<path d="'+q+'" fill="'+fill+'" stroke="'+d+'" stroke-width="1.6"/>'
 const line=(q,color=d,w=2)=>'<path d="'+q+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>'
 const stem=line('M0 -24 Q-3 -39 6 -46','#71532a',4)+leaf
 const bunch=k==='grape'||k==='longan'
 if(bunch){
  p=stem
  for(let [x,y] of [[0,32],[-10,14],[12,15],[-20,-2],[0,-4],[21,-3],[-25,-22],[-4,-24],[18,-23],[6,-13],[-9,1]])p+='<g transform="translate('+x+' '+y+')">'+ellipse(12,13)+(k==='longan'?'<circle r="2" fill="#795233"/>':'')+'</g>'
 }else if(k==='pear')p=stem+path('M-14 -28C-11 -45 11 -43 14 -27C17 -8 32 -8 32 12C32 50 -32 50 -32 12C-32 -8 -17 -8 -14 -28Z')
 else if(k==='bell')p=stem+path('M-19 -20Q-17 -42 4 -37Q20 -36 22 -13L35 20Q38 40 12 33Q0 43 -12 33Q-39 40 -34 18Z')+line('M-12 -17L-20 17','#ffbdb0',4)
 else if(k==='star')p=stem+path('M0 -40Q34 -26 32 5L18 35L3 40L-19 31L-33 8Q-35 -21 0 -40Z')+line('M0 -37Q-22 1 -18 30M0 -37Q-3 -5 3 38M0 -37Q27 -4 18 32')
 else if(k==='peach')p=stem+path('M0 -27C-37 -49 -56 12 0 39C49 19 42 -42 0 -27Z')+line('M0 -26Q17 -7 2 32')
 else if(k==='guava')p=stem+path('M-19 -23Q0 -44 20 -21C56 21 5 49 -19 31Q-48 17 -19 -23Z')+line('M-6 33L0 39L8 33','#805832',4)
 else if(k==='pomegranate')p=ellipse(34,32)+path('M-9 -28L-15 -45L-4 -39L0 -48L5 -39L16 -44L10 -28Z')
 else if(k==='cantaloupe'){
  p=ellipse(41,38)
  for(let n=-2;n<=2;n++)p+=line('M'+n*12+' -27q-21 25 0 54M'+n*12+' -27q21 25 0 54','#ece2b4',1.6)
  p+=line('M0 -36L0 -48M-10 -48H10','#53632e',4)
 }else if(k==='mangosteen')p=ellipse(34,32)+'<path d="M0 -30Q-28 -45 -34 -17Q-17 -12 -8 -22Q-10 3 10 -9L11 -23Q20 -11 34 -18Q25 -41 6 -31L3 -44H-5Z" fill="#73a23e"/>'
 else if(k==='rambutan'){
  for(let i=0;i<24;i++)p+='<g transform="rotate('+15*i+')">'+line('M0 -24Q-6 -38 3 -42',i%3?d:'#ec803c',3)+'</g>'
  p+=ellipse(30,32)
 }else if(k==='milk')p=stem+ellipse(35,33)+line('M-25 -17Q0 -35 23 -19','#a7bf60',6)
 else {
  p=stem+ellipse(k==='sapodilla'?24:29,k==='lime'?24:33)
  if(k==='passion'||k==='lime'||k==='sapodilla')for(let i=0;i<19;i++)p+='<circle cx="'+(i*17%37-18)+'" cy="'+(i*13%33-16)+'" r="1.3" fill="#ffe790"/>'
  if(k==='plum')p+=line('M-12 -21Q-24 -14 -22 0','#ef9ba7',4)
 }
}
else if(k==='banana'){for(let i=0;i<7;i++)p+=`<g transform="translate(${(i-3)*13} 0) rotate(${(i-3)*13})"><path d="M-10 -44 C-35 -5 -24 32 8 36 Q40 34 44 4 Q12 30 1 2 L0 -44Z" fill="${fill}" stroke="${d}"/><path d="M-8 -42 Q-25 12 14 29" stroke="#d4df8d" fill="none" stroke-width="2"/></g>`}
else if(k==='hand'){for(let i=-3;i<=3;i++)p+=`<ellipse cx="${i*10}" cy="${-12+Math.abs(i)*4}" rx="9" ry="29" transform="rotate(${i*8})" fill="${fill}" stroke="${d}"/>`;p+=`<ellipse cy="15" rx="32" ry="20" fill="${fill}"/>`}
else if(k==='pineapple'){p=ellipse(28,42)+'<path d="M-18 -35 L-34 -70 L-8 -51 L-5 -85 L8 -52 L28 -76 L20 -34Z" fill="#567b35"/>';for(let i=-24;i<=24;i+=12)p+=`<path d="M-20 ${i-10} L20 ${i+10} M20 ${i-10} L-20 ${i+10}" stroke="#96712b" opacity=".6"/>`}
else if(k==='dragon'){p=ellipse(29,38);for(let i=-20;i<=20;i+=20)p+=`<path d="M-20 ${i} L-35 ${i-15} L-27 ${i+12} M20 ${i} L35 ${i-15} L27 ${i+12}" fill="#759b40"/>`}
else if(k==='melon'){p=ellipse(44,35);for(let i=-2;i<=2;i++)p+=`<path d="M${i*12} -30 Q${i*20+5} 0 ${i*12} 30" stroke="#28592c" stroke-width="5" fill="none"/>`}
else if(k==='custard'){p=ellipse(32,35);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<7)p+=`<ellipse cx="${i*12}" cy="${j*12}" rx="7" ry="8" fill="${fill}" stroke="${d}" stroke-width=".7"/>`}
else if(k==='fig'||k==='kumquat'){p=ellipse(k==='fig'?12:9,k==='fig'?13:10)}
else if(k==='papaya')p=ellipse(24,49)+leaf;
else if(k==='mango')p=`<path d="M-8 -37 C25 -45 40 -9 22 23 C4 48 -31 33 -31 5 Q-34 -23 -8 -37Z" fill="${fill}" stroke="${d}"/>`+leaf;
else if(k==='coconut')p=`<path d="M-26 -28 Q0 -48 26 -28 L35 10 Q22 42 -5 42 Q-36 35 -36 7Z" fill="${fill}" stroke="${d}"/>`;
else {let a=k==='pomelo'?43:k==='mandarin'?22:29;p=ellipse(a,a*.91)+`<g transform="translate(0 ${30-a})">${leaf}</g>`;}
return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><defs><radialGradient id="${id}" cx="28%" cy="22%" r="85%"><stop stop-color="${c}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>${p}</g>`}
const dual=(v,e)=>english?e:v
let coords={},focusKey='',moving=null,serial={}
$('modeBox').innerHTML='<label for="scenario">'+dual('Cách chơi','Mode')+'</label><select id="scenario">'+[dual('Bày tự do','Free arrangement'),dual('Mâm nhỏ · Chỉ dùng 5 loại','Small tray · Five varieties'),dual('Đi chợ · Chọn 5 loại, thiếu một món quen','Market · Five varieties, one unavailable')].map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>'
const off=()=>+$('scenario').value===2?regions[region][2][0]:null
function piece(k,x,y,s=1,r=0){
 const key=k+'-'+(serial[k]=(serial[k]||0)+1)
 const a=coords[key]?.moved?coords[key]:(coords[key]={x,y,r,s,k})
 return `<g data-move="${key}" tabindex="0" role="button" aria-label="${labelFor(k)}" transform="translate(${a.x} ${a.y}) rotate(${a.r})">${fruit(k,0,0,a.s)}</g>`
}
function draw(){serial={}
let h='<defs><linearGradient id="tray" x2="0" y2="1"><stop stop-color="#d9a35d"/><stop offset="1" stop-color="#793c22"/></linearGradient><filter id="shadow"><feDropShadow dx="1" dy="3" stdDeviation="3" flood-opacity=".22"/></filter></defs><circle cx="220" cy="145" r="130" fill="none" stroke="#c5a46d" opacity=".4"/><ellipse cx="220" cy="301" rx="160" ry="13" fill="#96774c" opacity=".2"/><path d="M185 255 L172 290 Q220 309 268 290 L255 255Z" fill="url(#tray)"/><ellipse cx="220" cy="255" rx="178" ry="43" fill="url(#tray)"/><ellipse cx="220" cy="240" rx="178" ry="40" fill="#d4aa6b" stroke="#92562d" stroke-width="3"/>';
let has=k=>selected.includes(k),large=['pomelo','coconut','melon','hand','pineapple','papaya','dragon','custard','mango'].filter(has),medium=['orange','persimmon','apple','mandarin'].filter(has),back='',mid='',front='';
if(selected.some(k=>extraFruit[k])){
 const list=selected.filter(k=>k!=='banana')
 if(has('banana'))back+=piece('banana',220,224,1.65,0)
 const slots=[[220,has('banana')?145:183],[129,192],[311,192],[175,239],[265,239],[165,114],[275,114]]
 if(list.length<=7){
  list.forEach((k,i)=>{const [x,y]=slots[i];mid+=piece(k,x,y,i===0?1.18:.87,(i%3-1)*8)})
 }else{
  const rows=Math.ceil(list.length/5),columns=Math.ceil(list.length/rows)
  list.forEach((k,i)=>{
   const row=Math.floor(i/columns),n=Math.min(columns,list.length-row*columns)
   mid+=piece(k,220+(i%columns-(n-1)/2)*65,85+row*160/(rows-1),Math.min(.73,2.2/rows))
  })
 }
}else{
if(has('banana'))back+=piece('banana',220,222,1.7,0);let center=large.shift();if(center)mid+=piece(center,220,has('banana')?157:196,1.4);let slots=[[145,193,1,-15],[295,193,1,15],[220,98,.9,0],[100,223,.8,-20],[340,223,.8,20],[165,128,.8,-12],[275,128,.8,12],[220,222,.8,0]];large.forEach((k,i)=>{let [x,y,s,r]=slots[i];let f=piece(k,x,y,s,r);if(i===2||i===5||i===6)back+=f;else mid+=f});let spots=[[120,232],[320,232],[175,247],[265,247],[85,232],[355,232],[220,229],[150,183],[290,183],[190,112],[250,112],[220,270]],j=0;medium.forEach(k=>{for(let i=0;i<(k==='mandarin'?3:2);i++){let [x,y]=spots[j++];front+=piece(k,x,y,k==='mandarin'?.75:.8,i*12)}});['fig','kumquat'].filter(has).forEach((k,a)=>{let pts=[[104,211],[335,211],[145,248],[295,248],[205,258],[235,257],[185,180],[255,180],[125,190],[315,190],[200,135],[245,135]];pts.forEach(([x,y],i)=>front+=piece(k,x+(a?8:0),y+(a?9:0),.85,i*13))});}if(selected.length)h+=`<g filter="url(#shadow)">${back}${mid}${front}</g>`;else h+='<text x="220" y="145" text-anchor="middle" fill="#92774f">Kéo trái cây vào đây</text>';$('scene').innerHTML=h;$('count').textContent=selected.length+' loại quả đã chọn';$('finish').disabled=!selected.length;refreshGoal();}
function render(){$('tabs').innerHTML=regions.map((r,i)=>`<button data-region="${i}" class="${i===region?'active':''}">${r[0]}</button>`).join('');$('title').textContent='Mâm ngũ quả '+regions[region][0].toLowerCase();$('items').innerHTML=regions[region][1].filter(k=>k!==off()).map(k=>`<button class="fruit ${selected.includes(k)?'chosen':''}" data-fruit="${k}" aria-pressed="${selected.includes(k)}"><svg viewBox="-100 -90 200 150">${fruit(k,0,0,k==='banana'?.85:1)}</svg>${labelFor(k)} ${selected.includes(k)?'✓':''}</button>`).join('');$('chips').innerHTML=selected.map(k=>`<button data-remove="${k}">${labelFor(k)} ×</button>`).join('');draw()}
let trayAudio, audible=false
const traySound=document.createElement('button')
traySound.type='button'
traySound.dataset.traySound=''
traySound.style.cssText='display:block;margin:10px auto;font-size:15px'
$('tabs').after(traySound)
function labelSound(){
 traySound.textContent=english?(audible?'Sound off':'Sound on'):(audible?'Tắt âm thanh':'Bật âm thanh')
 traySound.setAttribute('aria-pressed',String(audible))
}
labelSound()
function fruitSound(){
 if(!audible)return
 const a=trayAudio,t=a.currentTime
 if(a.state!=='running')a.resume().catch(()=>{})
 const o=a.createOscillator(),g=a.createGain()
 o.frequency.setValueAtTime(730,t);o.frequency.exponentialRampToValueAtTime(370,t+.14)
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.14,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.23)
 o.connect(g).connect(a.destination);o.start(t);o.stop(t+.24)
}
traySound.onclick=async()=>{
 if(audible){audible=false;labelSound();trayAudio.close().catch(()=>{});trayAudio=null;return}
 try{
  trayAudio??=new (window.AudioContext||window.webkitAudioContext)()
  await trayAudio.resume()
  audible=true;labelSound();fruitSound()
 }catch{traySound.textContent=english?'Retry sound':'Thử bật lại âm thanh'}
}
function wipe(){coords={};focusKey='';selected=[]}
function update(){ $('result').hidden=true;render() }function add(k){fruitSound();if(!selected.includes(k))selected.push(k);update()}function toggle(k){fruitSound();if(selected.includes(k))selected=selected.filter(v=>v!==k);else selected.push(k);update()}
$('tabs').onclick=e=>{let b=e.target.closest('[data-region]');if(b){region=+b.dataset.region;wipe();update()}};$('chips').onclick=e=>{let b=e.target.closest('[data-remove]');if(b)toggle(b.dataset.remove)};
let drag=null;const inside=e=>{let r=$('stage').getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};$('items').addEventListener('pointerdown',e=>{let b=e.target.closest('[data-fruit]');if(!b)return;drag={k:b.dataset.fruit,x:e.clientX,y:e.clientY,id:e.pointerId};b.setPointerCapture(e.pointerId)});$('items').addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){let g=document.createElement('div');g.className='ghost';g.innerHTML=`<svg viewBox="-100 -90 200 150">${fruit(drag.k)}</svg>`;surface.append(g);drag.ghost=g}if(drag.ghost){drag.ghost.style.left=e.clientX-45+'px';drag.ghost.style.top=e.clientY-45+'px';$('stage').classList.toggle('over',inside(e))}});$('items').addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;let d=drag;drag=null;$('stage').classList.remove('over');if(d.ghost){d.ghost.remove();if(inside(e)){add(d.k);focusKey=d.k+'-1';const q=point(e);shiftFruit(q.x,q.y)}}else toggle(d.k)});$('items').addEventListener('pointercancel',()=>{drag?.ghost?.remove();drag=null;$('stage').classList.remove('over')});$('items').onclick=e=>{if(e.detail===0){let b=e.target.closest('[data-fruit]');if(b)toggle(b.dataset.fruit)}};$('reset').onclick=()=>{wipe();update()};$('sample').onclick=()=>{wipe();selected=[...regions[region][2]].map(k=>k===off()?regions[region][1].find(j=>!regions[region][2].includes(j)):k);update()};$('finish').onclick=()=>{if($('scenario').value!=='0'&&!checkTray()){ $('goal').scrollIntoView({block:'center'});return }let full=region===2&&['custard','fig','coconut','papaya','mango'].every(k=>selected.includes(k));$('result').innerHTML=`<h2>${full?'Cầu sung vừa đủ xài':'Mâm quả mang dấu ấn của bạn'}</h2><p>${regions[region][3]}</p>${selected.map(k=>`<p><b>${labelFor(k)}:</b> ${fruits[k][3]}</p>`).join('')}<p>Chúc một năm mới bình an, đủ đầy và sum vầy.</p>`;$('result').hidden=false};
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform($('scene').getScreenCTM().inverse())}
function currentPiece(){return $('scene').querySelector('[data-move="'+focusKey+'"]')}
function checkTray(){
 const kinds=selected.length===5
 const spots=selected.map(k=>coords[k+'-1'])
 const close=spots.some((a,i)=>spots.slice(i+1).some(b=>Math.hypot(a.x-b.x,a.y-b.y)<32))
 const balanced=spots.some(a=>a.x<190)&&spots.some(a=>a.x>250)
 return kinds&&!close&&balanced
}
function refreshGoal(){
 const piece=currentPiece(),mode=+$('scenario').value
 const intro=mode===2?dual('Hôm nay hết ','Unavailable today · ')+fruits[off()][0]+'. ':''
 $('goal').textContent=intro+(mode?(checkTray()?dual('Đủ năm loại, hai bên đã cân đối.','Five varieties, balanced on both sides.'):dual('Chọn đúng 5 loại. Dàn quả sang hai bên, cách nhau ít nhất một quả nhỏ.','Choose 5 varieties. Spread them to both sides, one small fruit apart.')):dual('Chạm từng quả rồi kéo để đổi chỗ, hoặc dùng các nút bên dưới.','Select a fruit and drag it or use the controls.'))
 $('activePiece').textContent=piece?labelFor(coords[focusKey].k)+' · '+focusKey.split('-')[1]:dual('Chọn một quả trên mâm','Choose a fruit on the tray')
 $('moves').querySelectorAll('button').forEach(b=>b.disabled=!piece)
 $('sample').disabled=mode===2
}
function shiftFruit(x,y,r=0){
 const a=coords[focusKey],g=currentPiece();if(!a||!g)return
 const edge=a.k==='banana'?150:65
 a.x=Math.min(440-edge,Math.max(edge,x));a.y=Math.min(249,Math.max(a.k==='pineapple'?128:84,y));a.r+=r;a.moved=true
 g.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+a.r+')')
 $('result').hidden=true;refreshGoal()
}
const changes=[[-9,0],[0,-9],[0,9],[9,0],[0,0,15]]
function nudge(i){const a=coords[focusKey];if(a)shiftFruit(a.x+changes[i][0],a.y+changes[i][1],changes[i][2])}
$('moves').innerHTML=['←','↑','↓','→',dual('Xoay','Rotate')].map((x,i)=>'<button data-way="'+i+'">'+x+'</button>').join('')
$('moves').onclick=e=>{if(e.target.dataset.way)nudge(+e.target.dataset.way)}
$('scene').onpointerdown=e=>{
 const g=e.target.closest('[data-move]');if(!g)return
 e.preventDefault();focusKey=g.dataset.move;const p=point(e),a=coords[focusKey]
 moving={id:e.pointerId,x:p.x-a.x,y:p.y-a.y}
 g.parentNode.append(g);g.setPointerCapture(e.pointerId);refreshGoal()
}
$('scene').onpointermove=e=>{if(moving?.id===e.pointerId){const p=point(e);shiftFruit(p.x-moving.x,p.y-moving.y)}}
$('scene').onpointerup=$('scene').onpointercancel=()=>moving=null
$('scene').onkeydown=e=>{
 const k=e.target.dataset.move;if(!k)return
 focusKey=k;refreshGoal()
 const i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','r'].indexOf(e.key)
 if(i>=0){e.preventDefault();nudge(i)}
}
$('scenario').onchange=()=>{wipe();update()}
render()


if(english && root!==document){
 surface.lang='en'
 function en(n){
 if(n.nodeType===3){
  const k=n.data.trim(),v=window.translation[k]||window.translation[k.replace(/:$/,'')]
  if(v)n.data=n.data.replace(k,()=>v+(k.endsWith(':')?':':''))
 }else if(n.nodeType===1&&!n.matches('script,style'))n.childNodes.forEach(en)
 }
 en(surface)
 new MutationObserver(events=>events.forEach(e=>e.addedNodes.forEach(en))).observe(surface,{childList:true,subtree:true})
}

}
if(document.getElementById('scene') && document.getElementById('scenario')===null && document.getElementById('modeBox')){
 mountFruitTray(document,document.body,location.search.includes('lang=en'))
}else{
 customElements.define('sn-fruit-tray', class extends HTMLElement {
  connectedCallback(){
   if(this.shadowRoot)return
   const root=this.attachShadow({mode:'open'})
   root.append(document.getElementById('snTrayLayout').content.cloneNode(true))
   mountFruitTray(root,root.querySelector('.trayBody'),this.lang==='en')
  }
 })
}