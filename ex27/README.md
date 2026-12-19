# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

## Mô tả
Trang giới thiệu danh lam thắng cảnh xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): lưới Card 3 cột responsive (`sm:col-6 lg:col-4`), hộp thoại `<dialog>` hiển thị thông tin động theo từng điểm đến và Accordion dựng trên `<details name="ac">`.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua Live Server.
2. Nhấn **Chi tiết** trên từng thẻ để mở hộp thoại `<dialog>` hoặc nhấn vào từng mục câu hỏi để đóng/mở Accordion.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<header>`, `<section>`, `<article>`, `<dialog>`, `<details>`/`<summary>`, `defer`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `sm:col-6`, `lg:col-4`, `.dialog`, `.accordion`, `data-bs-toggle="dialog"`, `show.bs.dialog`.
- **CSS3 & JS**: Tuỳ biến ảnh `175px`, `:hover`, `:focus-visible`, `@media`, `@media (prefers-color-scheme: dark)` và cập nhật nội dung dialog bằng `addEventListener`.
