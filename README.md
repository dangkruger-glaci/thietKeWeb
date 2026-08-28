# SuiSui — Buổi 4

Hoàn thành 7 tính năng DOM/tương tác: menu mobile accessible, navbar + nút lên đầu trang bằng IntersectionObserver, FAQ accordion, dark mode localStorage + prefers-color-scheme, chuyển giá tháng/năm bằng Intl.NumberFormat vi-VN, slider tự viết có inert, reveal khi cuộn tôn trọng prefers-reduced-motion.

Bài tập về nhà: thêm tab vũ khí và nút copy mã; hai tương tác này giúp người dùng đổi nhanh thông tin build và sao chép dữ liệu thay vì tìm thủ công.

## Kiểm tra
- Không dùng thư viện JS ngoài.
- `main.js` chỉ gọi các hàm init từ module.
- Mỗi module tự thoát nếu phần tử phụ trách không tồn tại.
- Có thể kiểm tra bàn phím: Tab, Enter/Space, mũi tên ở tab/slider, Escape ở menu.
