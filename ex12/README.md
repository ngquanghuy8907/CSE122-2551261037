# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả
Ứng dụng hiển thị tờ lịch theo ngày, tháng, năm nhập vào; tự động tính thứ trong tuần bằng tiếng Việt, hiển thị lời chào theo buổi và kiểm tra tính hợp lệ của ngày tháng.

## Cách chạy
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web, hoặc chạy qua Live Server.
2. Nhập số nguyên **Ngày**, **Tháng**, **Năm** vào biểu mẫu bên dưới và nhấn **In lịch**.

## Công nghệ sử dụng
- **HTML5**: Semantic tags, `aria-describedby`, `aria-live`, `defer`.
- **CSS3**: Flexbox, biến CSS (`:root`), ảnh nền lặp `images/Nen.gif`, responsive `@media`, hỗ trợ `prefers-color-scheme: dark`.
- **JavaScript (ES6)**: `Date`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, kiểm tra số nguyên chặt chẽ với RegEx và cập nhật lời chào tự động.
