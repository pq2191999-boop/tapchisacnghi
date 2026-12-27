// Dữ liệu mẫu của Sắc Nghi
// C: chuyên mục (sub = chuyên mục con) · A: bài viết · EV: lịch lễ hội
// GUIDES: chỉ dẫn thực hành · ISSUES: ấn phẩm E-Magazine
// Trường bài viết: id, c (mã chuyên mục), sub (chuyên mục con), ty (thể loại),
// t (tiêu đề), s (sapo), loc (địa phương), r (vùng miền), dt (ngày đăng),
// au (tác giả), a (hình minh họa), v (lượt đọc), full (số thân bài trong BODY),
// ht (hệ thống tín ngưỡng), mm (dạng multimedia), cd (thuộc chuyên đề)

const C=[
 {k:'khoi-nghi',n:'Khởi Nghi',d:'Nhập môn tín ngưỡng, nghi lễ Việt: khái niệm, nguồn gốc và cách tiếp cận đúng mực.',col:'#8e0e0e',sub:['Khái niệm','Nguồn gốc','Hỏi – đáp','Tin tòa soạn']},
 {k:'tin-nguong',n:'Tín ngưỡng',d:'Thờ cúng tổ tiên, thờ Thành hoàng, thờ Mẫu và các hệ thống tín ngưỡng bản địa.',col:'#005f73',f:true,sub:['Thờ cúng tổ tiên','Thờ Thành hoàng','Thờ Mẫu','Tín ngưỡng vùng miền']},
 {k:'nghi-le',n:'Nghi lễ',d:'Nghi thức vòng đời, lễ tiết trong năm và chỉ dẫn thực hành từng bước.',col:'#4d8055',sub:['Lễ vòng đời','Lễ tiết trong năm','Chỉ dẫn thực hành']},
 {k:'khong-gian',n:'Không gian & Biểu tượng',d:'Đình, đền, chùa, miếu, ban thờ và hệ thống biểu tượng trong không gian thiêng.',col:'#b7790c',sub:['Đình – Đền – Chùa – Miếu','Ban thờ gia đình','Biểu tượng – Họa tiết']},
 {k:'dan-gian',n:'Chuyện dân gian',d:'Truyền thuyết, thần tích và những câu chuyện quanh các vị thần, lễ hội.',col:'#8e0e0e',sub:['Truyền thuyết','Thần tích','Giai thoại lễ hội']},
 {k:'nguoi-giu-nep',n:'Người giữ nếp',d:'Chân dung thủ từ, nghệ nhân, ông đồ, cung văn — những người gìn giữ nếp xưa.',col:'#005f73',sub:['Nghệ nhân','Thủ từ – Thủ nhang','Chân dung']},
 {k:'trai-nghiem',n:'Trải nghiệm',d:'Video, podcast, photo story, infographic, E-Magazine, VR 360° và nội dung tương tác.',col:'#4d8055',sub:['Video','Podcast','Photo story','Infographic','E-Magazine','VR 360°']}
];

