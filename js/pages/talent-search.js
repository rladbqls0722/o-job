// ===== Talent Search Page =====
function renderTalentSearch() {
  Components.renderHeader();
  Components.renderEmployerNav('talent');

  const content = document.getElementById('app-content');

  content.innerHTML = `
    <div class="section">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h2 style="font-size:20px;font-weight:800;">🔍 ${i18n.t('nav_talent')}</h2>
        <div class="points-display" id="points-display">
          🪙 150 ${i18n.currentLang === 'ko' ? '포인트' : 'pts'}
        </div>
      </div>
    </div>

    <!-- Search & Filter -->
    <div class="search-bar" id="talent-search-bar">
      <span class="search-bar-icon">🔍</span>
      <input type="text" placeholder="${i18n.currentLang === 'ko' ? '스킬, 학력, 경력으로 검색...' : 'Search by skills, education...'}" id="talent-search-input">
      <button class="search-filter-btn" onclick="showTalentFilter()" id="talent-filter-btn">⚙️</button>
    </div>

    <!-- Skills filter chips -->
    <div class="section" style="padding-top:0;">
      <div class="chips-group">
        ${['skill_korean','skill_english','skill_chinese','skill_computer','skill_cooking','skill_service'].map(s => `
          <button class="chip" onclick="this.classList.toggle('selected')" id="talent-chip-${s}">${i18n.t(s)}</button>
        `).join('')}
      </div>
    </div>

    <div class="divider"></div>

    <!-- Talent Cards -->
    ${Store.mockApplicants.map(talent => `
      <div class="talent-card" id="talent-card-${talent.id}">
        <div class="avatar avatar-lg">${talent.avatar}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
            <span style="font-weight:700;font-size:15px;">${talent.name}</span>
            ${Components.orangeScoreDisplay(talent.orangeScore)}
          </div>
          <div class="text-sm text-gray">📍 ${talent.location}</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">
            <span class="job-tag">🎓 ${i18n.t(talent.education)}</span>
            <span class="job-tag">💼 ${talent.experience} ${i18n.currentLang === 'ko' ? '년' : 'yrs'}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">
            ${talent.skills.map(s => `<span style="font-size:11px;padding:2px 8px;background:var(--primary-bg);border-radius:12px;color:var(--primary);">${i18n.t(s)}</span>`).join('')}
          </div>
        </div>
        <button class="talent-locked" onclick="unlockContact(${talent.id})" id="unlock-${talent.id}">
          🔒
          <span class="talent-locked-text">10 pts</span>
        </button>
      </div>
    `).join('')}

    <div class="section">
      <div style="text-align:center;padding:16px;">
        <button class="btn btn-secondary" onclick="Router.navigate('membership')" id="buy-points-btn">
          🪙 ${i18n.currentLang === 'ko' ? '포인트 구매' : 'Buy Points'}
        </button>
      </div>
    </div>
  `;
}

function unlockContact(id) {
  const talent = Store.mockApplicants.find(a => a.id === id);

  Components.showModal(`
    <div class="text-center">
      <div style="font-size:48px;margin-bottom:16px;">🔓</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">
        ${i18n.currentLang === 'ko' ? '연락처 열람' : 'Unlock Contact'}
      </h3>
      <p class="text-sm text-gray mb-md">
        ${i18n.currentLang === 'ko' ? '10 포인트를 사용하여 연락처를 열람합니다' : 'Use 10 points to view contact info'}
      </p>
      
      <div style="background:var(--gray-50);border-radius:var(--radius-md);padding:16px;margin-bottom:16px;">
        <div style="font-size:32px;margin-bottom:8px;">${talent.avatar}</div>
        <div style="font-weight:700;">${talent.name}</div>
        <div class="text-sm text-gray">${talent.skills.map(s => i18n.t(s)).join(' · ')}</div>
      </div>

      <div class="flex gap-sm">
        <button class="btn btn-secondary" onclick="Components.hideModal()">${i18n.t('cancel')}</button>
        <button class="btn btn-primary" onclick="confirmUnlock(${id})" id="confirm-unlock-btn">
          🪙 -10 pts · ${i18n.t('confirm')}
        </button>
      </div>
    </div>
  `);
}

function confirmUnlock(id) {
  const talent = Store.mockApplicants.find(a => a.id === id);
  Components.hideModal();

  Components.showModal(`
    <div class="text-center">
      <div style="font-size:48px;margin-bottom:16px;">✅</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">${talent.name}</h3>
      <div style="background:var(--gray-50);border-radius:var(--radius-md);padding:16px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span>📱</span>
          <span style="font-weight:600;">${talent.phone}</span>
        </div>
        ${talent.hasWhatsapp ? `
          <div style="display:flex;align-items:center;gap:8px;">
            <span>💬</span>
            <span style="font-weight:600;">WhatsApp: ${talent.phone}</span>
          </div>
        ` : ''}
      </div>
      ${talent.hasWhatsapp ? `
        <button class="btn btn-whatsapp mt-md" onclick="Components.hideModal();Components.showToast('💬 Opening WhatsApp...')" id="wa-talent-${id}">
          💬 ${i18n.t('chat_whatsapp')}
        </button>
      ` : ''}
      <button class="btn btn-secondary mt-sm" onclick="Components.hideModal()">${i18n.t('close')}</button>
    </div>
  `);

  // Update points display
  const pointsEl = document.getElementById('points-display');
  if (pointsEl) pointsEl.innerHTML = `🪙 140 ${i18n.currentLang === 'ko' ? '포인트' : 'pts'}`;
}

function showTalentFilter() {
  const locations = ['ນະຄອນຫຼວງວຽງຈັນ', 'ຫຼວງພະບາງ', 'ໄກສອນ', 'ປາກເຊ'];
  const educations = ['edu_none','edu_primary','edu_secondary','edu_high','edu_vocational','edu_bachelor','edu_master'];

  Components.showModal(`
    <h3 style="font-size:18px;font-weight:700;margin-bottom:16px;">⚙️ ${i18n.t('filter')}</h3>
    
    <div class="filter-section">
      <div class="filter-title">${i18n.t('filter_location')}</div>
      <div class="chips-group">
        ${locations.map(loc => `<button class="chip" onclick="this.classList.toggle('selected')">${loc}</button>`).join('')}
      </div>
    </div>

    <div class="filter-section">
      <div class="filter-title">${i18n.t('filter_education')}</div>
      <div class="chips-group">
        ${educations.map(edu => `<button class="chip" onclick="this.classList.toggle('selected')">${i18n.t(edu)}</button>`).join('')}
      </div>
    </div>

    <div class="filter-section">
      <div class="filter-title">${i18n.t('filter_experience')}</div>
      <div class="chips-group">
        ${['0-1','1-3','3-5','5+'].map(exp => `<button class="chip" onclick="this.classList.toggle('selected')">💼 ${exp} ${i18n.currentLang === 'ko' ? '년' : 'yrs'}</button>`).join('')}
      </div>
    </div>

    <div class="flex gap-sm mt-lg">
      <button class="btn btn-secondary" onclick="Components.hideModal()">${i18n.t('filter_reset')}</button>
      <button class="btn btn-primary" onclick="Components.hideModal();Components.showToast('✅')">${i18n.t('filter_apply')}</button>
    </div>
  `);
}
