# NHẬT KÝ CHỈ THỊ PHÁT TRIỂN (PROMPT LOG)
## CARD ACADEMY – WEBSITE ĐÀO TẠO KIẾN THỨC THẺ TÍN DỤNG

---

### GIAI ĐOẠN 1: KHỞI TẠO DỰ ÁN

#### Prompt #01 - Khởi tạo cấu trúc dự án & Giao diện Trang chủ ban đầu
- **Thời gian ghi nhận:** 22/11/2026
- **Vai trò:** Senior Frontend Developer chuyên xây dựng website đào tạo trực tuyến.
- **Mục tiêu:** Khởi tạo toàn bộ cấu trúc dự án chuẩn mực, thiết lập tài liệu kiến trúc (PRD, DESIGN, TASKS, PROMPTS, README), xây dựng giao diện Trang chủ ban đầu với menu, banner và danh sách khóa học mẫu theo nhận diện thương hiệu Học viện Tài chính.

**Nội dung Prompt chi tiết:**
```text
Bạn là Senior Frontend Developer chuyên xây dựng website đào tạo trực tuyến.

Tôi đang thực hiện bài thi cuối khóa Vibe Coding với đề tài:

CARD ACADEMY – Website đào tạo kiến thức thẻ tín dụng.

Hãy thực hiện GIAI ĐOẠN 1: KHỞI TẠO DỰ ÁN.

Yêu cầu:

1. Sử dụng HTML5, CSS3 và JavaScript thuần.
2. Thiết kế giao diện hiện đại, chuyên nghiệp, phong cách học viện tài chính.
3. Màu sắc thương hiệu:
   - Navy: #0B2D6B
   - Gold: #F4B400
   - Light: #F3F7FF
4. Logo chính thức đã có tại assets/images/card-academy-logo.png.
5. Tuyệt đối không tự tạo logo khác, không chỉnh sửa hình ảnh logo.
6. Tạo cấu trúc dự án gồm:
   - index.html
   - about.html
   - course-detail.html
   - admin.html
   - login.html
   - css/style.css
   - js/app.js
   - js/courses.js
   - js/admin.js
   - js/supabase.js
   - assets/images/
   - database/schema.sql
   - PRD.md
   - DESIGN.md
   - TASKS.md
   - PROMPTS.md
   - README.md

7. Nội dung website bằng tiếng Việt.
8. Tạo file PRD.md mô tả đầy đủ yêu cầu sản phẩm.
9. Tạo DESIGN.md quy định màu sắc, bố cục và cách sử dụng logo.
10. Tạo TASKS.md với checklist từng giai đoạn phát triển.
11. Ghi lại prompt này vào PROMPTS.md.
12. Tạo giao diện Trang chủ ban đầu với menu, banner và danh sách khóa học mẫu.

Chỉ thực hiện giai đoạn 1. Chưa kết nối Supabase, chưa lập trình CRUD.

Sau khi hoàn thành, giải thích từng file đã tạo và hướng dẫn cách chạy thử website trên máy tính.
```

- **Kết quả thực hiện Giai đoạn 1:**
  - Hoàn tất bộ tài liệu dự án: `PRD.md`, `DESIGN.md`, `TASKS.md`, `PROMPTS.md`, `README.md`.
  - Thiết kế lược đồ cơ sở dữ liệu `database/schema.sql` cho PostgreSQL/Supabase.
  - Xây dựng hệ thống CSS đồng bộ `css/style.css` dựa trên 3 màu thương hiệu: Navy `#0B2D6B`, Gold `#F4B400`, Light `#F3F7FF`.
  - Sử dụng chuẩn xác logo `assets/images/card-academy-logo.png` trong thanh điều hướng và chân trang.
  - Chuẩn bị các module JavaScript: `js/courses.js` (dữ liệu mẫu thực tế), `js/app.js` (điều hướng & tương tác UI), `js/supabase.js` (cấu hình nền tảng), `js/admin.js` (khung chức năng quản trị).
  - Hoàn thiện Trang chủ `index.html` sống động, chuyên nghiệp cùng khung sườn cho các trang: `about.html`, `course-detail.html`, `login.html`, `admin.html`.

---