const A=[
 {id:'ong-cong-ong-tao',c:'nghi-le',sub:'Lễ tiết trong năm',ty:'Bài chỉ dẫn',t:'Tiễn ông Công ông Táo: sắm lễ và cúng thế nào cho đúng nếp',s:'Ngày 23 tháng Chạp, nhà nhà tiễn Táo quân về trời. Nghi lễ giản dị nhưng chứa đựng cả quan niệm về gian bếp, ngọn lửa và sự tổng kết một năm của gia đình.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-18',au:'Minh Thư',a:'bep',v:12480,full:1,cd:1},
 {id:'tin-chuyen-de-tet',c:'khoi-nghi',sub:'Tin tòa soạn',ty:'Tin',t:'Ra mắt chuyên đề “Tết trong nếp nhà”',s:'Sắc Nghi khởi động chuyên đề gồm 12 kỳ bài viết, podcast và infographic hướng tới Tết Đinh Mùi.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-20',au:'Ban biên tập',a:'banh',v:2140},
 {id:'mieu-ba',c:'khong-gian',sub:'Đình – Đền – Chùa – Miếu',ty:'Ký sự',t:'Những ngôi miếu Bà bên bến sông Nam Bộ',s:'Nhỏ bé, mái ngói rêu phong, miếu Bà là chốn gửi gắm niềm tin của người đi sông, buôn ghe.',loc:'Vĩnh Long',r:'Miền Nam',dt:'2026-12-19',au:'Trần Đức',a:'song',v:3310,ht:'Thờ Mẫu'},
 {id:'dinh-lang',c:'khong-gian',sub:'Đình – Đền – Chùa – Miếu',ty:'Bài phân tích',t:'Đình làng: ngôi nhà chung của thần và người',s:'Từ cấu trúc chữ Nhất, chữ Đinh đến hậu cung thờ Thành hoàng, đình làng là bản đồ thu nhỏ của trật tự cộng đồng.',loc:'Bắc Ninh',r:'Miền Bắc',dt:'2026-12-15',au:'Trần Đức',a:'dinh',v:9870,full:2},
 {id:'hau-dong',c:'tin-nguong',sub:'Thờ Mẫu',ty:'Ký sự',t:'Một đêm hầu đồng ở phủ Tây Hồ',s:'Tiếng chầu văn, giá đồng thay áo, lời cung văn — ghi chép từ bên trong một nghi lễ của tín ngưỡng thờ Mẫu Tam phủ.',loc:'Hà Nội',r:'Miền Bắc',dt:'2026-12-12',au:'Lan Phương',a:'quat',v:15230,ht:'Thờ Mẫu'},
 {id:'to-tien',c:'tin-nguong',sub:'Thờ cúng tổ tiên',ty:'Bài giới thiệu',t:'Thờ cúng tổ tiên: sợi dây nối các thế hệ',s:'Vì sao gần như mọi gia đình Việt đều có ban thờ gia tiên, và nghi lễ ấy nói gì về quan niệm “uống nước nhớ nguồn”.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-14',au:'Minh Thư',a:'huong',v:7420,ht:'Thờ cúng tổ tiên',cd:1},
 {id:'ong-do',c:'nguoi-giu-nep',sub:'Chân dung',ty:'Bài chân dung',t:'Ông đồ bốn mươi mùa Tết bên Văn Miếu',s:'Bốn mươi Tết ngồi cho chữ, ông vẫn mài mực bằng tay và chỉ viết khi người xin nói được điều mình mong.',loc:'Hà Nội',r:'Miền Bắc',dt:'2026-12-10',au:'Hoàng Anh',a:'but',v:8120},
 {id:'rong-vi-keo',c:'khong-gian',sub:'Biểu tượng – Họa tiết',ty:'Bài phân tích',t:'Rồng trên vì kèo đình làng: đọc một hệ biểu tượng',s:'Rồng ổ, rồng mẹ địu rồng con, rồng hóa lá — mỗi mảng chạm là một lời kể của người thợ làng.',loc:'Bắc Giang',r:'Miền Bắc',dt:'2026-12-09',au:'Lan Phương',a:'thap',v:4560},
 {id:'ban-tho',c:'khoi-nghi',sub:'Khái niệm',ty:'Bài giới thiệu',t:'Bàn thờ gia tiên: đọc hiểu từ bát hương đến đôi câu đối',s:'Mỗi vật trên ban thờ có vị trí và ý nghĩa riêng. Bài nhập môn cho người lần đầu tự sắp đặt ban thờ.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-08',au:'Minh Thư',a:'huong',v:11050,cd:1},
 {id:'son-tinh',c:'dan-gian',sub:'Thần tích',ty:'Bài phân tích',t:'Tản Viên Sơn Thánh: từ truyền thuyết trị thủy đến hội đền Và',s:'Câu chuyện Sơn Tinh – Thủy Tinh sống tiếp trong nghi lễ rước nước và tục thờ Đức Thánh Tản xứ Đoài.',loc:'Sơn Tây, Hà Nội',r:'Miền Bắc',dt:'2026-12-07',au:'Hoàng Anh',a:'nui',v:5290},
 {id:'thanh-hoang',c:'tin-nguong',sub:'Thờ Thành hoàng',ty:'Bài giới thiệu',t:'Thành hoàng làng là ai?',s:'Nhân thần, nhiên thần hay thiên thần — vì sao mỗi làng thờ một vị và sắc phong có vai trò gì.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-05',au:'Trần Đức',a:'sac',v:6830,ht:'Thờ Thành hoàng'},
 {id:'hoi-dap-ram',c:'khoi-nghi',sub:'Hỏi – đáp',ty:'Bài giới thiệu',t:'Hỏi – đáp: Vì sao cúng ngày rằm, mùng một?',s:'Giải đáp ngắn về nếp cúng sóc vọng trong gia đình: nguồn gốc, lễ vật và những điều nên tránh.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-04',au:'Ban biên tập',a:'huong',v:9410},
 {id:'thanh-giong',c:'dan-gian',sub:'Truyền thuyết',ty:'Bài phân tích',t:'Thánh Gióng: từ truyền thuyết đến hội làng',s:'Hội Gióng tái hiện huyền thoại bằng nghi thức — đọc lại câu chuyện qua những trò diễn của hội.',loc:'Hà Nội',r:'Miền Bắc',dt:'2026-12-02',au:'Lan Phương',a:'ngua',v:6020},
 {id:'chu-dong-tu',c:'dan-gian',sub:'Giai thoại lễ hội',ty:'Ký sự',t:'Chử Đồng Tử – Tiên Dung: chuyện tình bên bãi Tự Nhiên',s:'Một mối tình trong truyền thuyết trở thành tín ngưỡng thờ Tứ bất tử và hội đền Đa Hòa ven sông Hồng.',loc:'Hưng Yên',r:'Miền Bắc',dt:'2026-11-30',au:'Hoàng Anh',a:'song',v:4980},
 {id:'cung-van',c:'nguoi-giu-nep',sub:'Nghệ nhân',ty:'Bài phóng sự/ phỏng vấn',t:'Cung văn trẻ và giấc mơ giữ hồn chầu văn',s:'Trò chuyện với một nghệ nhân sinh năm 1998 về cây đàn nguyệt và những bản văn cổ.',loc:'Nam Định',r:'Miền Bắc',dt:'2026-11-28',au:'Hoàng Anh',a:'dan',v:3870},
 {id:'le-day-thang',c:'nghi-le',sub:'Lễ vòng đời',ty:'Bài chỉ dẫn',t:'Lễ đầy tháng: cúng Mụ và lời cầu cho đứa trẻ',s:'Nghi lễ vòng đời đầu tiên của một con người: mâm lễ mười hai bà Mụ, đức Ông và cách khấn.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-11-27',au:'Minh Thư',a:'banh',v:7760},
 {id:'thu-tu',c:'nguoi-giu-nep',sub:'Thủ từ – Thủ nhang',ty:'Bài chân dung',t:'Người thủ từ ba mươi năm giữ chìa khóa đình',s:'Sáng mở cửa, tối thắp hương, ông thuộc từng viên gạch và từng đạo sắc phong của làng.',loc:'Thái Bình',r:'Miền Bắc',dt:'2026-11-26',au:'Lan Phương',a:'sac',v:2950},
 {id:'cau-ngu',c:'nghi-le',sub:'Lễ tiết trong năm',ty:'Ký sự',t:'Lễ Cầu Ngư: cá Ông và người đi biển',s:'Ở các làng chài ven biển miền Trung, lễ Cầu Ngư là lời tri ân và cầu bình an trước mùa biển mới.',loc:'Quảng Ngãi',r:'Miền Trung',dt:'2026-11-25',au:'Minh Thư',a:'song',v:5640,ht:'Thờ cá Ông'},
 {id:'ba-chua-xu',c:'tin-nguong',sub:'Tín ngưỡng vùng miền',ty:'Longform',t:'Vía Bà Chúa Xứ núi Sam',s:'Longform đa phương tiện về một trong những lễ hội tín ngưỡng lớn nhất Nam Bộ, với bản đồ và timeline.',loc:'An Giang',r:'Miền Nam',dt:'2026-11-20',au:'Trần Đức',a:'nui',v:10340,ht:'Thờ Mẫu'},
 {id:'emag-tet',c:'trai-nghiem',sub:'E-Magazine',ty:'Longform',t:'E-Magazine: Tết trong nếp nhà',s:'Ấn phẩm đọc dài kết hợp ảnh lớn, audio và infographic, mở đầu chuyên đề cuối năm.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-20',au:'Nhóm Multimedia',a:'bep',v:6110,mm:'E-Magazine',cd:1},
 {id:'info-mam-ngu-qua',c:'trai-nghiem',sub:'Infographic',ty:'Multimedia & tương tác số',t:'Infographic: Mâm ngũ quả ba miền',s:'Mỗi miền một cách bày, một lời cầu — tóm lược trong một trang đồ họa.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-12-16',au:'Nhóm Multimedia',a:'banh',v:8890,mm:'Infographic',cd:1},
 {id:'vr-chua-but-thap',c:'trai-nghiem',sub:'VR 360°',ty:'Multimedia & tương tác số',t:'Dạo chùa Bút Tháp qua ảnh 360°',s:'Trải nghiệm tương tác không gian chùa cổ: tam quan, tháp Báo Nghiêm và cầu đá.',loc:'Bắc Ninh',r:'Miền Bắc',dt:'2026-11-18',au:'Nhóm Multimedia',a:'thap',v:4210,mm:'VR 360°'},
 {id:'podcast-tet',c:'trai-nghiem',sub:'Podcast',ty:'Audio/Podcast/Video phóng sự',t:'Podcast: Tết xưa trong ký ức bà nội',s:'Tập 1 của loạt podcast “Nếp nhà” — câu chuyện gói bánh, cúng giao thừa và lì xì đầu năm.',loc:'Toàn quốc',r:'Toàn quốc',dt:'2026-11-15',au:'Nhóm Multimedia',a:'banh',v:5530,mm:'Podcast',cd:1},
 {id:'photo-ky-yen',c:'trai-nghiem',sub:'Photo story',ty:'Multimedia & tương tác số',t:'Photo story: Lễ Kỳ Yên ở đình Bình Thủy',s:'Ảnh và chú thích ghi lại nghi thức nghinh thần, tế lễ ở một ngôi đình Nam Bộ.',loc:'Cần Thơ',r:'Miền Nam',dt:'2026-11-12',au:'Nhóm Multimedia',a:'dinh',v:3720,mm:'Photo story'},
 {id:'video-chua-huong',c:'trai-nghiem',sub:'Video',ty:'Audio/Podcast/Video phóng sự',t:'Video: Mở cửa rừng Hương Sơn',s:'Phóng sự video ghi lại nghi lễ khai hội chùa Hương.',loc:'Hà Nội',r:'Miền Bắc',dt:'2026-11-10',au:'Nhóm Multimedia',a:'nui',v:7090,mm:'Video'}
];

