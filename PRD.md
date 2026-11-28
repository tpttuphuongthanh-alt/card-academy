# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## CARD ACADEMY – NỀN TẢNG ĐÀO TẠO KIẾN THỨC THẺ TÍN DỤNG

---

### 1. TỔNG QUAN DỰ ÁN
- **Tên dự án:** Card Academy (Học Viện Thẻ Tín Dụng)
- **Sứ mệnh:** Xóa bỏ rào cản kiến thức tài chính, giúp người dùng Việt Nam làm chủ thẻ tín dụng, tối ưu dòng tiền, tận dụng tối đa ưu đãi hoàn tiền/dặm bay và phòng ngừa nợ xấu.
- **Tầm nhìn:** Trở thành nền tảng đào tạo trực tuyến hàng đầu về văn hóa tín dụng văn minh và kỹ năng tài chính cá nhân tại Việt Nam.
- **Đơn vị phát triển:** Dự án tốt nghiệp Vibe Coding.

---

### 2. VẤN ĐỀ THỰC TIỄN & GIẢI PHÁP

#### 2.1. Vấn đề thực tiễn (Pain Points)
- **Thiếu hiểu biết cơ bản:** Hơn 70% người mở thẻ tín dụng mới không hiểu cách tính lãi suất thực tế, ngày chốt sao kê, chu kỳ miễn lãi (45 - 55 ngày).
- **Nguy cơ nợ xấu & dính bẫy tín dụng:** Trả chậm, chỉ trả số tiền tối thiểu khiến lãi mẹ đẻ lãi con, bị ghi nhận nợ xấu trên hệ thống CIC (Trung tâm Thông tin Tín dụng Quốc gia).
- **Lãng phí quyền lợi:** Người tiêu dùng chi tiêu hàng trăm triệu mỗi năm nhưng không biết tận dụng danh mục hoàn tiền (cashback), tích dặm bay, quyền lợi phòng chờ thương gia sân bay hoặc bảo hiểm du lịch miễn phí.
- **Rủi ro an ninh mạng:** Tình trạng lừa đảo mở thẻ khống, lộ mã CVV/CVC, mất OTP ngày càng tinh vi.

#### 2.2. Giải pháp từ Card Academy
- Cung cấp các khóa học bài bản từ cơ bản (F0 mở thẻ) đến nâng cao (tối ưu dòng tiền, săn ưu đãi cao cấp).
- Công cụ tính toán chu kỳ sao kê, công cụ mô phỏng điểm tín dụng CIC.
- Nền tảng học trực tuyến thân thiện, trực quan, thẩm mỹ chuẩn học viện tài chính với chi phí dễ tiếp cận.

---

### 3. ĐỐI TƯỢNG NGƯỜI DÙNG MỤC TIÊU (USER PERSONAS)
1. **Người mới đi làm / Người chưa từng mở thẻ (F0):** Cần kiến thức nền tảng, điều kiện mở thẻ, cách sử dụng an toàn không phát sinh nợ xấu.
2. **Dân văn phòng & Gia đình trẻ:** Muốn tối ưu chi phí sinh hoạt hàng tháng qua hoàn tiền (cashback siêu thị, ăn uống, hóa đơn điện nước).
3. **Người đam mê du lịch / Doanh nhân:** Muốn tích lũy dặm bay (Miles), hưởng đặc quyền phòng chờ sân bay, nâng hạng khách sạn cao cấp.
4. **Chủ kinh doanh nhỏ / Freelancer:** Cần tận dụng 45 - 55 ngày miễn lãi để xoay vòng vốn kinh doanh hợp pháp.
5. **Người từng gặp rủi ro tài chính:** Cần phương pháp tái cấu trúc nợ, xóa lịch sử nợ xấu trên CIC và phục hồi uy tín tín dụng.

---

### 4. BẢNG MÀU VÀ ĐỊNH VỊ THƯƠNG HIỆU
- **Phong cách:** Học viện tài chính hiện đại, uy tín, minh bạch, chuẩn mực.
- **Màu sắc chủ đạo:**
  - **Navy (`#0B2D6B`):** Đại diện cho sự ổn định, tin cậy, chuẩn mực ngân hàng.
  - **Gold (`#F4B400`):** Đại diện cho sự thịnh vượng, giá trị đặc quyền, chất lượng cao cấp.
  - **Light Background (`#F3F7FF`):** Nền dịu mắt, trang nhã, tăng khả năng đọc và tập trung.
