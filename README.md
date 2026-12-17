# CSE122 - Phát triển ứng dụng Web cơ bản

- **Sinh viên:** Nguyễn Quang Huy
- **Mã sinh viên:** `2551261037`
- **Repository:** [CSE122-2551261037](https://github.com/ngquanghuy8907/CSE122-2551261037)

## Cài đặt (Installation)

```bash
git clone https://github.com/ngquanghuy8907/CSE122-2551261037.git
cd CSE122-2551261037
```

## Hướng dẫn sử dụng (Usage)

Mỗi bài tập nằm trong một thư mục độc lập `exXX/` và không cần cài đặt thư viện ngoài:

1. **Mở trực tiếp:** Nhấp đúp vào tệp `exXX/index.html` để mở bằng trình duyệt web (Chrome, Edge, Firefox...).
2. **Chạy qua máy chủ cục bộ (khuyến nghị):** Dùng VS Code **Live Server** hoặc chạy lệnh sau tại thư mục gốc repository:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000/ex12/` (hoặc `ex13/`, `ex14/`, ...).
3. **Hướng dẫn tương tác các bài JavaScript (Chương 2):**
   - `ex12/`: Nhập số nguyên `Ngày`, `Tháng`, `Năm` vào form và nhấn **In lịch** để xem thứ trong tuần; lời chào tự cập nhật theo giờ hệ thống.
   - `ex13/`: Đồng hồ LED 7 thanh tự chạy thời gian thực theo từng giây (`setInterval`) kèm lời chào theo buổi.
   - `ex14/`: Trang chuyên đề kết xuất 6 thẻ kỳ quan từ dữ liệu JavaScript và hỗ trợ lưới responsive 3/2/1 cột.
   - `ex15/`: Máy tính bỏ túi hỗ trợ click chuột và gõ bàn phím (`Enter` tính kết quả, `Esc` xóa, `Backspace` lùi).
   - `ex16/`: To-do List cho phép thêm việc, click để đánh dấu hoàn thành, nhấn **Xoá** và đếm tự động số việc chưa xong.
   - `ex17/`: Form đăng ký kiểm tra hợp lệ theo thời gian thực khi nhập (`input`) và khi nhấn **Đăng ký** (`submit`).
   - `ex20/`: Chọn từng nút trong 13 hiệu ứng CSS3 Filter / Transform / SVG Wave để xem biến đổi trực tiếp trên ảnh.
   - `ex22/`: Bấm nút gạt viên thuốc ở góc trên bên phải để chuyển đổi giao diện Sáng / Tối (`:root` / `body.toi`).

## Danh sách bài tập (`ex01` – `ex23`)

| Thư mục | Tên bài tập | Mô tả | Tài liệu |
| :--- | :--- | :--- | :--- |
| `ex01/` | Trang thơ “Bốn mùa” | Bố cục khung thơ 640px, thẻ `<hr>`, sửa chính tả khổ thơ 3, `lang="vi"`, CSS variables & responsive | — |
| `ex02/` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Nền gradient vàng đồng, ảnh `images/greatwall.jpg`, CSS Grid/Flex, semantic HTML & responsive | — |
| `ex03/` | Giới thiệu Di sản Vịnh Hạ Long | Card trắng đặc 820px, drop cap `3rem`, ảnh `images/vinh-ha-long.jpg`, đóng thẻ `<article>`, responsive | — |
| `ex04/` | Giới thiệu thành phố Đà Nẵng | Banner 280px, tiêu đề 2 dòng, `transform`, `images/da-nang.jpg`, semantic HTML & responsive | — |
| `ex05/` | Công ty Hoa tươi Nhân Ái | Trang giới thiệu & thông tin liên hệ với cấu trúc chuẩn `ex05/index.html`, `css/style.css`, `images/` | — |
| `ex06/` | Các món ngon Hà Nội | Bảng danh sách món ăn với CSS Grid 2 cột, `lang="vi"`, tên món chuẩn, responsive | — |
| `ex07/` | Khuyến mãi dầu gội Double Rich | Bố cục 2 cột có đường chia, bổ sung `<meta name="viewport">`, semantic HTML & responsive | — |
| `ex08/` | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Đầy đủ 5 chuyên mục (bao gồm `#du-lich`), sửa tiêu đề & tên ảnh chuẩn, responsive | — |
| `ex09/` | Hồ sơ cá nhân trực tuyến (CV Online) | Layout 2 cột 860px, phân cấp heading `h1 -> h2`, `aria-hidden`, class tiếng Anh & responsive | — |
| `ex10/` | Biểu mẫu liên hệ khách hàng | Sửa bố cục 2 cột hàng 2 (`Số điện thoại` + `Chủ đề`), sửa `for`/`id`, `lang="vi"`, chính tả & responsive | — |
| `ex11/` | Thư viện ảnh danh thắng Việt Nam | Semantic `<figure>` / `<figcaption>`, CSS Grid 3×2 responsive, class tiếng Anh & CSS variables | — |
| `ex12/` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | Tính thứ bằng `Intl.DateTimeFormat('vi-VN')`, kiểm tra số nguyên chặt chẽ, `aria-describedby`, dark mode | [ex12/README.md](ex12/README.md) |
| `ex13/` | Đồng hồ số điện tử thời gian thực | Hiển thị LED 7 thanh bằng `00.gif`–`09.gif` và `haicham.gif`, đồng bộ mốc giây, `sr-only` & dark mode | [ex13/README.md](ex13/README.md) |
| `ex14/` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Kết xuất thẻ từ dữ liệu JS qua `DOMContentLoaded`, header full-width, Grid 3 cột responsive & dark mode | [ex14/README.md](ex14/README.md) |
| `ex15/` | Ứng dụng Máy tính bỏ túi đơn giản | Bàn phím lưới 4 cột (`0` chiếm 2 cột), parser biểu thức an toàn (Shunting-Yard), hỗ trợ bàn phím | [ex15/README.md](ex15/README.md) |
| `ex16/` | Ứng dụng Quản lý danh sách việc cần làm | Quản lý mảng công việc JS: thêm, đánh dấu hoàn thành, xoá, đếm số việc chưa hoàn thành & dark mode | [ex16/README.md](ex16/README.md) |
| `ex17/` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Form đăng ký 4 trường với client-side validation (RegEx email, đối chiếu mật khẩu), viền xanh/đỏ & dark mode | [ex17/README.md](ex17/README.md) |
| `ex18/` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | Bố cục Grid `2fr 1fr`, drop cap đoạn đầu (`:first-of-type`), hộp `<aside>` `columns: 2` & dark mode | [ex18/README.md](ex18/README.md) |
| `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Bố cục 2 cột `300px 1fr`, tiêu đề `text-shadow` kép, khung viền nét đứt `#E07B00` & dark mode | [ex19/README.md](ex19/README.md) |
| `ex20/` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | 13 hiệu ứng `filter`/`transform`/SVG `<filter id="song">`, chữ ánh kim `background-clip: text`, chuyển mượt | [ex20/README.md](ex20/README.md) |
| `ex21/` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | Chia 4 vùng `banner`, `menu`, `main`, `qc` bằng `grid-template-areas`, responsive 1 cột & dark mode | [ex21/README.md](ex21/README.md) |
| `ex22/` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | Hệ thống biến `:root` và `body.toi`, nút gạt `64×32`, `transition` mượt, lưu `localStorage` | [ex22/README.md](ex22/README.md) |
| `ex23/` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | Lưới 3 cột 6 danh thắng, phóng to `scale(1.12)` mượt với `overflow: hidden` & lớp phủ gradient | [ex23/README.md](ex23/README.md) |

## Minh họa & Demo (Preview)

| Kỳ quan Việt Nam (`ex14`) | Bông điên điển (`ex18`) | Đồi cát Mũi Né (`ex19`) |
| :---: | :---: | :---: |
| ![Vịnh Hạ Long](ex14/images/1-vinh-ha-long.jpg) | ![Bông điên điển](ex18/images/Diendien.jpg) | ![Đồi cát Mũi Né](ex19/images/muine.jpg) |

## Cấu trúc chuẩn mỗi bài tập

```text
exXX/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/            (nếu bài có JavaScript)
│   └── script.js
└── images/        (nếu bài có sử dụng hình ảnh)
```