// Ngày dương lịch quy đổi cho mùa Tết Đinh Mùi 2027
const EV=[
 {d:'2027-01-30',am:'23 tháng Chạp',n:'Ông Công ông Táo',p:'Lễ tiễn Táo quân về trời',l:'Toàn quốc',r:'Toàn quốc'},
 {d:'2027-02-05',am:'30 tháng Chạp',n:'Lễ Trừ tịch – Giao thừa',p:'Cúng tất niên, đón giao thừa',l:'Toàn quốc',r:'Toàn quốc'},
 {d:'2027-02-06',am:'Mùng 1 tháng Giêng',n:'Tết Nguyên đán Đinh Mùi',p:'Lễ cúng gia tiên đầu năm',l:'Toàn quốc',r:'Toàn quốc'},
 {d:'2027-02-11',am:'Mùng 6 tháng Giêng',n:'Khai hội chùa Hương',p:'Lễ dâng hương khai hội',l:'Mỹ Đức, Hà Nội',r:'Miền Bắc'},
 {d:'2027-02-15',am:'Mùng 10 tháng Giêng',n:'Khai hội Xuân Yên Tử',p:'Lễ khai hội đầu xuân',l:'Uông Bí, Quảng Ninh',r:'Miền Bắc'},
 {d:'2027-02-18',am:'13 tháng Giêng',n:'Hội Lim',p:'Hát quan họ trên đồi Lim',l:'Tiên Du, Bắc Ninh',r:'Miền Bắc'},
 {d:'2027-02-20',am:'Rằm tháng Giêng',n:'Tết Nguyên tiêu',p:'Lễ chùa, thả hoa đăng',l:'Toàn quốc',r:'Toàn quốc'},
 {d:'2027-02-23',am:'18 tháng Giêng',n:'Lễ hội Nghinh Ông Cần Giờ',p:'Lễ tế cá Ông của ngư dân',l:'Cần Giờ, TP.HCM',r:'Miền Nam'}
];

