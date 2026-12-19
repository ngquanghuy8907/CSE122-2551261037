# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Mô tả
Biểu mẫu đăng ký thành viên Câu lạc bộ Lập trình Web sử dụng **Bootstrap 6** (`6.0.0-alpha.2`): Card có header màu xanh lá, lưới `row g-5` + `md:col-6`, kiểm tra hợp lệ bằng JavaScript và hiển thị kết quả trong `.alert.theme-success`.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Điền đầy đủ thông tin, chọn kỹ năng yêu thích, tick cam kết và nhấn **Đăng ký ngay**.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<article>`, `<header>`, `<fieldset>`, `aria-describedby`, `aria-invalid`, `defer`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `form.row.g-5`, `md:col-6`, `.form-field`, `.radio`, `.check`, `.btn-solid`, `.alert.theme-success`, `data-bs-validate`.
- **CSS3 & JS**: Tuỳ biến responsive `@media`, `@media (prefers-color-scheme: dark)` và kiểm tra mã sinh viên bằng RegEx `/^\d+$/`.
