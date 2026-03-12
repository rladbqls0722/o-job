// ===== O-Job Shared Components =====
const Components = {

  // Header with language switcher
  renderHeader() {
    const header = document.getElementById('app-header');
    const langs = [
      { code: 'lo', flag: '🇱🇦', label: 'LAO' },
      { code: 'en', flag: '🇬🇧', label: 'ENG' },
      { code: 'ko', flag: '🇰🇷', label: 'KOR' },
      { code: 'zh', flag: '🇨🇳', label: 'CHN' },
    ];

    const notifBtn = Store.state.isLoggedIn ? `
      <button class="notif-bell" onclick="Router.navigate('notifications')" id="notif-btn">
        🔔
        ${Store.state.unreadCount > 0 ? `<span class="notif-count">${Store.state.unreadCount}</span>` : ''}
      </button>
    ` : '';

    header.innerHTML = `
      <div class="header-logo">
        <div class="header-logo-icon">OJ</div>
        <span class="header-logo-text">O-Job</span>
      </div>
      <div class="header-actions">
        ${notifBtn}
        <div class="lang-switcher">
          ${langs.map(l => `
            <button class="lang-btn ${i18n.currentLang === l.code ? 'active' : ''}" 
                    onclick="i18n.setLang('${l.code}')" id="lang-${l.code}">
              <span class="lang-flag">${l.flag}</span>
              <span>${l.label}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  // Bottom Navigation for Job Seeker
  renderSeekerNav(active = 'home') {
    const nav = document.getElementById('app-nav');
    nav.classList.remove('hidden');
    nav.innerHTML = `
      <button class="nav-item ${active === 'home' ? 'active' : ''}" onclick="Router.navigate('seeker-home')" id="nav-seeker-home">
        <span class="nav-icon">🏠</span>
        <span>${i18n.t('nav_home')}</span>
      </button>
      <button class="nav-item ${active === 'search' ? 'active' : ''}" onclick="Router.navigate('seeker-search')" id="nav-seeker-search">
        <span class="nav-icon">🔍</span>
        <span>${i18n.t('nav_search')}</span>
      </button>
      <button class="nav-item ${active === 'applications' ? 'active' : ''}" onclick="Router.navigate('my-applications')" id="nav-seeker-apps">
        <span class="nav-icon">📄</span>
        <span>${i18n.t('nav_applications')}</span>
      </button>
      <button class="nav-item ${active === 'profile' ? 'active' : ''}" onclick="Router.navigate('profile')" id="nav-seeker-profile">
        <span class="nav-icon">👤</span>
        <span>${i18n.t('nav_profile')}</span>
      </button>
    `;
  },

  // Bottom Navigation for Employer
  renderEmployerNav(active = 'home') {
    const nav = document.getElementById('app-nav');
    nav.classList.remove('hidden');
    nav.innerHTML = `
      <button class="nav-item ${active === 'home' ? 'active' : ''}" onclick="Router.navigate('employer-home')" id="nav-emp-home">
        <span class="nav-icon">🏠</span>
        <span>${i18n.t('nav_home')}</span>
      </button>
      <button class="nav-item ${active === 'posts' ? 'active' : ''}" onclick="Router.navigate('employer-posts')" id="nav-emp-posts">
        <span class="nav-icon">📋</span>
        <span>${i18n.t('nav_posts')}</span>
      </button>
      <button class="nav-item ${active === 'applicants' ? 'active' : ''}" onclick="Router.navigate('applicant-list')" id="nav-emp-applicants">
        <span class="nav-icon">👥</span>
        <span>${i18n.t('nav_applicants')}</span>
        ${Store.mockApplicants.filter(a => a.status === 'unread').length > 0 ? 
          `<span class="nav-badge">${Store.mockApplicants.filter(a => a.status === 'unread').length}</span>` : ''}
      </button>
      <button class="nav-item ${active === 'talent' ? 'active' : ''}" onclick="Router.navigate('talent-search')" id="nav-emp-talent">
        <span class="nav-icon">🔍</span>
        <span>${i18n.t('nav_talent')}</span>
      </button>
    `;
  },

  hideNav() {
    document.getElementById('app-nav').classList.add('hidden');
  },

  // Render a job card
  jobCard(job) {
    const title = Store.getJobTitle(job);
    let classes = 'job-card';
    if (job.premium) classes += ' card-premium';
    if (job.urgent) classes += ' card-urgent';

    return `
      <div class="${classes}" onclick="Router.navigate('job-detail', {jobId: ${job.id}})" id="job-card-${job.id}">
        <div class="job-card-header">
          <div class="job-card-logo">${job.icon}</div>
          <div class="job-card-info">
            <div class="flex items-center gap-sm">
              <div class="job-card-title">${title}</div>
              ${job.premium ? '<span class="badge badge-premium">Premium</span>' : ''}
              ${job.urgent ? '<span class="badge badge-urgent">🔥 Urgent</span>' : ''}
            </div>
            <div class="job-card-company">${job.company}</div>
            <div class="job-card-tags">
              <span class="job-tag">📍 ${job.location}</span>
              <span class="job-tag">⏰ ${job.hours}</span>
            </div>
          </div>
        </div>
        <div class="job-card-footer">
          <span class="job-salary">💰 ${job.salary}</span>
          <span class="job-time">${job.posted}</span>
        </div>
      </div>
    `;
  },

  // Applicant card
  applicantCard(applicant) {
    const statusColors = {
      unread: 'unread',
      reviewed: '',
      interview: '',
      accepted: '',
    };

    return `
      <div class="applicant-card ${applicant.status === 'unread' ? 'unread' : ''}" 
           onclick="Router.navigate('applicant-detail', {applicantId: ${applicant.id}})" id="applicant-card-${applicant.id}">
        <div class="avatar">${applicant.avatar}</div>
        <div class="applicant-info">
          <div class="applicant-name">
            ${applicant.name}
            ${applicant.hasWhatsapp ? '<span style="font-size:14px">💬</span>' : ''}
            <span class="orange-score">🧡 ${applicant.orangeScore}/5</span>
          </div>
          <div class="applicant-summary">
            <span>🎓 ${i18n.t(applicant.education)}</span>
            <span>💼 ${applicant.experience}${i18n.currentLang === 'ko' ? '년' : i18n.currentLang === 'zh' ? '年' : i18n.currentLang === 'lo' ? ' ປີ' : ' yrs'}</span>
            ${applicant.skills.slice(0,2).map(s => `<span>${i18n.t(s)}</span>`).join('')}
          </div>
        </div>
        <div class="applicant-actions">
          <span class="text-xs text-gray">${applicant.appliedDate}</span>
        </div>
      </div>
    `;
  },

  // Show modal
  showModal(content) {
    const overlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `<div class="modal-handle"></div>${content}`;
    overlay.classList.remove('hidden');
    overlay.onclick = (e) => {
      if (e.target === overlay) this.hideModal();
    };
  },

  hideModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
  },

  // Show toast
  showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
  },

  // Mode switch banner
  modeSwitchBanner() {
    if (!Store.state.mode || Store.state.mode === 'admin') return '';
    return `
      <button class="mode-switch-banner" onclick="Components.switchMode()" id="mode-switch-btn">
        ${i18n.t('mode_switch')} → ${Store.state.mode === 'seeker' ? i18n.t('mode_employer') : i18n.t('mode_seeker')}
      </button>
    `;
  },

  switchMode() {
    const newMode = Store.state.mode === 'seeker' ? 'employer' : 'seeker';
    Store.setMode(newMode);
    Router.navigate(newMode === 'seeker' ? 'seeker-home' : 'employer-home');
  },

  // Orange Score display
  orangeScoreDisplay(score) {
    const hearts = '🧡'.repeat(score) + '🤍'.repeat(5 - score);
    return `<span class="orange-score">${hearts} ${score}/5</span>`;
  },

  // Filter modal for seekers
  showFilterModal() {
    const locations = ['ນະຄອນຫຼວງວຽງຈັນ', 'ຫຼວງພະບາງ', 'ໄກສອນ', 'ປາກເຊ', 'ວັງວຽງ'];
    const industries = ['ind_hotel', 'ind_restaurant', 'ind_construction', 'ind_factory', 'ind_retail', 'ind_office', 'ind_education', 'ind_healthcare', 'ind_it', 'ind_agriculture', 'ind_transport', 'ind_other'];
    const educations = ['edu_none', 'edu_primary', 'edu_secondary', 'edu_high', 'edu_vocational', 'edu_bachelor', 'edu_master'];

    this.showModal(`
      <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">🔍 ${i18n.t('filter')}</h3>
      
      <div class="filter-section">
        <div class="filter-title">${i18n.t('filter_location')}</div>
        <div class="chips-group">
          ${locations.map(loc => `<button class="chip" onclick="this.classList.toggle('selected')">${loc}</button>`).join('')}
        </div>
      </div>

      <div class="filter-section">
        <div class="filter-title">${i18n.t('filter_industry')}</div>
        <div class="chips-group">
          ${industries.map(ind => `<button class="chip" onclick="this.classList.toggle('selected')">${i18n.t(ind)}</button>`).join('')}
        </div>
      </div>

      <div class="filter-section">
        <div class="filter-title">${i18n.t('filter_salary')}</div>
        <input type="range" class="range-input" min="0" max="15000000" step="500000" value="5000000"
               oninput="document.getElementById('salary-val').textContent = Number(this.value).toLocaleString() + ' KIP'">
        <div class="text-center text-sm mt-sm" id="salary-val">5,000,000 KIP</div>
      </div>

      <div class="filter-section">
        <div class="filter-title">${i18n.t('filter_education')}</div>
        <div class="chips-group">
          ${educations.map(edu => `<button class="chip" onclick="this.classList.toggle('selected')">${i18n.t(edu)}</button>`).join('')}
        </div>
      </div>

      <div class="flex gap-sm mt-lg">
        <button class="btn btn-secondary" onclick="Components.hideModal()" id="filter-reset-btn">${i18n.t('filter_reset')}</button>
        <button class="btn btn-primary" onclick="Components.hideModal(); Components.showToast('✅ ${i18n.t('filter_apply')}')" id="filter-apply-btn">${i18n.t('filter_apply')}</button>
      </div>
    `);
  },
};
