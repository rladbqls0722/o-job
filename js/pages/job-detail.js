// ===== Job Detail Page =====
function renderJobDetail() {
  Components.renderHeader();
  Components.hideNav();

  const jobId = Router.params.jobId;
  const job = Store.mockJobs.find(j => j.id === jobId);
  if (!job) { Router.back(); return; }

  const title = Store.getJobTitle(job);
  const content = document.getElementById('app-content');

  content.innerHTML = `
    <!-- Hero -->
    <div class="job-detail-hero">
      <div class="job-detail-hero-overlay"></div>
      <button class="job-detail-back" onclick="Router.back()" id="job-detail-back">←</button>
      <div class="job-detail-company-logo">${job.icon}</div>
    </div>

    <div class="job-detail-content">
      <!-- Title & Company -->
      <div class="flex items-center gap-sm mb-sm">
        <h1 class="job-detail-title" style="flex:1;">${title}</h1>
        ${job.premium ? '<span class="badge badge-premium">⭐ Premium</span>' : ''}
        ${job.urgent ? '<span class="badge badge-urgent">🔥 Urgent</span>' : ''}
      </div>
      <div class="job-detail-company-name">
        🏢 ${job.company}
      </div>

      <!-- Meta Tags -->
      <div class="job-detail-meta">
        <span class="meta-tag"><span class="meta-tag-icon">📍</span> ${job.location}</span>
        <span class="meta-tag"><span class="meta-tag-icon">💰</span> ${job.salary}</span>
        <span class="meta-tag"><span class="meta-tag-icon">⏰</span> ${job.hours}</span>
        <span class="meta-tag"><span class="meta-tag-icon">🎓</span> ${i18n.t(job.education)}</span>
        <span class="meta-tag"><span class="meta-tag-icon">💼</span> ${job.experience}+ ${i18n.currentLang === 'ko' ? '년' : 'yrs'}</span>
      </div>

      <!-- Description -->
      <div class="job-detail-section">
        <h3 class="job-detail-section-title">📝 ${i18n.t('job_description')}</h3>
        <p style="font-size:14px;color:var(--gray-600);line-height:1.7;">
          ${job.description_en}
        </p>
      </div>

      <!-- Requirements -->
      <div class="job-detail-section">
        <h3 class="job-detail-section-title">✅ ${i18n.t('requirements')}</h3>
        <ul class="job-detail-list">
          ${(job.requirements_en || []).map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>

      <!-- Benefits -->
      <div class="job-detail-section">
        <h3 class="job-detail-section-title">🎁 ${i18n.t('benefits')}</h3>
        <ul class="job-detail-list">
          ${(job.benefits_en || []).map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>

      <!-- Skills Required -->
      <div class="job-detail-section">
        <h3 class="job-detail-section-title">🛠️ ${i18n.t('step_skills')}</h3>
        <div class="chips-group">
          ${job.tags.map(t => `<span class="chip selected">${i18n.t(t)}</span>`).join('')}
        </div>
      </div>

      <!-- Share Facebook -->
      <div class="job-detail-section">
        <button class="share-fb-btn" onclick="shareFacebook(${job.id})" id="share-fb-${job.id}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          ${i18n.t('share_facebook')}
        </button>
      </div>

      <!-- Spacer for bottom bar -->
      <div style="height:80px;"></div>
    </div>

    <!-- Bottom Apply Bar -->
    <div class="job-detail-bottom">
      <button class="btn btn-primary" style="flex:3;" onclick="showApplyConfirm(${job.id})" id="apply-btn-${job.id}">
        🧡 ${i18n.t('apply_now')}
      </button>
    </div>
  `;
}

function showApplyConfirm(jobId) {
  const job = Store.mockJobs.find(j => j.id === jobId);
  const title = Store.getJobTitle(job);

  Components.showModal(`
    <div class="text-center">
      <div style="font-size:48px;margin-bottom:16px;">📨</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">${i18n.t('apply_confirm')}</h3>
      <p style="font-size:14px;color:var(--gray-600);margin-bottom:24px;">
        ${i18n.t('apply_confirm_msg')} <strong>${job.company}</strong>?
      </p>
      
      <button class="btn btn-secondary mb-md" onclick="previewMyResume()" id="preview-before-apply">
        ${i18n.t('preview_my_resume')}
      </button>
      
      <div class="flex gap-sm">
        <button class="btn btn-secondary" onclick="Components.hideModal()" id="cancel-apply">${i18n.t('cancel')}</button>
        <button class="btn btn-primary" onclick="confirmApply(${jobId})" id="confirm-apply-btn">
          🧡 ${i18n.t('confirm')}
        </button>
      </div>
    </div>
  `);
}

function confirmApply(jobId) {
  Components.hideModal();
  Components.showToast(i18n.t('application_sent'));
  
  // Update UI
  setTimeout(() => {
    const applyBtn = document.getElementById(`apply-btn-${jobId}`);
    if (applyBtn) {
      applyBtn.textContent = '✅ ' + i18n.t('application_sent');
      applyBtn.disabled = true;
      applyBtn.style.opacity = '0.7';
      applyBtn.style.background = 'var(--success)';
      applyBtn.style.boxShadow = 'none';
    }
  }, 100);
}

function shareFacebook(jobId) {
  const job = Store.mockJobs.find(j => j.id === jobId);
  Components.showToast('📢 Shared to Facebook!');
}
