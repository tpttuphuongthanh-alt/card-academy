/**
 * CARD ACADEMY - SUPABASE CLIENT CONFIGURATION & DATA MAPPING
 * ==============================================================================
 * Giai đoạn: Kết nối Supabase & Đọc dữ liệu bảng public.courses
 * Lưu ý bảo mật: Chỉ sử dụng Project URL và Publishable (Anon) Key.
 * Tuyệt đối KHÔNG đưa Secret Key hoặc Service Role Key vào frontend.
 * ==============================================================================
 */

const SUPABASE_CONFIG = {
  url: "https://vipfpwwlntjgmpernpmy.supabase.co",
  // Dán Publishable Key (Anon Key) của bạn vào dòng dưới đây:
  anonKey: "sb_publishable_ltxxRQcTvheGhqy8XIbeaw_gu2jT-HT",
  isConnected: false
};

const LEVEL_DB_TO_VI = {
  basic: "Cơ bản",
  intermediate: "Trung cấp",
  advanced: "Nâng cao"
};

const LEVEL_VI_TO_DB = {
  "Cơ bản": "basic",
  "Trung cấp": "intermediate",
  "Nâng cao": "advanced",
  "Thực chiến": "advanced"
};

const CATEGORY_NAME_MAP = {
  f0: "Nhập môn F0",
  cashback: "Tối ưu Hoàn tiền",
  miles: "Săn Dặm bay",
  cic: "Quản trị Nợ & CIC",
  capital: "Đòn bẩy Vốn 45 - 55 Ngày"
};

let supabaseClient = null;

/**
 * Kiểm tra Publishable Key đã được cấu hình hợp lệ hay chưa
 */
function hasValidPublishableKey() {
  return (
    typeof SUPABASE_CONFIG.anonKey === "string" &&
    SUPABASE_CONFIG.anonKey.trim() !== "" &&
    SUPABASE_CONFIG.anonKey !== "YOUR_SUPABASE_PUBLISHABLE_KEY" &&
    SUPABASE_CONFIG.anonKey !== "your-anon-public-key-placeholder"
  );
}

/**
 * Kiểm tra trạng thái sẵn sàng của Supabase Client
 */
function isSupabaseConfigured() {
  return (
    SUPABASE_CONFIG.isConnected &&
    supabaseClient !== null &&
    hasValidPublishableKey() &&
    typeof window.supabase !== "undefined"
  );
}

/**
 * Khởi tạo Supabase client (sử dụng supabase-js v2 UMD qua CDN)
 */
function initSupabase() {
  if (typeof window.supabase === "undefined") {
    console.info("ℹ️ Card Academy: Thư viện supabase-js chưa được nạp trên trang này. Dùng dữ liệu dự phòng.");
    return null;
  }

  if (!hasValidPublishableKey()) {
    console.info("ℹ️ Card Academy: Chưa điền Publishable Key trong js/supabase.js. Đang chạy với dữ liệu mẫu tĩnh.");
    return null;
  }

  try {
    supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    SUPABASE_CONFIG.isConnected = true;
    console.log("✅ Card Academy: Đã khởi tạo kết nối Supabase thành công.");
    return supabaseClient;
  } catch (error) {
    console.error("❌ Card Academy: Lỗi khởi tạo Supabase client:", error);
    SUPABASE_CONFIG.isConnected = false;
    return null;
  }
}

/**
 * Chuyển đổi 1 dòng dữ liệu từ bảng public.courses sang định dạng giao diện Frontend
 * - Đọc chương trình học từ cột curriculum (JSON Array)
 * - Đọc toàn bộ metadata hiển thị từ cột metadata (JSON Object)
 */
function mapSupabaseToFrontend(row) {
  if (!row) return null;
  const meta = row.metadata && typeof row.metadata === "object" && !Array.isArray(row.metadata)
    ? row.metadata
    : {};
  const curriculumArray = Array.isArray(row.curriculum) ? row.curriculum : [];
  const instructor = meta.instructor && typeof meta.instructor === "object" ? meta.instructor : {};
  const price = typeof meta.price === "number" ? meta.price : 0;

  return {
    id: row.id,
    title: row.title || "Khóa học Card Academy",
    slug: String(row.id || "").toLowerCase(),
    category: row.category || "f0",
    categoryName: CATEGORY_NAME_MAP[row.category] || row.category || "Khóa Học",
    level: LEVEL_DB_TO_VI[row.level] || "Cơ bản",
    badge: meta.badge || "KHÓA HỌC",
    badgeClass: meta.badgeClass || "badge-gold",
    duration: row.duration || "3.0 giờ",
    lecturesCount: meta.lectures_count ?? meta.lecturesCount ?? 12,
    rating: meta.rating ?? 5.0,
    reviewsCount: meta.reviews_count ?? meta.reviewsCount ?? 0,
    studentsCount: meta.students_count ?? meta.studentsCount ?? 0,
    price: price,
    originalPrice: meta.original_price ?? meta.originalPrice ?? 0,
    isFree: price === 0,
    thumbnail: row.thumbnail_url || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
    youtubeUrl: row.youtube_url || "",
    curriculum: curriculumArray,
    metadata: meta,
    isPublished: row.is_published !== false,
    instructor: {
      name: instructor.name || "Ban Đào Tạo Card Academy",
      title: instructor.title || "Chuyên Gia Tài Chính Thẻ",
      avatarText: instructor.avatar_text || instructor.avatarText || "CA"
    },
    summary: row.description || ""
  };
}

