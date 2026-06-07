// layout.js — builds sidebar + topbar HTML, handles active state
// both admin and student pages use this

function buildAdminLayout(pageTitle, activePage) {
  const user = getCurrentUser();
  if (!user) return;

  const sidebarHTML = `
  <div class="overlay" id="overlay" onclick="toggleSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <a href="dashboard.html" class="sidebar-brand">
      <div class="brand-icon"><i class="fas fa-graduation-cap"></i></div>
      <span>College ERP</span>
    </a>

    <div class="sidebar-section">Main</div>
    <nav class="sidebar-nav">
      <a href="dashboard.html" class="${activePage==='dashboard'?'active':''}">
        <i class="fas fa-th-large"></i> Dashboard
      </a>
    </nav>

    <div class="sidebar-section">Academic</div>
    <nav class="sidebar-nav">
      <a href="students.html" class="${activePage==='students'?'active':''}">
        <i class="fas fa-user-graduate"></i> Students
      </a>
      <a href="courses.html" class="${activePage==='courses'?'active':''}">
        <i class="fas fa-book-open"></i> Courses
      </a>
      <a href="attendance.html" class="${activePage==='attendance'?'active':''}">
        <i class="fas fa-calendar-check"></i> Attendance
      </a>
      <a href="marks.html" class="${activePage==='marks'?'active':''}">
        <i class="fas fa-chart-bar"></i> Marks
      </a>
    </nav>

    <div class="sidebar-section">Management</div>
    <nav class="sidebar-nav">
      <a href="enrollments.html" class="${activePage==='enrollments'?'active':''}">
        <i class="fas fa-user-plus"></i> Enrollments
      </a>
      <a href="assignments.html" class="${activePage==='assignments'?'active':''}">
        <i class="fas fa-tasks"></i> Assignments
      </a>
      <a href="fees.html" class="${activePage==='fees'?'active':''}">
        <i class="fas fa-money-bill-wave"></i> Fee Management
      </a>
    </nav>

    <div style="flex:1"></div>
    <div class="sidebar-user">
      <div class="user-avatar">A</div>
      <div class="sidebar-user-info">
        <div class="name">${user.username}</div>
        <div class="role">Administrator</div>
      </div>
      <a href="#" onclick="logout()" title="Logout" style="color:#475569;font-size:.9rem;text-decoration:none;">
        <i class="fas fa-sign-out-alt"></i>
      </a>
    </div>
  </aside>

  <div class="main-wrapper">
    <header class="topbar">
      <button class="sidebar-toggle" onclick="toggleSidebar()">
        <i class="fas fa-bars"></i>
      </button>
      <div class="topbar-title">${pageTitle}</div>
      <div class="topbar-actions">
        <span class="badge bg-primary" style="font-size:.75rem;padding:.35rem .65rem;">Admin</span>
        <button onclick="logout()" class="btn btn-sm btn-outline-danger">
          <i class="fas fa-sign-out-alt me-1"></i>Logout
        </button>
      </div>
    </header>
    <div class="content-area" id="content-area">
  `;

  document.body.insertAdjacentHTML('afterbegin', sidebarHTML);
}

function buildStudentLayout(pageTitle, activePage) {
  const user = getCurrentUser();
  const student = getCurrentStudent();
  if (!user || !student) return;

  const initials = student.full_name.charAt(0).toUpperCase();

  const sidebarHTML = `
  <div class="overlay" id="overlay" onclick="toggleSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <a href="dashboard.html" class="sidebar-brand">
      <div class="brand-icon"><i class="fas fa-graduation-cap"></i></div>
      <span>Student Portal</span>
    </a>

    <div class="sidebar-section">My Portal</div>
    <nav class="sidebar-nav">
      <a href="dashboard.html" class="${activePage==='dashboard'?'active':''}">
        <i class="fas fa-th-large"></i> Dashboard
      </a>
      <a href="profile.html" class="${activePage==='profile'?'active':''}">
        <i class="fas fa-user"></i> My Profile
      </a>
      <a href="attendance.html" class="${activePage==='attendance'?'active':''}">
        <i class="fas fa-calendar-check"></i> Attendance
      </a>
      <a href="marks.html" class="${activePage==='marks'?'active':''}">
        <i class="fas fa-chart-bar"></i> My Marks
      </a>
      <a href="assignments.html" class="${activePage==='assignments'?'active':''}">
        <i class="fas fa-tasks"></i> Assignments
      </a>
      <a href="fees.html" class="${activePage==='fees'?'active':''}">
        <i class="fas fa-money-bill-wave"></i> Fee Status
      </a>
    </nav>

    <div style="flex:1"></div>
    <div class="sidebar-user">
      <div class="user-avatar">${initials}</div>
      <div class="sidebar-user-info">
        <div class="name">${student.full_name}</div>
        <div class="role">${student.student_id}</div>
      </div>
      <a href="#" onclick="logout()" title="Logout" style="color:#475569;font-size:.9rem;text-decoration:none;">
        <i class="fas fa-sign-out-alt"></i>
      </a>
    </div>
  </aside>

  <div class="main-wrapper">
    <header class="topbar">
      <button class="sidebar-toggle" onclick="toggleSidebar()">
        <i class="fas fa-bars"></i>
      </button>
      <div class="topbar-title">${pageTitle}</div>
      <div class="topbar-actions">
        <span class="badge bg-success" style="font-size:.75rem;padding:.35rem .65rem;">Student</span>
        <button onclick="logout()" class="btn btn-sm btn-outline-danger">
          <i class="fas fa-sign-out-alt me-1"></i>Logout
        </button>
      </div>
    </header>
    <div class="content-area" id="content-area">
  `;

  document.body.insertAdjacentHTML('afterbegin', sidebarHTML);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}

// flash message (stored in sessionStorage between pages)
function showFlash() {
  const flash = sessionStorage.getItem('erp_flash');
  if (!flash) return;
  const f = JSON.parse(flash);
  sessionStorage.removeItem('erp_flash');
  const cls = f.type === 'success' ? 'success' : 'danger';
  const icon = f.type === 'success' ? 'check-circle' : 'exclamation-circle';
  const html = `<div class="alert alert-${cls} alert-dismissible fade show" id="flash-msg">
    <i class="fas fa-${icon} me-2"></i>${f.msg}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  </div>`;
  document.getElementById('content-area').insertAdjacentHTML('afterbegin', html);
  setTimeout(() => {
    const el = document.getElementById('flash-msg');
    if (el) el.remove();
  }, 4000);
}

function setFlash(type, msg) {
  sessionStorage.setItem('erp_flash', JSON.stringify({ type, msg }));
}

function confirmDelete(msg) {
  return confirm(msg || 'Are you sure you want to delete this record?');
}
