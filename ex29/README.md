# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Mô tả
Trang **Bảng kết quả học tập** xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): bảng responsive (`table-responsive`, `table-striped`, `table-hover`, `align-middle`), header tối (`thead data-bs-theme="dark"`), huy hiệu trạng thái (`theme-success`, `theme-warning`) và thanh phân trang tương tác.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Nhấn **Trước**, **1**, **2**, **3** hoặc **Sau** để chuyển trạng thái trang đang chọn; thu hẹp màn hình xuống `375px` để kiểm tra thanh cuộn ngang của bảng.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<article>`, `<header>`, `<table>`, `<caption>`, `<nav>`, `defer`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `data-bs-theme="dark"`, `.badge.badge-lg.theme-primary`, `.theme-success`, `.theme-warning`, `.pagination`.
- **CSS3 & JS**: Xử lý phân trang bằng `DOMContentLoaded` + `addEventListener`, `:focus-visible`, `@media`, `@media (prefers-color-scheme: dark)`.