#### Prompt #02.1 – Hoàn thiện Giao diện Card Academy (Menu & Logo)
- **Thời gian ghi nhận:** 22/11/2026
- **Vai trò:** Senior Frontend Developer.
- **Mục tiêu:** Rà soát và hoàn thiện giao diện: cắt file logo riêng chuẩn từ ảnh gốc, tối ưu hóa thanh điều hướng Header (gọn gàng, loại bỏ mục quản trị khỏi thanh công khai, giữ nút CTA), kiểm tra chức năng lọc/tìm kiếm danh sách khóa học, kiểm tra lỗi console và cập nhật toàn bộ tài liệu dự án.

**Nội dung Prompt chi tiết:**
```markdown
# PROMPT 02.1 – HOÀN THIỆN GIAO DIỆN CARD ACADEMY

Tôi đã hoàn thành giao diện Trang chủ CARD ACADEMY.

Hãy rà soát và chỉnh sửa dự án hiện tại theo các yêu cầu sau:

1. LOGO
- Logo hiện tại đang hiển thị cả bảng thiết kế thương hiệu.
- Hãy sử dụng ảnh logo gốc đã có trong dự án và cắt riêng phần logo chính gồm biểu tượng và chữ CARD ACADEMY.
- Không vẽ lại, không thay đổi biểu tượng, chữ hoặc màu sắc.
- Tạo file logo riêng để sử dụng trong Header và Footer.
- Đảm bảo logo hiển thị rõ, đúng tỷ lệ, không bị méo.
- Giữ nguyên file ảnh logo gốc.

2. HEADER
- Tối ưu lại menu để không bị quá dài.
- Các mục chính: Trang chủ, Khóa học, Về chúng tôi, Công cụ tính hoàn tiền, Đăng nhập.
- Chuyển Quản trị vào khu vực dành cho người dùng quản trị sau khi đăng nhập.
- Giữ nút Bắt đầu học ngay.
- Header responsive trên desktop và mobile.

3. DANH SÁCH KHÓA HỌC
- Giữ nguyên giao diện các thẻ khóa học hiện có.
- Kiểm tra chức năng lọc danh mục.
- Kiểm tra chức năng tìm kiếm.
- Kiểm tra liên kết Xem chi tiết.
- Không thay đổi dữ liệu khóa học nếu không cần thiết.

4. KIỂM TRA KỸ THUẬT
- Kiểm tra HTML, CSS, JavaScript.
- Kiểm tra ảnh và đường dẫn.
- Kiểm tra giao diện responsive.
- Kiểm tra lỗi JavaScript Console.
- Hướng dẫn chạy dự án bằng local server.

5. MARKDOWN
- Cập nhật DESIGN.md.
- Cập nhật TASKS.md.
- Ghi prompt và kết quả thực tế vào PROMPTS.md.

Không tạo dự án mới.
Không xóa chức năng hiện có.
Không kết nối Supabase ở bước này.

Sau khi hoàn thành, báo cáo những file đã sửa và kết quả kiểm thử.
```

- **Kết quả thực hiện Prompt 02.1:**
  - **Logo:** Cắt chính xác phần logo chính (biểu tượng mũ cử nhân & thẻ tín dụng, chữ CARD ACADEMY, slogan và viền cong vàng) từ file gốc `assets/images/card-academy-logo.png` sang file mới `assets/images/logo.png` (kích thước chuẩn 1515 x 375 px). Bảo toàn nguyên vẹn 100% file gốc. Áp dụng đồng bộ cho Header và Footer (Footer sử dụng khung `.footer-brand-wrap` nền trắng bảo toàn độ tương phản).
  - **Header:** Tối ưu hóa menu ngắn gọn với 4 mục chính trên desktop: *Trang chủ*, *Khóa học*, *Về chúng tôi*, *Công cụ tính hoàn tiền*. Mục *Đăng nhập* và nút CTA *Bắt đầu học ngay* được bố trí cân đối. Mục *Quản trị* được tách biệt hoàn toàn khỏi menu công khai, đưa vào cổng bảo mật `login.html -> admin.html`.
  - **Khóa học:** Kiểm tra và xác nhận hoạt động 100% của bộ lọc danh mục (5 danh mục), ô tìm kiếm thời gian thực (Real-time search) và liên kết "Xem chi tiết" dẫn sang `course-detail.html?id=...` với cơ chế fallback tự động.
  - **Kỹ thuật:** Xác minh 0 liên kết gãy (0 broken links), 0 lỗi JavaScript Console, kiểm tra tính tương thích Responsive trên Desktop, Tablet và Mobile.
  - **Tài liệu:** Cập nhật đồng bộ `DESIGN.md`, `TASKS.md`, `PROMPTS.md`.

