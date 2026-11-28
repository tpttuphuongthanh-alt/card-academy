/**
 * CARD ACADEMY - COURSE DATA REPOSITORY
 * Dữ liệu khóa học mẫu cho Giai đoạn 1 (Khởi tạo dự án)
 * Sẵn sàng kết nối với Supabase trong Giai đoạn 2 & 3.
 */

const SAMPLE_COURSES = [
  {
    id: "card-101",
    title: "Thấu Hiểu Thẻ Tín Dụng Từ A Đến Z Cho Người Mới Bắt Đầu (F0)",
    slug: "thau-hieu-the-tin-dung-f0",
    category: "f0",
    categoryName: "Nhập môn F0",
    level: "Cơ bản",
    badge: "KHUYÊN HỌC F0",
    badgeClass: "badge-gold",
    duration: "3.5 giờ",
    lecturesCount: 16,
    rating: 4.9,
    reviewsCount: 1240,
    studentsCount: 4850,
    price: 0,
    originalPrice: 499000,
    isFree: true,
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "Nguyễn Minh Tuấn",
      title: "Cựu Trưởng phòng Thẻ Big4",
      avatarText: "MT"
    },
    summary: "Hiểu chuẩn chu kỳ 45 ngày miễn lãi, ngày chốt sao kê, cách tính phí phạt và nguyên tắc dùng thẻ không bao giờ mất một đồng lãi ngân hàng."
  },
  {
    id: "card-201",
    title: "Chiến Lược Tối Đa Hóa Hoàn Tiền (Cashback) 15 - 20 Triệu/Năm",
    slug: "chien-luoc-toi-da-hoa-hoan-tien-cashback",
    category: "cashback",
    categoryName: "Tối ưu Hoàn tiền",
    level: "Trung cấp",
    badge: "BÁN CHẠY NHẤT",
    badgeClass: "badge-hot",
    duration: "5.0 giờ",
    lecturesCount: 22,
    rating: 5.0,
    reviewsCount: 890,
    studentsCount: 3420,
    price: 499000,
    originalPrice: 999000,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "Trần Hoàng Bách",
      title: "Chuyên gia Tối ưu Thẻ Hạng Sang",
      avatarText: "HB"
    },
    summary: "Nghệ thuật kết hợp thẻ theo ngành hàng: Siêu thị, Bảo hiểm, Ăn uống, Hóa đơn điện nước, và mẹo 'lách hạn mức hoàn tiền tối đa' hợp pháp."
  },
  {
    id: "card-301",
    title: "Săn Dặm Bay Hạng Thương Gia & Đặc Quyền Phòng Chờ VIP Sân Bay",
    slug: "san-dam-bay-hang-thuong-gia-phong-cho-vip",
    category: "miles",
    categoryName: "Săn Dặm bay",
    level: "Nâng cao",
    badge: "ĐẶC QUYỀN VIP",
    badgeClass: "badge-vip",
    duration: "4.5 giờ",
    lecturesCount: 18,
    rating: 4.95,
    reviewsCount: 520,
    studentsCount: 1980,
    price: 699000,
    originalPrice: 1299000,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "Trần Hoàng Bách",
      title: "Card Travel Specialist",
      avatarText: "HB"
    },
    summary: "Tích lũy dặm Bông Sen Vàng/KrisFlyer từ chi tiêu hàng ngày, bí quyết đổi vé máy bay 0 đồng và dẫn người thân vào phòng chờ Business miễn phí."
  },
  {
    id: "card-401",
    title: "Quản Trị Rủi Ro & Xây Dựng Điểm Tín Dụng CIC Hạng AAA",
    slug: "quan-tri-rui-ro-diem-tin-dung-cic",
    category: "cic",
    categoryName: "Quản trị Nợ & CIC",
    level: "Thực chiến",
    badge: "CHỐNG NỢ XẤU",
    badgeClass: "badge-security",
    duration: "4.0 giờ",
    lecturesCount: 15,
    rating: 4.98,
    reviewsCount: 740,
    studentsCount: 2600,
    price: 399000,
    originalPrice: 799000,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "ThS. Lê Thảo Trang",
      title: "Chuyên gia Thẩm định Rủi ro",
      avatarText: "TT"
    },
    summary: "Đọc hiểu báo cáo tín dụng cá nhân CIC, các yếu tố quyết định điểm tín dụng, chiến lược xóa nợ nhóm 2-3 và chuẩn bị hồ sơ vay mua nhà dễ dàng."
  },
  {
    id: "card-501",
    title: "Nghệ Thuật Tận Dụng 45 - 55 Ngày Miễn Lãi Để Xoay Vòng Vốn",
    slug: "tan-dung-45-55-ngay-mien-lai-xoay-vong-von",
    category: "capital",
    categoryName: "Đòn bẩy Vốn",
    level: "Nâng cao",
    badge: "DOANH CHỦ & FREELANCER",
    badgeClass: "badge-business",
    duration: "6.0 giờ",
    lecturesCount: 24,
    rating: 4.88,
    reviewsCount: 430,
    studentsCount: 1450,
    price: 599000,
    originalPrice: 1199000,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "Nguyễn Minh Tuấn",
      title: "Cựu Trưởng phòng Thẻ Big4",
      avatarText: "MT"
    },
    summary: "Xây dựng lịch cuốn chiếu thanh toán 3 - 5 thẻ tín dụng để luôn có nguồn tiền lưu động 0% lãi suất phục vụ kinh doanh ngắn hạn an toàn."
  },
  {
    id: "card-601",
    title: "Phòng Tránh Lừa Đảo Thẻ Tín Dụng & An Ninh Tài Khoản Ngân Hàng",
    slug: "phong-tranh-lua-dao-an-ninh-the-tin-dung",
    category: "f0",
    categoryName: "Nhập môn F0",
    level: "Cơ bản",
    badge: "AN TOÀN BẢO MẬT",
    badgeClass: "badge-security",
    duration: "2.5 giờ",
    lecturesCount: 12,
    rating: 4.96,
    reviewsCount: 960,
    studentsCount: 3800,
    price: 199000,
    originalPrice: 499000,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    instructor: {
      name: "ThS. Lê Thảo Trang",
      title: "Chuyên gia Thẩm định Rủi ro",
      avatarText: "TT"
    },
    summary: "Nhận diện bẫy rút tiền mặt pos dạo, lừa nâng hạn mức khống, giả mạo nhân viên ngân hàng chiếm đoạt OTP và cách khóa thẻ tức thì khi bị lộ CVV."
  }
];