const GUIDES=[
 {t:'Sắm lễ cúng ông Công ông Táo',st:['Dọn bếp, lau ban thờ Táo','Mũ áo, cá chép, hương hoa','Cúng trước giờ Ngọ 23 tháng Chạp'],id:'ong-cong-ong-tao'},
 {t:'Sắp đặt ban thờ gia tiên',st:['Chọn vị trí, hướng đặt','Bát hương ở chính giữa','Đèn, hoa, mâm ngũ quả hai bên'],id:'ban-tho'},
 {t:'Đi lễ đình, chùa đầu năm',st:['Trang phục kín đáo','Lễ vật vừa phải, không đặt tiền lên tượng','Thắp hương đúng khu vực quy định'],id:'dinh-lang'},
 {t:'Chuẩn bị lễ đầy tháng',st:['Mâm lễ mười hai bà Mụ','Lễ đức Ông riêng','Khấn xin cho trẻ hay ăn chóng lớn'],id:'le-day-thang'}
];

// Ấn phẩm E-Magazine theo số (kế hoạch mẫu)
const ISSUES=[
 {no:'01',m:'01/2027',t:'Tết trong nếp nhà',col:'#8e0e0e',id:'emag-tet'},
 {no:'02',m:'02/2027',t:'Mùa hội xuân',col:'#4d8055'},
 {no:'03',m:'03/2027',t:'Thanh minh – Hàn thực',col:'#005f73'},
 {no:'04',m:'04/2027',t:'Giỗ Tổ và tục thờ Hùng Vương',col:'#b7790c'},
 {no:'05',m:'05/2027',t:'Đoan ngọ – Tết diệt sâu bọ',col:'#8e0e0e'},
 {no:'06',m:'06/2027',t:'Đình làng Bắc Bộ',col:'#005f73'}
];