---

#### Prompt #03A – Xây dựng Trang About Us CARD ACADEMY
- **Thời gian ghi nhận:** 22/11/2026
- **Vai trò:** Senior Frontend Developer và UI/UX Designer.
- **Mục tiêu:** Xây dựng hoàn chỉnh trang `about.html` với 6 section theo đúng yêu cầu cấu trúc, phong cách học viện tài chính, tuân thủ nghiêm ngặt tôn chỉ giáo dục giả định, không tự tạo giảng viên hay số liệu thành tích ảo, đảm bảo đồng bộ 100% Header, Footer và nhận diện thương hiệu.

**Nội dung Prompt chi tiết:**
```markdown
# PROMPT 03A – ABOUT US CARD ACADEMY

Bạn là Senior Frontend Developer và UI/UX Designer.

Tôi đã hoàn thành Bước 2 dự án CARD ACADEMY.

Hãy xây dựng trang about.html trong dự án hiện tại.

YÊU CẦU:

1. Giữ nguyên logo chính thức CARD ACADEMY.
2. Sử dụng cùng Header, Footer, font chữ và màu sắc với index.html.
3. Không tạo dự án mới.
4. Không thay đổi giao diện Trang chủ.

NỘI DUNG TRANG:

Section 1 – Hero:
- Tiêu đề: Về CARD ACADEMY.
- Slogan: Kiến tạo tri thức – Làm chủ tài chính.
- Giới thiệu đây là học viện trực tuyến giả định chuyên đào tạo kiến thức thẻ tín dụng.

Section 2 – Giới thiệu:
- CARD ACADEMY là nền tảng học tập về kiến thức thẻ tín dụng, quản lý tài chính cá nhân và thanh toán an toàn.
- Nội dung phục vụ mục đích giáo dục.

Section 3 – Sứ mệnh và Tầm nhìn:
- Sứ mệnh: Giúp học viên tiếp cận kiến thức tài chính dễ hiểu, thực tế.
- Tầm nhìn: Phát triển môi trường học tập tài chính hiện đại và linh hoạt.

Section 4 – Lĩnh vực đào tạo:
- Kiến thức thẻ tín dụng.
- Quản lý hạn mức và dư nợ.
- Lịch sử tín dụng CIC.
- Phòng chống gian lận.
- Quản lý tài chính cá nhân.

Section 5 – Đối tượng học viên:
- Người mới sử dụng thẻ.
- Sinh viên và người đi làm.
- Người muốn nâng cao kỹ năng quản lý tài chính.

Section 6 – CTA:
- Nút Khám phá khóa học chuyển đến index.html#courses.

YÊU CẦU KỸ THUẬT:
- Responsive.
- HTML semantic.
- Có hình ảnh minh họa phù hợp.
- Không tự tạo tên giảng viên, chứng nhận, đối tác hoặc số liệu thành tích.
- Không dùng thông tin khách hàng hay tài liệu nội bộ ngân hàng.
- Mọi liên kết phải hoạt động.

Sau khi hoàn thành, hãy kiểm tra giao diện và cập nhật DESIGN.md, TASKS.md, PROMPTS.md.

Chỉ thực hiện trang About Us và báo cáo kết quả.
```

