/**
 * CARD ACADEMY - ADMIN COURSE MANAGEMENT (SUPABASE + LOCALSTORAGE BACKUP)
 * ==============================================================================
 * Giai đoạn: Tích hợp Supabase Auth + Phân quyền public.admin_users + CRUD public.courses
 * Bảo toàn: Không xóa hay ghi đè dữ liệu localStorage hiện có của người dùng.
 * ==============================================================================
 */

const ADMIN_STORAGE_KEY = "card_academy_admin_courses";

// Bộ nhớ đệm danh sách khóa học hiện hành
let adminCourses = [];
let currentEditingId = null;
let currentDeletingId = null;
let isSupabaseMode = false;

// Bộ lọc hiện tại
let adminSearchKeyword = "";
let adminSelectedCategory = "all";
let adminSelectedLevel = "all";

// Danh mục ánh xạ tên
const CATEGORY_MAP = {
  f0: "Nhập môn F0",
  cashback: "Tối ưu Hoàn tiền",
  miles: "Săn Dặm bay",
  cic: "Quản trị Nợ & CIC",
  capital: "Đòn bẩy Vốn 45 - 55 Ngày"
};

document.addEventListener("DOMContentLoaded", async function () {
  // 1. Bảo vệ trang Admin bằng Supabase Auth & bảng public.admin_users
  if (window.CardAcademySupabase && window.CardAcademySupabase.isReady()) {
    const access = await window.CardAcademySupabase.checkAdminAccess();

    if (!access.allowed) {
      if (access.reason === "unauthenticated") {
        window.location.href = "login.html?redirect=admin.html&reason=admin_required";
      } else {
        alert("Tài khoản của bạn không có quyền Quản trị viên (Admin).");
        window.location.href = "index.html";
      }
      return;
    }

    isSupabaseMode = true;
    updateAdminConnectedUI(access.user);
    await loadCoursesFromSupabaseAdmin();
  } else {
    // Fallback an toàn nếu Supabase chưa sẵn sàng (không xóa localStorage)
    isSupabaseMode = false;
    initAdminLocalFallback();
  }

  initAdminUIEvents();
  renderAdminTable();
  updateDashboardMetrics();
});

/**
 * Cập nhật giao diện trạng thái đã kết nối Supabase Admin
 */
function updateAdminConnectedUI(user) {
  const tag = document.getElementById("adminSidebarStatusTag");
  const desc = document.getElementById("adminSidebarStatusDesc");
  const pill = document.getElementById("adminTopStatusPill");
  const emailEl = document.getElementById("adminUserEmailDisplay");
  const statusEl = document.getElementById("adminSessionStatusDisplay");

  if (tag) {
    tag.innerHTML = '<i class="fa-solid fa-database"></i> Đã kết nối Supabase';
    tag.style.color = "#4ade80";
  }
  if (desc) {
    desc.innerText = "CRUD trực tiếp trên bảng public.courses với quyền Admin (RLS).";
  }
  if (pill) {
    pill.innerHTML = '<i class="fa-solid fa-circle-check" style="color: #16a34a;"></i> Đã kết nối Supabase • Quyền Admin';
    pill.style.background = "#f0fdf4";
    pill.style.color = "#166534";
    pill.style.borderColor = "#bbf7d0";
  }
  if (emailEl && user?.email) {
    emailEl.innerText = user.email;
  }
  if (statusEl) {
    statusEl.innerText = "● Đang đăng nhập (Admin)";
  }
}

/**
 * Tải danh sách khóa học từ Supabase cho Admin
 */
async function loadCoursesFromSupabaseAdmin() {
  const { data, error } = await window.CardAcademySupabase.fetchAllCoursesForAdmin();
  if (error) {
    console.error("❌ Lỗi tải khóa học từ Supabase:", error);
    showAdminToast(`Lỗi tải dữ liệu Supabase: ${error.message}`, "warning");
    adminCourses = [];
    return;
  }
  adminCourses = data || [];
}

/**
 * Fallback đọc từ localStorage nếu Supabase không khả dụng (không ghi đè nếu đã có)
 */
