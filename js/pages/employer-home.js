// ===== Employer Home Page =====
function renderEmployerHome() {
  Components.renderHeader();
  Components.renderEmployerNav('home');

  const content = document.getElementById('app-content');
  const modeBanner = Components.modeSwitchBanner();

  const unreadCount = Store.mockApplicants.filter(a => a.status === 'unread').length;

  content.innerHTML = `
    ${modeBanner}
    
    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card" onclick="Router.navigate('applicant-list')" style="cursor:pointer;" id="stat-unread">
        <div class="stat-number" style="color:var(--danger);">${unreadCount}</div>
        <div class="stat-label">⚡ ${i18n.t('unread_applicants')}</div>
      </div>
      <div class="stat-card" id="stat-interviews">
        <div class="stat-number">${Store.mockInterviews.length}</div>
        <div class="stat-label">📅 ${i18n.t('interviews_today')}</div>
      </div>
      <div class="stat-card" id="stat-posts">
        <div class="stat-number">3</div>
        <div class="stat-label">📋 ${i18n.t('active_posts')}</div>
      </div>
      <div class="stat-card" id="stat-total-applicants">
        <div class="stat-number">${Store.mockApplicants.length}</div>
        <div class="stat-label">👥 ${i18n.t('total_applicants')}</div>
      </div>
    </div>

    <!-- Create Post Button -->
    <div class="section">
      <button class="btn btn-primary" onclick="Router.navigate('job-post-builder')" id="create-post-btn">
        ${i18n.t('create_post')}
      </button>
    </div>

    <div class="divider"></div>

    <!-- Upcoming Interviews -->
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">📅</span>
        ${i18n.currentLang === 'ko' ? '예정된 면접' : i18n.currentLang === 'zh' ? '即将面试' : 'Upcoming Interviews'}
      </div>
    </div>
    
    ${Store.mockInterviews.map(interview => `
      <div class="interview-item" id="interview-${interview.id}">
        <div class="interview-date">
          <div class="interview-day">${interview.day}</div>
          <div class="interview-month">${interview.month}</div>
        </div>
        <div class="interview-info">
          <div class="interview-name">${interview.applicantName}</div>
          <div class="interview-time">⏰ ${interview.time} · ${interview.position}</div>
          <span class="interview-status ${interview.status === 'confirmed' ? 'interview-confirmed' : 'interview-pending'}">
            ${interview.status === 'confirmed' ? i18n.t('interview_confirmed') : i18n.t('interview_pending')}
          </span>
        </div>
      </div>
    `).join('')}

    <div class="divider"></div>

    <!-- Recent Applicants -->
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">👥</span>
        ${i18n.currentLang === 'ko' ? '최근 지원자' : i18n.currentLang === 'zh' ? '最近应聘者' : 'Recent Applicants'}
      </div>
    </div>
    ${Store.mockApplicants.slice(0, 3).map(a => Components.applicantCard(a)).join('')}
    
    <div class="section">
      <button class="btn btn-secondary" onclick="Router.navigate('applicant-list')" id="view-all-applicants">
        ${i18n.t('view_all')} →
      </button>
    </div>

    <div class="divider"></div>

    <!-- Membership promotion -->
    <div class="section">
      <div onclick="Router.navigate('membership')" style="cursor:pointer;background:linear-gradient(135deg,#FF6B00,#FFB347);border-radius:var(--radius-lg);padding:20px;color:white;" id="membership-promo">
        <div style="font-size:20px;font-weight:800;">👑 ${i18n.t('membership_title')}</div>
        <div style="font-size:13px;opacity:0.9;margin-top:4px;">
          ${i18n.currentLang === 'ko' ? '프리미엄 기능을 잠금해제하세요' : 'Unlock premium features'}
        </div>
        <div style="margin-top:12px;display:flex;gap:6px;">
          <span class="badge badge-silver">Silver</span>
          <span class="badge badge-gold">Gold</span>
          <span class="badge badge-diamond">Diamond</span>
        </div>
      </div>
    </div>
  `;
}

function renderEmployerPosts() {
  Components.renderHeader();
  Components.renderEmployerNav('posts');
  
  const content = document.getElementById('app-content');
  content.innerHTML = `
    <div class="section">
      <div class="section-title">${i18n.t('my_posts')}</div>
      <button class="btn btn-primary mb-lg" onclick="Router.navigate('job-post-builder')" id="create-new-post">
        ${i18n.t('create_post')}
      </button>
    </div>

    ${Store.mockJobs.slice(0, 3).map(job => `
      <div class="job-card" style="margin:0 16px 12px;" id="my-post-${job.id}">
        <div class="job-card-header">
          <div class="job-card-logo">${job.icon}</div>
          <div class="job-card-info">
            <div class="job-card-title">${Store.getJobTitle(job)}</div>
            <div class="job-card-company">${job.company}</div>
            <div class="job-card-tags">
              <span class="job-tag">👥 ${job.applicants} ${i18n.currentLang === 'ko' ? '명 지원' : 'applied'}</span>
              <span class="job-tag">${job.premium ? '⭐ Premium' : '📋 Standard'}</span>
            </div>
          </div>
        </div>
        <div class="job-card-footer">
          <span class="text-sm text-gray">📅 ${job.posted}</span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" onclick="Components.showToast('✏️ Edit')">✏️</button>
            <button class="btn btn-sm btn-outline" onclick="Components.showToast('⏸️ Paused')">⏸️</button>
          </div>
        </div>
      </div>
    `).join('')}
  `;
}