- **Logo chính thức:** `assets/images/card-academy-logo.png` (nguyên bản, không biến dạng).

---

### 5. CẤU TRÚC CHỨC NĂNG HỆ THỐNG (FEATURE SPECIFICATION)

#### 5.1. Phân hệ Khách vãng lai & Học viên (User Facing)
- **Trang chủ (`index.html`):**
  - Thanh thông báo ưu đãi và hotline hỗ trợ.
  - Header với Logo chuẩn, menu định hướng, nút đăng nhập/đăng ký.
  - Hero Banner phong cách tài chính với chỉ số tăng trưởng và nút hành động nhanh.
  - Thống kê uy tín (Social Proof: Học viên, Khóa học, Tiền hoàn đã tiết kiệm, Tỉ lệ cải thiện CIC).
  - Bộ lọc và Danh sách khóa học nổi bật theo danh mục.
  - Lợi thế cạnh tranh (Tại sao chọn Card Academy).
  - Đánh giá từ chuyên gia và học viên thực tế.
  - Form tư vấn chọn thẻ & đăng ký nhận bản tin tài chính.
  - Footer thông tin pháp lý, chứng chỉ, liên hệ mạng xã hội.
- **Trang Giới thiệu (`about.html`):**
  - Tầm nhìn, sứ mệnh, giá trị cốt lõi.
  - Đội ngũ chuyên gia tài chính từ các ngân hàng lớn (Big4, ngân hàng quốc tế).
- **Trang Chi tiết Khóa học (`course-detail.html`):**
  - Thông tin tổng quan: Mục tiêu khóa học, thời lượng, số bài giảng, cấp độ.
  - Đề cương bài học (Curriculum) theo từng chương/bài.
  - Hồ sơ giảng viên phụ trách.
  - Đánh giá của học viên đã hoàn thành.
  - Box đăng ký mua khóa học / Bắt đầu học.
- **Trang Đăng nhập & Đăng ký (`login.html`):**
  - Form đăng nhập qua Email/Mật khẩu hoặc Google.
  - Chuyển đổi giữa Đăng nhập và Đăng ký tài khoản học viên mới.

#### 5.2. Phân hệ Quản trị viên (`admin.html`)
- **Dashboard tổng quan:**
  - Số lượng học viên, số lượng khóa học, doanh thu ước tính.
- **Quản lý Khóa học (CRUD):**
  - Danh sách khóa học có tìm kiếm và lọc.
  - Thêm mới khóa học, cập nhật nội dung, điều chỉnh giá, xóa/ẩn khóa học.
- **Quản lý Học viên & Đơn đăng ký:**
  - Xem danh sách người học và tiến độ học tập.

---

### 6. CÔNG NGHỆ ÁP DỤNG
- **Frontend Core:** HTML5 chuẩn Semantic, CSS3 hiện đại (CSS Custom Properties, Flexbox, Grid), JavaScript thuần (ES6+).
- **Backend / Database (Chuẩn bị cho Giai đoạn tiếp theo):** Supabase (PostgreSQL, Row Level Security, Storage, Authentication).
- **Font chữ:** Plus Jakarta Sans / Inter phục vụ đọc nội dung dài dịu mắt.
- **Biểu tượng (Icons):** Font Awesome 6 / SVG Icons chuyên biệt ngành tài chính.

---

### 7. CHỈ SỐ ĐO LƯỜNG HIỆU QUẢ (KPIs & ACCEPTANCE CRITERIA)
- Giao diện đạt chuẩn Responsive 100% trên thiết bị di động (Mobile, Tablet, Desktop).
- Thời gian tải trang dưới 1.5 giây trên mạng tiêu chuẩn.
- Đạt chuẩn tương thích chuẩn SEO cơ bản (Semantic tags, OpenGraph meta).
- Toàn bộ nội dung hiển thị tiếng Việt chính xác, thuật ngữ ngân hàng chuẩn xác.
