# CSE122 - Phát triển ứng dụng Web cơ bản

- **Sinh viên:** Nguyễn Quang Huy
- **Mã sinh viên:** `2551261037`
- **Repository:** [CSE122-2551261037](https://github.com/ngquanghuy8907/CSE122-2551261037)

## Danh sách bài tập (`ex01` – `ex19`)

| Thư mục | Tên bài tập | Mô tả |
| :--- | :--- | :--- |
| `ex01/` | Trang thơ “Bốn mùa” | Bố cục khung thơ 640px, thẻ `<hr>`, sửa chính tả khổ thơ 3, `lang="vi"`, CSS variables & responsive |
| `ex02/` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Nền gradient vàng đồng, ảnh `images/greatwall.jpg`, CSS Grid/Flex, semantic HTML & responsive |
| `ex03/` | Giới thiệu Di sản Vịnh Hạ Long | Card trắng đặc 820px, drop cap `3rem`, ảnh `images/vinh-ha-long.jpg`, đóng thẻ `<article>`, responsive |
| `ex04/` | Giới thiệu thành phố Đà Nẵng | Banner 280px, tiêu đề 2 dòng, `transform`, `images/da-nang.jpg`, semantic HTML & responsive |
| `ex05/` | Công ty Hoa tươi Nhân Ái | Trang giới thiệu & thông tin liên hệ với cấu trúc chuẩn `ex05/index.html`, `css/style.css`, `images/` |
| `ex06/` | Các món ngon Hà Nội | Bảng danh sách món ăn với CSS Grid 2 cột, `lang="vi"`, tên món chuẩn, responsive |
| `ex07/` | Khuyến mãi dầu gội Double Rich | Bố cục 2 cột có đường chia, bổ sung `<meta name="viewport">`, semantic HTML & responsive |
| `ex08/` | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Đầy đủ 5 chuyên mục (bao gồm `#du-lich`), sửa tiêu đề & tên ảnh chuẩn, responsive |
| `ex09/` | Hồ sơ cá nhân trực tuyến (CV Online) | Layout 2 cột 860px, phân cấp heading `h1 -> h2`, `aria-hidden`, class tiếng Anh & responsive |
| `ex10/` | Biểu mẫu liên hệ khách hàng | Sửa bố cục 2 cột hàng 2 (`Số điện thoại` + `Chủ đề`), sửa `for`/`id`, `lang="vi"`, chính tả & responsive |
| `ex11/` | Thư viện ảnh danh thắng Việt Nam | Semantic `<figure>` / `<figcaption>`, CSS Grid 3×2 responsive, class tiếng Anh & CSS variables |
| `ex12/` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | Tính thứ bằng `Intl.DateTimeFormat('vi-VN')`, lời chào theo buổi, nền `Nen.gif`, kiểm tra ngày hợp lệ |
| `ex13/` | Đồng hồ số điện tử thời gian thực | Hiển thị LED 7 thanh bằng ảnh `00.gif`–`09.gif` và `haicham.gif`, cập nhật mỗi giây qua `setInterval` |
| `ex14/` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Kết xuất thẻ kỳ quan từ mảng dữ liệu JS, lưới CSS Grid 3 cột responsive, dải tiêu đề xanh lá – vàng |
| `ex15/` | Ứng dụng Máy tính bỏ túi đơn giản | Bàn phím lưới 4 cột (`0` chiếm 2 cột), parser biểu thức an toàn (Shunting-Yard), hỗ trợ bàn phím |
| `ex16/` | Ứng dụng Quản lý danh sách việc cần làm | Quản lý mảng công việc JS: thêm, đánh dấu hoàn thành, xoá và đếm số việc chưa hoàn thành |
| `ex17/` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Form đăng ký 4 trường với client-side validation (RegEx email, đối chiếu mật khẩu), viền xanh/đỏ trực quan |
| `ex18/` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | Bố cục Grid `2fr 1fr`, drop cap đoạn đầu (`:first-of-type`), hộp `<aside>` danh sách `columns: 2` |
| `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Bố cục 2 cột `300px 1fr`, tiêu đề `text-shadow` kép, khung viền nét đứt `#E07B00` & tô nổi bật địa danh |

## Cấu trúc chuẩn mỗi bài tập

```text
exXX/
├── index.html
├── css/
│   └── style.css
├── js/            (nếu bài có JavaScript)
│   └── script.js
└── images/        (nếu bài có sử dụng hình ảnh)
```
