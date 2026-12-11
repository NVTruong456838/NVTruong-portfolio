# Portfolio — Nguyễn Văn Trường

Website Portfolio cá nhân được cấu trúc theo phong cách **Scrapbook Editorial** tham chiếu mẫu `https://nvtruong1401.topfolio.net/`, tùy biến nội dung chuẩn xác cho hồ sơ **AI Engineer & Software Developer**.

## Cấu trúc thư mục

```text
Portfolio/
├── index.html                  # Trang chính (Semantic HTML5, SEO/OG, các section theo mẫu TopFolio)
├── manifest.webmanifest        # Web App Manifest
├── robots.txt                  # Cấu hình crawl cho công cụ tìm kiếm
├── README.md                   # Tài liệu cấu trúc & hướng dẫn chạy dự án
├── 2026_AI Course_NguyenVanTruong.pdf
                                # CV gốc để xem, tải và in
└── assets/
    ├── css/
    │   ├── tokens.css          # Biến màu sắc, font chữ, shadow và motion tokens
    │   ├── base.css            # Reset, progress bar, paper grain, typography, reveal utilities
    │   ├── layout.css          # Header, hero stage, marquee, grid các section, footer, responsive
    │   └── components.css      # Sticky notes, polaroid, filter tabs, project cards, service cards, modal, form
    ├── js/
    │   ├── data.js             # Dữ liệu dự án & case study tách riêng dễ bảo trì
    │   └── main.js             # Xử lý scroll progress, nav spy, filter tabs, modal, copy email, contact form
    └── images/
        ├── favicon.png         # Favicon trang web
        └── avatar.jpg          # Ảnh hồ sơ cá nhân
```

## Cấu trúc các phần (Sections)

1. **Header & Navigation**: Thanh điều hướng cố định, progress bar trên đầu trang, nút CTA `Liên hệ ngay` và menu di động.
2. **Hero Stage**: Sân khấu giấy kẻ ô với chữ hiển thị `PORTFOLIO`, vai trò viết tay, ghi chú đính ghim (sticky notes), vòng xoay trạng thái và nút khám phá.
3. **Marquee**: Dải chạy chữ 2 tầng thể hiện kỹ năng công nghệ và triết lý làm việc.
4. **Giới thiệu (`#about`)**: Thẻ ảnh Polaroid, tiểu sử học tập tại Đại học Mỏ - Địa chất (HUMG), chip lĩnh vực, công cụ và chỉ số nổi bật.
5. **Dự án nổi bật (`#work`)**: Bộ lọc theo danh mục (`Tất cả`, `Backend & API`, `Java & OOP`), thẻ dự án phong cách scrapbook và Modal xem Case Study chi tiết.
6. **Chuyên môn (`#services`)**: 3 nhóm năng lực cốt lõi (*Backend & REST API*, *AI & Machine Learning*, *Software & OOP*).
7. **Quy trình & Hành trình (`#process`)**: Quy trình làm việc 4 bước (*Phân tích → Thiết kế → Phát triển → Kiểm thử*) cùng dải tóm tắt học vấn và thực hành.
8. **CV (`#cv`)**: Nội dung hồ sơ đồng bộ từ file PDF, kèm nút xem, tải xuống và in CV.
9. **Liên hệ (`#contact`) & Footer**: Nút sao chép nhanh email `nvtruong1401@gmail.com`, liên kết GitHub và biểu mẫu sổ tay gửi lời nhắn nhanh.

## Cách chạy cục bộ

- Mở trực tiếp `index.html` trên trình duyệt, hoặc chạy static server tại thư mục `Portfolio/`:
  ```powershell
  python -m http.server 8080
  ```
- Truy cập `http://localhost:8080`.
