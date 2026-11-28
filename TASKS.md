# CHECKLIST KẾ HOẠCH PHÁT TRIỂN DỰ ÁN
## CARD ACADEMY – WEBSITE ĐÀO TẠO KIẾN THỨC THẺ TÍN DỤNG

---

### GIAI ĐOẠN 1: KHỞI TẠO DỰ ÁN & THIẾT LẬP NỀN TẢNG
- [x] Khảo sát đề tài và xác lập yêu cầu sản phẩm
- [x] Tạo tài liệu đặc tả sản phẩm `PRD.md`
- [x] Thiết lập cẩm nang thiết kế và hướng dẫn nhận diện thương hiệu `DESIGN.md`
- [x] Đảm bảo sử dụng duy nhất logo chính thức tại `assets/images/card-academy-logo.png`
- [x] Lập danh mục nhiệm vụ chi tiết `TASKS.md`
- [x] Ghi chép nhật ký chỉ thị `PROMPTS.md`
- [x] Soạn thảo hướng dẫn tổng quan `README.md`
- [x] Thiết kế lược đồ cơ sở dữ liệu nền tảng `database/schema.sql` (chuẩn bị cho Supabase)
- [x] Xây dựng bộ mã kiểu dáng toàn diện `css/style.css` (Brand Navy `#0B2D6B`, Gold `#F4B400`, Light `#F3F7FF`)
- [x] Chuẩn bị tệp cấu hình Supabase `js/supabase.js`
- [x] Tạo tập dữ liệu khóa học mẫu thực tế `js/courses.js`
- [x] Xây dựng mã nguồn điều phối giao diện `js/app.js`
- [x] Xây dựng khung giao diện quản trị `js/admin.js`
- [x] Hoàn thiện Trang chủ `index.html` với đầy đủ:
  - [x] Top Announcement Bar
  - [x] Header với Logo chuẩn, Menu điều hướng, Nút hành động
  - [x] Hero Banner phong cách Học viện Tài chính cao cấp
  - [x] Thống kê uy tín (Trust Badges / Social Proof)
  - [x] Bộ lọc danh mục & Danh sách khóa học mẫu (Card Grid)
  - [x] Khối giá trị nổi bật "Tại sao chọn Card Academy"
  - [x] Khối kiểm tra kiến thức & Mô phỏng quyền lợi thẻ
  - [x] Đánh giá học viên (Testimonials)
  - [x] Form đăng ký nhận tư vấn thẻ & bản tin tín dụng
  - [x] Footer chuyên nghiệp chuẩn học viện ngân hàng
- [x] Khởi tạo các trang liên kết phụ trợ:
  - [x] `about.html` (Về Card Academy & Đội ngũ chuyên gia)
  - [x] `course-detail.html` (Chi tiết khóa học & Đề cương bài giảng)
  - [x] `login.html` (Đăng nhập / Đăng ký học viên)
  - [x] `admin.html` (Bảng điều khiển quản trị khóa học)

---

### GIAI ĐOẠN 1.1: HOÀN THIỆN GIAO DIỆN & TỐI ƯU TRẢI NGHIỆM (PROMPT 02.1)
- [x] Trích xuất logo chính thức từ file gốc sang `assets/images/logo.png` (gồm biểu tượng, chữ CARD ACADEMY, slogan và viền cong vàng)
- [x] Giữ nguyên vẹn 100% file ảnh gốc `assets/images/card-academy-logo.png`
- [x] Áp dụng logo mới sắc nét, đúng tỷ lệ, không méo trên Header và Footer toàn bộ các trang
- [x] Tạo khung `.footer-brand-wrap` màu trắng bảo vệ độ tương phản của logo trên nền chân trang tối
- [x] Tối ưu hóa độ dài Header menu:
  - [x] 4 mục chính trên Desktop: Trang Chủ, Khóa Học, Về Chúng Tôi, Công Cụ Tính Hoàn Tiền
  - [x] Chuyển mục Quản trị vào khu vực bảo mật sau đăng nhập (`login.html` -> `admin.html`)
  - [x] Giữ nút Đăng Nhập và nút CTA "Bắt Đầu Học Ngay"
  - [x] Đảm bảo menu responsive trơn tru trên cả Desktop và Mobile
- [x] Kiểm tra và xác nhận chức năng danh sách khóa học:
  - [x] Bộ lọc danh mục (Nhập môn F0, Hoàn tiền, Săn dặm, CIC, Đòn bẩy vốn)
  - [x] Tìm kiếm thời gian thực theo tiêu đề, tóm tắt và tên giảng viên
  - [x] Liên kết "Xem chi tiết" dẫn đến `course-detail.html?id=...` với cơ chế fallback tự động
- [x] Kiểm tra kỹ thuật:
  - [x] 0 liên kết gãy (0 broken links) trên toàn bộ dự án
  - [x] 0 lỗi JavaScript Console
  - [x] Giao diện thích ứng tốt trên mọi kích thước màn hình
