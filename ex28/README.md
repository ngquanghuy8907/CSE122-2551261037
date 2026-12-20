# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả
Trang **Khám phá điểm đến** xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): Carousel trượt ảnh tự động (`scroll-snap` + `data-bs-autoplay="true"`) kèm chú thích bán trong suốt và 3 tab chuyển đổi (`nav-pills` + `tab-content`).

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Nhấn nút `<` / `>`, các chỉ báo ảnh hoặc chuyển giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<header>`, `<section>`, `role="tablist"`, `role="tabpanel"`, `loading="lazy"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `.carousel-overlay`, `data-bs-autoplay="true"`, `.nav-pills`, `data-bs-toggle="tab"`, JS ES module (`type="module"`).
- **CSS3**: Giới hạn `max-width: 900px`, ảnh cao `360px`, `:hover`, `:focus-visible`, `@media`, `@media (prefers-color-scheme: dark)`.
