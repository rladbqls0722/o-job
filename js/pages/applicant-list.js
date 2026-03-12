// ===== Applicant List Page =====
function renderApplicantList() {
  Components.renderHeader();
  Components.renderEmployerNav('applicants');

  const content = document.getElementById('app-content');
  
  const tabs = [
    { key: 'unread', label: i18n.t('tab_unread'), count: Store.mockApplicants.filter(a => a.status === 'unread').length },
    { key: 'reviewed', label: i18n.t('tab_reviewed'), count: Store.mockApplicants.filter(a => a.status === 'reviewed').length },
    { key: 'interview', label: i18n.t('tab_interview'), count: Store.mockApplicants.filter(a => a.status === 'interview').length },
    { key: 'accepted', label: i18n.t('tab_accepted'), count: 0 },
  ];

  if (!window.applicantTab) window.applicantTab = 'unread';

  const filteredApplicants = Store.mockApplicants.filter(a => a.status === window.applicantTab);

  content.innerHTML = `
    <div class="section">
      <h2 style="font-size:20px;font-weight:800;">${i18n.t('nav_applicants')}</h2>
    </div>

    <div class="tab-bar">
      ${tabs.map(tab => `
        <button class="tab-item ${window.applicantTab === tab.key ? 'active' : ''}"
                onclick="window.applicantTab='${tab.key}';renderApplicantList()" id="tab-${tab.key}">
          ${tab.label.split(' ').pop()}
          ${tab.count > 0 ? `<span class="tab-badge">${tab.count}</span>` : ''}
        </button>
      `).join('')}
    </div>

    <div style="margin-top:8px;">
      ${filteredApplicants.length > 0 ? filteredApplicants.map(a => `
        <div class="applicant-card ${a.status === 'unread' ? 'unread' : ''}" id="applicant-row-${a.id}">
          <div class="avatar">${a.avatar}</div>
          <div class="applicant-info" style="flex:1;">
            <div class="applicant-name">
              ${a.name}
              ${a.hasWhatsapp ? '<span style="font-size:14px" title="WhatsApp">💬</span>' : ''}
            </div>
            <div style="margin-top:2px;">
              ${Components.orangeScoreDisplay(a.orangeScore)}
            </div>
            <div class="applicant-summary">
              <span>🎓 ${i18n.t(a.education)}</span>
              <span>💼 ${a.experience} ${i18n.currentLang === 'ko' ? '년' : 'yrs'}</span>
            </div>
            <div class="chips-group" style="margin-top:6px;">
              ${a.skills.map(s => `<span style="font-size:11px;padding:2px 8px;background:var(--gray-50);border-radius:12px;">${i18n.t(s)}</span>`).join('')}
            </div>
            
            <!-- Employer memo -->
            <div class="memo-pad" style="margin-top:8px;">
              <div class="memo-pad-label">🔒 ${i18n.t('employer_memo')}</div>
              <textarea placeholder="${i18n.currentLang === 'ko' ? '메모 입력...' : 'Add note...'}" id="memo-${a.id}">${a.memo}</textarea>
            </div>

            <!-- Action buttons -->
            <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
              ${a.status === 'unread' ? `
                <button class="btn btn-sm btn-primary" onclick="markReviewed(${a.id})" id="review-${a.id}">
                  👀 ${i18n.t('tab_reviewed').split(' ').pop()}
                </button>
              ` : ''}
              <button class="btn btn-sm btn-outline" onclick="scheduleInterview(${a.id})" id="schedule-${a.id}">
                ${i18n.t('schedule_interview')}
              </button>
              ${a.hasWhatsapp ? `
                <button class="btn btn-sm btn-whatsapp" onclick="Components.showToast('💬 Opening WhatsApp...')" id="wa-${a.id}">
                  ${i18n.t('chat_whatsapp')}
                </button>
              ` : ''}
            </div>
          </div>
          <div style="text-align:right;">
            <div class="text-xs text-gray">${a.appliedDate}</div>
          </div>
        </div>
      `).join('') : `
        <div class="empty-state">
          <div class="empty-icon">📭</div>
          <div class="empty-title">${i18n.currentLang === 'ko' ? '지원자가 없습니다' : 'No applicants'}</div>
        </div>
      `}
    </div>
  `;
}

function markReviewed(id) {
  const applicant = Store.mockApplicants.find(a => a.id === id);
  if (applicant) applicant.status = 'reviewed';
  renderApplicantList();
  Components.showToast('👀 Reviewed');
}

function scheduleInterview(id) {
  const applicant = Store.mockApplicants.find(a => a.id === id);
  
  Components.showModal(`
    <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">📅 ${i18n.t('schedule_interview')}</h3>
    <p class="text-sm text-gray mb-md">${applicant.name}</p>
    
    <div class="form-group">
      <label class="form-label">${i18n.currentLang === 'ko' ? '날짜' : 'Date'}</label>
      <input type="date" class="form-input" id="interview-date">
    </div>
    <div class="form-group">
      <label class="form-label">${i18n.currentLang === 'ko' ? '시간' : 'Time'}</label>
      <input type="time" class="form-input" value="10:00" id="interview-time">
    </div>
    
    <div style="background:var(--primary-bg);padding:12px;border-radius:var(--radius-sm);margin:16px 0;">
      <div class="text-sm" style="color:var(--primary);">
        ℹ️ ${i18n.currentLang === 'ko' ? '구직자에게 승인 알림이 전송됩니다' : 'Applicant will receive a confirmation request'}
      </div>
    </div>

    <div class="flex gap-sm">
      <button class="btn btn-secondary" onclick="Components.hideModal()">${i18n.t('cancel')}</button>
      <button class="btn btn-primary" onclick="confirmInterview(${id})" id="confirm-interview-btn">${i18n.t('confirm')}</button>
    </div>
  `);
}

function confirmInterview(id) {
  const applicant = Store.mockApplicants.find(a => a.id === id);
  if (applicant) applicant.status = 'interview';
  Components.hideModal();
  Components.showToast('📅 ' + (i18n.currentLang === 'ko' ? '면접이 예약되었습니다!' : 'Interview scheduled!'));
  renderApplicantList();
}
