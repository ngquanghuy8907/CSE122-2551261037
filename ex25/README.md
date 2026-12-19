# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả
Trang giới thiệu du lịch **CSE.TLU Travel** đã được nâng cấp hoàn chỉnh từ Bootstrap 5.3 lên **Bootstrap 6** (`6.0.0-alpha.2`): Navbar dùng Drawer (`lg:navbar-expand` + `<dialog class="drawer drawer-end">`), Hero banner, lưới 12 cột (`row g-7` + `md:col-4`) và 3 thẻ địa danh đồng chiều cao.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Thu hẹp màn hình xuống dưới `1024px` để kiểm tra nút mở menu dạng Drawer.

## Công nghệ sử dụng
- **HTML5**: Semantic `<header>`, `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`, `loading="lazy"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: Navbar Drawer, `data-bs-theme="dark"`, prefix breakpoint `md:col-4`, JS ES module (`type="module"`).
- **CSS3**: Tuỳ biến chiều cao ảnh `180px`, `:hover`, `:focus-visible`, `@media` và `@media (prefers-color-scheme: dark)`.
