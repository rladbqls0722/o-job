// ===== Job Post Builder Page =====
function renderJobPostBuilder() {
  Components.renderHeader();
  Components.hideNav();

  if (!window.postStep) window.postStep = 0;
  if (!window.postData) window.postData = {
    title: '', industry: '', location: '', salary: '',
    hours: '', education: '', experience: '', description: '',
    benefits: [], isPremium: false, isUrgent: false
  };

  const content = document.getElementById('app-content');
  const steps = [
    { key: 'basic', title: i18n.currentLang === 'ko' ? '기본 정보' : 'Basic Info' },
    { key: 'details', title: i18n.currentLang === 'ko' ? '상세 조건' : 'Details' },
    { key: 'options', title: i18n.currentLang === 'ko' ? '옵션' : 'Options' },
  ];

  const progress = `
    <div class="progress-steps">
      ${steps.map((s, i) => `<div class="progress-step ${i === window.postStep ? 'active' : i < window.postStep ? 'completed' : ''}"></div>`).join('')}
    </div>
  `;

  let stepContent = '';

  switch (window.postStep) {
    case 0: // Basic
      const industries = ['ind_hotel','ind_restaurant','ind_construction','ind_factory','ind_retail','ind_office','ind_it','ind_other'];
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">📋 ${steps[0].title}</h2>
          
          <div class="form-group">
            <label class="form-label">${i18n.currentLang === 'ko' ? '공고 제목' : 'Job Title'}</label>
            <input type="text" class="form-input" placeholder="${i18n.currentLang === 'ko' ? '예: 프론트 직원' : 'e.g. Receptionist'}" 
                   value="${window.postData.title}" onchange="window.postData.title=this.value" id="post-title">
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('filter_industry')}</label>
            <div class="chips-group">
              ${industries.map(ind => `
                <button class="chip ${window.postData.industry === ind ? 'selected' : ''}"
                        onclick="window.postData.industry='${ind}';renderJobPostBuilder()" id="post-ind-${ind}">
                  ${i18n.t(ind)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('filter_location')}</label>
            <select class="form-input form-select" onchange="window.postData.location=this.value" id="post-location">
              <option value="">-- ${i18n.t('location')} --</option>
              <option>ນະຄອນຫຼວງວຽງຈັນ (Vientiane)</option>
              <option>ຫຼວງພະບາງ (Luang Prabang)</option>
              <option>ໄກສອນ (Kaysone)</option>
              <option>ປາກເຊ (Pakse)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.currentLang === 'ko' ? '사진 업로드' : 'Upload Photo'}</label>
            <div class="upload-area" onclick="this.innerHTML='<div style=font-size:36px>✅</div><div class=upload-text style=color:var(--success)>Uploaded!</div>';this.style.borderColor='var(--success)'" id="post-photo-upload">
              <div class="upload-icon">📸</div>
              <div class="upload-text">${i18n.currentLang === 'ko' ? '탭하여 사진 업로드' : 'Tap to upload photo'}</div>
            </div>
          </div>
        </div>
      `;
      break;

    case 1: // Details
      const educations = ['edu_none','edu_primary','edu_secondary','edu_high','edu_vocational','edu_bachelor'];
      const benefitsOptions = [
        { key: 'meals', icon: '🍽️', label: { ko: '식사 제공', en: 'Meals provided', lo: 'ສະໜອງອາຫານ' } },
        { key: 'transport', icon: '🚌', label: { ko: '교통비', en: 'Transport', lo: 'ຄ່າເດີນທາງ' } },
        { key: 'housing', icon: '🏠', label: { ko: '숙소 제공', en: 'Housing', lo: 'ທີ່ພັກ' } },
        { key: 'insurance', icon: '🏥', label: { ko: '보험', en: 'Insurance', lo: 'ປະກັນ' } },
        { key: 'bonus', icon: '💵', label: { ko: '보너스', en: 'Bonus', lo: 'ໂບນັດ' } },
        { key: 'training', icon: '📚', label: { ko: '교육', en: 'Training', lo: 'ການຝຶກ' } },
      ];

      stepContent = `
        <div class="step-container">
          <h2 class="step-title">📝 ${steps[1].title}</h2>
          
          <div class="form-group">
            <label class="form-label">${i18n.t('filter_salary')}</label>
            <div class="chips-group">
              ${['2-3M','3-5M','5-7M','7-10M','10M+'].map(sal => `
                <button class="chip ${window.postData.salary === sal ? 'selected' : ''}"
                        onclick="window.postData.salary='${sal}';renderJobPostBuilder()" id="post-sal-${sal}">
                  💰 ${sal} KIP
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('filter_hours')}</label>
            <div class="chips-group">
              ${['08:00-17:00','09:00-18:00','10:00-22:00','Shifts'].map(hr => `
                <button class="chip ${window.postData.hours === hr ? 'selected' : ''}"
                        onclick="window.postData.hours='${hr}';renderJobPostBuilder()" id="post-hr-${hr.replace(/:/g,'')}">
                  ⏰ ${hr}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('filter_education')}</label>
            <div class="chips-group">
              ${educations.map(ed => `
                <button class="chip ${window.postData.education === ed ? 'selected' : ''}"
                        onclick="window.postData.education='${ed}';renderJobPostBuilder()" id="post-edu-${ed}">
                  ${i18n.t(ed)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${i18n.t('benefits')}</label>
            <div class="chips-group">
              ${benefitsOptions.map(b => `
                <button class="chip ${window.postData.benefits.includes(b.key) ? 'selected' : ''}"
                        onclick="togglePostBenefit('${b.key}')" id="post-benefit-${b.key}">
                  ${b.icon} ${b.label[i18n.currentLang] || b.label.en}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      break;

    case 2: // Options (Premium/Urgent)
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">⚡ ${steps[2].title}</h2>
          
          <div style="border:2px solid ${window.postData.isPremium ? 'var(--gold)' : 'var(--gray-200)'};border-radius:var(--radius-lg);padding:20px;margin-bottom:16px;cursor:pointer;transition:all 0.2s;background:${window.postData.isPremium ? 'linear-gradient(135deg,#FFFDF5,#FFF8E7)' : 'white'}"
               onclick="window.postData.isPremium=!window.postData.isPremium;renderJobPostBuilder()" id="premium-option">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:28px;">⭐</span>
              <div style="flex:1;">
                <div style="font-weight:700;font-size:16px;">
                  ${i18n.currentLang === 'ko' ? '프리미엄 공고' : 'Premium Post'}
                </div>
                <div class="text-sm text-gray">${i18n.currentLang === 'ko' ? '상단 고정 + 강조 표시' : 'Top listing + highlighted'}</div>
              </div>
              <div style="width:24px;height:24px;border-radius:50%;border:2px solid ${window.postData.isPremium ? 'var(--gold)' : 'var(--gray-300)'};display:flex;align-items:center;justify-content:center;">
                ${window.postData.isPremium ? '✓' : ''}
              </div>
            </div>
          </div>

          <div style="border:2px solid ${window.postData.isUrgent ? 'var(--danger)' : 'var(--gray-200)'};border-radius:var(--radius-lg);padding:20px;margin-bottom:16px;cursor:pointer;transition:all 0.2s;background:${window.postData.isUrgent ? '#FFF5F5' : 'white'}"
               onclick="window.postData.isUrgent=!window.postData.isUrgent;renderJobPostBuilder()" id="urgent-option">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:28px;">🔥</span>
              <div style="flex:1;">
                <div style="font-weight:700;font-size:16px;">
                  ${i18n.currentLang === 'ko' ? '긴급 채용' : 'Urgent Hiring'}
                </div>
                <div class="text-sm text-gray">${i18n.currentLang === 'ko' ? '급구 아이콘 + 별도 섹션' : 'Urgent badge + separate section'}</div>
              </div>
              <div style="width:24px;height:24px;border-radius:50%;border:2px solid ${window.postData.isUrgent ? 'var(--danger)' : 'var(--gray-300)'};display:flex;align-items:center;justify-content:center;">
                ${window.postData.isUrgent ? '✓' : ''}
              </div>
            </div>
          </div>

          <div class="form-group mt-lg">
            <label class="form-label">${i18n.currentLang === 'ko' ? '추가 설명 (선택)' : 'Additional notes (optional)'}</label>
            <textarea class="form-input" placeholder="${i18n.currentLang === 'ko' ? '추가 정보를 입력하세요...' : 'Enter additional info...'}" id="post-notes"
                      onchange="window.postData.description=this.value">${window.postData.description}</textarea>
          </div>
        </div>
      `;
      break;
  }

  const actions = `
    <div class="step-actions" style="padding:0 24px 24px;">
      ${window.postStep > 0 ? `<button class="btn btn-secondary" onclick="prevPostStep()" id="post-back-btn">${i18n.t('back')}</button>` : `<button class="btn btn-secondary" onclick="window.postStep=0;window.postData=null;Router.back()" id="post-cancel-btn">${i18n.t('cancel')}</button>`}
      ${window.postStep < 2 ? 
        `<button class="btn btn-primary" onclick="nextPostStep()" id="post-next-btn">${i18n.t('next')} →</button>` :
        `<button class="btn btn-primary" onclick="publishPost()" id="post-publish-btn">📢 ${i18n.currentLang === 'ko' ? '공고 등록' : 'Publish'}</button>`
      }
    </div>
  `;

  content.innerHTML = `
    <div style="padding:16px;display:flex;align-items:center;gap:12px;">
      <button onclick="window.postStep=0;window.postData=null;Router.back()" style="background:none;border:none;font-size:20px;cursor:pointer;" id="post-nav-back">←</button>
      <h2 style="font-size:18px;font-weight:700;">${i18n.t('create_post')}</h2>
    </div>
    ${progress}
    ${stepContent}
    ${actions}
  `;
}

function nextPostStep() { if (window.postStep < 2) { window.postStep++; renderJobPostBuilder(); } }
function prevPostStep() { if (window.postStep > 0) { window.postStep--; renderJobPostBuilder(); } }

function togglePostBenefit(key) {
  const idx = window.postData.benefits.indexOf(key);
  if (idx >= 0) window.postData.benefits.splice(idx, 1);
  else window.postData.benefits.push(key);
  renderJobPostBuilder();
}

function publishPost() {
  window.postStep = 0;
  window.postData = null;
  Components.showToast('✅ ' + (i18n.currentLang === 'ko' ? '공고가 등록되었습니다!' : 'Post published!'));
  Router.navigate('employer-home');
}
