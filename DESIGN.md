# DESIGN GUIDELINES & BRAND IDENTITY
## CARD ACADEMY – TIÊU CHUẨN THIẾT KẾ GIAO DIỆN

---

### 1. NGUYÊN TẮC THIẾT KẾ CHỦ ĐẠO
Thiết kế của **Card Academy** định hình theo tiêu chuẩn của một **Học viện Tài chính & Ngân hàng số hiện đại** (Modern Financial & Fintech Academy). 
Ba giá trị thẩm mỹ cốt lõi:
1. **Uy tín & Chuẩn mực (Prestige & Trust):** Sử dụng các đường nét vuông vức, bo góc nhẹ tinh tế, khoảng trắng khoáng đạt tạo cảm giác an tâm như ngân hàng hàng đầu.
2. **Thịnh vượng & Giá trị (Prosperity & Value):** Điểm nhấn vàng kim (Gold) đại diện cho thẻ hạng Bạch kim, Vàng, và lợi ích hoàn tiền, tích lũy tài sản.
3. **Trực quan & Hiện đại (Intuitive & Modern):** Hệ thống phân cấp thị giác rõ ràng, font chữ dễ đọc, thẻ khóa học bắt mắt.

---

### 2. BẢNG MÀU THƯƠNG HIỆU (BRAND PALETTE)

#### 2.1. Màu sắc chính thức (Yêu cầu bắt buộc)
| Tên màu | Mã HEX | Mã RGB | Ứng dụng thực tế |
| :--- | :--- | :--- | :--- |
| **Navy (Xanh Hoàng Gia)** | `#0B2D6B` | `rgb(11, 45, 107)` | Màu chủ đạo thương hiệu, Header, Footer, Tiêu đề chính H1/H2, Nút phụ, Nền thẻ VIP. |
| **Gold (Vàng Kim)** | `#F4B400` | `rgb(244, 180, 0)` | Điểm nhấn hành động (CTA), Huy hiệu nổi bật (Badges), Đánh giá sao (Stars), Viền vi tính năng. |
| **Light (Xanh Nhạt Dịu Mắt)** | `#F3F7FF` | `rgb(243, 247, 255)` | Màu nền toàn trang (Body Background), Nền section xen kẽ, Nền thẻ phụ. |

#### 2.2. Màu mở rộng (Extended Palette)
```css
:root {
  /* Brand Core */
  --color-navy: #0B2D6B;
  --color-navy-dark: #071C44;
  --color-navy-light: #164294;
  --color-gold: #F4B400;
  --color-gold-hover: #DB9F00;
  --color-gold-light: #FEF7E0;
  --color-light: #F3F7FF;

  /* Neutral & Text */
  --color-white: #FFFFFF;
  --color-gray-50: #F8FAFC;
  --color-gray-100: #F1F5F9;
  --color-gray-200: #E2E8F0;
  --color-gray-300: #CBD5E1;
  --color-gray-500: #64748B;
  --color-gray-700: #334155;
  --color-gray-900: #0F172A;

  /* Semantic State */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
  --color-info: #0284C7;
}
```

---

### 3. QUY ĐỊNH SỬ DỤNG LOGO CHÍNH THỨC

> [!IMPORTANT]
> **QUY TẮC BẤT DI BẤT DỊCH:**
> - File gốc lưu trữ toàn bộ bảng thiết kế thương hiệu: `assets/images/card-academy-logo.png` (được giữ nguyên vẹn 100% làm tài liệu tham chiếu gốc).
> - File logo chính thức trích xuất để sử dụng trực tiếp trên Header và Footer: `assets/images/logo.png`.
> - Logo này được cắt trực tiếp từ ảnh gốc, bao gồm biểu tượng mũ cử nhân & thẻ tín dụng, đường ngăn cách, chữ **CARD ACADEMY** và slogan cùng đường cong viền vàng.
> - **Tuyệt đối KHÔNG vẽ lại, không đổi màu sắc, không dùng font chữ khác, không kéo dãn sai tỉ lệ (distortion).**

