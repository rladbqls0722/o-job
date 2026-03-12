// ===== O-Job App Main =====
const app = {
  init() {
    Router.init();
    this.render();
  },

  render() {
    const route = Router.currentRoute;
    
    // Route to page renderer
    const routes = {
      'login': renderLoginPage,
      'mode-select': () => this.renderModeSelect(),
      'verification': renderVerificationPage,
      'seeker-home': renderJobSeekerHome,
      'seeker-search': renderSeekerSearch,
      'resume-builder': renderResumeBuilder,
      'job-detail': renderJobDetail,
      'my-applications': renderMyApplications,
      'profile': renderProfilePage,
      'notifications': renderNotifications,
      'employer-home': renderEmployerHome,
      'employer-posts': renderEmployerPosts,
      'job-post-builder': renderJobPostBuilder,
      'applicant-list': renderApplicantList,
      'talent-search': renderTalentSearch,
      'membership': renderMembershipPage,
      'admin': renderAdminDashboard,
    };

    const renderer = routes[route];
    if (renderer) {
      renderer();
    } else {
      renderLoginPage();
    }
  },

  refresh() {
    this.render();
  },

  renderModeSelect() {
    Components.renderHeader();
    Components.hideNav();
    
    const content = document.getElementById('app-content');
    content.innerHTML = `
      <div class="mode-selector">
        <h2 style="font-size:22px;font-weight:800;">${i18n.t('mode_select')}</h2>
        <div class="mode-cards">
          <div class="mode-card" onclick="Store.setMode('seeker');Router.navigate('seeker-home')" id="select-seeker-mode">
            <span class="mode-card-icon">🔍</span>
            <div>
              <div class="mode-card-title">${i18n.t('mode_seeker')}</div>
              <div class="mode-card-desc">${i18n.t('mode_seeker_desc')}</div>
            </div>
          </div>
          <div class="mode-card" onclick="Store.setMode('employer');Router.navigate('employer-home')" id="select-employer-mode">
            <span class="mode-card-icon">🏢</span>
            <div>
              <div class="mode-card-title">${i18n.t('mode_employer')}</div>
              <div class="mode-card-desc">${i18n.t('mode_employer_desc')}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

// Initialize on DOM ready
window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());