function initAdminLocalFallback() {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (stored) {
    try {
      adminCourses = JSON.parse(stored);
      return;
    } catch (e) {
      console.warn("Lỗi đọc dữ liệu từ localStorage:", e);
    }
  }
  if (window.CardAcademyCourses && window.CardAcademyCourses.SAMPLE_COURSES) {
    adminCourses = JSON.parse(JSON.stringify(window.CardAcademyCourses.SAMPLE_COURSES)).map(c => ({
      ...c,
      youtubeUrl: c.youtubeUrl || "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }));
  }
}

/**
 * Sao lưu dữ liệu localStorage hiện có ra file JSON (không xóa hay ghi đè localStorage)
 */
function exportLocalStorageBackup() {
  const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (!raw) {
    showAdminToast("Hiện chưa có dữ liệu nào lưu trong localStorage để sao lưu.", "info");
    return;
  }
  const blob = new Blob([raw], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  a.href = url;
  a.download = `card-academy-localstorage-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showAdminToast("Đã tải xuống bản sao lưu localStorage (.json) thành công!", "success");
}

/**
 * 2. CẬP NHẬT CÁC CHỈ SỐ DASHBOARD (METRICS)
 */
function updateDashboardMetrics() {
  const totalCoursesEl = document.getElementById("adminTotalCourses");
  const countCobanEl = document.getElementById("adminCountCoban");
  const countTrungcapEl = document.getElementById("adminCountTrungcap");
  const countNangcaoEl = document.getElementById("adminCountNangcao");

  if (totalCoursesEl) totalCoursesEl.innerText = adminCourses.length;

  if (countCobanEl) {
    countCobanEl.innerText = adminCourses.filter(c => c.level === "Cơ bản").length;
  }

  if (countTrungcapEl) {
    countTrungcapEl.innerText = adminCourses.filter(c => c.level === "Trung cấp").length;
  }

  if (countNangcaoEl) {
    countNangcaoEl.innerText = adminCourses.filter(c => c.level === "Nâng cao" || c.level === "Thực chiến").length;
  }
}

/**
 * 3. RENDER BẢNG DANH SÁCH KHÓA HỌC (THEO TÌM KIẾM & BỘ LỌC)
 */
function renderAdminTable() {
  const tbody = document.getElementById("adminCoursesTableBody");
  if (!tbody) return;

  let filtered = [...adminCourses];

  if (adminSearchKeyword.trim() !== "") {
    const kw = adminSearchKeyword.toLowerCase().trim();
    filtered = filtered.filter(c =>
      c.id.toLowerCase().includes(kw) ||
      c.title.toLowerCase().includes(kw) ||
      (c.summary && c.summary.toLowerCase().includes(kw)) ||
      (c.categoryName && c.categoryName.toLowerCase().includes(kw))
    );
  }

  if (adminSelectedCategory !== "all") {
    filtered = filtered.filter(c => c.category === adminSelectedCategory);
  }

  if (adminSelectedLevel !== "all") {
    filtered = filtered.filter(c => c.level === adminSelectedLevel);
  }

  if (filtered.length === 0) {
    const emptyMsg = adminCourses.length === 0 && isSupabaseMode
      ? "Bảng <code>public.courses</code> trên Supabase hiện chưa có khóa học nào. Hãy nhấn <strong>+ Thêm Khóa Học</strong> hoặc chạy file <code>database/seed-courses-real.sql</code>."
      : 'Hãy thử thay đổi từ khóa tìm kiếm hoặc đặt lại các bộ lọc danh mục và cấp độ.';

    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center" style="padding: 48px 20px;">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--color-gray-400); margin-bottom: 12px; display: block;"></i>
          <h4 style="color: var(--color-navy); margin-bottom: 6px;">Không tìm thấy khóa học nào phù hợp</h4>
          <p style="color: var(--color-gray-500); font-size: 0.88rem; margin-bottom: 16px;">${emptyMsg}</p>
          ${adminCourses.length > 0 ? '<button class="btn btn-navy btn-sm" onclick="resetAdminFilters()">Đặt lại bộ lọc</button>' : ''}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(course => {
    let levelBadgeClass = "badge-level-coban";
    if (course.level === "Trung cấp") levelBadgeClass = "badge-level-trungcap";
    else if (course.level === "Nâng cao" || course.level === "Thực chiến") levelBadgeClass = "badge-level-nangcao";

    const catName = course.categoryName || CATEGORY_MAP[course.category] || "Khác";

    return `
      <tr>
        <td>
          <span class="badge-code">${course.id}</span>
        </td>
        <td>
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${course.thumbnail}" alt="${course.title}" style="width: 52px; height: 32px; object-fit: cover; border-radius: 4px; border: 1px solid var(--color-gray-200);" onerror="this.src='https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=120&q=80'">
            <div>
              <div style="font-weight: 700; color: var(--color-navy); font-size: 0.92rem; max-width: 360px; line-height: 1.35;">
                ${course.title}
              </div>
              <small style="color: var(--color-gray-500); display: block; margin-top: 2px;">
                ${course.duration || "3.0 giờ"} • ${course.lecturesCount || 12} bài học
                ${course.youtubeUrl ? ` • <a href="${course.youtubeUrl}" target="_blank" rel="noopener" style="color: #ef4444; font-weight: 600;"><i class="fa-brands fa-youtube"></i> Xem video</a>` : ""}
              </small>
            </div>
          </div>
        </td>
        <td>
          <span class="badge-cat">${catName}</span>
        </td>
        <td>
          <span class="badge-level ${levelBadgeClass}">
            ● ${course.level}
          </span>
        </td>
        <td>
          <div style="display: flex; gap: 8px;">
            <button class="btn-action-icon btn-edit" title="Chỉnh sửa khóa học" onclick="openEditCourseModal('${course.id}')">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-action-icon btn-delete" title="Xóa khóa học" onclick="openDeleteCourseModal('${course.id}')">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

/**
 * 4. THAO TÁC MODAL THÊM / SỬA KHÓA HỌC
 */
function openAddCourseModal() {
  currentEditingId = null;
  const modal = document.getElementById("courseFormModal");
  const modalTitle = document.getElementById("courseModalTitle");
  const form = document.getElementById("courseForm");
  const codeInput = document.getElementById("courseCodeInput");

  if (!modal || !form) return;

  form.reset();
  modalTitle.innerText = "Thêm Khóa Học Mới";
  codeInput.removeAttribute("readonly");
  codeInput.style.backgroundColor = "#ffffff";

  const nextNum = (adminCourses.length + 1) * 100 + 1;
  codeInput.value = `card-${nextNum}`;

  document.getElementById("courseImageInput").value = "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80";
  document.getElementById("courseYoutubeInput").value = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

  modal.classList.add("open");
}

function openEditCourseModal(courseId) {
  const course = adminCourses.find(c => c.id === courseId);
  if (!course) return;

  currentEditingId = courseId;
  const modal = document.getElementById("courseFormModal");
  const modalTitle = document.getElementById("courseModalTitle");
  const codeInput = document.getElementById("courseCodeInput");

  modalTitle.innerText = `Chỉnh Sửa Khóa Học (#${course.id})`;
  codeInput.value = course.id;
  codeInput.setAttribute("readonly", "true");
  codeInput.style.backgroundColor = "#f1f5f9";

  document.getElementById("courseTitleInput").value = course.title || "";
  document.getElementById("courseCategorySelect").value = course.category || "f0";
  document.getElementById("courseLevelSelect").value = course.level === "Thực chiến" ? "Nâng cao" : (course.level || "Cơ bản");
  document.getElementById("courseSummaryInput").value = course.summary || "";
  document.getElementById("courseImageInput").value = course.thumbnail || "";
  document.getElementById("courseYoutubeInput").value = course.youtubeUrl || "";

  modal.classList.add("open");
}

function closeCourseModal() {
  const modal = document.getElementById("courseFormModal");
  if (modal) modal.classList.remove("open");
}

/**
 * Xử lý lưu form (Thêm hoặc Cập nhật trên Supabase)
 */
async function handleCourseFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById("courseCodeInput").value.trim();
  const title = document.getElementById("courseTitleInput").value.trim();
  const category = document.getElementById("courseCategorySelect").value;
  const level = document.getElementById("courseLevelSelect").value;
  const summary = document.getElementById("courseSummaryInput").value.trim();
  const thumbnail = document.getElementById("courseImageInput").value.trim() || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80";
  const youtubeUrl = document.getElementById("courseYoutubeInput").value.trim();

  if (!id || !title) {
    alert("Vui lòng nhập đầy đủ Mã khóa học và Tên khóa học.");
    return;
  }

  const categorySelect = document.getElementById("courseCategorySelect");
  const selectedCatText = (categorySelect && categorySelect.selectedIndex >= 0) ? categorySelect.options[categorySelect.selectedIndex].text : "";
  const categoryName = CATEGORY_MAP[category] || selectedCatText || "Khóa Học";

  const saveBtn = document.getElementById("saveCourseBtn");
  const originalSaveHtml = saveBtn ? saveBtn.innerHTML : "";
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...';
  }

  try {
    if (currentEditingId) {
      const index = adminCourses.findIndex(c => c.id === currentEditingId);
      if (index === -1) return;

      const updatedCourse = {
        ...adminCourses[index],
        title,
        category,
        categoryName,
        level,
        summary,
        thumbnail,
        youtubeUrl
      };

      if (isSupabaseMode) {
        const { data, error } = await window.CardAcademySupabase.updateCourseOnSupabase(
          currentEditingId,
          updatedCourse,
          adminCourses[index].curriculum || null
        );
        if (error) {
          alert(`Không thể cập nhật khóa học trên Supabase: ${error.message}`);
          return;
        }
        adminCourses[index] = data || updatedCourse;
      } else {
        adminCourses[index] = updatedCourse;
      }

      renderAdminTable();
      updateDashboardMetrics();
      closeCourseModal();
      showAdminToast(`Đã cập nhật thông tin khóa học [${id}] thành công trên Supabase!`, "success");
    } else {
      const exists = adminCourses.some(c => c.id.toLowerCase() === id.toLowerCase());
      if (exists) {
        alert(`Mã khóa học "${id}" đã tồn tại trong hệ thống. Vui lòng chọn mã khác.`);
        return;
      }

      const newCourse = {
        id,
        title,
        slug: id.toLowerCase(),
        category,
        categoryName,
        level,
        badge: level === "Cơ bản" ? "MỚI RA MẮT" : "NỔI BẬT",
        badgeClass: "badge-gold",
        duration: "3.5 giờ",
        lecturesCount: 16,
        rating: 5.0,
        reviewsCount: 1,
        studentsCount: 10,
        price: level === "Cơ bản" ? 0 : 499000,
        originalPrice: 999000,
        isFree: level === "Cơ bản",
        thumbnail,
        youtubeUrl,
        isPublished: true,
        instructor: {
          name: "Ban Đào Tạo Card Academy",
          title: "Chuyên Gia Tài Chính Thẻ",
          avatarText: "CA"
        },
        summary
      };

      if (isSupabaseMode) {
        const { data, error } = await window.CardAcademySupabase.createCourseOnSupabase(newCourse);
        if (error) {
          alert(`Không thể thêm khóa học lên Supabase: ${error.message}`);
          return;
        }
        adminCourses.unshift(data || newCourse);
      } else {
        adminCourses.unshift(newCourse);
      }

      renderAdminTable();
      updateDashboardMetrics();
      closeCourseModal();
      showAdminToast(`Đã thêm khóa học mới [${id}] thành công lên Supabase!`, "success");
    }
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = originalSaveHtml;
    }
  }
}

/**
 * 5. THAO TÁC XÓA KHÓA HỌC (CÓ MODAL XÁC NHẬN)
 */
function openDeleteCourseModal(courseId) {
  const course = adminCourses.find(c => c.id === courseId);
  if (!course) return;

  currentDeletingId = courseId;
  const modal = document.getElementById("deleteConfirmModal");
  const infoEl = document.getElementById("deleteCourseInfo");

  if (infoEl) {
    infoEl.innerHTML = `<strong>#${course.id}</strong> – <em>"${course.title}"</em>`;
  }

  if (modal) modal.classList.add("open");
}

function closeDeleteModal() {
  currentDeletingId = null;
  const modal = document.getElementById("deleteConfirmModal");
  if (modal) modal.classList.remove("open");
}

async function confirmDeleteCourse() {
  if (!currentDeletingId) return;

  const deletedId = currentDeletingId;
  const delBtn = document.getElementById("confirmDeleteBtn");
  const originalHtml = delBtn ? delBtn.innerHTML : "";
  if (delBtn) {
    delBtn.disabled = true;
    delBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang xóa...';
  }

  try {
    if (isSupabaseMode) {
      const { error } = await window.CardAcademySupabase.deleteCourseOnSupabase(deletedId);
      if (error) {
        alert(`Không thể xóa khóa học trên Supabase: ${error.message}`);
        return;
      }
    }

    adminCourses = adminCourses.filter(c => c.id !== deletedId);
    renderAdminTable();
    updateDashboardMetrics();
    closeDeleteModal();
    showAdminToast(`Đã xóa khóa học [${deletedId}] khỏi Supabase thành công!`, "warning");
  } finally {
    if (delBtn) {
      delBtn.disabled = false;
      delBtn.innerHTML = originalHtml;
    }
  }
}

/**
 * 6. SỰ KIỆN GIAO DIỆN & BỘ LỌC
 */
function initAdminUIEvents() {
  const addBtn = document.getElementById("adminAddCourseBtn");
  if (addBtn) addBtn.addEventListener("click", openAddCourseModal);

  const courseForm = document.getElementById("courseForm");
  if (courseForm) courseForm.addEventListener("submit", handleCourseFormSubmit);

  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  if (confirmDeleteBtn) confirmDeleteBtn.addEventListener("click", confirmDeleteCourse);

  const searchInput = document.getElementById("adminSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      adminSearchKeyword = e.target.value;
      renderAdminTable();
    });
  }

  const catSelect = document.getElementById("adminCategoryFilter");
  if (catSelect) {
    catSelect.addEventListener("change", (e) => {
      adminSelectedCategory = e.target.value;
      renderAdminTable();
    });
  }

  const levelSelect = document.getElementById("adminLevelFilter");
  if (levelSelect) {
    levelSelect.addEventListener("change", (e) => {
      adminSelectedLevel = e.target.value;
      renderAdminTable();
    });
  }

  const backupBtn = document.getElementById("adminBackupLocalBtn");
  if (backupBtn) {
    backupBtn.addEventListener("click", exportLocalStorageBackup);
  }

  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      if (window.CardAcademySupabase) {
        await window.CardAcademySupabase.signOutUser();
      }
      window.location.href = "login.html";
    });
  }

  const mobileToggle = document.getElementById("adminMobileSidebarToggle");
  const sidebar = document.getElementById("adminSidebar");
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }
}

