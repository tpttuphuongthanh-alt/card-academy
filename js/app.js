/**
 * CARD ACADEMY - MAIN APPLICATION CONTROLLER
 * Giai đoạn 1: Khởi tạo tương tác Trang chủ, bộ lọc, tìm kiếm và công cụ tính toán
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initAuthHeaderState();
  initCourseCatalog();
  initCashbackCalculator();
  initLeadForm();
  initSmoothScroll();
});

/**
 * Hiển thị trạng thái đăng nhập trên Header nếu đã xác thực với Supabase
 */
async function initAuthHeaderState() {
  if (!window.CardAcademySupabase || !window.CardAcademySupabase.isReady()) return;

  const user = await window.CardAcademySupabase.getCurrentUser();
  if (!user) return;

  const isAdmin = await window.CardAcademySupabase.isAdminUser(user.id);
  const loginLinks = document.querySelectorAll('a[href="login.html"]');

  loginLinks.forEach(link => {
    if (isAdmin) {
      link.href = "admin.html";
      link.innerHTML = '<i class="fa-solid fa-user-shield"></i> Quản Trị';
      link.title = `Đang đăng nhập Admin (${user.email})`;
    } else {
      link.href = "#";
      link.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Đăng Xuất';
      link.title = `Đang đăng nhập: ${user.email} (Nhấn để đăng xuất)`;
      link.addEventListener("click", async (e) => {
        e.preventDefault();
        await window.CardAcademySupabase.signOutUser();
        window.location.reload();
      });
    }
  });
}

/**
 * 1. Điều khiển Menu trên thiết bị di động (Mobile Navigation)
 */
function initMobileNav() {
  const toggleBtn = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const isOpen = navMenu.classList.contains("open");
    toggleBtn.innerHTML = isOpen 
      ? '<i class="fa-solid fa-xmark"></i>' 
      : '<i class="fa-solid fa-bars"></i>';
  });

  // Đóng menu khi nhấp vào bất kỳ liên kết nào trong menu trên mobile
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

/**
 * 2. Khởi tạo danh mục khóa học, bộ lọc & tìm kiếm
 */
let currentCategory = "all";
let currentSearchKeyword = "";
let cachedCourses = [];

async function initCourseCatalog() {
  const courseGrid = document.getElementById("courseGrid");
  if (!courseGrid) return;

  // Tải khóa học từ Supabase (hoặc fallback SAMPLE_COURSES)
  if (window.CardAcademyCourses && typeof window.CardAcademyCourses.loadCoursesFromSource === "function") {
    cachedCourses = await window.CardAcademyCourses.loadCoursesFromSource();
  } else if (window.CardAcademyCourses) {
    cachedCourses = window.CardAcademyCourses.getAllCourses();
  }

  // Render khóa học ban đầu
  renderCourses();

  // Xử lý bộ lọc danh mục (Filter Tabs)
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-category") || "all";
      renderCourses();
    });
  });

  // Xử lý tìm kiếm thời gian thực (Search Input)
  const searchInput = document.getElementById("courseSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchKeyword = e.target.value;
      renderCourses();
    });
  }
}

/**
 * Render danh sách thẻ khóa học vào DOM
 */
