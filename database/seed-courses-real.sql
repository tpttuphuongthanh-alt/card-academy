-- ==============================================================================
-- CARD ACADEMY - SEED DATA CHO BẢNG public.courses THỰC TẾ TRÊN SUPABASE
-- ==============================================================================
-- Hướng dẫn: Copy toàn bộ nội dung file này và chạy trong Supabase SQL Editor.
-- An toàn: Sử dụng ON CONFLICT (id) DO NOTHING để không ghi đè dữ liệu đã có.
-- Không chạy file database/schema.sql cũ.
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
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
ON CONFLICT (id) DO NOTHING;