- [x] Cập nhật tài liệu: `DESIGN.md`, `TASKS.md`, `PROMPTS.md`

---

### GIAI ĐOẠN 1.2: XÂY DỰNG TRANG ABOUT US CHUẨN MỰC (PROMPT 03A)
- [x] Giữ nguyên logo chính thức `assets/images/logo.png` và nhận diện thương hiệu
- [x] Đồng bộ 100% Header, Footer, font chữ (`Plus Jakarta Sans`) và màu sắc (`#0B2D6B`, `#F4B400`, `#F3F7FF`) với `index.html`
- [x] Không tạo dự án mới, không thay đổi giao diện Trang chủ (`index.html`)
- [x] Xây dựng Section 1 – Hero: Tiêu đề "Về CARD ACADEMY", slogan "Kiến tạo tri thức – Làm chủ tài chính", giới thiệu học viện trực tuyến giả định
- [x] Xây dựng Section 2 – Giới thiệu: Nền tảng học tập thẻ tín dụng, quản lý tài chính cá nhân, thanh toán an toàn, mục đích giáo dục
- [x] Xây dựng Section 3 – Sứ mệnh & Tầm nhìn: Tiếp cận tài chính dễ hiểu, thực tế & Môi trường học tập linh hoạt, hiện đại
- [x] Xây dựng Section 4 – 5 Lĩnh vực đào tạo:
  - [x] 1. Kiến thức thẻ tín dụng
  - [x] 2. Quản lý hạn mức và dư nợ
  - [x] 3. Lịch sử tín dụng CIC
  - [x] 4. Phòng chống gian lận
  - [x] 5. Quản lý tài chính cá nhân
- [x] Xây dựng Section 5 – 3 Đối tượng học viên:
  - [x] 1. Người mới sử dụng thẻ
  - [x] 2. Sinh viên và người đi làm
  - [x] 3. Người muốn nâng cao kỹ năng quản lý tài chính
- [x] Xây dựng Section 6 – CTA: Nút "Khám phá khóa học" liên kết đến `index.html#courses`
- [x] Tuân thủ kỹ thuật & nội dung:
  - [x] Responsive hoàn hảo trên Desktop, Tablet và Mobile
  - [x] Sử dụng HTML5 semantic chuẩn mực
  - [x] Hình ảnh minh họa giáo dục phù hợp
  - [x] Loại bỏ hoàn toàn tên giảng viên giả định, chứng nhận tự phong, đối tác hay số liệu thành tích ảo
  - [x] Không sử dụng thông tin khách hàng hay tài liệu nội bộ ngân hàng
  - [x] Mọi liên kết hoạt động chính xác 100%
- [x] Cập nhật tài liệu: `DESIGN.md`, `TASKS.md`, `PROMPTS.md`

---

### GIAI ĐOẠN 1.3: QUẢN TRỊ KHÓA HỌC ADMIN & CRUD DEMO (PROMPT 03C)
- [x] Xây dựng bố cục Admin chuyên nghiệp với Sidebar và Main Content:
  - [x] Sidebar gồm Logo chính thức, liên kết Dashboard, Quản lý khóa học, Quay về Trang chủ
  - [x] Khu vực thông báo Chế độ Demo và nút Khôi phục dữ liệu mẫu trên Sidebar
  - [x] Responsive Sidebar trên thiết bị di động (nút mở menu di động)
- [x] Dashboard thống kê thời gian thực:
  - [x] Tổng số khóa học hiện có
  - [x] Số lượng khóa học theo cấp độ: Cơ bản, Trung cấp, Nâng cao
- [x] Bảng dữ liệu quản lý khóa học đầy đủ 5 cột:
  - [x] Mã khóa học (Badge code font monospace)
  - [x] Tên khóa học (kèm thumbnail và liên kết video bài giảng)
  - [x] Danh mục (Category tag)
  - [x] Cấp độ (Pill badge phân biệt màu sắc)
  - [x] Thao tác: Nút Sửa (Edit) và Nút Xóa (Delete)
- [x] Thao tác CRUD hoàn chỉnh trong chế độ demo:
  - [x] Nút "Thêm Khóa Học" hiển thị Modal Form với 7 trường: Mã khóa học, Tên khóa học, Cấp độ, Danh mục, Mô tả, Hình ảnh, URL YouTube
  - [x] Nút "Sửa" hiển thị dữ liệu hiện tại trong Form, cho phép cập nhật và lưu thay đổi
  - [x] Nút "Xóa" hiển thị Modal xác nhận cảnh báo an toàn trước khi xóa
  - [x] Tìm kiếm thời gian thực theo Mã hoặc Tên khóa học
  - [x] Bộ lọc theo Danh mục và Cấp độ
