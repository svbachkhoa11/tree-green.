# TREE GREEN — website prototype

Website prototype cho dự án khởi nghiệp học sinh TREE GREEN.

## Hiện có trong bản 1
- Giao diện responsive xanh lá – trắng.
- Trang chủ và 4 khu vực: Tree Shop, Tree Food, Tree Exchange, Tree Service.
- Tìm kiếm nội dung, lưu yêu thích.
- Đăng nhập mô phỏng theo 3 vai trò: học sinh, đối tác/người bán, quản trị viên.
- Người bán đăng nội dung; nội dung mới ở trạng thái chờ duyệt.
- Trang quản trị duyệt/ẩn nội dung.
- Dữ liệu demo được lưu trên trình duyệt bằng `localStorage`.

## Chạy website trên máy tính

Cần cài Node.js bản LTS và một trình soạn thảo như VS Code.

1. Giải nén file ZIP.
2. Mở thư mục `tree-green-website` bằng VS Code.
3. Mở Terminal trong VS Code và chạy:

   ```bash
   npm install
   npm run dev
   ```

4. Mở địa chỉ hiện trong Terminal (thường là `http://localhost:5173`).

## Tài khoản trải nghiệm
Ở nút **Đăng nhập**, nhập tên bất kỳ và chọn vai trò:
- Học sinh: xem nội dung, lưu yêu thích.
- Đối tác/người bán: thêm nội dung; chờ quản trị viên duyệt.
- Quản trị viên (demo): duyệt/ẩn nội dung.

Đây chỉ là đăng nhập mô phỏng, không phải xác thực tài khoản thật. Dữ liệu lưu trên trình duyệt hiện tại, xóa dữ liệu trình duyệt có thể làm mất dữ liệu demo.

## Kết nối Supabase ở giai đoạn tiếp theo
1. Tạo project Supabase.
2. Mở SQL Editor và chạy `supabase/schema.sql`.
3. Sao chép `.env.example` thành `.env.local`.
4. Điền `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`.
5. Giai đoạn tiếp theo cần tích hợp Supabase Auth, truy vấn dữ liệu thật và quy trình phân quyền admin ở backend.

**Không đưa `service_role key` vào frontend hoặc gửi khóa bí mật trong tin nhắn.**

## Triển khai
Có thể đưa mã nguồn lên GitHub và triển khai bằng Vercel/Netlify. Sau khi triển khai, cấu hình biến môi trường Supabase trong phần Environment Variables của dịch vụ hosting.

## Phạm vi an toàn cần thống nhất với nhà trường
- Chỉ triển khai chức năng liên hệ/đặt hỏi thông tin ở giai đoạn đầu; chưa xử lý thanh toán.
- Không công khai số điện thoại, địa chỉ nhà riêng hoặc vị trí cụ thể của học sinh.
- Không mặc định cho phép giao đồ ăn/giao hàng vào khu nội trú; cần được nhà trường chấp thuận.
- Cần có người phụ trách duyệt cửa hàng, bài đăng và đánh giá trước khi vận hành thật.
