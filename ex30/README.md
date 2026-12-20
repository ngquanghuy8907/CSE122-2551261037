# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả
Trang **Admin Dashboard** hoàn chỉnh khép lại 30 bài thực hành CSE122, dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): Sidebar tối (`bg-inverse`, rộng `230px`), 4 thẻ thống kê KPI (`md:col-3` kèm thanh tiến độ `6px`) và khối **Tiến độ theo chương** dùng `list-group`.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Thu hẹp màn hình xuống dưới `768px` để kiểm tra Sidebar tự động chuyển lên trên và các thẻ KPI xếp thành 1 cột.

## Công nghệ sử dụng
- **HTML5**: Semantic `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `role="progressbar"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `bg-inverse`, `fg-white`, `row g-0`, `md:col-3`, `.progress`, `.list-group-flush`, `.theme-*`.
- **CSS3**: `--bs-progress-height: 6px`, `:hover`, `:focus-visible`, `@media`, `@media (prefers-color-scheme: dark)`.
