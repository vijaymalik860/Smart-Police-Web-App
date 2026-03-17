// ===== LANGUAGE STRINGS =====
const LANG = {
  en: {
    // Login
    login_title: "Smart Police",
    login_subtitle: "AI-Powered Law Enforcement System",
    login_badge: "🔒 Secure Portal",
    login_username: "Badge / Username",
    login_password: "Password",
    login_remember: "Remember Me",
    login_btn: "Sign In",
    login_hint: "Demo: admin / admin123",
    // Sidebar
    nav_dashboard: "Dashboard",
    nav_fir: "FIR Management",
    nav_map: "Crime Map",
    nav_criminals: "Criminal Database",
    nav_cases: "Case Management",
    nav_evidence: "Evidence",
    nav_analytics: "Analytics",
    nav_ai: "AI Assistant",
    nav_alerts: "Alerts",
    nav_settings: "Settings",
    // Common
    welcome: "Welcome back",
    logout: "Sign Out",
    search: "Search...",
    save: "Save",
    cancel: "Cancel",
    submit: "Submit",
    add: "Add New",
    edit: "Edit",
    delete: "Delete",
    view: "View",
    status: "Status",
    date: "Date",
    action: "Action",
  },
  hi: {
    // Login
    login_title: "स्मार्ट पुलिस",
    login_subtitle: "AI-संचालित कानून प्रवर्तन प्रणाली",
    login_badge: "🔒 सुरक्षित पोर्टल",
    login_username: "बैज / उपयोगकर्ता नाम",
    login_password: "पासवर्ड",
    login_remember: "याद रखें",
    login_btn: "साइन इन",
    login_hint: "डेमो: admin / admin123",
    // Sidebar
    nav_dashboard: "डैशबोर्ड",
    nav_fir: "FIR प्रबंधन",
    nav_map: "अपराध मानचित्र",
    nav_criminals: "अपराधी डेटाबेस",
    nav_cases: "केस प्रबंधन",
    nav_evidence: "साक्ष्य",
    nav_analytics: "विश्लेषण",
    nav_ai: "AI सहायक",
    nav_alerts: "अलर्ट",
    nav_settings: "सेटिंग्स",
    // Common
    welcome: "स्वागत है",
    logout: "साइन आउट",
    search: "खोजें...",
    save: "सहेजें",
    cancel: "रद्द करें",
    submit: "जमा करें",
    add: "नया जोड़ें",
    edit: "संपादित करें",
    delete: "हटाएं",
    view: "देखें",
    status: "स्थिति",
    date: "तारीख",
    action: "कार्रवाई",
  }
};

// ===== APP STATE =====
const App = {
  lang: localStorage.getItem('sp_lang') || 'en',
  user: null,

  t(key) {
    return LANG[this.lang][key] || key;
  },

  setLang(l) {
    this.lang = l;
    localStorage.setItem('sp_lang', l);
    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.getAttribute('data-t');
      if (el.tagName === 'INPUT' && el.getAttribute('type') !== 'submit') {
        el.placeholder = this.t(key);
      } else {
        el.textContent = this.t(key);
      }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === l);
    });
  },

  init() {
    this.user = JSON.parse(localStorage.getItem('sp_user') || 'null');
    // Auth guard: if not on login page and not logged in, redirect
    const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
    if (!this.user && !isLoginPage) {
      window.location.href = 'index.html';
      return;
    }
    if (this.user && isLoginPage) {
      window.location.href = 'dashboard.html';
      return;
    }
    this.setLang(this.lang);
    this.renderSidebar();
    this.initLangToggle();
  },

  login(username, password) {
    if (username === 'admin' && password === 'admin123') {
      const user = { username, name: 'Ramesh Kumar', role: 'Senior Inspector', badge: 'SI-2041', station: 'Lal Chowk PS' };
      localStorage.setItem('sp_user', JSON.stringify(user));
      this.user = user;
      window.location.href = 'dashboard.html';
      return true;
    }
    return false;
  },

  logout() {
    localStorage.removeItem('sp_user');
    window.location.href = 'index.html';
  },

  renderSidebar() {
    const sidebarEl = document.getElementById('sidebar');
    if (!sidebarEl || !this.user) return;
    const u = this.user;
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    const nav = [
      { page: 'dashboard.html', icon: '📊', key: 'nav_dashboard' },
      { page: 'fir.html', icon: '📋', key: 'nav_fir', badge: '3' },
      { page: 'crime-map.html', icon: '🗺️', key: 'nav_map' },
      { page: 'criminals.html', icon: '👤', key: 'nav_criminals' },
      { page: 'cases.html', icon: '📁', key: 'nav_cases', badge: '5', badgeColor: 'yellow' },
      { page: 'evidence.html', icon: '🔍', key: 'nav_evidence' },
      { page: 'analytics.html', icon: '📈', key: 'nav_analytics' },
      { page: 'ai-assistant.html', icon: '🤖', key: 'nav_ai' },
      { page: 'alerts.html', icon: '🔔', key: 'nav_alerts', badge: '2' },
      { page: 'settings.html', icon: '⚙️', key: 'nav_settings' },
    ];
    sidebarEl.innerHTML = `
      <a class="sidebar-brand" href="dashboard.html">
        <div class="sidebar-brand-icon">🚔</div>
        <div class="sidebar-brand-text">
          <div class="sidebar-brand-name">${this.t('login_title')}</div>
          <div class="sidebar-brand-sub">Law Enforcement AI</div>
        </div>
      </a>
      <div class="station-badge">
        🏛️ <span>${u.station}</span>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-section-label">Main Menu</div>
        ${nav.map(item => `
          <a href="${item.page}" class="nav-item ${currentPage === item.page ? 'active' : ''}">
            <span class="nav-icon">${item.icon}</span>
            <span data-t="${item.key}">${this.t(item.key)}</span>
            ${item.badge ? `<span class="nav-badge ${item.badgeColor || ''}">${item.badge}</span>` : ''}
          </a>
        `).join('')}
      </div>
      <div class="sidebar-footer">
        <div class="sidebar-user" onclick="App.logout()">
          <div class="avatar">${u.name.charAt(0)}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${u.name}</div>
            <div class="sidebar-user-role">${u.role} · ${u.badge}</div>
          </div>
          <span title="${this.t('logout')}">↩️</span>
        </div>
      </div>
    `;
  },

  initLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setLang(btn.dataset.lang));
    });
  }
};

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
