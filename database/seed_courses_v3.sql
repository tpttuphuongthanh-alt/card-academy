-- ==============================================================================
-- CARD ACADEMY - SEED DATA V3 CHO BẢNG public.courses (CURRICULUM + METADATA)
-- ==============================================================================
-- Yêu cầu trước khi chạy: Đã chạy database/add_course_metadata.sql
-- Cấu trúc:
--   - curriculum: JSON Array chứa danh sách chương & bài học
--   - metadata:   JSON Object chứa badge, price, original_price, rating,
--                 reviews_count, students_count, lectures_count, instructor
-- An toàn khi trùng ID:
--   - Nếu id chưa tồn tại -> INSERT đầy đủ 6 khóa học.
--   - Nếu id đã tồn tại (ví dụ từ seed_courses_v2.sql) và metadata đang rỗng
--     ('{}' hoặc NULL) -> chỉ bổ sung metadata, KHÔNG ghi đè các cột khác.
--   - Nếu metadata đã có dữ liệu (đã chỉnh sửa) -> KHÔNG ghi đè.
-- ==============================================================================

INSERT INTO public.courses (
  id,
  title,
  description,
  category,
  level,
  duration,
  thumbnail_url,
  youtube_url,
  curriculum,
  metadata,
  is_published
) VALUES
(
  'card-101',
  'Thấu Hiểu Thẻ Tín Dụng Từ A Đến Z Cho Người Mới Bắt Đầu (F0)',
  'Hiểu chuẩn chu kỳ 45 ngày miễn lãi, ngày chốt sao kê, cách tính phí phạt và nguyên tắc dùng thẻ không bao giờ mất một đồng lãi ngân hàng.',
  'f0',
  'basic',
  '3.5 giờ',
  'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Giải Mã Cơ Chế Thẻ Tín Dụng & 45 Ngày Miễn Lãi",
      "lessons": [
        { "title": "Bài 1: Thẻ tín dụng hoạt động như thế nào?", "duration": "12:30", "is_free_preview": true },
        { "title": "Bài 2: Ngày chốt sao kê và ngày đến hạn thanh toán", "duration": "15:20", "is_free_preview": false },
        { "title": "Bài 3: Công thức tính lãi suất thực tế của ngân hàng", "duration": "18:45", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Tiêu Chí Lựa Chọn Thẻ Phù Hợp & Miễn Phí Thường Niên",
      "lessons": [
        { "title": "Bài 4: So sánh thẻ Cashback, Thẻ Tích Dặm và Thẻ Tích Điểm", "duration": "14:10", "is_free_preview": false },
        { "title": "Bài 5: 3 Cách đàm phán miễn phí thường niên hợp lệ", "duration": "16:30", "is_free_preview": false }
      ]
    },
    {
      "chapter": 3,
      "title": "Chương 3: An Toàn Tuyệt Đối & Giữ Vững Điểm Tín Dụng",
      "lessons": [
        { "title": "Bài 6: Quy tắc bảo mật mã CVV/CVC và OTP", "duration": "13:15", "is_free_preview": false },
        { "title": "Bài 7: Nguyên tắc vàng thanh toán 100% dư nợ đúng hạn", "duration": "14:40", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "KHUYÊN HỌC F0",
    "badgeClass": "badge-gold",
    "lectures_count": 16,
    "rating": 4.9,
    "reviews_count": 1240,
    "students_count": 4850,
    "price": 0,
    "original_price": 499000,
    "instructor": {
      "name": "Nguyễn Minh Tuấn",
      "title": "Cựu Trưởng phòng Thẻ Big4",
      "avatar_text": "MT"
    }
  }'::jsonb,
  true
),
(
  'card-201',
  'Chiến Lược Tối Đa Hóa Hoàn Tiền (Cashback) 15 - 20 Triệu/Năm',
  'Nghệ thuật kết hợp thẻ theo ngành hàng: Siêu thị, Bảo hiểm, Ăn uống, Hóa đơn điện nước, và mẹo ''lách hạn mức hoàn tiền tối đa'' hợp pháp.',
  'cashback',
  'intermediate',
  '5.0 giờ',
  'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Bản Đồ Mã MCC & Cơ Chế Hoàn Tiền Ngân Hàng",
      "lessons": [
        { "title": "Bài 1: Hiểu đúng mã MCC (Merchant Category Code)", "duration": "16:00", "is_free_preview": true },
        { "title": "Bài 2: Phân tích giới hạn hoàn tiền (Cap) theo kỳ sao kê", "duration": "18:20", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Combo Thẻ Tối Ưu Theo Từng Nhóm Chi Tiêu",
      "lessons": [
        { "title": "Bài 3: Tối ưu hoàn tiền Siêu thị, Ăn uống & Thương mại điện tử", "duration": "20:10", "is_free_preview": false },
        { "title": "Bài 4: Tối ưu hóa đơn Điện, Nước, Bảo hiểm định kỳ", "duration": "17:45", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "BÁN CHẠY NHẤT",
    "badgeClass": "badge-hot",
    "lectures_count": 22,
    "rating": 5.0,
    "reviews_count": 890,
    "students_count": 3420,
    "price": 499000,
    "original_price": 999000,
    "instructor": {
      "name": "Trần Hoàng Bách",
      "title": "Chuyên gia Tối ưu Thẻ Hạng Sang",
      "avatar_text": "HB"
    }
  }'::jsonb,
  true
),
(
  'card-301',
  'Săn Dặm Bay Hạng Thương Gia & Đặc Quyền Phòng Chờ VIP Sân Bay',
  'Tích lũy dặm Bông Sen Vàng/KrisFlyer từ chi tiêu hàng ngày, bí quyết đổi vé máy bay 0 đồng và dẫn người thân vào phòng chờ Business miễn phí.',
  'miles',
  'advanced',
  '4.5 giờ',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Hệ Sinh Thái Dặm Bay & Định Giá 1 Dặm Thưởng",
      "lessons": [
        { "title": "Bài 1: So sánh tỷ lệ quy đổi điểm sang dặm Bông Sen Vàng & KrisFlyer", "duration": "15:40", "is_free_preview": true },
        { "title": "Bài 2: Chiến lược tích dặm nhanh từ chi tiêu ngoại tệ và du lịch", "duration": "19:15", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Đổi Vé Thưởng & Khai Thác Đặc Quyền Phòng Chờ",
      "lessons": [
        { "title": "Bài 3: Quy trình săn vé Business bằng dặm tối ưu thuế phí", "duration": "21:00", "is_free_preview": false },
        { "title": "Bài 4: Sử dụng Priority Pass, LoungeKey và đặc quyền sân bay", "duration": "14:50", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "ĐẶC QUYỀN VIP",
    "badgeClass": "badge-vip",
    "lectures_count": 18,
    "rating": 4.95,
    "reviews_count": 520,
    "students_count": 1980,
    "price": 699000,
    "original_price": 1299000,
    "instructor": {
      "name": "Trần Hoàng Bách",
      "title": "Card Travel Specialist",
      "avatar_text": "HB"
    }
  }'::jsonb,
  true
),
(
  'card-401',
  'Quản Trị Rủi Ro & Xây Dựng Điểm Tín Dụng CIC Hạng AAA',
  'Đọc hiểu báo cáo tín dụng cá nhân CIC, các yếu tố quyết định điểm tín dụng, chiến lược xóa nợ nhóm 2-3 và chuẩn bị hồ sơ vay mua nhà dễ dàng.',
  'cic',
  'advanced',
  '4.0 giờ',
  'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Đọc Hiểu Báo Cáo Tín Dụng Cá Nhân CIC",
      "lessons": [
        { "title": "Bài 1: Cấu trúc báo cáo CIC và 5 nhóm nợ cần biết", "duration": "16:25", "is_free_preview": true },
        { "title": "Bài 2: Tỷ lệ sử dụng hạn mức (Credit Utilization) ảnh hưởng thế nào?", "duration": "18:00", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Chiến Lược Nâng Hạng Điểm Tín Dụng & Chuẩn Bị Hồ Sơ Vay",
      "lessons": [
        { "title": "Bài 3: Lộ trình khôi phục lịch sử tín dụng sạch sau chậm thanh toán", "duration": "20:30", "is_free_preview": false },
        { "title": "Bài 4: Tối ưu tỷ lệ DTI trước khi nộp hồ sơ vay mua nhà", "duration": "17:15", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "CHỐNG NỢ XẤU",
    "badgeClass": "badge-security",
    "lectures_count": 15,
    "rating": 4.98,
    "reviews_count": 740,
    "students_count": 2600,
    "price": 399000,
    "original_price": 799000,
    "instructor": {
      "name": "ThS. Lê Thảo Trang",
      "title": "Chuyên gia Thẩm định Rủi ro",
      "avatar_text": "TT"
    }
  }'::jsonb,
  true
),
(
  'card-501',
  'Nghệ Thuật Tận Dụng 45 - 55 Ngày Miễn Lãi Để Xoay Vòng Vốn',
  'Xây dựng lịch cuốn chiếu thanh toán 3 - 5 thẻ tín dụng để luôn có nguồn tiền lưu động 0% lãi suất phục vụ kinh doanh ngắn hạn an toàn.',
  'capital',
  'advanced',
  '6.0 giờ',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Thiết Kế Chu Kỳ Sao Kê Cuốn Chiếu Cho Kinh Doanh",
      "lessons": [
        { "title": "Bài 1: Nguyên lý phân bổ ngày chốt sao kê cho 3 - 5 thẻ", "duration": "19:40", "is_free_preview": true },
        { "title": "Bài 2: Kiểm soát dòng tiền thanh toán chi phí quảng cáo và vận hành", "duration": "22:10", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Quản Trị Rủi Ro Thanh Khoản & Tuân Thủ Pháp Lý",
      "lessons": [
        { "title": "Bài 3: Phân biệt thanh toán hợp lệ và rủi ro giao dịch khống", "duration": "18:50", "is_free_preview": false },
        { "title": "Bài 4: Lập quỹ dự phòng thanh toán 100% đúng hạn", "duration": "16:20", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "DOANH CHỦ & FREELANCER",
    "badgeClass": "badge-business",
    "lectures_count": 24,
    "rating": 4.88,
    "reviews_count": 430,
    "students_count": 1450,
    "price": 599000,
    "original_price": 1199000,
    "instructor": {
      "name": "Nguyễn Minh Tuấn",
      "title": "Cựu Trưởng phòng Thẻ Big4",
      "avatar_text": "MT"
    }
  }'::jsonb,
  true
),
(
  'card-601',
  'Phòng Tránh Lừa Đảo Thẻ Tín Dụng & An Ninh Tài Khoản Ngân Hàng',
  'Nhận diện bẫy rút tiền mặt pos dạo, lừa nâng hạn mức khống, giả mạo nhân viên ngân hàng chiếm đoạt OTP và cách khóa thẻ tức thì khi bị lộ CVV.',
  'f0',
  'basic',
  '2.5 giờ',
  'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
  NULL,
  '[
    {
      "chapter": 1,
      "title": "Chương 1: Nhận Diện Các Thủ Đoạn Lừa Đảo Thẻ Phổ Biến",
      "lessons": [
        { "title": "Bài 1: Bẫy nâng hạn mức, hủy thẻ và giả danh nhân viên ngân hàng", "duration": "14:00", "is_free_preview": true },
        { "title": "Bài 2: Rủi ro lộ thông tin thẻ khi thanh toán trực tuyến và POS", "duration": "15:10", "is_free_preview": false }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2: Quy Trình Ứng Phó Khẩn Cấp & Bảo Vệ Tài Khoản",
      "lessons": [
        { "title": "Bài 3: Thao tác khóa thẻ khẩn cấp và tra soát giao dịch (Chargeback)", "duration": "13:45", "is_free_preview": false }
      ]
    }
  ]'::jsonb,
  '{
    "badge": "AN TOÀN BẢO MẬT",
    "badgeClass": "badge-security",
    "lectures_count": 12,
    "rating": 4.96,
    "reviews_count": 960,
    "students_count": 3800,
    "price": 199000,
    "original_price": 499000,
    "instructor": {
      "name": "ThS. Lê Thảo Trang",
      "title": "Chuyên gia Thẩm định Rủi ro",
      "avatar_text": "TT"
    }
  }'::jsonb,
  true
)
ON CONFLICT (id) DO UPDATE
SET metadata = EXCLUDED.metadata
WHERE public.courses.metadata IS NULL
   OR public.courses.metadata = '{}'::jsonb;

-- ==============================================================================
-- KIỂM TRA DỮ LIỆU SAU KHI NHẬP
-- ==============================================================================
SELECT COUNT(*) AS total_courses FROM public.courses;

SELECT
  id,
  title,
  category,
  level,
  jsonb_typeof(curriculum) AS curriculum_type,
  jsonb_array_length(curriculum) AS total_chapters,
  jsonb_typeof(metadata) AS metadata_type,
  metadata->>'price' AS price,
  metadata->>'badge' AS badge,
  metadata->'instructor'->>'name' AS instructor_name,
  is_published
FROM public.courses
ORDER BY id;