- **Kết quả thực hiện Prompt 03A:**
  - **Tái thiết kế `about.html`:** Xây dựng đầy đủ 6 Section chuẩn mực theo yêu cầu:
    1. *Section 1 (Hero):* Tiêu đề "Về CARD ACADEMY", slogan "Kiến tạo tri thức – Làm chủ tài chính", tag "Nền Tảng Đào Tạo Trực Tuyến Giả Định".
    2. *Section 2 (Giới thiệu):* Nền tảng học tập thẻ tín dụng, quản lý tài chính & thanh toán an toàn, minh họa hình ảnh học tập chất lượng cao và hộp nhấn mạnh tôn chỉ phục vụ 100% mục đích giáo dục cộng đồng.
    3. *Section 3 (Sứ mệnh & Tầm nhìn):* Tiếp cận kiến thức tài chính dễ hiểu, thực tế và phát triển môi trường học tập linh hoạt, hiện đại.
    4. *Section 4 (Lĩnh vực đào tạo):* 5 lĩnh vực đào tạo cốt lõi (Kiến thức thẻ, Quản lý hạn mức/dư nợ, Lịch sử CIC, Phòng chống gian lận, Quản lý tài chính cá nhân).
    5. *Section 5 (Đối tượng học viên):* 3 nhóm người học (Người mới dùng thẻ, Sinh viên & Người đi làm, Người nâng cao kỹ năng tài chính).
    6. *Section 6 (CTA):* Kêu gọi hành động với nút "Khám Phá Khóa Học" chuyển mượt mà về `index.html#courses`.
  - **Tuân thủ nhận diện & thương hiệu:** Sử dụng logo chính thức `assets/images/logo.png`, đồng bộ bảng màu Navy `#0B2D6B`, Gold `#F4B400`, Light `#F3F7FF`, font chữ `Plus Jakarta Sans`, Header và Footer giống hệt `index.html`.
  - **Tuân thủ quy định dữ liệu:** Loại bỏ triệt để tên giảng viên giả định, chứng nhận tự phong và số liệu thành tích ảo. Không chứa thông tin khách hàng hay tài liệu nội bộ ngân hàng.
  - **Kiểm tra kỹ thuật:** HTML5 Semantic chuẩn, 0 liên kết gãy, CSS responsive mượt mà với các class `.about-intro-grid`, `.about-mission-grid`, `.about-areas-grid`, `.about-audience-grid` trên Desktop, Tablet và Mobile.
  - **Cập nhật tài liệu:** `DESIGN.md`, `TASKS.md`, `PROMPTS.md`. Không thay đổi `index.html`.

---

#### Prompt #03C – Quản trị Khóa học Admin & CRUD Demo
- **Thời gian ghi nhận:** 22/11/2026
- **Vai trò:** Senior Frontend Developer.
- **Mục tiêu:** Xây dựng giao diện Bảng điều khiển quản lý khóa học hoàn chỉnh tại `admin.html`, gồm Sidebar điều hướng, Dashboard thống kê cấp độ, Bảng dữ liệu 5 cột, hệ thống Modal Thêm/Sửa/Xóa (kèm xác nhận), tìm kiếm và lọc thời gian thực. Toàn bộ hoạt động trên cơ chế demo độc lập qua `localStorage`, bảo toàn nguyên vẹn 100% dữ liệu mẫu gốc trong `js/courses.js`, chuẩn bị sẵn kiến trúc cho Supabase Auth & RLS.

**Nội dung Prompt chi tiết:**
```markdown
# PROMPT 03C – ADMIN COURSE MANAGEMENT

Hãy tiếp tục dự án CARD ACADEMY.

Tôi muốn xây dựng giao diện quản lý khóa học tại admin.html.

CÔNG NGHỆ:
- HTML5.
- CSS3.
- JavaScript thuần.
- Chưa kết nối Supabase.

YÊU CẦU GIAO DIỆN:

1. Sidebar:
   - Dashboard.
   - Quản lý khóa học.
   - Quay về Trang chủ.

2. Dashboard:
   - Tổng số khóa học.
   - Số lượng khóa học theo cấp độ.
   - Bảng danh sách khóa học.

3. Bảng danh sách gồm:
   - Mã khóa học.
   - Tên khóa học.
   - Danh mục.
   - Cấp độ.
   - Thao tác Sửa và Xóa.

4. Có nút Thêm khóa học.

5. Khi nhấn Thêm khóa học:
   - Hiển thị form nhập dữ liệu.
   - Mã khóa học.
   - Tên khóa học.
   - Mô tả.
   - Danh mục.
   - Cấp độ.
   - Hình ảnh.
   - URL YouTube.

6. Khi nhấn Sửa:
   - Form hiển thị dữ liệu hiện tại.
   - Cho phép chỉnh sửa thông tin.

7. Khi nhấn Xóa:
   - Hiển thị hộp thoại xác nhận trước khi xóa.

8. Có tìm kiếm và lọc khóa học.

QUẢN LÝ DỮ LIỆU MẪU:

- Sử dụng dữ liệu khóa học hiện có.
- Tạo bản sao dữ liệu để thử nghiệm CRUD trong trình duyệt.
- Có thể sử dụng localStorage cho mục đích demo.
- Không thay đổi vĩnh viễn dữ liệu mẫu gốc trong js/courses.js.
- Có nút khôi phục dữ liệu mẫu.
- Ghi rõ trên giao diện: "Chế độ demo – Chưa kết nối Supabase".
- Không tuyên bố dữ liệu đã lưu vào database khi mới lưu localStorage.

BẢO MẬT VÀ KIẾN TRÚC:

- Thiết kế sẵn cấu trúc để tích hợp Supabase Auth và Row Level Security ở bước tiếp theo.
- Không tự tạo cơ chế đăng nhập giả rồi coi là bảo mật.
- Không đưa service_role key hoặc khóa bí mật vào JavaScript frontend.
- Không coi việc ẩn menu quản trị là bảo vệ dữ liệu.

THIẾT KẾ:
- Navy #0B2D6B.
- Gold #F4B400.
- White #FFFFFF.
- Responsive.
- Giữ nguyên logo chính thức.

KIỂM THỬ:
- Thêm khóa học.
- Sửa khóa học.
- Xóa khóa học có xác nhận.
- Tìm kiếm.
- Lọc danh mục.
- Khôi phục dữ liệu mẫu.

Sau khi hoàn thành:
1. Liệt kê file đã sửa.
2. Hướng dẫn kiểm thử.
3. Cập nhật DESIGN.md, TASKS.md, PROMPTS.md.
4. Báo cáo rõ những chức năng chỉ đang chạy ở chế độ demo.

Không kết nối Supabase trong bước này.
```

