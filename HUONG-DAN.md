# Nhận kết quả tự động từ học sinh

Học sinh làm bài trên trang web → bấm Nộp bài → kết quả tự ghi vào Google Sheet của cô. Học sinh không phải làm gì thêm, không cần tài khoản.

## Bước 1. Tạo Google Sheet và dán mã nhận kết quả
1. Mở sheets.google.com, tạo bảng tính mới, đặt tên "HSK5 - Kết quả học sinh".
2. Menu **Tiện ích mở rộng (Extensions) > Apps Script**.
3. Xóa mã có sẵn, dán toàn bộ nội dung file `apps-script/Code.gs`, bấm **Lưu**.
4. Bấm **Triển khai (Deploy) > Tùy chọn triển khai mới (New deployment)**:
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi bằng: **Tôi (Me)**
   - Người có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Bấm **Triển khai**, cho phép quyền khi Google hỏi (Advanced > Go to ... > Allow).
6. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`) và gửi cho Claude (hoặc tự dán vào dòng `const ENDPOINT=''` trong `index.html`).

## Bước 2. Đưa trang lên mạng
Cách đơn giản nhất là Netlify:
1. Vào app.netlify.com, đăng ký tài khoản miễn phí.
2. Vào mục **Sites**, kéo cả thư mục `Bài tập từ vựng online` (có `index.html` và `data.json`) thả vào ô "Drag and drop".
3. Netlify cho một link dạng `https://ten-gi-do.netlify.app`. Đây là link gửi cho học sinh (có thể đổi tên ở Site settings).

## Bước 3. Thử
Mở link, nhập tên "Test", làm một buổi, nộp bài. Mở Google Sheet: sheet **Kết quả** có một dòng mới, sheet **Tổng hợp** thống kê theo học sinh.

## Lưu ý
- Mỗi lần nộp bài là một dòng. Nhớ báo phụ huynh rằng tên và điểm của học sinh được lưu trong bảng của cô.
- Học sinh mất mạng lúc nộp: kết quả được giữ trong máy và tự gửi lại lần mở trang sau.
- URL Apps Script nằm trong mã nguồn trang web, nên ai biết kỹ thuật có thể lấy được và ghi dòng giả vào bảng. Không ai đọc được dữ liệu của học sinh qua URL này, chỉ ghi thêm dòng. Cô thấy dòng lạ thì xóa trong Sheet.
- Sửa nội dung bài: thay `data.json`/`index.html` rồi kéo thả lại lên Netlify.