function renderCourses() {
  const courseGrid = document.getElementById("courseGrid");
  if (!courseGrid || !window.CardAcademyCourses) return;

  let courses = cachedCourses.length > 0 ? [...cachedCourses] : window.CardAcademyCourses.getAllCourses();

  // Lọc theo danh mục
  if (currentCategory !== "all") {
    courses = courses.filter(c => c.category === currentCategory);
  }

  // Lọc theo từ khóa tìm kiếm
  if (currentSearchKeyword.trim() !== "") {
    const kw = currentSearchKeyword.toLowerCase().trim();
    courses = courses.filter(c => 
      c.title.toLowerCase().includes(kw) || 
      c.summary.toLowerCase().includes(kw) ||
      c.instructor.name.toLowerCase().includes(kw)
    );
  }

  // Hiển thị trạng thái rỗng nếu không có khóa học nào
  if (courses.length === 0) {
    courseGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #fff; border-radius: 16px; border: 1px dashed var(--color-gray-300);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; color: var(--color-gold); margin-bottom: 16px;"></i>
        <h3 style="color: var(--color-navy); margin-bottom: 8px;">Không tìm thấy khóa học phù hợp</h3>
        <p style="color: var(--color-gray-500); max-width: 480px; margin: 0 auto 20px;">Hãy thử tìm kiếm với từ khóa khác hoặc chọn danh mục "Tất Cả Khóa Học".</p>
        <button class="btn btn-navy btn-sm" onclick="resetCourseFilters()">Xem tất cả khóa học</button>
      </div>
    `;
    return;
  }

  // Render thẻ khóa học
  courseGrid.innerHTML = courses.map(course => {
    const formattedPrice = course.isFree 
      ? '<span class="price-free">Miễn Phí</span>' 
      : `<span class="price-current">${window.CardAcademyCourses.formatVND(course.price)}</span>`;
    
    const formattedOriginal = course.originalPrice > 0 
      ? `<span class="price-original">${window.CardAcademyCourses.formatVND(course.originalPrice)}</span>` 
      : '';

    return `
      <article class="course-card">
        <div class="card-thumb-wrap">
          <img src="${course.thumbnail}" alt="${course.title}" class="card-thumb-img" loading="lazy">
          <span class="card-badge">${course.badge}</span>
          <span class="card-level-badge"><i class="fa-solid fa-signal"></i> ${course.level}</span>
        </div>
        
        <div class="card-body">
          <div class="card-meta">
            <span><i class="fa-regular fa-clock"></i> ${course.duration}</span>
            <span><i class="fa-solid fa-book-open"></i> ${course.lecturesCount} bài học</span>
            <span><i class="fa-solid fa-users"></i> ${course.studentsCount.toLocaleString('vi-VN')}</span>
          </div>

          <h3 class="card-title" title="${course.title}">
            <a href="course-detail.html?id=${course.id}">${course.title}</a>
          </h3>

          <p class="card-desc">${course.summary}</p>

          <div class="instructor-row">
            <div class="instructor-info">
              <div class="instructor-avatar">${course.instructor.avatarText}</div>
              <div>
                <div class="instructor-name">${course.instructor.name}</div>
                <small style="color: var(--color-gray-500); font-size: 0.75rem;">${course.instructor.title}</small>
              </div>
            </div>
            <div class="card-rating">
              <i class="fa-solid fa-star"></i>
              <span>${course.rating}</span>
            </div>
          </div>

          <div class="card-footer">
            <div class="price-wrap">
              ${formattedPrice}
              ${formattedOriginal}
            </div>
            <a href="course-detail.html?id=${course.id}" class="btn btn-navy btn-sm">
              Xem chi tiết <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/**
 * Đặt lại bộ lọc khóa học
 */
window.resetCourseFilters = function() {
  currentCategory = "all";
  currentSearchKeyword = "";
  const searchInput = document.getElementById("courseSearchInput");
  if (searchInput) searchInput.value = "";
  
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-category") === "all");
  });
  renderCourses();
};

/**
 * 3. Công cụ tương tác ước tính tiền hoàn chi tiêu (Cashback Simulator)
 */
function initCashbackCalculator() {
  const spendSlider = document.getElementById("spendSlider");
  const spendDisplay = document.getElementById("spendDisplay");
  const cashbackResult = document.getElementById("cashbackResult");
  const cardTypeSelect = document.getElementById("cardTypeSelect");

  if (!spendSlider || !spendDisplay || !cashbackResult) return;

  function calculate() {
    const monthlySpend = parseInt(spendSlider.value, 10); // Triệu VNĐ
    const rate = cardTypeSelect ? parseFloat(cardTypeSelect.value) : 0.06; // Mặc định 6% tối ưu

    // Định dạng số tiền chi tiêu hàng tháng
    spendDisplay.innerText = `${monthlySpend} triệu VNĐ / tháng`;

    // Tính tiền hoàn ước tính 1 năm (nhân 12 tháng)
    const annualSpend = monthlySpend * 1000000 * 12;
    const annualCashback = annualSpend * rate;

    cashbackResult.innerText = new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(annualCashback);
  }

  spendSlider.addEventListener("input", calculate);
  if (cardTypeSelect) {
    cardTypeSelect.addEventListener("change", calculate);
  }

  // Chạy lần đầu
  calculate();
}

/**
 * 4. Xử lý form thu thập thông tin tư vấn / nhận bản tin
 */
function initLeadForm() {
  const leadForm = document.getElementById("leadForm");
  if (!leadForm) return;

  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = leadForm.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value : "";

    if (email) {
      alert(`🎉 Cảm ơn bạn! Card Academy đã ghi nhận email: ${email}.\nChúng tôi sẽ gửi Cẩm nang Thẻ tín dụng & Bí quyết hoàn tiền 2026 tới bạn trong ít phút!`);
      leadForm.reset();
    }
  });
}

/**
 * 5. Cuộn trang mượt mà
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
