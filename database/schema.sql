-- ==============================================================================
-- CARD ACADEMY - DATABASE SCHEMA FOR SUPABASE (POSTGRESQL)
-- GIAI ĐOẠN: THIẾT KẾ CƠ SỞ DỮ LIỆU
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUM TYPES
DO $$ BEGIN
    CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('student', 'instructor', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'cancelled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. BẢNG DANH MỤC KHÓA HỌC (CATEGORIES)
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(50),
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 4. BẢNG GIẢNG VIÊN / CHUYÊN GIA TÀI CHÍNH (INSTRUCTORS)
CREATE TABLE IF NOT EXISTS instructors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    title VARCHAR(150) NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    organization VARCHAR(150),
    rating NUMERIC(3, 2) DEFAULT 5.0,
    students_count INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 5. BẢNG KHÓA HỌC (COURSES)
CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    instructor_id UUID REFERENCES instructors(id) ON DELETE SET NULL,
    level course_level DEFAULT 'beginner',
    price NUMERIC(12, 2) DEFAULT 0,
    original_price NUMERIC(12, 2) DEFAULT 0,
    duration_hours NUMERIC(4, 1) DEFAULT 0,
    lectures_count INT DEFAULT 0,
    badge_text VARCHAR(50), -- Ví dụ: "Bán chạy nhất", "Mới ra mắt", "Miễn phí"
    is_featured BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT true,
    rating_avg NUMERIC(3, 2) DEFAULT 5.0,
    reviews_count INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 6. BẢNG BÀI HỌC (LESSONS)
CREATE TABLE IF NOT EXISTS lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INT DEFAULT 0,
    video_url TEXT,
    order_index INT DEFAULT 1,
    is_free_preview BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 7. BẢNG HỒ SƠ NGƯỜI DÙNG (PROFILES - Liên kết với Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY, -- Khớp với auth.users.id
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(150),
    avatar_url TEXT,
    role user_role DEFAULT 'student',
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 8. BẢNG ĐĂNG KÝ HỌC (ENROLLMENTS)
CREATE TABLE IF NOT EXISTS enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
    progress_percent NUMERIC(5, 2) DEFAULT 0,
    status enrollment_status DEFAULT 'active',
    last_accessed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, course_id)
);

-- 9. BẢNG ĐÁNH GIÁ KHÓA HỌC (REVIEWS)
CREATE TABLE IF NOT EXISTS reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
    UNIQUE(course_id, user_id)
);

-- ==============================================================================
-- DỮ LIỆU KHỞI TẠO MẪU (SEED DATA CHO GIAI ĐOẠN TIẾP THEO)
-- ==============================================================================

-- Danh mục mẫu
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
('Nhập môn Thẻ tín dụng (F0)', 'nhap-mon-f0', 'Kiến thức cốt lõi cho người chuẩn bị hoặc mới mở thẻ', 'fa-credit-card', 1),
('Tối ưu Hoàn tiền (Cashback)', 'toi-uu-hoan-tien', 'Bí quyết nhận tiền hoàn 15 - 20 triệu/năm từ chi tiêu', 'fa-coins', 2),
('Săn Dặm bay & Hạng sang', 'san-dam-bay', 'Chiến lược tích dặm du lịch và phòng chờ sân bay', 'fa-plane-departure', 3),
('Quản trị Nợ & Điểm CIC', 'quan-tri-no-cic', 'Kỹ thuật giữ điểm tín dụng hoàn hảo và phòng ngừa nợ xấu', 'fa-shield-halved', 4),
('Đòn bẩy Vốn 45-55 Ngày', 'don-bay-von', 'Tận dụng thời gian miễn lãi để tối ưu dòng tiền', 'fa-chart-line', 5)
ON CONFLICT (slug) DO NOTHING;

-- Giảng viên mẫu
INSERT INTO instructors (name, title, bio, organization, rating, students_count) VALUES
('Nguyễn Minh Tuấn', 'Cựu Trưởng phòng Thẻ Khối Khách hàng Cá nhân', 'Hơn 12 năm kinh nghiệm quản lý sản phẩm thẻ tại các ngân hàng Big4 và quốc tế.', 'Chuyên gia Tài chính Cá nhân', 4.95, 5200),
('Trần Hoàng Bách', 'Travel Blogger & Chuyên gia Tối ưu Thẻ Hạng Sang', 'Tích lũy hơn 500.000 dặm bay miễn phí và trải nghiệm 60+ phòng chờ thương gia toàn cầu.', 'Card Travel Specialist', 4.90, 3800),
('ThS. Lê Thảo Trang', 'Chuyên gia Thẩm định Tín dụng & Quản trị Rủi ro', 'Chuyên gia tư vấn tái cấu trúc điểm tín dụng cá nhân và báo cáo CIC.', 'Tài chính Ngân hàng', 4.98, 4100)
ON CONFLICT DO NOTHING;
