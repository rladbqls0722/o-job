// ===== Verification Page =====
function renderVerificationPage() {
  Components.renderHeader();
  Components.hideNav();

  const content = document.getElementById('app-content');
  content.innerHTML = `
    <div class="p-lg">
      <h2 style="font-size:22px;font-weight:800;margin-bottom:4px;">${i18n.t('verify_title')}</h2>
      <p class="text-sm text-gray mb-lg">Complete verification to start posting jobs</p>

      <!-- Step 1: ID/Passport -->
      <div class="verify-step completed">
        <div class="verify-step-number">✓</div>
        <div class="verify-step-content">
          <div class="verify-step-title">${i18n.t('verify_id')}</div>
          <div class="verify-step-desc">Upload your ID card or passport</div>
          <div class="upload-area mt-sm" onclick="simulateUpload(this, '🪪')" id="upload-id">
            <div class="upload-icon">🪪</div>
            <div class="upload-text">Tap to upload</div>
          </div>
        </div>
      </div>

      <!-- Step 2: Business License -->
      <div class="verify-step">
        <div class="verify-step-number">2</div>
        <div class="verify-step-content">
          <div class="verify-step-title">${i18n.t('verify_business')}</div>
          <div class="verify-step-desc">Upload your business registration</div>
          <div class="upload-area mt-sm" onclick="simulateUpload(this, '📄')" id="upload-business">
            <div class="upload-icon">📄</div>
            <div class="upload-text">Tap to upload</div>
          </div>
        </div>
      </div>

      <!-- Step 3: Face Photo -->
      <div class="verify-step">
        <div class="verify-step-number">3</div>
        <div class="verify-step-content">
          <div class="verify-step-title">${i18n.t('verify_photo')}</div>
          <div class="verify-step-desc">${i18n.t('verify_photo_desc')}</div>
          <div class="camera-capture mt-sm" id="camera-area">
            <div class="camera-overlay">
              <div class="camera-face-guide"></div>
            </div>
            <button class="camera-btn" onclick="simulateCapture()" id="camera-btn"></button>
          </div>
        </div>
      </div>

      <button class="btn btn-primary mt-lg" onclick="submitVerification()" id="submit-verify-btn">
        ${i18n.t('confirm')} →
      </button>
    </div>
  `;
}

function simulateUpload(el, icon) {
  el.innerHTML = `
    <div style="font-size:36px;">✅</div>
    <div class="upload-text" style="color:var(--success);font-weight:600;">Uploaded!</div>
  `;
  el.style.borderColor = 'var(--success)';
  el.style.background = '#E8F5E9';
}

function simulateCapture() {
  const area = document.getElementById('camera-area');
  area.innerHTML = `
    <div style="font-size:48px;">📸</div>
    <div style="color:var(--success);font-weight:600;">✅ Photo captured!</div>
  `;
  area.style.background = '#1a1a2e';
}

function submitVerification() {
  Store.state.isVerified = true;
  Store.save();
  Components.showToast(i18n.t('verify_pending'));
  
  // Simulate approval after short delay
  setTimeout(() => {
    Router.navigate('employer-home');
    Components.showToast(i18n.t('verify_approved'));
  }, 1000);
}
