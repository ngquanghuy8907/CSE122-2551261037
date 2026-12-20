# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

## Mô tả
Trang giới thiệu 3 danh lam thắng cảnh Việt Nam (**Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long**, **Động Phong Nha**) xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): lưới Card responsive (`sm:col-6 lg:col-4`), hộp thoại `<dialog>` cập nhật thông tin động theo từng điểm đến và Accordion dựng trên `<details name="ac">`.

## Cài đặt
```bash
git clone https://github.com/ngquanghuy8907/CSE122-2551261037.git
cd CSE122-2551261037/ex27
```

## Hướng dẫn sử dụng
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua VS Code Live Server.
2. Nhấn nút **Chi tiết** trên từng thẻ để mở hộp thoại `<dialog>` hiển thị lịch trình và chi phí tham khảo.
3. Nhấn vào từng mục câu hỏi (**Kinh nghiệm du lịch**, **Chi phí dự kiến**) để đóng/mở Accordion.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<header>`, `<section>`, `<article>`, `<dialog>`, `<details>`/`<summary>`, `<meta name="description">`, `decoding="async"`, `loading="lazy"`, `defer`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `sm:col-6`, `lg:col-4`, `.dialog`, `.accordion`, `data-bs-toggle="dialog"`, `show.bs.dialog`, JS ES module (`type="module"`).
- **CSS3 & JavaScript ES6+**: Tuỳ biến ảnh `175px` (`object-fit: cover`), `:hover`, `:active`, `:focus-visible`, `@media`, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`, arrow functions và `addEventListener`.

## Minh họa / Demo
![Hang Sơn Đoòng](images/2-son-doong.jpg)

## Tác giả & Liên hệ
- **Họ tên:** Nguyễn Quang Huy
- **MSSV:** `2551261037`
- **Repository:** [CSE122-2551261037](https://github.com/ngquanghuy8907/CSE122-2551261037)
