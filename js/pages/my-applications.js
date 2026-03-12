// ===== My Applications Page =====
function renderMyApplications() {
  Components.renderHeader();
  Components.renderSeekerNav('applications');

  const content = document.getElementById('app-content');

  const applications = [
    { id: 1, jobTitle: 'Receptionist', company: 'Landmark Mekong Hotel', icon: '🏨', status: 'reviewing', date: '2h ago' },
    { id: 2, jobTitle: 'Chef', company: 'Kualao Restaurant', icon: '🍽️', status: 'interview', date: '1d ago', interviewDate: 'Mar 16, 14:00' },
    { id: 3, jobTitle: 'Sales Staff', company: 'Vientiane Center Mall', icon: '🛒', status: 'applied', date: '3d ago' },
  ];

  const statusLabels = {
    applied: { label: i18n.currentLang === 'ko' ? '지원완료' : 'Applied', class: 'status-applied', icon: '📨' },
    reviewing: { label: i18n.currentLang === 'ko' ? '검토중' : 'Reviewing', class: 'status-reviewing', icon: '👀' },
    interview: { label: i18n.currentLang === 'ko' ? '면접예정' : 'Interview', class: 'status-interview', icon: '📅' },
    accepted: { label: i18n.currentLang === 'ko' ? '합격' : 'Accepted', class: 'status-accepted', icon: '🎉' },
    rejected: { label: i18n.currentLang === 'ko' ? '불합격' : 'Rejected', class: 'status-rejected', icon: '😢' },
  };

  content.innerHTML = `
    <div class="section">
      <h2 style="font-size:20px;font-weight:800;">${i18n.t('nav_applications')}</h2>
    </div>

    ${applications.length > 0 ? applications.map(app => {
      const status = statusLabels[app.status];
      return `
        <div class="app-status-card" id="app-${app.id}">
          <div class="avatar" style="font-size:24px;">${app.icon}</div>
          <div style="flex:1;">
            <div style="font-weight:700;font-size:15px;">${app.jobTitle}</div>
            <div class="text-sm text-gray">🏢 ${app.company}</div>
            <div style="margin-top:6px;display:flex;align-items:center;gap:8px;">
              <span class="app-status-badge ${status.class}">${status.icon} ${status.label}</span>
              <span class="text-xs text-gray">${app.date}</span>
            </div>
            ${app.status === 'interview' ? `
              <div style="margin-top:8px;background:var(--primary-bg);padding:10px;border-radius:var(--radius-sm);">
                <div style="font-size:13px;color:var(--primary);font-weight:600;">
                  📅 ${i18n.currentLang === 'ko' ? '면접 일시' : 'Interview'}: ${app.interviewDate}
                </div>
                <div style="display:flex;gap:8px;margin-top:8px;">
                  <button class="btn btn-sm btn-primary" onclick="acceptInterview(${app.id})" id="accept-interview-${app.id}">
                    ${i18n.t('interview_accept')}
                  </button>
                  <button class="btn btn-sm btn-outline" onclick="declineInterview(${app.id})" id="decline-interview-${app.id}">
                    ${i18n.t('interview_decline')}
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('') : `
      <div class="empty-state">
        <div class="empty-icon">📭</div>
        <div class="empty-title">${i18n.currentLang === 'ko' ? '지원 내역이 없습니다' : 'No applications yet'}</div>
        <div class="empty-desc">${i18n.currentLang === 'ko' ? '공고를 찾아 지원해보세요!' : 'Find a job and apply!'}</div>
        <button class="btn btn-primary mt-lg" onclick="Router.navigate('seeker-home')" id="go-find-jobs">
          🔍 ${i18n.currentLang === 'ko' ? '공고 찾기' : 'Find Jobs'}
        </button>
      </div>
    `}
  `;
}

function acceptInterview(appId) {
  Components.showToast(i18n.t('interview_confirmed') + ' ✅');
  const card = document.getElementById(`app-${appId}`);
  const interviewBtns = card.querySelector('.btn-primary, .btn-outline');
  if (interviewBtns) {
    const container = interviewBtns.parentElement;
    container.innerHTML = `<div style="font-weight:600;color:var(--success);">✅ ${i18n.t('interview_confirmed')}</div>`;
  }
}

function declineInterview(appId) {
  Components.showToast(i18n.t('interview_decline') + ' ❌');
}

// ===== Profile Page =====
function renderProfilePage() {
  Components.renderHeader();
  Components.renderSeekerNav('profile');

  const content = document.getElementById('app-content');

  content.innerHTML = `
    <div class="section text-center" style="padding-top:32px;">
      <div class="avatar avatar-lg" style="margin:0 auto 12px;font-size:36px;">👤</div>
      <h2 style="font-size:20px;font-weight:800;">ທ່ານ User</h2>
      <div class="text-sm text-gray">📍 ນະຄອນຫຼວງວຽງຈັນ</div>
      <div style="margin-top:8px;">${Components.orangeScoreDisplay(4)}</div>
    </div>

    <div class="divider"></div>

    <div class="section">
      <button class="btn btn-primary mb-md" onclick="Router.navigate('resume-builder')" id="profile-create-resume">
        ${Store.state.hasResume ? i18n.t('edit_resume') : i18n.t('create_resume')}
      </button>
      
      ${Store.state.hasResume ? `
        <button class="btn btn-secondary mb-md" onclick="previewMyResume()" id="profile-preview-resume">
          ${i18n.t('preview_resume')}
        </button>
      ` : ''}
    </div>

    <div class="divider"></div>

    <div class="section">
      ${[
        { icon: '🌐', label: i18n.currentLang === 'ko' ? '언어 설정' : 'Language', action: '' },
        { icon: '🔔', label: i18n.currentLang === 'ko' ? '알림 설정' : 'Notifications', action: '' },
        { icon: '🔒', label: i18n.currentLang === 'ko' ? '개인정보' : 'Privacy', action: '' },
        { icon: '❓', label: i18n.currentLang === 'ko' ? '도움말' : 'Help', action: '' },
      ].map(item => `
        <div style="display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid var(--gray-50);cursor:pointer;">
          <span style="font-size:20px;">${item.icon}</span>
          <span style="font-size:15px;font-weight:500;flex:1;">${item.label}</span>
          <span style="color:var(--gray-400);">→</span>
        </div>
      `).join('')}
    </div>

    <div class="section">
      <button class="btn btn-danger" onclick="Store.logout();Router.navigate('login');Components.showToast('Logged out')" id="profile-logout">
        🚪 ${i18n.currentLang === 'ko' ? '로그아웃' : 'Logout'}
      </button>
    </div>
  `;
}

// ===== Notifications Page =====
function renderNotifications() {
  Components.renderHeader();
  if (Store.state.mode === 'seeker') Components.renderSeekerNav('notifications');
  else Components.renderEmployerNav('home');

  const content = document.getElementById('app-content');

  content.innerHTML = `
    <div style="padding:16px;display:flex;align-items:center;gap:12px;">
      <button onclick="Router.back()" style="background:none;border:none;font-size:20px;cursor:pointer;" id="notif-back">←</button>
      <h2 style="font-size:18px;font-weight:700;">🔔 ${i18n.t('nav_notifications')}</h2>
    </div>

    ${Store.mockNotifications.map(notif => `
      <div class="notif-item ${notif.unread ? 'unread' : ''}" id="notif-${notif.id}">
        <div class="notif-icon-circle notif-icon-orange">${notif.icon}</div>
        <div style="flex:1;">
          <div class="notif-text">
            <strong>${i18n.t(notif.title)}</strong><br/>
            ${notif.body}
          </div>
          <div class="notif-time">${notif.time}</div>
        </div>
      </div>
    `).join('')}

    ${Store.mockNotifications.length === 0 ? `
      <div class="empty-state">
        <div class="empty-icon">🔕</div>
        <div class="empty-title">${i18n.currentLang === 'ko' ? '알림이 없습니다' : 'No notifications'}</div>
      </div>
    ` : ''}
  `;
}
