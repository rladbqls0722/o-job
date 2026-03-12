// ===== Membership Page =====
function renderMembershipPage() {
  Components.renderHeader();
  Components.hideNav();

  const content = document.getElementById('app-content');

  content.innerHTML = `
    <div style="padding:16px;display:flex;align-items:center;gap:12px;">
      <button onclick="Router.back()" style="background:none;border:none;font-size:20px;cursor:pointer;" id="membership-back">←</button>
      <h2 style="font-size:18px;font-weight:700;">${i18n.t('membership_title')}</h2>
    </div>

    <div class="section">
      <!-- Silver -->
      <div class="plan-card" id="plan-silver">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="badge badge-silver">Silver</span>
        </div>
        <div class="plan-name" style="color:#777;">${i18n.t('plan_silver')}</div>
        <div class="plan-price">
          50,000 <span class="plan-price-period">KIP/${i18n.currentLang === 'ko' ? '월' : i18n.currentLang === 'zh' ? '月' : 'month'}</span>
        </div>
        <ul class="plan-features">
          <li>${i18n.currentLang === 'ko' ? '공고 3개 등록' : '3 job posts'}</li>
          <li>${i18n.currentLang === 'ko' ? '기본 지원자 관리' : 'Basic applicant management'}</li>
          <li>${i18n.currentLang === 'ko' ? '이메일 지원' : 'Email support'}</li>
        </ul>
        <button class="btn btn-outline mt-md" onclick="selectPlan('silver')" id="select-silver">
          ${i18n.t('subscribe')}
        </button>
      </div>

      <!-- Gold -->
      <div class="plan-card recommended" id="plan-gold">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="badge badge-gold">Gold</span>
        </div>
        <div class="plan-name" style="color:#B8860B;">${i18n.t('plan_gold')}</div>
        <div class="plan-price">
          150,000 <span class="plan-price-period">KIP/${i18n.currentLang === 'ko' ? '월' : 'month'}</span>
        </div>
        <ul class="plan-features">
          <li>${i18n.currentLang === 'ko' ? '공고 무제한' : 'Unlimited job posts'}</li>
          <li>${i18n.currentLang === 'ko' ? '인재 열람 10건' : '10 talent views'}</li>
          <li>${i18n.currentLang === 'ko' ? '우선 지원' : 'Priority support'}</li>
          <li>${i18n.currentLang === 'ko' ? '지원자 분석' : 'Applicant analytics'}</li>
        </ul>
        <button class="btn btn-primary mt-md" onclick="selectPlan('gold')" id="select-gold">
          ⭐ ${i18n.t('subscribe')}
        </button>
      </div>

      <!-- Diamond -->
      <div class="plan-card" id="plan-diamond">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="badge badge-diamond">Diamond</span>
        </div>
        <div class="plan-name" style="color:#006B8A;">${i18n.t('plan_diamond')}</div>
        <div class="plan-price">
          300,000 <span class="plan-price-period">KIP/${i18n.currentLang === 'ko' ? '월' : 'month'}</span>
        </div>
        <ul class="plan-features">
          <li>${i18n.currentLang === 'ko' ? '모든 공고 상단 노출' : 'All posts featured'}</li>
          <li>${i18n.currentLang === 'ko' ? '인재 열람 무제한' : 'Unlimited talent views'}</li>
          <li>${i18n.currentLang === 'ko' ? '전담 매니저' : 'Dedicated manager'}</li>
          <li>${i18n.currentLang === 'ko' ? '맞춤형 리포트' : 'Custom reports'}</li>
          <li>${i18n.currentLang === 'ko' ? '프리미엄 배지' : 'Premium badge'}</li>
        </ul>
        <button class="btn btn-outline mt-md" onclick="selectPlan('diamond')" id="select-diamond" 
                style="border-color:#006B8A;color:#006B8A;">
          💎 ${i18n.t('subscribe')}
        </button>
      </div>
    </div>
  `;
}

function selectPlan(plan) {
  const planNames = { silver: 'Silver', gold: 'Gold', diamond: 'Diamond' };
  const planPrices = { silver: '50,000', gold: '150,000', diamond: '300,000' };

  Components.showModal(`
    <div class="text-center">
      <div style="font-size:48px;margin-bottom:16px;">💳</div>
      <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">${i18n.t('payment_bcel')}</h3>
      <p class="text-sm text-gray mb-lg">${planNames[plan]} Plan - ${planPrices[plan]} KIP/${i18n.currentLang === 'ko' ? '월' : 'month'}</p>
      
      <!-- BCEL One Payment UI -->
      <div style="background:var(--gray-50);border-radius:var(--radius-lg);padding:24px;margin-bottom:16px;">
        <div style="width:80px;height:80px;margin:0 auto 16px;background:linear-gradient(135deg,#00529B,#0073CE);border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;">
          <span style="color:white;font-weight:800;font-size:14px;">BCEL<br>One</span>
        </div>
        <div style="font-size:13px;color:var(--gray-600);">
          ${i18n.currentLang === 'ko' ? 'BCEL One 앱으로 QR코드를 스캔하세요' : 'Scan QR code with BCEL One app'}
        </div>
        <div style="width:120px;height:120px;margin:16px auto;background:white;border:1px solid var(--gray-200);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--gray-400);">
          [QR Code]
        </div>
      </div>

      <button class="btn btn-primary" onclick="Components.hideModal();Components.showToast('✅ ${i18n.currentLang === 'ko' ? '결제 완료!' : 'Payment complete!'}')" id="complete-payment-btn">
        ✅ ${i18n.currentLang === 'ko' ? '결제 완료' : 'Complete Payment'}
      </button>
      <button class="btn btn-secondary mt-sm" onclick="Components.hideModal()" id="cancel-payment">${i18n.t('cancel')}</button>
    </div>
  `);
}