#### 3.1. Kích thước và cách hiển thị chuẩn
- **Trên Header (Thanh điều hướng chính):**
  - Chiều cao hiển thị (`height`): `44px` đến `48px` (Mobile: `38px` - `42px`).
  - Đường dẫn file: `assets/images/logo.png`.
  - Nền Header màu trắng (`#FFFFFF`) giúp logo nguyên bản hiển thị hài hòa, liền mạch.
  - Thuộc tính CSS bắt buộc: `height: 48px; width: auto; object-fit: contain;`
- **Trên Footer (Chân trang):**
  - Đặt logo trong thẻ bao bọc `.footer-brand-wrap` có nền trắng (`#FFFFFF`) và bo góc `10px`, đổ bóng nhẹ.
  - Giúp bảo toàn độ tương phản tối đa của chữ Navy (`#0B2D6B`) và biểu tượng trên nền chân trang xanh thẫm (`#071C44`).
  - Chiều cao logo trong footer: `40px` đến `44px`.

#### 3.2. Vùng đệm an toàn (Clear Space)
- Tối thiểu cách viền bao quanh (padding/margin) ít nhất `10px` ở mọi hướng.
- Không để các thành phần đồ họa khác đè lên hoặc che khuất logo.

---

### 3.3. TIÊU CHUẨN MENU ĐIỀU HƯỚNG (HEADER NAVIGATION)
Theo yêu cầu tối ưu độ dài menu:
- **Các mục điều hướng chính trên Desktop:**
  1. `Trang Chủ` (`index.html`)
  2. `Khóa Học` (`index.html#courses`)
  3. `Về Chúng Tôi` (`about.html`)
  4. `Công Cụ Tính Hoàn Tiền` (`index.html#calculator`)
- **Khu vực thao tác (Actions):**
  - `Đăng Nhập` (`login.html`): Chuyển đến trang đăng nhập học viên và khu vực đăng nhập quản trị viên.
  - `Bắt Đầu Học Ngay`: Nút kêu gọi hành động (CTA) nổi bật màu Gold (`#F4B400`).
- **Phân tách quyền Quản trị (Admin):**
  - Mục `Quản Trị` được loại bỏ khỏi menu khách vãng lai để menu gọn gàng, bảo mật.
  - Quản trị viên truy cập vào `admin.html` thông qua trang đăng nhập hoặc liên kết xác thực trong tài khoản.
- **Trải nghiệm trên Mobile:**
  - Drawer mở trượt từ bên trái với đầy đủ các mục chính và nút Đăng Nhập / Bắt Đầu Học Ngay, tự động đóng lại khi người dùng nhấp vào mục bất kỳ.

---

### 4. NGUYÊN TẮC TYPOGRAPHY (CHỮ VIẾT)

- **Phông chữ chính (Primary Font):** `'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`.
- **Đặc tính:** Hiện đại, góc bo tròn mềm mại nhưng kết cấu vững chắc, hiển thị dấu tiếng Việt sắc nét.

| Cấp bậc | Cỡ chữ Desktop | Line Height | Cỡ chữ Mobile | Độ đậm (Weight) |
| :--- | :--- | :--- | :--- | :--- |
| **Display H1** | 44px - 48px | 1.2 | 32px | Bold (700) |
| **Heading H2** | 32px - 36px | 1.25 | 26px | SemiBold (600) / Bold (700) |
| **Heading H3** | 24px - 28px | 1.3 | 20px | SemiBold (600) |
| **Heading H4** | 20px - 22px | 1.4 | 18px | SemiBold (600) |
| **Body Large** | 18px | 1.6 | 16px | Regular (400) / Medium (500) |
| **Body Regular** | 15px - 16px | 1.6 | 15px | Regular (400) |
| **Small / Caption**| 13px - 14px | 1.5 | 12px | Regular (400) / Medium (500) |

---

