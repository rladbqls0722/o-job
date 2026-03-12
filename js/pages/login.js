// ===== Login Page =====
function renderLoginPage() {
  Components.hideNav();
  document.getElementById('app-header').innerHTML = '';
  
  const content = document.getElementById('app-content');
  content.innerHTML = `
    <div class="login-page">
      <div class="login-logo">
        <span class="login-logo-text">OJ</span>
      </div>
      <h1 class="login-title">${i18n.t('login_title')}</h1>
      <p class="login-subtitle">${i18n.t('login_subtitle')}</p>
      
      <div class="lang-switcher" style="margin-bottom:32px;">
        <button class="lang-btn ${i18n.currentLang === 'lo' ? 'active' : ''}" onclick="i18n.setLang('lo')" id="login-lang-lo">🇱🇦 LAO</button>
        <button class="lang-btn ${i18n.currentLang === 'en' ? 'active' : ''}" onclick="i18n.setLang('en')" id="login-lang-en">🇬🇧 ENG</button>
        <button class="lang-btn ${i18n.currentLang === 'ko' ? 'active' : ''}" onclick="i18n.setLang('ko')" id="login-lang-ko">🇰🇷 KOR</button>
        <button class="lang-btn ${i18n.currentLang === 'zh' ? 'active' : ''}" onclick="i18n.setLang('zh')" id="login-lang-zh">🇨🇳 CHN</button>
      </div>

      <div class="login-buttons">
        <button class="btn btn-facebook" onclick="handleFacebookLogin()" id="login-fb-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          ${i18n.t('login_facebook')}
        </button>
        
        <div class="login-divider">or</div>
        
        <button class="btn btn-secondary" onclick="handleGuestBrowse()" id="login-guest-btn">
          👀 ${i18n.t('login_guest')}
        </button>
      </div>
      
      <p style="margin-top:32px;font-size:11px;color:var(--gray-400);">
        🔒 Admin? <a href="#" onclick="handleAdminLogin()" style="color:var(--primary);" id="admin-login-link">Login here</a>
      </p>
    </div>
  `;
}

function handleFacebookLogin() {
  // Simulate Facebook login
  Components.showModal(`
    <div class="text-center p-lg">
      <div style="font-size:48px;margin-bottom:16px;">📱</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">Facebook Login</h3>
      <p class="text-sm text-gray mb-lg">Select your role to continue</p>
      
      <div class="mode-cards">
        <div class="mode-card" onclick="completeFacebookLogin('seeker')" id="mode-card-seeker">
          <span class="mode-card-icon">🔍</span>
          <div>
            <div class="mode-card-title">${i18n.t('mode_seeker')}</div>
            <div class="mode-card-desc">${i18n.t('mode_seeker_desc')}</div>
          </div>
        </div>
        <div class="mode-card" onclick="completeFacebookLogin('employer')" id="mode-card-employer">
          <span class="mode-card-icon">🏢</span>
          <div>
            <div class="mode-card-title">${i18n.t('mode_employer')}</div>
            <div class="mode-card-desc">${i18n.t('mode_employer_desc')}</div>
          </div>
        </div>
      </div>
    </div>
  `);
}

function completeFacebookLogin(mode) {
  Components.hideModal();
  Store.login(mode);
  
  if (mode === 'employer') {
    Router.navigate('verification');
  } else {
    Router.navigate('seeker-home');
  }
  Components.showToast('✅ Login successful!');
}

function handleGuestBrowse() {
  Store.login('seeker');
  Router.navigate('seeker-home');
}

function handleAdminLogin() {
  Store.login('admin');
  Router.navigate('admin');
  Components.showToast('🔧 Admin mode');
}