/**
 * Đọc danh sách khóa học đã xuất bản từ bảng public.courses
 */
async function fetchPublishedCourses() {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng"), fromSupabase: false };
  }

  try {
    const { data, error } = await supabaseClient
      .from("courses")
      .select("id, title, description, category, level, duration, thumbnail_url, youtube_url, curriculum, metadata, is_published, created_at, updated_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("⚠️ Card Academy: Lỗi đọc bảng public.courses:", error.message);
      return { data: null, error, fromSupabase: false };
    }

    const mapped = (data || []).map(mapSupabaseToFrontend).filter(Boolean);
    return { data: mapped, error: null, fromSupabase: true };
  } catch (err) {
    console.warn("⚠️ Card Academy: Không thể kết nối Supabase:", err);
    return { data: null, error: err, fromSupabase: false };
  }
}

/**
 * Đọc chi tiết 1 khóa học theo id từ bảng public.courses
 */
async function fetchCourseById(courseId) {
  if (!isSupabaseConfigured() || !courseId) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng"), fromSupabase: false };
  }

  try {
    const { data, error } = await supabaseClient
      .from("courses")
      .select("id, title, description, category, level, duration, thumbnail_url, youtube_url, curriculum, metadata, is_published, created_at, updated_at")
      .eq("id", courseId)
      .eq("is_published", true)
      .maybeSingle();

    if (error) {
      console.warn("⚠️ Card Academy: Lỗi đọc chi tiết khóa học từ Supabase:", error.message);
      return { data: null, error, fromSupabase: false };
    }

    return { data: mapSupabaseToFrontend(data), error: null, fromSupabase: true };
  } catch (err) {
    console.warn("⚠️ Card Academy: Không thể tải chi tiết khóa học từ Supabase:", err);
    return { data: null, error: err, fromSupabase: false };
  }
}

/**
 * Chuyển đổi dữ liệu từ Frontend sang định dạng bảng public.courses trên Supabase
 * - curriculum luôn là JSON Array (đáp ứng courses_curriculum_array)
 * - metadata luôn là JSON Object
 */
function mapFrontendToSupabase(frontendObj, existingCurriculum = null, existingMetadata = null) {
  const curriculumArray = Array.isArray(frontendObj.curriculum)
    ? frontendObj.curriculum
    : (Array.isArray(existingCurriculum) ? existingCurriculum : []);

  const baseMeta = existingMetadata && typeof existingMetadata === "object" && !Array.isArray(existingMetadata)
    ? { ...existingMetadata }
    : (frontendObj.metadata && typeof frontendObj.metadata === "object" && !Array.isArray(frontendObj.metadata) ? { ...frontendObj.metadata } : {});

  const instructor = frontendObj.instructor || {};

  return {
    id: frontendObj.id,
    title: frontendObj.title,
    description: frontendObj.summary || "",
    category: frontendObj.category || "f0",
    level: LEVEL_VI_TO_DB[frontendObj.level] || "basic",
    duration: frontendObj.duration || "3.5 giờ",
    thumbnail_url: frontendObj.thumbnail || "",
    youtube_url: frontendObj.youtubeUrl || null,
    is_published: frontendObj.isPublished !== false,
    curriculum: curriculumArray,
    metadata: {
      ...baseMeta,
      badge: frontendObj.badge || baseMeta.badge || "NỔI BẬT",
      badgeClass: frontendObj.badgeClass || baseMeta.badgeClass || "badge-gold",
      lectures_count: frontendObj.lecturesCount ?? baseMeta.lectures_count ?? 16,
      rating: frontendObj.rating ?? baseMeta.rating ?? 5.0,
      reviews_count: frontendObj.reviewsCount ?? baseMeta.reviews_count ?? 1,
      students_count: frontendObj.studentsCount ?? baseMeta.students_count ?? 10,
      price: frontendObj.price ?? baseMeta.price ?? 0,
      original_price: frontendObj.originalPrice ?? baseMeta.original_price ?? 0,
      instructor: {
        name: instructor.name || baseMeta.instructor?.name || "Ban Đào Tạo Card Academy",
        title: instructor.title || baseMeta.instructor?.title || "Chuyên Gia Tài Chính Thẻ",
        avatar_text: instructor.avatarText || baseMeta.instructor?.avatar_text || "CA"
      }
    },
    updated_at: new Date().toISOString()
  };
}

