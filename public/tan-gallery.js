const albumItems=[["anh/10-4.webp", "Núi Ba Vì · vinwonders.com", 1894, 860], ["anh/10-14.webp", "Hình tượng thờ Tản Viên Sơn Thánh trong không gian tín ngưỡng. Ảnh tư liệu: Ủy ban Nhà nước về người Việt Nam ở nước ngoài. · xanhsm.com", 1000, 791], ["anh/10-46.webp", "Hình minh họa truyền thuyết Sơn Tinh – Thủy Tinh.", 720, 509], ["anh/10-55.webp", "Đền Lăng Sương, địa điểm gắn với truyền thuyết về nơi sinh của Đức Thánh Tản. Nguồn ảnh: Trung tâm Thông tin Xúc tiến Du lịch Phú Thọ.", 1195, 691], ["anh/10-69.webp", "Minh họa truyền thuyết Sơn Tinh – Thủy Tinh. Nguồn: Behance.", 843, 632], ["anh/10-76.webp", "Núi Ba Vì, không gian gắn với hình tượng thần núi Tản Viên. Nguồn ảnh: tư liệu phong cảnh Ba Vì.", 1290, 860], ["anh/10-96.webp", "Minh họa cuộc đối đầu giữa Sơn Tinh và Thủy Tinh – câu chuyện quen thuộc trong kho tàng truyền thuyết Việt Nam.", 1529, 860], ["anh/10-110.webp", "Sơn Tinh – Thần núi, biểu tượng cho sức mạnh chống đỡ và bảo vệ con người trước nước lũ. Nguồn: Behance.", 1024, 916], ["anh/10-114.webp", "Thủy Tinh – Thần nước, đại diện cho sức mạnh dữ dội và khó lường của thiên nhiên. Nguồn: Behance.", 1720, 860], ["anh/10-122.webp", "Minh họa đời sống lao động truyền thống – nhóm chủ đề gắn với các câu chuyện kể về công trạng của Đức Thánh Tản.", 960, 688], ["anh/10-129.webp", "Dạy dân làm ra lửa", 500, 498], ["anh/10-133.webp", "Dạy dân làm ruộng", 1000, 668], ["anh/10-137.webp", "Dạy dân kéo vó", 1290, 860], ["anh/10-141.webp", "Dạy dân luyện võ, mở hội", 1290, 860], ["anh/10-149.webp", "Tín ngưỡng thờ Đức Thánh Tản", 841, 600], ["anh/10-179.webp", "Đền Lăng Sương – địa điểm thờ Đức Thánh Tản và Thánh Mẫu, gắn với truyền thuyết về nguồn gốc của vị thần. Địa điểm: Xã Trung Nghĩa, tỉnh Phú Thọ. · chonthieng.com", 1000, 614], ["anh/10-192.webp", "Đền Thượng – điểm thờ tự trên núi Ba Vì, gắn với không gian thiêng của Tản Viên Sơn Thánh. Địa điểm: Núi Ba Vì, thành phố Hà Nội. · vietnamnet.vn", 810, 540], ["anh/10-205.webp", "Đền Trung – một trong ba ngôi đền thuộc quần thể di tích thờ Tản Viên Sơn Thánh trên núi Ba Vì. Địa điểm: Núi Ba Vì, thành phố Hà Nội. · baotintuc.vn", 1147, 860], ["anh/10-219.webp", "Đền Hạ – điểm khởi đầu của nghi thức rước nước trong lễ hội Tản Viên Sơn Thánh tại Ba Vì. Địa điểm: Khu vực chân núi Ba Vì, thành phố Hà Nội. · vtv.vn", 1280, 720], ["anh/10-233.webp", "Đền Và – một trung tâm tín ngưỡng thờ Tản Viên Sơn Thánh tại vùng xứ Đoài. Địa điểm: Phường Trung Hưng, Sơn Tây, thành phố Hà Nội. · hanoidep.vn", 700, 506], ["anh/10-250.webp", "Nghi thức rước trong lễ hội Tản Viên Sơn Thánh tại Ba Vì.", 570, 380], ["anh/11-0.webp", "Nghi lễ tại Ba Vì · vietbao.vn", 1643, 860], ["anh/11-20.webp", "Lễ hội Đền Và · thanhuyhanoi.vn", 1148, 860], ["anh/11-31.webp", "Hội Đả ngư diễn ra vào Rằm tháng Chín âm lịch, gắn với truyền thuyết Đức Thánh Tản kéo vó và dạy dân đánh cá. Trong lễ hội, người dân tái hiện hoạt động đánh bắt cá trên sông Tích. · nguoihanoi.vn", 1290, 860], ["anh/11-73.webp", "Đền Thượng · baodautu.vn", 750, 483], ["anh/11-86.webp", "Tượng thờ · xanhsm.com", 1000, 750], ["anh/11-93.webp", "Thần tích · saigoneer.com", 700, 631], ["anh/11-102.webp", "Sắc phong · anninhthudo.vn", 1200, 630], ["anh/11-109.webp", "Không gian thờ tự · hanoidep.vn", 700, 467], ["anh/11-118.webp", "Không gian đình Liễu Giai. Nguồn: Xanh SM.", 1000, 567], ["anh/11-132.webp", "Đức Thánh Tản trong ký ức dân gian", 1290, 860], ["anh/11-161.webp", "Chống lũ – Khát vọng chế ngự thiên tai, bảo vệ làng xóm.", 1024, 1024], ["anh/11-165.webp", "Dạy làm ruộng – Khát vọng về mùa màng và cuộc sống no đủ.", 1473, 860], ["anh/11-169.webp", "Dạy đánh cá – Mối liên hệ giữa vị thần và cư dân sông nước.", 1210, 860], ["anh/11-173.webp", "Dạy mở hội – Sự gắn kết và sinh hoạt văn hóa cộng đồng.", 922, 722], ["anh/11-186.webp", "Lăng Sương – Phú Thọ. Nhấn mạnh truyền thuyết về nguồn gốc và gia đình Đức Thánh Tản.", 1147, 860], ["anh/11-190.webp", "Ba Vì – Hà Nội. Nổi bật với không gian núi Tản và cụm di tích thờ Tản Viên Sơn Thánh.", 841, 630], ["anh/11-194.webp", "Tây Đằng – Hà Nội. Cho thấy sự hiện diện của Tản Viên, Cao Sơn và Quý Minh trong hệ thống Thành hoàng làng.", 700, 525]];
const album=document.getElementById('album')
let pointerPic=0
function showPic(i){
 pointerPic=(i+albumItems.length)%albumItems.length
 const [src,text]=albumItems[pointerPic],img=album.querySelector('img')
 img.src=src;img.alt=text;album.querySelector('p').textContent=text
 document.getElementById('numberPic').textContent=(pointerPic+1)+' / '+albumItems.length
 if(!album.open)album.showModal()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-photo]')
 if(b)showPic(+b.dataset.photo)
 if(e.target.closest('.fold')){
  const panel=e.target.closest('.whole')
  panel.open=false;panel.querySelector('summary').focus({preventScroll:true});panel.scrollIntoView({block:'center'})
 }
 const im=e.target.closest('.tanPic img')
 if(im)showPic(albumItems.findIndex(v=>v[0]===im.getAttribute('src')))
})
document.getElementById('prevPic').onclick=()=>showPic(pointerPic-1)
document.getElementById('nextPic').onclick=()=>showPic(pointerPic+1)
document.getElementById('closePic').onclick=()=>album.close()
window.addEventListener('keydown',e=>{
 if(!album.open)return
 e.stopImmediatePropagation()
 if(e.key==='ArrowRight')showPic(pointerPic+1)
 if(e.key==='ArrowLeft')showPic(pointerPic-1)
},true)
let touchPic
album.ontouchstart=e=>touchPic=e.touches[0].clientX
album.ontouchend=e=>{const delta=touchPic-e.changedTouches[0].clientX;if(Math.abs(delta)>55)showPic(pointerPic+Math.sign(delta))}
