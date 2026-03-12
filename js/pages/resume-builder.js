// ===== Resume Builder Page =====
function renderResumeBuilder() {
  Components.renderHeader();
  Components.hideNav();

  const content = document.getElementById('app-content');
  
  // Resume builder state
  if (!window.resumeStep) window.resumeStep = 0;
  if (!window.resumeData) window.resumeData = {
    name: '', phone: '', location: '', whatsapp: '',
    education: '', experience: '', skills: [], industry: '',
    salary: '', hasVideo: false, linkWhatsapp: false
  };

  const steps = [
    { key: 'personal', title: i18n.t('step_personal') },
    { key: 'education', title: i18n.t('step_education') },
    { key: 'skills', title: i18n.t('step_skills') },
    { key: 'preferences', title: i18n.t('step_preferences') },
    { key: 'video', title: i18n.t('step_video') },
  ];

  const currentStep = steps[window.resumeStep];

  // Progress
  const progress = `
    <div class="progress-steps">
      ${steps.map((s, i) => `<div class="progress-step ${i === window.resumeStep ? 'active' : i < window.resumeStep ? 'completed' : ''}"></div>`).join('')}
    </div>
  `;

  let stepContent = '';

  switch (window.resumeStep) {
    case 0: // Personal Info
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">👤 ${i18n.t('step_personal')}</h2>
          <p class="step-desc">${i18n.currentLang === 'ko' ? '기본 정보를 입력하세요' : i18n.currentLang === 'zh' ? '请输入基本信息' : i18n.currentLang === 'lo' ? 'ປ້ອນຂໍ້ມູນພື້ນຖານ' : 'Enter your basic information'}</p>
          
          <div class="form-group">
            <label class="form-label">${i18n.t('full_name')}</label>
            <input type="text" class="form-input" placeholder="${i18n.t('full_name')}" value="${window.resumeData.name}" 
                   onchange="window.resumeData.name=this.value" id="resume-name">
          </div>
          <div class="form-group">
            <label class="form-label">${i18n.t('phone')}</label>
            <input type="tel" class="form-input" placeholder="+856 20 xxxx xxxx" value="${window.resumeData.phone}"
                   onchange="window.resumeData.phone=this.value" id="resume-phone">
          </div>
          <div class="form-group">
            <label class="form-label">${i18n.t('location')}</label>
            <select class="form-input form-select" onchange="window.resumeData.location=this.value" id="resume-location">
              <option value="">-- ${i18n.t('location')} --</option>
              <option value="ນະຄອນຫຼວງວຽງຈັນ">ນະຄອນຫຼວງວຽງຈັນ (Vientiane)</option>
              <option value="ຫຼວງພະບາງ">ຫຼວງພະບາງ (Luang Prabang)</option>
              <option value="ໄກສອນ">ໄກສອນ (Kaysone)</option>
              <option value="ປາກເຊ">ປາກເຊ (Pakse)</option>
              <option value="ວັງວຽງ">ວັງວຽງ (Vang Vieng)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">${i18n.t('whatsapp')} (${i18n.currentLang === 'ko' ? '선택' : 'optional'})</label>
            <input type="tel" class="form-input" placeholder="WhatsApp number" value="${window.resumeData.whatsapp}"
                   onchange="window.resumeData.whatsapp=this.value" id="resume-whatsapp">
          </div>
        </div>
      `;
      break;

    case 1: // Education & Experience
      const educations = ['edu_none','edu_primary','edu_secondary','edu_high','edu_vocational','edu_bachelor','edu_master'];
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">🎓 ${i18n.t('step_education')}</h2>
          <p class="step-desc">${i18n.currentLang === 'ko' ? '학력과 경력을 선택하세요' : 'Select your education and experience'}</p>
          
          <div class="form-group">
            <label class="form-label">${i18n.t('education_level')}</label>
            <div class="chips-group">
              ${educations.map(ed => `
                <button class="chip ${window.resumeData.education === ed ? 'selected' : ''}" 
                        onclick="selectEducation('${ed}')" id="edu-chip-${ed}">
                  ${i18n.t(ed)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group mt-lg">
            <label class="form-label">${i18n.t('experience_years')}</label>
            <div class="chips-group">
              ${['0','1','2','3','5','10+'].map(yr => `
                <button class="chip ${window.resumeData.experience === yr ? 'selected' : ''}"
                        onclick="selectExperience('${yr}')" id="exp-chip-${yr}">
                  💼 ${yr} ${i18n.currentLang === 'ko' ? '년' : i18n.currentLang === 'lo' ? 'ປີ' : 'yrs'}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      break;

    case 2: // Skills
      const skills = ['skill_korean','skill_english','skill_chinese','skill_computer','skill_driving','skill_cooking','skill_cleaning','skill_service'];
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">🛠️ ${i18n.t('step_skills')}</h2>
          <p class="step-desc">${i18n.currentLang === 'ko' ? '보유 스킬을 모두 선택하세요' : 'Select all your skills'}</p>
          
          <div class="chips-group">
            ${skills.map(sk => `
              <button class="chip ${window.resumeData.skills.includes(sk) ? 'selected' : ''}"
                      onclick="toggleSkill('${sk}')" id="skill-chip-${sk}">
                ${i18n.t(sk)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
      break;

    case 3: // Preferences
      const industries = ['ind_hotel','ind_restaurant','ind_construction','ind_factory','ind_retail','ind_office','ind_education','ind_healthcare','ind_it','ind_agriculture','ind_transport','ind_other'];
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">💼 ${i18n.t('step_preferences')}</h2>
          <p class="step-desc">${i18n.currentLang === 'ko' ? '희망 조건을 선택하세요' : 'Select your preferences'}</p>
          
          <div class="form-group">
            <label class="form-label">${i18n.t('filter_industry')}</label>
            <div class="chips-group">
              ${industries.map(ind => `
                <button class="chip ${window.resumeData.industry === ind ? 'selected' : ''}"
                        onclick="selectIndustry('${ind}')" id="ind-chip-${ind}">
                  ${i18n.t(ind)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group mt-lg">
            <label class="form-label">${i18n.t('desired_salary')}</label>
            <div class="chips-group">
              ${['2,000,000','3,000,000','5,000,000','7,000,000','10,000,000','15,000,000+'].map(sal => `
                <button class="chip ${window.resumeData.salary === sal ? 'selected' : ''}"
                        onclick="selectSalary('${sal}')" id="sal-chip-${sal.replace(/,/g,'')}">
                  💰 ${sal} KIP
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      break;

    case 4: // Video & WhatsApp
      stepContent = `
        <div class="step-container">
          <h2 class="step-title">🎬 ${i18n.t('step_video')}</h2>
          <p class="step-desc">${i18n.currentLang === 'ko' ? '10초 자기소개 영상 (선택)' : '10-second intro video (optional)'}</p>
          
          <div class="upload-area mb-lg" onclick="simulateVideoUpload()" id="upload-video-area">
            <div class="upload-icon">🎬</div>
            <div class="upload-text">${i18n.t('upload_video')}</div>
            <div class="text-xs text-gray mt-sm">Max 10 seconds</div>
          </div>

          <div style="border:1px solid var(--gray-200);border-radius:var(--radius-md);padding:16px;margin-bottom:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-weight:600;font-size:14px;">🔗 ${i18n.t('link_whatsapp')}</div>
                <div class="text-xs text-gray mt-xs">${i18n.currentLang === 'ko' ? '사장님이 바로 대화 가능' : 'Let employers contact you directly'}</div>
              </div>
              <label style="position:relative;width:50px;height:28px;display:inline-block;">
                <input type="checkbox" style="display:none;" onchange="window.resumeData.linkWhatsapp=this.checked" id="whatsapp-toggle">
                <span style="position:absolute;cursor:pointer;inset:0;background:var(--gray-300);border-radius:14px;transition:0.3s;"
                      onclick="this.style.background=this.style.background==='var(--primary)'?'var(--gray-300)':'var(--primary)';this.querySelector('span').style.transform=this.querySelector('span').style.transform==='translateX(22px)'?'translateX(2px)':'translateX(22px)';">
                  <span style="position:absolute;width:24px;height:24px;background:white;border-radius:50%;top:2px;left:0;transform:translateX(2px);transition:0.3s;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></span>
                </span>
              </label>
            </div>
          </div>
        </div>
      `;
      break;
  }

  // Step actions
  const actions = `
    <div class="step-actions" style="padding:0 24px 24px;">
      ${window.resumeStep > 0 ? `<button class="btn btn-secondary" onclick="prevResumeStep()" id="resume-back-btn">${i18n.t('back')}</button>` : `<button class="btn btn-secondary" onclick="Router.back()" id="resume-cancel-btn">${i18n.t('cancel')}</button>`}
      ${window.resumeStep < steps.length - 1 ? 
        `<button class="btn btn-primary" onclick="nextResumeStep()" id="resume-next-btn">${i18n.t('next')} →</button>` :
        `<button class="btn btn-primary" onclick="saveResume()" id="resume-save-btn">✅ ${i18n.t('done')}</button>`
      }
    </div>
  `;

  content.innerHTML = `
    <div style="padding:16px;display:flex;align-items:center;gap:12px;">
      <button onclick="Router.back()" style="background:none;border:none;font-size:20px;cursor:pointer;" id="resume-nav-back">←</button>
      <h2 style="font-size:18px;font-weight:700;">${i18n.t('resume_title')}</h2>
    </div>
    ${progress}
    ${stepContent}
    ${actions}
  `;
}

function nextResumeStep() {
  if (window.resumeStep < 4) {
    window.resumeStep++;
    renderResumeBuilder();
  }
}

function prevResumeStep() {
  if (window.resumeStep > 0) {
    window.resumeStep--;
    renderResumeBuilder();
  }
}

function selectEducation(edu) {
  window.resumeData.education = edu;
  renderResumeBuilder();
}

function selectExperience(exp) {
  window.resumeData.experience = exp;
  renderResumeBuilder();
}

function toggleSkill(skill) {
  const idx = window.resumeData.skills.indexOf(skill);
  if (idx >= 0) window.resumeData.skills.splice(idx, 1);
  else window.resumeData.skills.push(skill);
  renderResumeBuilder();
}

function selectIndustry(ind) {
  window.resumeData.industry = ind;
  renderResumeBuilder();
}

function selectSalary(sal) {
  window.resumeData.salary = sal;
  renderResumeBuilder();
}

function simulateVideoUpload() {
  const area = document.getElementById('upload-video-area');
  window.resumeData.hasVideo = true;
  area.innerHTML = `
    <div style="font-size:36px;">✅</div>
    <div class="upload-text" style="color:var(--success);font-weight:600;">Video uploaded! (10s)</div>
  `;
  area.style.borderColor = 'var(--success)';
  area.style.background = '#E8F5E9';
}

function saveResume() {
  Store.saveResume(window.resumeData);
  window.resumeStep = 0;
  Components.showToast(i18n.t('application_sent').replace('!', '') + ' - CV saved!');
  Router.navigate('seeker-home');
}