### 5. HỆ THỐNG GIAO DIỆN & THÀNH PHẦN (UI COMPONENTS)

#### 5.1. Nút bấm (Buttons)
- **Primary Button (Gold CTA):**
  - Background: `var(--color-gold)`
  - Text: `var(--color-navy-dark)` (In đậm, độ tương phản cao)
  - Hover: `var(--color-gold-hover)`, hiệu ứng đổ bóng nhẹ `0 8px 20px rgba(244, 180, 0, 0.35)`, di chuyển nhẹ lên `translateY(-2px)`.
- **Secondary Button (Navy Outline hoặc Solid):**
  - Background: `var(--color-navy)` hoặc trong suốt với viền `2px solid var(--color-navy)`.
  - Text: Trắng hoặc Navy.
- **Bo góc (Border Radius):** `8px` đến `12px` tạo nét thanh lịch, hiện đại.

#### 5.2. Thẻ Khóa học (Course Card)
- **Cấu trúc:**
  1. **Ảnh đại diện khóa học (Thumbnail):** Tỉ lệ chuẩn 16:9, kèm badge danh mục (vd: "Cơ bản F0", "Hoàn tiền VIP", "Săn dặm bay").
  2. **Tiêu đề:** Tối đa 2 dòng, font SemiBold, hover chuyển màu `var(--color-navy-light)`.
  3. **Thông số:** Thời lượng học (giờ), số bài học, cấp độ (Cơ bản / Nâng cao).
  4. **Giảng viên & Đánh giá:** Avatar tròn nhỏ, tên chuyên gia, số sao vàng (`#F4B400`) kèm số lượt đánh giá.
  5. **Giá tiền & Nút đăng ký:** Giá ưu đãi nổi bật màu Navy đậm, giá gốc gạch ngang mờ, nút CTA "Xem chi tiết" nhỏ gọn.
- **Hiệu ứng Card:** Viền mỏng `1px solid var(--color-gray-200)`, đổ bóng nhẹ khi hover `box-shadow: 0 12px 24px -6px rgba(11, 45, 107, 0.12)`.

#### 5.3. Bố cục & Lưới (Layout & Grid)
- **Chiều rộng tối đa (Max Container Width):** `1200px` (có padding 2 bên tối thiểu 16px trên mobile và 24px trên desktop).
- **Lưới khóa học:**
  - Desktop (> 1024px): 3 cột hoặc 4 cột tùy màn hình.
  - Tablet (768px - 1023px): 2 cột.
  - Mobile (< 768px): 1 cột.

#### 5.4. Quy Chuẩn Thiết Kế Trang Giới Thiệu (About Us - about.html)
- **Cấu trúc phân tầng thị giác (Visual Hierarchy):**
  1. **Section 1 – Hero Banner:** Tiêu đề "Về CARD ACADEMY", slogan "Kiến tạo tri thức – Làm chủ tài chính", tag "Nền Tảng Đào Tạo Trực Tuyến Giả Định" và đoạn mô tả định hướng.
  2. **Section 2 – Giới thiệu tổng quan:** Bố cục 2 cột (Text + Image minh họa học tập trực tuyến), kèm hộp lưu ý Tôn chỉ giáo dục minh bạch.
  3. **Section 3 – Sứ mệnh & Tầm nhìn:** 2 thẻ độc lập cân bằng với biểu tượng riêng biệt (Target & Eye), viền gạch chân xác nhận mục tiêu giáo dục.
  4. **Section 4 – 5 Lĩnh vực đào tạo trọng tâm:** Bố cục lưới 3 cột (các thẻ 1..4) kết hợp 1 thẻ rộng 2 cột (thẻ 5 Quản lý tài chính cá nhân), responsive thành 2 cột trên tablet và 1 cột trên mobile.
  5. **Section 5 – 3 Đối tượng học viên:** Thẻ nhóm mục tiêu (F0, Sinh viên/Đi làm, Nâng cao tài chính) với icon trực quan và nhãn định hướng.
  6. **Section 6 – Kêu gọi hành động (CTA):** Banner xanh thẫm với nút bấm Gold dẫn trực tiếp đến `index.html#courses`.
