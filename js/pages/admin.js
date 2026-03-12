// ===== Admin Dashboard =====
function renderAdminDashboard() {
  Components.renderHeader();
  Components.hideNav();

  const content = document.getElementById('app-content');
  
  const pendingCompanies = [
    { id: 1, name: 'Lao Star Hotel', type: '🏨 Hotel', license: '✅', photo: '✅', status: 'pending' },
    { id: 2, name: 'Mekong Construction', type: '🏗️ Construction', license: '✅', photo: '⏳', status: 'pending' },
    { id: 3, name: 'VTE Coffee Shop', type: '☕ F&B', license: '✅', photo: '✅', status: 'pending' },
  ];

  content.innerHTML = `
    <div class="section">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h2 style="font-size:22px;font-weight:800;">${i18n.t('admin_title')}</h2>
        <button class="btn btn-sm btn-danger" onclick="Store.logout();Router.navigate('login');Components.showToast('Logged out')" id="admin-logout">
          🚪 Logout
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-number">156</div>
        <div class="stat-label">👥 ${i18n.currentLang === 'ko' ? '전체 사용자' : 'Total Users'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">42</div>
        <div class="stat-label">🏢 ${i18n.currentLang === 'ko' ? '기업 수' : 'Companies'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${Store.mockJobs.length}</div>
        <div class="stat-label">📋 ${i18n.currentLang === 'ko' ? '활성 공고' : 'Active Posts'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-number" style="color:var(--warning);">3</div>
        <div class="stat-label">⏳ ${i18n.t('admin_pending')}</div>
      </div>
    </div>

    <div class="divider"></div>

    <!-- Pending Approvals -->
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">⏳</span>
        ${i18n.t('admin_pending')}
      </div>
    </div>

    ${pendingCompanies.map(company => `
      <div class="admin-company-card" id="admin-company-${company.id}">
        <div class="avatar" style="background:var(--primary-bg);font-size:24px;">${company.type.split(' ')[0]}</div>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:15px;">${company.name}</div>
          <div class="text-sm text-gray">${company.type}</div>
          <div style="display:flex;gap:12px;margin-top:8px;font-size:12px;">
            <span>${i18n.currentLang === 'ko' ? '사업자등록증' : 'License'}: ${company.license}</span>
            <span>${i18n.currentLang === 'ko' ? '사진' : 'Photo'}: ${company.photo}</span>
          </div>
          <div class="admin-actions">
            <button class="btn btn-sm btn-primary" onclick="approveCompany(${company.id})" id="approve-${company.id}">
              ${i18n.t('admin_approve')}
            </button>
            <button class="btn btn-sm btn-danger" onclick="rejectCompany(${company.id})" id="reject-${company.id}">
              ${i18n.t('admin_reject')}
            </button>
          </div>
        </div>
      </div>
    `).join('')}

    <div class="divider"></div>

    <!-- Active Companies -->
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">✅</span>
        ${i18n.currentLang === 'ko' ? '승인된 기업' : 'Approved Companies'}
      </div>
      ${['Landmark Mekong Hotel', 'Kualao Restaurant', 'Lao-Korea Business'].map((name, i) => `
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--gray-50);">
          <span class="status-dot status-active"></span>
          <span style="font-size:14px;font-weight:500;">${name}</span>
          <span class="text-xs text-gray" style="margin-left:auto;">Active</span>
        </div>
      `).join('')}
    </div>
  `;
}

function approveCompany(id) {
  const card = document.getElementById(`admin-company-${id}`);
  if (card) {
    card.style.background = '#E8F5E9';
    card.style.borderColor = 'var(--success)';
    card.innerHTML = `
      <div class="text-center" style="padding:16px;width:100%;">
        <span style="font-size:24px;">✅</span>
        <span style="font-weight:600;color:var(--success);margin-left:8px;">${i18n.t('verify_approved')}</span>
      </div>
    `;
  }
  Components.showToast('✅ ' + (i18n.currentLang === 'ko' ? '승인 완료' : 'Approved'));
}

function rejectCompany(id) {
  const card = document.getElementById(`admin-company-${id}`);
  if (card) {
    card.style.background = '#FFEBEE';
    card.style.borderColor = 'var(--danger)';
    card.innerHTML = `
      <div class="text-center" style="padding:16px;width:100%;">
        <span style="font-size:24px;">❌</span>
        <span style="font-weight:600;color:var(--danger);margin-left:8px;">${i18n.currentLang === 'ko' ? '거절됨' : 'Rejected'}</span>
      </div>
    `;
  }
  Components.showToast('❌ ' + (i18n.currentLang === 'ko' ? '거절' : 'Rejected'));
}