/**
 * AUTHENTICATION & ADMIN AUTHORIZATION (public.admin_users)
 */
async function signInWithEmail(email, password) {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  return await supabaseClient.auth.signInWithPassword({ email, password });
}

async function signUpWithEmail(email, password, fullName) {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  return await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName || "" }
    }
  });
}

async function signOutUser() {
  if (!isSupabaseConfigured()) return { error: null };
  return await supabaseClient.auth.signOut();
}

async function resetPassword(email) {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  return await supabaseClient.auth.resetPasswordForEmail(email);
}

async function getCurrentUser() {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabaseClient.auth.getUser();
    if (error || !data?.user) return null;
    return data.user;
  } catch (e) {
    return null;
  }
}

async function isAdminUser(userId) {
  if (!isSupabaseConfigured() || !userId) return false;
  try {
    const { data, error } = await supabaseClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.warn("⚠️ Lỗi kiểm tra bảng public.admin_users:", error.message);
      return false;
    }
    return Boolean(data && data.user_id);
  } catch (e) {
    return false;
  }
}

async function checkAdminAccess() {
  const user = await getCurrentUser();
  if (!user) {
    return { allowed: false, reason: "unauthenticated", user: null };
  }
  const isAdmin = await isAdminUser(user.id);
  if (!isAdmin) {
    return { allowed: false, reason: "forbidden", user };
  }
  return { allowed: true, reason: "ok", user };
}

/**
 * ADMIN CRUD OPERATIONS TRÊN BẢNG public.courses
 */
async function fetchAllCoursesForAdmin() {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  const { data, error } = await supabaseClient
    .from("courses")
    .select("id, title, description, category, level, duration, thumbnail_url, youtube_url, curriculum, metadata, is_published, created_at, updated_at")
    .order("created_at", { ascending: false });

  if (error) return { data: null, error };
  return { data: (data || []).map(mapSupabaseToFrontend).filter(Boolean), error: null };
}

async function createCourseOnSupabase(frontendCourse) {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  const payload = mapFrontendToSupabase(frontendCourse);
  const { data, error } = await supabaseClient
    .from("courses")
    .insert([payload])
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: mapSupabaseToFrontend(data), error: null };
}

async function updateCourseOnSupabase(courseId, frontendCourse, existingCurriculum = null, existingMetadata = null) {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error("Supabase chưa sẵn sàng") };
  }
  const payload = mapFrontendToSupabase({ ...frontendCourse, id: courseId }, existingCurriculum, existingMetadata);
  delete payload.id;

  const { data, error } = await supabaseClient
    .from("courses")
    .update(payload)
    .eq("id", courseId)
    .select()
    .single();

  if (error) return { data: null, error };
  return { data: mapSupabaseToFrontend(data), error: null };
}

async function deleteCourseOnSupabase(courseId) {
  if (!isSupabaseConfigured()) {
    return { error: new Error("Supabase chưa sẵn sàng") };
  }
  const { error } = await supabaseClient
    .from("courses")
    .delete()
    .eq("id", courseId);

  return { error };
}

/**
 * Hàm kiểm tra nhanh khả năng đọc bảng courses từ Console trình duyệt
 */
async function testCoursesRead() {
  if (!isSupabaseConfigured()) {
    console.warn("⚠️ Chưa cấu hình Publishable Key hợp lệ trong js/supabase.js.");
    return null;
  }
  const result = await fetchPublishedCourses();
  console.log("📊 Kết quả kiểm tra đọc public.courses:", result);
  return result;
}

// Tự động khởi tạo khi nạp script
initSupabase();

// Xuất cấu hình và các hàm ra window
window.CardAcademySupabase = {
  config: SUPABASE_CONFIG,
  init: initSupabase,
  isReady: isSupabaseConfigured,
  getClient: () => supabaseClient,
  mapSupabaseToFrontend,
  mapFrontendToSupabase,
  fetchPublishedCourses,
  fetchCourseById,
  fetchAllCoursesForAdmin,
  createCourseOnSupabase,
  updateCourseOnSupabase,
  deleteCourseOnSupabase,
  signInWithEmail,
  signUpWithEmail,
  signOutUser,
  resetPassword,
  getCurrentUser,
  isAdminUser,
  checkAdminAccess,
  testCoursesRead,
  LEVEL_DB_TO_VI,
  LEVEL_VI_TO_DB,
  CATEGORY_NAME_MAP
};