- **Nguyên tắc tuân thủ nội dung:**
  - Toàn bộ nội dung mang tính giáo dục học thuật khách quan.
  - Tuyệt đối không tự bịa đặt danh tính giảng viên, giấy phép/chứng chỉ tự phong hoặc các số liệu thành tích ảo.
  - Không sử dụng thông tin khách hàng hay tài liệu nội bộ ngân hàng.

#### 5.5. Quy Chuẩn Thiết Kế Giao Diện Quản Trị (Admin Portal - admin.html)
- **Bố cục Dashboard chuẩn mực (Sidebar + Main Content):**
  - **Sidebar bên trái (`270px`):** Nền xanh thẫm gradient (`#071C44` - `#051433`), logo chính thức đóng khung nền trắng bảo vệ độ tương phản, huy hiệu ADMIN DASHBOARD, danh mục điều hướng (Dashboard, Quản lý khóa học, Quay về Trang chủ), hộp thông báo Chế độ Demo và nút Khôi phục dữ liệu mẫu.
  - **Khu vực nội dung chính:** Nền sáng dịu mắt (`#F3F7FF`), Header thanh thoát hiển thị tiêu đề, huy hiệu cảnh báo demo màu vàng cam và thông tin tài khoản quản trị.
- **Thẻ chỉ số thống kê (Metrics Cards):**
  - Hiển thị 4 thẻ trực quan: Tổng số khóa học (Navy), Cấp độ Cơ bản (Green `#16a34a`), Cấp độ Trung cấp (Amber `#d97706`), Cấp độ Nâng cao (Red `#dc2626`).
- **Thanh công cụ lọc & tìm kiếm (Data Toolbar):**
  - Ô tìm kiếm thời gian thực (hỗ trợ tìm theo Mã hoặc Tên khóa học).
  - Dropdown lọc theo Danh mục và Cấp độ.
  - Nút Thêm khóa học mới màu Gold (`#F4B400`) nổi bật.
- **Bảng dữ liệu khóa học (Data Table):**
  - 5 cột chuẩn: Mã khóa học (Code badge font monospace), Tên khóa học kèm ảnh thumbnail & link YouTube, Danh mục (Category tag), Cấp độ (Pill badge theo màu), Thao tác (Nút Sửa xanh lam & Nút Xóa đỏ).
- **Hệ thống Hộp thoại Modal:**
  - Form nhập/sửa khóa học với đầy đủ 7 trường: Mã khóa học, Tên khóa học, Cấp độ, Danh mục, Mô tả, URL Ảnh thumbnail, URL Video YouTube.
  - Hộp thoại xác nhận xóa (Delete Confirmation Modal) chuyên nghiệp, có thông tin khóa học cần xóa và cảnh báo rõ ràng.
- **Nguyên tắc an toàn dữ liệu & Chế độ Demo:**
  - Hiển thị công khai nhãn: *"Chế độ demo – Chưa kết nối Supabase"* trên header và sidebar.
  - Dữ liệu demo được lưu trữ an toàn trong `localStorage` của trình duyệt, tuyệt đối không tuyên bố dữ liệu đã lưu vào database khi chưa kết nối Supabase.

---

### 6. KHẢ NĂNG TIẾP CẬN (ACCESSIBILITY & USABILITY)
- Tỉ lệ tương phản màu sắc chữ trên nền đạt chuẩn WCAG AA:
  - Chữ vàng `#F4B400` trên nền tối `#0B2D6B` hoặc nền đen.
  - Chữ Navy `#0B2D6B` trên nền sáng `#F3F7FF` hoặc `#FFFFFF`.
- Nút bấm và liên kết có trạng thái `:focus-visible` rõ ràng.
- Toàn bộ hình ảnh có thẻ `alt` mô tả ngữ cảnh phù hợp.