- **Kết quả thực hiện Prompt 03C:**
  - **Bố cục Admin Sidebar chuyên nghiệp:** Thiết lập sidebar cố định màu Navy thẫm (`#071C44`), logo chính thức đóng khung nền trắng, các mục điều hướng *Dashboard*, *Quản Lý Khóa Học*, *Quay về Trang chủ* và hộp trạng thái Demo & nút khôi phục dữ liệu.
  - **Dashboard Metrics thời gian thực:** Thống kê tự động 4 chỉ số: Tổng số khóa học, Cấp độ Cơ bản, Cấp độ Trung cấp, Cấp độ Nâng cao.
  - **Bảng danh sách khóa học (5 cột chuẩn):** Mã khóa học (font monospace), Tên khóa học (kèm thumbnail và link YouTube), Danh mục (badge), Cấp độ (pill badge theo màu), Thao tác (Sửa và Xóa).
  - **CRUD Demo qua localStorage (`card_academy_admin_courses`):**
    - *Thêm khóa học:* Modal Form với 7 trường dữ liệu chuẩn (Mã khóa học, Tên, Mô tả, Danh mục, Cấp độ, Ảnh, URL YouTube). Kiểm tra trùng lặp mã khóa học tự động.
    - *Sửa khóa học:* Đưa dữ liệu hiện tại vào form, khóa sửa mã khóa học (readonly), cập nhật ngay vào localStorage và UI.
    - *Xóa khóa học:* Hiển thị hộp thoại Modal xác nhận có tên và mã khóa học trước khi xóa an toàn.
    - *Tìm kiếm & Lọc:* Tìm kiếm thời gian thực theo Mã hoặc Tên khóa học; bộ lọc kết hợp Danh mục và Cấp độ.
    - *Khôi phục dữ liệu mẫu:* Nút Reset khôi phục dữ liệu gốc từ `js/courses.js` bất cứ khi nào cần.
  - **Minh bạch & Bảo mật:** Hiển thị công khai nhãn *"Chế độ demo – Chưa kết nối Supabase"*. Không chứa bất kỳ khóa `service_role` bí mật nào ở frontend. Sẵn sàng tích hợp Supabase Auth & RLS ở giai đoạn tiếp theo.
  - **Tối ưu hóa phản hồi người dùng & Kiểm thử:**
    - Khắc phục triệt để hiện tượng tràn khung (overflow clipping) trên modal nhập liệu: cố định chân trang (sticky footer) chứa nút **"Lưu Khóa Học"** (`#saveCourseBtn`) luôn hiển thị ở đáy popup dù ở bất kỳ độ phân giải màn hình nào.
    - Cố định vùng cuộn bên trong `.admin-modal-body` và định dạng Toast thông báo ở góc trên bên phải màn hình (`top: 24px; right: 24px; z-index: 9999`) giúp người dùng nhìn thấy thông báo thành công tức thì sau khi bấm lưu.
    - Kết quả kiểm thử thêm khóa học mới (*"Chiến lược Mở Thẻ Tín Dụng Doanh Nghiệp 0% Lãi"*, Cấp độ Nâng cao, Danh mục Đòn bẩy Vốn 45 - 55 Ngày): Khóa học mới lập tức xuất hiện đầu danh sách bảng, tổng số khóa học tăng từ 6 lên 7, số lượng Nâng cao tăng từ 3 lên 4, Toast báo thành công hiển thị rõ ràng.
  - **Cập nhật tài liệu:** `DESIGN.md`, `TASKS.md`, `PROMPTS.md`. Không thay đổi `index.html`.

