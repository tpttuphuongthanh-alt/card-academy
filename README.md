# CARD ACADEMY – NỀN TẢNG ĐÀO TẠO KIẾN THỨC THẺ TÍN DỤNG

> **Dự án thi kết thúc môn Vibe Coding**  
> **Phong cách:** Học viện Tài chính & Ngân hàng số hiện đại, chuyên nghiệp, uy tín.

---

## 1. GIỚI THIỆU TỔNG QUAN
**Card Academy** là nền tảng học trực tuyến chuyên biệt đầu tiên tại Việt Nam tập trung cung cấp kiến thức thực chiến về thẻ tín dụng và kỹ năng quản trị tài chính cá nhân. 

Trang web giúp người dùng:
- Hiểu đúng chu kỳ sao kê, ngày đến hạn thanh toán, 45 - 55 ngày miễn lãi thực tế.
- Bí quyết săn ưu đãi hoàn tiền (Cashback) lên đến hàng chục triệu mỗi năm.
- Chiến lược tích lũy dặm bay (Miles), trải nghiệm phòng chờ thương gia miễn phí.
- Quản trị dòng tiền, tránh bẫy lãi suất và nâng hạng điểm tín dụng CIC đạt chuẩn AAA.

---

## 2. BẢNG MÀU THƯƠNG HIỆU CHÍNH THỨC
Dự án tuân thủ nghiêm ngặt hệ thống nhận diện màu sắc tài chính:
- **Navy (Xanh Hoàng Gia):** `#0B2D6B` – Tượng trưng cho uy tín ngân hàng, sự an toàn và vững chắc.
- **Gold (Vàng Kim):** `#F4B400` – Điểm nhấn của sự thịnh vượng, giá trị cao cấp và nút hành động kêu gọi (CTA).
- **Light (Xanh Nhạt Dịu Mắt):** `#F3F7FF` – Nền trang thanh lịch, tối ưu trải nghiệm đọc tài liệu tài chính.
- **Logo chính thức:** Được lưu trữ tại `assets/images/card-academy-logo.png` (sử dụng nguyên bản, không biến dạng).

---

## 3. CẤU TRÚC THƯ MỤC DỰ ÁN
```text
card-academy/
├── assets/
│   └── images/
│       └── card-academy-logo.png    # Logo chính thức của Card Academy
├── css/
│   └── style.css                    # Toàn bộ mã kiểu dáng CSS3 hiện đại, Responsive
├── js/
│   ├── app.js                       # Logic tương tác chính của trang chủ & giao diện
│   ├── courses.js                   # Dữ liệu các khóa học mẫu thực chiến
│   ├── admin.js                     # Mã nguồn điều phối bảng điều khiển quản trị (Scaffold)
│   └── supabase.js                  # Tệp cấu hình kết nối Supabase (Chuẩn bị cho Giai đoạn 2)
├── database/
│   └── schema.sql                   # Thiết kế CSDL PostgreSQL/Supabase (Tables, Enums, RLS)
├── index.html                       # Trang chủ hoàn thiện (Hero, Danh sách khóa học, Review...)
├── about.html                       # Trang giới thiệu học viện và đội ngũ chuyên gia
├── course-detail.html               # Trang chi tiết khóa học và đề cương bài học mẫu
├── login.html                       # Trang đăng nhập & đăng ký tài khoản học viên
├── admin.html                       # Bảng điều khiển quản trị khóa học
├── PRD.md                           # Tài liệu đặc tả yêu cầu sản phẩm
├── DESIGN.md                        # Hướng dẫn thiết kế & quy định sử dụng logo
├── TASKS.md                         # Danh mục công việc chi tiết theo từng giai đoạn
├── PROMPTS.md                       # Lịch sử các prompt phát triển dự án
└── README.md                        # Tài liệu hướng dẫn này
```

---

## 4. HƯỚNG DẪN CÁCH CHẠY THỬ WEBSITE TRÊN MÁY TÍNH

Bạn có thể chạy thử website trên máy tính theo một trong các phương thức sau:

### Cách 1: Sử dụng Extension "Live Server" trên Visual Studio Code (Khuyến nghị)
1. Mở thư mục dự án `card-academy` bằng **Visual Studio Code**.
2. Cài đặt tiện ích mở rộng **Live Server** (của tác giả *Ritwick Dey*) nếu chưa có.
3. Nhấp chuột phải vào tệp `index.html` trong thanh Explorer, chọn **"Open with Live Server"** (hoặc nhấn tổ hợp phím `Alt + L, Alt + O`).
4. Trình duyệt mặc định sẽ tự động mở trang web tại địa chỉ: `http://127.0.0.1:5500/index.html`.

### Cách 2: Sử dụng Python HTTP Server (Đơn giản, không cần cài thêm công cụ)
Nếu máy tính đã cài đặt sẵn Python (3.x):
1. Mở cửa sổ dòng lệnh (Terminal / PowerShell) và điều hướng đến thư mục dự án:
   ```bash
   cd e:\VIBE_CODING_FINAL\card-academy
   ```
2. Khởi chạy máy chủ nội bộ:
   ```bash
   python -m http.server 8000
   ```
3. Mở trình duyệt web bất kỳ và truy cập địa chỉ: `http://localhost:8000`.

### Cách 3: Sử dụng Node.js `http-server` hoặc `serve`
Nếu máy tính đã cài sẵn Node.js:
```bash
npx serve .
# Hoặc:
npx http-server -p 3000
```
Truy cập vào địa chỉ URL hiển thị trên màn hình terminal (thường là `http://localhost:3000`).

### Cách 4: Mở trực tiếp file HTML (Chạy ngoại tuyến)
1. Mở File Explorer trên Windows, tìm đến thư mục: `E:\VIBE_CODING_FINAL\card-academy`.
2. Nhấp đúp chuột trực tiếp vào tệp `index.html` để mở ngay trên trình duyệt (Chrome, Edge, Firefox).
*(Lưu ý: Mọi giao diện và dữ liệu mẫu JavaScript cục bộ đều hoạt động trơn tru ở chế độ này).*

---

## 5. TRẠNG THÁI DỰ ÁN
- [x] **Giai đoạn 1:** Khởi tạo cấu trúc dự án, thiết kế hệ thống nhận diện thương hiệu, hoàn thiện Trang chủ với menu, banner và danh sách khóa học mẫu thực tế.
- [ ] **Giai đoạn 2:** Thiết kế Cơ sở dữ liệu Supabase, tạo bảng, chính sách bảo mật RLS và nạp dữ liệu.
- [ ] **Giai đoạn 3:** Tích hợp Supabase Auth, nạp dữ liệu khóa học động, xây dựng tính năng CRUD Admin.
- [ ] **Giai đoạn 4:** Hoàn thiện trải nghiệm người dùng, kiểm thử responsive và bàn giao sản phẩm.
