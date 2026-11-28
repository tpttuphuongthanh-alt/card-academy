-- ==============================================================================
-- CARD ACADEMY - BỔ SUNG CỘT metadata CHO BẢNG public.courses
-- ==============================================================================
-- Mục đích: Lưu trữ metadata hiển thị (price, original_price, badge, rating,
--           reviews_count, students_count, lectures_count, instructor) tách biệt
--           hoàn toàn với cột curriculum (JSON Array).
-- An toàn:  Không DROP TABLE, không xóa dữ liệu hiện có, không gỡ bỏ
--           CHECK CONSTRAINT, không thay đổi RLS hay quyền truy cập.
-- ==============================================================================

ALTER TABLE public.courses
ADD COLUMN IF NOT EXISTS metadata jsonb DEFAULT '{}'::jsonb;

-- Kiểm tra cột metadata đã được thêm vào bảng public.courses
SELECT column_name, data_type, column_default, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'courses'
  AND column_name IN ('id', 'curriculum', 'metadata')
ORDER BY ordinal_position;