window.resetAdminFilters = function () {
  adminSearchKeyword = "";
  adminSelectedCategory = "all";
  adminSelectedLevel = "all";

  const searchInput = document.getElementById("adminSearchInput");
  if (searchInput) searchInput.value = "";

  const catSelect = document.getElementById("adminCategoryFilter");
  if (catSelect) catSelect.value = "all";

  const levelSelect = document.getElementById("adminLevelFilter");
  if (levelSelect) levelSelect.value = "all";

  renderAdminTable();
};

/**
 * 7. THÔNG BÁO TOAST GIAO DIỆN ADMIN
 */
function showAdminToast(message, type = "info") {
  let container = document.getElementById("adminToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "adminToastContainer";
    container.className = "admin-toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "admin-toast";

  let icon = '<i class="fa-solid fa-circle-check" style="color: var(--color-success); font-size: 1.2rem;"></i>';
  if (type === "warning") icon = '<i class="fa-solid fa-trash-can" style="color: #ef4444; font-size: 1.2rem;"></i>';
  if (type === "info") icon = '<i class="fa-solid fa-circle-info" style="color: var(--color-gold); font-size: 1.2rem;"></i>';

  toast.innerHTML = `
    ${icon}
    <div style="flex: 1;">
      <div style="font-weight: 600; font-size: 0.88rem;">${message}</div>
      <small style="color: rgba(255, 255, 255, 0.7); font-size: 0.75rem;">${isSupabaseMode ? "Đã đồng bộ với Supabase (public.courses)" : "Chế độ dự phòng cục bộ"}</small>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Global hooks cho thao tác inline
window.openAddCourseModal = openAddCourseModal;
window.openEditCourseModal = openEditCourseModal;
window.openDeleteCourseModal = openDeleteCourseModal;
window.closeCourseModal = closeCourseModal;
window.closeDeleteModal = closeDeleteModal;
