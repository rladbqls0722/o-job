// ===== Job Seeker Home Page =====
function renderJobSeekerHome() {
  Components.renderHeader();
  Components.renderSeekerNav('home');

  const content = document.getElementById('app-content');
  
  // Mode switch banner
  const modeBanner = Components.modeSwitchBanner();
  
  // Resume CTA
  const resumeCTA = Store.state.hasResume ? `
    <div class="section">
      <div style="display:flex;gap:8px;">
        <button class="btn btn-secondary" style="flex:1;" onclick="Router.navigate('resume-builder')" id="edit-resume-btn">
          ${i18n.t('edit_resume')}
        </button>
        <button class="btn btn-outline" style="flex:1;" onclick="previewMyResume()" id="preview-resume-btn">
          ${i18n.t('preview_resume')}
        </button>
      </div>
    </div>
  ` : `
    <div class="section">
      <button class="btn btn-primary" onclick="Router.navigate('resume-builder')" id="create-resume-btn" 
              style="font-size:17px;padding:18px;">
        ${i18n.t('create_resume')}
      </button>
    </div>
  `;

  // Search bar
  const searchBar = `
    <div class="search-bar" id="search-bar">
      <span class="search-bar-icon">🔍</span>
      <input type="text" placeholder="${i18n.t('search')}..." id="search-input">
      <button class="search-filter-btn" onclick="Components.showFilterModal()" id="filter-btn">⚙️</button>
    </div>
  `;

  // Urgent jobs
  const urgentJobs = Store.mockJobs.filter(j => j.urgent);
  const urgentSection = urgentJobs.length > 0 ? `
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">🔥</span>
        ${i18n.t('urgent_jobs')}
      </div>
      ${urgentJobs.map(j => Components.jobCard(j)).join('')}
    </div>
  ` : '';

  // Featured (premium) jobs
  const premiumJobs = Store.mockJobs.filter(j => j.premium);
  const featuredSection = `
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">⭐</span>
        ${i18n.t('featured_jobs')}
      </div>
      ${premiumJobs.map(j => Components.jobCard(j)).join('')}
    </div>
  `;

  // All jobs
  const allJobsSection = `
    <div class="section">
      <div class="section-title">
        <span class="section-title-icon">📋</span>
        ${i18n.t('latest_jobs')}
      </div>
      ${Store.mockJobs.map(j => Components.jobCard(j)).join('')}
    </div>
  `;

  content.innerHTML = `
    ${modeBanner}
    ${resumeCTA}
    ${searchBar}
    <div class="divider"></div>
    ${urgentSection}
    ${featuredSection}
    <div class="divider"></div>
    ${allJobsSection}
  `;
}

function renderSeekerSearch() {
  Components.renderHeader();
  Components.renderSeekerNav('search');

  const content = document.getElementById('app-content');
  const searchBar = `
    <div class="search-bar" id="search-bar-page">
      <span class="search-bar-icon">🔍</span>
      <input type="text" placeholder="${i18n.t('search')}..." id="search-page-input" autofocus>
      <button class="search-filter-btn" onclick="Components.showFilterModal()" id="filter-btn-search">⚙️</button>
    </div>
  `;

  // Industry chips
  const industries = ['ind_hotel', 'ind_restaurant', 'ind_construction', 'ind_factory', 'ind_retail', 'ind_office', 'ind_it'];

  content.innerHTML = `
    ${searchBar}
    <div class="section">
      <div class="section-title">${i18n.t('filter_industry')}</div>
      <div class="chips-group">
        ${industries.map(ind => `
          <button class="chip" onclick="this.classList.toggle('selected')" id="chip-${ind}">
            ${i18n.t(ind)}
          </button>
        `).join('')}
      </div>
    </div>
    <div class="divider"></div>
    <div class="section">
      <div class="section-title">${i18n.t('latest_jobs')}</div>
      ${Store.mockJobs.map(j => Components.jobCard(j)).join('')}
    </div>
  `;
}

function previewMyResume() {
  const resume = Store.state.resume || {
    name: 'ທ່ານ User',
    phone: '+856 20 xxxx xxxx',
    location: 'ນະຄອນຫຼວງວຽງຈັນ',
    education: 'edu_bachelor',
    experience: '2',
    skills: ['skill_english', 'skill_computer'],
    industry: 'ind_office',
    salary: '5,000,000 KIP'
  };

  Components.showModal(`
    <div class="resume-preview" style="border:none;margin:0;">
      <div class="resume-header-section">
        <div style="font-size:48px;margin-bottom:8px;">👤</div>
        <div class="resume-name">${resume.name || 'ທ່ານ User'}</div>
        <div class="resume-contact">${resume.phone || '+856 20 xxxx xxxx'}</div>
        <div class="resume-contact">📍 ${resume.location || 'ນະຄອນຫຼວງວຽງຈັນ'}</div>
      </div>
      <div class="resume-section">
        <div class="resume-section-title">🎓 ${i18n.t('step_education')}</div>
        <div>${i18n.t(resume.education || 'edu_bachelor')}</div>
      </div>
      <div class="resume-section">
        <div class="resume-section-title">💼 ${i18n.t('step_experience')}</div>
        <div>${resume.experience || '2'} ${i18n.currentLang === 'ko' ? '년' : 'years'}</div>
      </div>
      <div class="resume-section">
        <div class="resume-section-title">🛠️ ${i18n.t('step_skills')}</div>
        <div class="chips-group">
          ${(resume.skills || ['skill_english', 'skill_computer']).map(s => `<span class="chip selected">${i18n.t(s)}</span>`).join('')}
        </div>
      </div>
      <div class="resume-section">
        <div class="resume-section-title">💰 ${i18n.t('desired_salary')}</div>
        <div>${resume.salary || '5,000,000 KIP'}</div>
      </div>
    </div>
    <button class="btn btn-secondary mt-md" onclick="Components.hideModal()" id="close-resume-preview">${i18n.t('close')}</button>
  `);
}