const CATEGORIES = [
  { id: "all", name: "Tất Cả Khóa Học" },
  { id: "f0", name: "Nhập Môn F0" },
  { id: "cashback", name: "Tối Ưu Hoàn Tiền" },
  { id: "miles", name: "Săn Dặm Bay" },
  { id: "cic", name: "Quản Trị Nợ & CIC" },
  { id: "capital", name: "Đòn Bẩy Vốn" }
];

/**
 * Format số tiền sang định dạng VNĐ chuẩn
 */
function formatVND(amount) {
  if (amount === 0) return "Miễn phí";
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

/**
 * Lấy toàn bộ danh sách khóa học
 */
function getAllCourses() {
  return SAMPLE_COURSES;
}

/**
 * Lấy khóa học theo ID
 */
function getCourseById(id) {
  return SAMPLE_COURSES.find(c => c.id === id);
}

/**
 * Lọc khóa học theo danh mục
 */
function getCoursesByCategory(category) {
  if (!category || category === "all") return SAMPLE_COURSES;
  return SAMPLE_COURSES.filter(c => c.category === category);
}

/**
 * Tìm kiếm khóa học theo từ khóa
 */
function searchCourses(keyword) {
  if (!keyword) return SAMPLE_COURSES;
  const lower = keyword.toLowerCase().trim();
  return SAMPLE_COURSES.filter(c => 
    c.title.toLowerCase().includes(lower) || 
    c.summary.toLowerCase().includes(lower) ||
    c.instructor.name.toLowerCase().includes(lower)
  );
}

/**
 * Tải danh sách khóa học từ Supabase (ưu tiên) và fallback về SAMPLE_COURSES nếu chưa cấu hình hoặc bảng trống
 */
async function loadCoursesFromSource() {
  if (window.CardAcademySupabase && window.CardAcademySupabase.isReady()) {
    const { data, error, fromSupabase } = await window.CardAcademySupabase.fetchPublishedCourses();
    if (fromSupabase && !error && Array.isArray(data)) {
      if (data.length > 0) {
        console.log(`✅ Card Academy: Đã tải ${data.length} khóa học từ Supabase (public.courses).`);
        return data;
      }
      console.info("ℹ️ Card Academy: Bảng public.courses trên Supabase đang trống (0 bản ghi). Tạm hiển thị dữ liệu mẫu để bảo toàn giao diện.");
    }
  }
  return SAMPLE_COURSES;
}

/**
 * Tải chi tiết 1 khóa học theo ID từ Supabase (ưu tiên) và fallback về SAMPLE_COURSES
 */
async function loadCourseDetailById(id) {
  if (window.CardAcademySupabase && window.CardAcademySupabase.isReady() && id) {
    const { data, error, fromSupabase } = await window.CardAcademySupabase.fetchCourseById(id);
    if (fromSupabase && !error && data) {
      console.log(`✅ Card Academy: Đã tải chi tiết khóa học [${id}] từ Supabase.`);
      return data;
    }
  }
  return getCourseById(id) || SAMPLE_COURSES[0];
}

// Xuất các hàm và dữ liệu ra phạm vi window để các module HTML khác dễ dàng sử dụng
window.CardAcademyCourses = {
  SAMPLE_COURSES,
  CATEGORIES,
  formatVND,
  getAllCourses,
  getCourseById,
  getCoursesByCategory,
  searchCourses,
  loadCoursesFromSource,
  loadCourseDetailById
};
