# Sắc Nghi — Tạp chí điện tử

## Chạy trong VS Code
1. Mở thư mục `sac-nghi` bằng VS Code (File → Open Folder).
2. Cài tiện ích **Live Server** (Ritwick Dey).
3. Chuột phải `index.html` → **Open with Live Server**.

Cũng có thể nhấp đúp `index.html` để mở trực tiếp trong trình duyệt.

## Cấu trúc
```
sac-nghi/
├── index.html      Khung trang: Header, vùng nội dung, Footer
├── css/style.css   Toàn bộ giao diện, bảng màu, responsive
└── js/
    ├── data.js     Chuyên mục và chuyên mục con, bài viết, lịch, chỉ dẫn, ấn phẩm
    └── app.js      Hình minh họa SVG, trang chủ, chuyên mục, bài viết, router
```

## Cấu trúc trang chủ
1. Header: ngày Dương – Âm, Lịch lễ hội, Tìm kiếm, logo, menu 7 chuyên mục có menu con, dải "Sự kiện"
2. Hero E-Magazine (chuyên đề nổi bật)
3. Tiêu điểm: bài lớn + 3 bài có ảnh nhỏ + cột "Mới nhất"
4. Lịch nghi lễ & lễ hội
5. Chỉ dẫn thực hành
6. Khối chuyên mục (mỗi khối có chuyên mục con, 1 bài lớn + 3 bài nhỏ) và cột "Đọc nhiều", "Gửi tin bài"
7. Chuyên đề
8. Multimedia (tab Video, Podcast, Photo story, Infographic, E-Magazine, VR 360°)
9. Ấn phẩm E-Magazine
10. Xem thêm
11. Footer: pháp lý, sơ đồ trang, tòa soạn, quy chuẩn, kênh truyền thông, liên hệ

## Bảng màu
| Màu | HEX |
|---|---|
| Đỏ son | `#8e0e0e` |
| Xanh lam đậm | `#005f73` |
| Xanh lá | `#4d8055` |
| Vàng nghệ | `#f6ad1a` |
| Nền kem | `#f7eedb` |

## Đường dẫn trang
- `#home` trang chủ, `#lich` lịch lễ hội
- `#cm-<mã>` trang chuyên mục (vd `#cm-nghi-le`)
- `#cm-<mã>--<chuyên mục con>` (vd `#cm-tin-nguong--tho-mau`)
- `#an-pham` ấn phẩm E-Magazine
- `#bai-<id>` trang bài viết (vd `#bai-ong-cong-ong-tao`)

Nội dung bài viết và lịch là dữ liệu mẫu; thông tin pháp lý ở Footer cần điền.