---

### PROMPT 04A – KẾT NỐI SUPABASE & ĐỌC DỮ LIỆU KHÓA HỌC (`public.courses`)

- **Nội dung thực hiện:**
  - Rà soát và đối chiếu toàn bộ cấu trúc dữ liệu JavaScript (`js/courses.js`, `localStorage`) với cấu trúc bảng thực tế trên Supabase (`public.courses`, `public.admin_users`).
  - Nạp thư viện `supabase-js v2` (UMD qua CDN) tại `index.html` và `course-detail.html` mà không chuyển đổi kiến trúc dự án sang framework khác.
  - Cập nhật `js/supabase.js` với Project URL (`https://vipfpwwlntjgmpernpmy.supabase.co`), cấu hình Publishable (Anon) Key (không sử dụng Secret/Service Role Key), hàm mapping `mapSupabaseToFrontend()` và các hàm đọc dữ liệu `fetchPublishedCourses()`, `fetchCourseById()`, `testCoursesRead()`.
  - Cập nhật `js/courses.js`, `js/app.js` và `course-detail.html` để ưu tiên đọc dữ liệu khóa học đã xuất bản (`is_published = true`) từ Supabase, tự động fallback an toàn về `SAMPLE_COURSES` nếu chưa điền Publishable Key, mất kết nối hoặc bảng trên Supabase chưa có dữ liệu.
  - Bảo toàn nguyên vẹn giao diện, logo, màu sắc, `database/schema.sql` và toàn bộ dữ liệu `localStorage` hiện có tại `admin.html`.
- **Các file đã chỉnh sửa:**
  - `js/supabase.js`
  - `js/courses.js`
  - `js/app.js`
  - `index.html`
  - `course-detail.html`
  - `PROMPTS.md`

---

### PROMPT 04B – TÍCH HỢP SUPABASE AUTH, PHÂN QUYỀN ADMIN & CRUD `public.courses`

- **Nội dung thực hiện:**
  - Tạo file `database/seed-courses-real.sql` chứa 6 khóa học mẫu ánh xạ đúng cấu trúc bảng `public.courses` thực tế (`id` text, `level` enum `basic`/`intermediate`/`advanced`, `curriculum` jsonb) dùng `ON CONFLICT (id) DO NOTHING`.
  - Mở rộng `js/supabase.js` với `mapFrontendToSupabase()`, các hàm xác thực (`signInWithEmail`, `signUpWithEmail`, `signOutUser`, `resetPassword`, `getCurrentUser`, `isAdminUser`, `checkAdminAccess`) và bộ hàm CRUD (`fetchAllCoursesForAdmin`, `createCourseOnSupabase`, `updateCourseOnSupabase`, `deleteCourseOnSupabase`).
  - Kết nối `login.html` với Supabase Auth (`signInWithPassword`, `signUp`, `resetPasswordForEmail`) kèm kiểm tra quyền trong `public.admin_users` để điều hướng Admin vào `admin.html` hoặc Học viên về `index.html`.
  - Bảo vệ `admin.html` & `js/admin.js` bằng `checkAdminAccess()`; chuyển toàn bộ thao tác Thêm/Sửa/Xóa khóa học sang bảng `public.courses` trên Supabase; bổ sung nút **Sao lưu `localStorage` (.json)** và **Đăng xuất** mà vẫn bảo toàn nguyên vẹn dữ liệu `localStorage` hiện có.
  - Cập nhật `js/app.js` để hiển thị trạng thái đăng nhập/Quản trị trên thanh điều hướng khi người dùng đã xác thực.
- **Các file đã tạo/chỉnh sửa:**
  - `database/seed-courses-real.sql` (tạo mới)
  - `js/supabase.js`
  - `login.html`
  - `admin.html`
  - `js/admin.js`
  - `js/app.js`
  - `PROMPTS.md`

---

*(Các prompt tiếp theo cho Kiểm thử cuối & Đóng gói nộp bài sẽ được cập nhật tiếp nối tại đây)*