- [x] Quản lý dữ liệu mẫu an toàn:
  - [x] Lưu trữ cục bộ qua `localStorage` (`card_academy_admin_courses`)
  - [x] Bảo toàn 100% dữ liệu mẫu gốc trong `js/courses.js`
  - [x] Nút "Khôi phục dữ liệu mẫu" khôi phục lại trạng thái ban đầu bất cứ lúc nào
  - [x] Ghi rõ nhãn: *"Chế độ demo – Chưa kết nối Supabase"* trên toàn bộ giao diện
  - [x] Không tuyên bố dữ liệu đã lưu vào database khi mới lưu `localStorage`
- [x] Kiến trúc bảo mật cho giai đoạn tiếp theo:
  - [x] Chuẩn bị sẵn cấu trúc tích hợp Supabase Auth và Row Level Security (RLS)
  - [x] Không lưu service_role key hoặc khóa bí mật trên frontend
- [x] Cập nhật tài liệu: `DESIGN.md`, `TASKS.md`, `PROMPTS.md`

---

### GIAI ĐOẠN 2: THIẾT KẾ CƠ SỞ DỮ LIỆU & TÍCH HỢP SUPABASE (PHASE 2)
- [ ] Khởi tạo dự án Supabase và cấu hình biến môi trường kết nối
- [ ] Thực thi file `database/schema.sql` trên Supabase SQL Editor
- [ ] Tạo các bảng:
  - [ ] `categories`: Danh mục khóa học (F0, Cashback, Dặm bay, CIC...)
  - [ ] `instructors`: Danh sách chuyên gia tài chính ngân hàng
  - [ ] `courses`: Bảng khóa học chi tiết kèm giá, trạng thái, thumbnail
  - [ ] `lessons`: Danh sách bài học theo khóa
  - [ ] `profiles`: Hồ sơ học viên và phân quyền (admin / student)
  - [ ] `enrollments`: Lịch sử đăng ký và tiến trình học tập
  - [ ] `reviews`: Đánh giá và nhận xét của học viên
- [ ] Thiết lập chính sách bảo mật Row Level Security (RLS) cho từng bảng
- [ ] Cấu hình Supabase Storage Bucket để lưu ảnh thumbnail và tài liệu
- [ ] Nạp dữ liệu mẫu ban đầu (Seed Data) qua SQL
- [ ] Kiểm tra kết nối từ `js/supabase.js` tới Supabase REST API

---

### GIAI ĐOẠN 3: LẬP TRÌNH TƯƠNG TÁC, AUTHENTICATION & CRUD ADMIN (PHASE 3)
- [ ] **Phân hệ Học viên & Khách hàng:**
  - [ ] Tải danh sách khóa học động từ Supabase vào `index.html`
  - [ ] Tìm kiếm khóa học theo từ khóa theo thời gian thực (Real-time Search)
  - [ ] Lọc khóa học theo danh mục, cấp độ và mức giá
  - [ ] Hiển thị dữ liệu chi tiết động tại `course-detail.html` theo tham số URL `?id=...`
  - [ ] Đăng ký / Đăng nhập tài khoản học viên qua Supabase Auth
  - [ ] Chức năng "Đăng ký khóa học" và lưu vào bảng `enrollments`
  - [ ] Xem tiến độ học tập của tài khoản hiện tại
  - [ ] Gửi đánh giá và chấm điểm sao cho khóa học
- [ ] **Phân hệ Quản trị viên (Admin Dashboard - `admin.html`):**
  - [ ] Bảo vệ trang admin (chỉ cho phép tài khoản role `admin`)
  - [ ] Bảng thống kê số lượng học viên, số khóa học, lượt đăng ký
  - [ ] Xem danh sách toàn bộ khóa học dạng bảng
  - [ ] Chức năng Thêm mới khóa học (Create)
  - [ ] Chức năng Sửa thông tin khóa học (Update)
  - [ ] Chức năng Xóa hoặc Ẩn khóa học (Delete / Toggle Status)
  - [ ] Upload ảnh thumbnail lên Supabase Storage

---

### GIAI ĐOẠN 4: TỐI ƯU HÓA, KIỂM THỬ & ĐÓNG GÓI NỘP BÀI (PHASE 4)
- [ ] Kiểm thử hiển thị Responsive đa thiết bị (iPhone, iPad, Android, Laptop, 4K)
- [ ] Kiểm tra tính toàn vẹn của logo và nhận diện thương hiệu
- [ ] Tối ưu tốc độ tải trang, nén tài nguyên
- [ ] Xử lý các trạng thái tải (Loading state, Skeleton screen) và thông báo lỗi (Toasts)
- [ ] Rà soát toàn bộ văn bản tiếng Việt và thuật ngữ ngân hàng chuẩn xác
- [ ] Quay video demo hoặc chụp ảnh minh họa các tính năng
- [ ] Hoàn thiện báo cáo tổng kết và đóng gói mã nguồn nộp bài thi
