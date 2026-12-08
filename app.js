'use strict';

// Application & Security Configuration
const CONFIG = {
  AGENCY_EMAIL: 'peaklinekmr@gmail.com',
  AGENCY_HANDLE: '@peaklinekmr',
  // Direct AJAX email delivery endpoint (no backend server required)
  BACKEND_WEBHOOK_URL: 'https://formsubmit.co/ajax/peaklinekmr@gmail.com',
  CHAT_RATE_LIMIT_MS: 1200,
  SUBMISSION_COOLDOWN_MS: 3000
};

// Strict HTML Entity Escaping (Prevents DOM-based XSS attacks)
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Header Injection Sanitizer (Removes CR & LF characters from single-line headers)
function sanitizeHeader(str) {
  if (!str) return '';
  return String(str).replace(/[\r\n\t]/g, ' ').trim();
}

// 1. Mobile Menu Toggle & Keyboard Accessibility
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');
const closeIcon = document.getElementById('close-icon');

function toggleMobileMenu(forceClose = false) {
  if (!mobileMenuBtn || !mobileMenu || !hamburgerIcon || !closeIcon) return;
  const shouldClose = forceClose ? true : !mobileMenu.classList.contains('hidden');
  if (shouldClose) {
    mobileMenu.classList.add('hidden');
    hamburgerIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  } else {
    mobileMenu.classList.remove('hidden');
    hamburgerIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
}

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// Pre-declare elements used in Escape handler (defined later in script)
let confirmModal = null;
let chatWindow = null;
let openChatBtn = null;

// Close menu, modal, or chat on Escape key press
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggleMobileMenu(true);
    if (confirmModal && !confirmModal.classList.contains('hidden')) {
      confirmModal.classList.add('hidden');
    }
    if (chatWindow && !chatWindow.classList.contains('hidden')) {
      chatWindow.classList.add('hidden');
      if (openChatBtn) openChatBtn.setAttribute('aria-expanded', 'false');
    }
  }
});

// 2. Interactive Industry Demo Switcher
const demoTabs = document.querySelectorAll('.demo-tab');
const demoPanels = document.querySelectorAll('.demo-panel');
const demoUrlBar = document.getElementById('demo-url-bar');
const demoUrls = {
  plumbing: 'https://preview.peaklineweb.com/apex-rapid-plumbing',
  dental: 'https://preview.peaklineweb.com/lumiere-dental-studio',
  hospitality: 'https://preview.peaklineweb.com/zabarwan-ridge-retreat'
};

demoTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-demo');

    // Reset all tabs to inactive state
    demoTabs.forEach(t => {
      t.classList.remove('border-2', 'border-cyan-500', 'bg-cyan-500/10', 'border-emerald-500/50', 'bg-emerald-500/5', 'border-cyan-500/50', 'bg-cyan-500/5', 'text-cyan-300', 'text-emerald-300', 'font-extrabold', 'shadow-[0_0_0_1px_rgba(6,182,212,0.3)]');
      t.classList.add('border', 'border-slate-700', 'bg-[#0D1322]', 'text-slate-300', 'font-semibold');
    });

    // Activate clicked tab based on its demo type
    if (target === 'plumbing') {
      tab.classList.remove('border', 'border-slate-700', 'bg-[#0D1322]', 'text-slate-300', 'font-semibold');
      tab.classList.add('border-2', 'border-cyan-500', 'bg-cyan-500/10', 'text-cyan-300', 'font-extrabold', 'shadow-[0_0_0_1px_rgba(6,182,212,0.3)]');
    } else if (target === 'dental') {
      tab.classList.remove('border', 'border-slate-700', 'bg-[#0D1322]', 'text-slate-300', 'font-semibold');
      tab.classList.add('border', 'border-emerald-500/50', 'bg-emerald-500/5', 'text-emerald-300', 'font-extrabold');
    } else if (target === 'hospitality') {
      tab.classList.remove('border', 'border-slate-700', 'bg-[#0D1322]', 'text-slate-300', 'font-semibold');
      tab.classList.add('border', 'border-cyan-500/50', 'bg-cyan-500/5', 'text-cyan-300', 'font-extrabold');
    }

    demoPanels.forEach(panel => panel.classList.add('hidden'));
    const activePanel = document.getElementById(`panel-${target}`);
    if (activePanel) activePanel.classList.remove('hidden');

    if (demoUrlBar) {
      demoUrlBar.textContent = demoUrls[target] || 'https://preview.peaklineweb.com';
    }
  });
});

const demoReloadBtn = document.getElementById('demo-reload-btn');
if (demoReloadBtn) {
  demoReloadBtn.addEventListener('click', () => {
    const activeTab = document.querySelector('.demo-tab.font-bold') || document.querySelector('.demo-tab.font-extrabold');
    if (activeTab) activeTab.click();
  });
}

// DEMO 1: Plumbing & Home Services Triage (XSS Sanitized)
let selectedPlumbingIssue = 'Burst Pipe / Active Leak';
document.querySelectorAll('.plumb-issue-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedPlumbingIssue = btn.getAttribute('data-val');
    document.querySelectorAll('.plumb-issue-btn').forEach(b => {
      b.classList.remove('border-cyan-500', 'bg-cyan-500/15', 'text-cyan-300', 'font-bold');
      b.classList.add('border-slate-800', 'bg-slate-900', 'text-slate-300', 'font-medium');
    });
    btn.classList.remove('border-slate-800', 'bg-slate-900', 'text-slate-300', 'font-medium');
    btn.classList.add('border-cyan-500', 'bg-cyan-500/15', 'text-cyan-300', 'font-bold');
  });
});

const plumbingSubmitBtn = document.getElementById('plumbing-submit-btn');
if (plumbingSubmitBtn) {
  plumbingSubmitBtn.addEventListener('click', () => {
    const rawZip = document.getElementById('plumbing-zip').value.trim() || '78704';
    const rawUrgency = document.getElementById('plumbing-urgency').value;
    const rawPhone = document.getElementById('plumbing-phone').value.trim() || '(512) 843-9102';

    const safeZip = escapeHtml(rawZip);
    const safeUrgency = escapeHtml(rawUrgency);
    const safePhone = escapeHtml(rawPhone);
    const safeIssue = escapeHtml(selectedPlumbingIssue);

    document.getElementById('plumbing-summary').innerHTML = `
      <div class="flex justify-between"><strong>Issue Selected:</strong> <span class="text-cyan-300">${safeIssue}</span></div>
      <div class="flex justify-between"><strong>Service Zip:</strong> <span>${safeZip}</span></div>
      <div class="flex justify-between"><strong>Priority Window:</strong> <span class="text-amber-400">${safeUrgency}</span></div>
      <div class="flex justify-between"><strong>Dispatch Callback:</strong> <span>${safePhone}</span></div>
      <div class="flex justify-between text-emerald-400 font-semibold pt-1 border-t border-slate-800"><strong>Diagnostic Fee:</strong> <span>$0 (Waived with repair)</span></div>
    `;
    document.getElementById('plumbing-form-view').classList.add('hidden');
    document.getElementById('plumbing-confirm-view').classList.remove('hidden');
  });
}

const plumbingResetBtn = document.getElementById('plumbing-reset-btn');
if (plumbingResetBtn) {
  plumbingResetBtn.addEventListener('click', () => {
    document.getElementById('plumbing-confirm-view').classList.add('hidden');
    document.getElementById('plumbing-form-view').classList.remove('hidden');
  });
}

// DEMO 2: Dental Slot & Patient FAQ (XSS Sanitized)
let selectedDentalSlot = 'Tomorrow • 9:30 AM';
document.querySelectorAll('.dental-slot-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedDentalSlot = btn.getAttribute('data-slot');
    document.querySelectorAll('.dental-slot-btn').forEach(b => {
      b.classList.remove('border-cyan-500', 'bg-cyan-500/15', 'text-cyan-300', 'font-bold');
      b.classList.add('border-slate-800', 'bg-slate-900', 'text-slate-300', 'font-medium');
    });
    btn.classList.remove('border-slate-800', 'bg-slate-900', 'text-slate-300', 'font-medium');
    btn.classList.add('border-cyan-500', 'bg-cyan-500/15', 'text-cyan-300', 'font-bold');
  });
});

document.querySelectorAll('.dental-faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const ans = document.getElementById('dental-faq-answer');
    ans.innerHTML = '<strong>PeakLine AI Helper:</strong> ' + escapeHtml(btn.getAttribute('data-faq'));
    ans.classList.remove('hidden');
  });
});

const dentalSubmitBtn = document.getElementById('dental-submit-btn');
if (dentalSubmitBtn) {
  dentalSubmitBtn.addEventListener('click', () => {
    const safeService = escapeHtml(document.getElementById('dental-service').value);
    const safePatient = escapeHtml(document.getElementById('dental-name').value.trim() || 'Sarah Jenkins');
    const safeInsurance = escapeHtml(document.getElementById('dental-insurance').value);
    const safeSlot = escapeHtml(selectedDentalSlot);

    document.getElementById('dental-summary').innerHTML = `
      <div class="flex justify-between"><strong>Patient Name:</strong> <span class="text-white">${safePatient}</span></div>
      <div class="flex justify-between"><strong>Treatment:</strong> <span class="text-cyan-300">${safeService}</span></div>
      <div class="flex justify-between"><strong>Reserved Time:</strong> <span class="text-emerald-400 font-bold">${safeSlot}</span></div>
      <div class="flex justify-between"><strong>Insurance/Payment:</strong> <span>${safeInsurance}</span></div>
    `;
    document.getElementById('dental-form-view').classList.add('hidden');
    document.getElementById('dental-confirm-view').classList.remove('hidden');
  });
}

const dentalResetBtn = document.getElementById('dental-reset-btn');
if (dentalResetBtn) {
  dentalResetBtn.addEventListener('click', () => {
    document.getElementById('dental-confirm-view').classList.add('hidden');
    document.getElementById('dental-form-view').classList.remove('hidden');
  });
}

// DEMO 3: Hospitality & Stay Estimator
const hospRoom = document.getElementById('hosp-room');
const hospNights = document.getElementById('hosp-nights');
const hospTotal = document.getElementById('hosp-total');
const hospSaved = document.getElementById('hosp-saved');

function updateHospTotal() {
  if (!hospRoom || !hospNights || !hospTotal || !hospSaved) return;
  const rate = parseInt(hospRoom.value, 10) || 210;
  const nights = Math.min(30, Math.max(1, parseInt(hospNights.value, 10) || 1));
  const total = rate * nights;
  const saved = Math.round(total * 0.18);
  hospTotal.textContent = `$${total} Total`;
  hospSaved.textContent = `~$${saved} saved vs OTA`;
}
if (hospRoom && hospNights) {
  hospRoom.addEventListener('change', updateHospTotal);
  hospNights.addEventListener('input', updateHospTotal);
}

const hospSubmitBtn = document.getElementById('hosp-submit-btn');
if (hospSubmitBtn) {
  hospSubmitBtn.addEventListener('click', () => {
    const roomName = escapeHtml(hospRoom.options[hospRoom.selectedIndex].getAttribute('data-name'));
    const nights = Math.min(30, Math.max(1, parseInt(hospNights.value, 10) || 1));
    const guests = escapeHtml(document.getElementById('hosp-guests').value);

    document.getElementById('hosp-summary').innerHTML = `
      <div class="flex justify-between"><strong>Suite Selected:</strong> <span class="text-cyan-300">${roomName}</span></div>
      <div class="flex justify-between"><strong>Duration & Guests:</strong> <span>${nights} Night(s) • ${guests}</span></div>
      <div class="flex justify-between"><strong>Direct Locked Tariff:</strong> <span class="text-emerald-400 font-bold">${escapeHtml(hospTotal.textContent)}</span></div>
      <div class="flex justify-between text-xs text-slate-400 pt-1 border-t border-slate-800"><span>Zero Booking Portal Fees:</span> <span class="text-emerald-400">0% Commission</span></div>
    `;
    document.getElementById('hosp-form-view').classList.add('hidden');
    document.getElementById('hosp-confirm-view').classList.remove('hidden');
  });
}

const hospResetBtn = document.getElementById('hosp-reset-btn');
if (hospResetBtn) {
  hospResetBtn.addEventListener('click', () => {
    document.getElementById('hosp-confirm-view').classList.add('hidden');
    document.getElementById('hosp-form-view').classList.remove('hidden');
  });
}

// 3. Currency Switcher (USD vs INR)
const btnUsd = document.getElementById('btn-usd');
const btnInr = document.getElementById('btn-inr');
const gridUsd = document.getElementById('grid-usd');
const gridInr = document.getElementById('grid-inr');

function showUsd() {
  if (!btnUsd || !btnInr || !gridUsd || !gridInr) return;
  btnUsd.className = 'rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 transition-all shadow-sm min-h-[40px]';
  btnInr.className = 'rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-300 hover:text-white transition-all min-h-[40px]';
  gridUsd.classList.remove('hidden');
  gridUsd.style.display = 'grid';
  gridInr.classList.add('hidden');
  gridInr.style.display = 'none';
}

function showInr() {
  if (!btnUsd || !btnInr || !gridUsd || !gridInr) return;
  btnInr.className = 'rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 transition-all shadow-sm min-h-[40px]';
  btnUsd.className = 'rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-300 hover:text-white transition-all min-h-[40px]';
  gridInr.classList.remove('hidden');
  gridInr.style.display = 'grid';
  gridUsd.classList.add('hidden');
  gridUsd.style.display = 'none';
}

if (btnUsd && btnInr) {
  btnUsd.addEventListener('click', () => {
    console.log('[PeakLine] Currency: USD');
    showUsd();
  });
  btnInr.addEventListener('click', () => {
    console.log('[PeakLine] Currency: INR');
    showInr();
  });
  showUsd();
}

// 4. Pre-fill Tier into Lead Form
let chosenPlan = '';
const selectedPlanBanner = document.getElementById('selected-plan-banner');
const selectedPlanLabel = document.getElementById('selected-plan-label');

document.querySelectorAll('.select-plan-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    chosenPlan = sanitizeHeader(btn.getAttribute('data-plan'));
    if (selectedPlanLabel && selectedPlanBanner) {
      selectedPlanLabel.textContent = chosenPlan;
      selectedPlanBanner.classList.remove('hidden');
    }
  });
});

const clearPlanBtn = document.getElementById('clear-plan-btn');
if (clearPlanBtn) {
  clearPlanBtn.addEventListener('click', () => {
    chosenPlan = '';
    if (selectedPlanBanner) selectedPlanBanner.classList.add('hidden');
  });
}

const noWebsiteToggle = document.getElementById('no-website-toggle');
if (noWebsiteToggle) {
  noWebsiteToggle.addEventListener('click', () => {
    const siteInput = document.getElementById('biz-website');
    if (siteInput) {
      siteInput.value = 'No Website Yet (Starting Fresh)';
      siteInput.focus();
    }
  });
}

// 5. Secure Lead Form Submission (Multi-Step Confirmation + Retry-Safe Gmail Delivery)
const previewForm = document.getElementById('preview-request-form');
const previewConfirmation = document.getElementById('preview-confirmation');
confirmModal = document.getElementById('preview-confirm-modal');
const modalReviewSummary = document.getElementById('modal-review-summary');
const modalFinalCheck = document.getElementById('modal-final-confirm-check');
const modalConfirmSendBtn = document.getElementById('modal-confirm-send-btn');
const modalCancelBtn = document.getElementById('modal-cancel-btn');
const modalSendText = document.getElementById('modal-send-text');
const modalSendSpinner = document.getElementById('modal-send-spinner');
let generatedBriefText = '';
let pendingLeadData = null;
let lastSubmitTime = 0;

if (previewForm) {
  previewForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const honeypot = document.getElementById('form-honeypot').value;
    if (honeypot && honeypot.trim().length > 0) {
      return;
    }

    const consentCheckbox = document.getElementById('biz-consent');
    const termsCheckbox = document.getElementById('biz-terms');
    if (!consentCheckbox || !consentCheckbox.checked) {
      alert('Please check the Email & Contact Consent box to continue.');
      if (consentCheckbox) consentCheckbox.focus();
      return;
    }
    if (!termsCheckbox || !termsCheckbox.checked) {
      alert('Please check the Terms & Conditions agreement box to continue.');
      if (termsCheckbox) termsCheckbox.focus();
      return;
    }

    const bizName = sanitizeHeader(document.getElementById('biz-name').value);
    const bizIndustry = sanitizeHeader(document.getElementById('biz-industry').value);
    const bizWebsite = sanitizeHeader(document.getElementById('biz-website').value) || 'No Website Yet';
    const bizContact = sanitizeHeader(document.getElementById('biz-contact').value);
    const bizNotes = sanitizeHeader(document.getElementById('biz-notes').value) || 'Standard conversion upgrade';

    if (!bizName || !bizContact) {
      alert('Please provide your business name and contact information.');
      return;
    }

    pendingLeadData = {
      bizName,
      bizIndustry,
      bizWebsite,
      bizContact,
      bizNotes,
      targetTier: chosenPlan || 'Free Preview Mockup'
    };

    modalReviewSummary.innerHTML = `
      <div class="flex justify-between gap-4"><strong class="text-slate-400">Business:</strong> <span class="text-white font-semibold text-right">${escapeHtml(bizName)}</span></div>
      <div class="flex justify-between gap-4"><strong class="text-slate-400">Industry:</strong> <span class="text-cyan-300 text-right">${escapeHtml(bizIndustry)}</span></div>
      <div class="flex justify-between gap-4"><strong class="text-slate-400">Website:</strong> <span class="text-slate-200 text-right">${escapeHtml(bizWebsite)}</span></div>
      <div class="flex justify-between gap-4"><strong class="text-slate-400">Contact:</strong> <span class="text-emerald-300 font-semibold text-right">${escapeHtml(bizContact)}</span></div>
      <div class="flex justify-between gap-4"><strong class="text-slate-400">Target Tier:</strong> <span class="text-white text-right">${escapeHtml(pendingLeadData.targetTier)}</span></div>
    `;

    modalFinalCheck.checked = false;
    confirmModal.classList.remove('hidden');
    modalFinalCheck.focus();
  });
}

if (modalCancelBtn) {
  modalCancelBtn.addEventListener('click', () => {
    confirmModal.classList.add('hidden');
  });
}

async function dispatchToGmail(payload) {
  if (!CONFIG.BACKEND_WEBHOOK_URL) return false;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(CONFIG.BACKEND_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) return true;
    } catch {
      // Retry once on transient network blip
    }
  }
  return false;
}

if (modalConfirmSendBtn) {
  modalConfirmSendBtn.addEventListener('click', async () => {
    if (!pendingLeadData) return;

    if (!modalFinalCheck.checked) {
      alert('Please check the final confirmation box to verify your request is intentional.');
      modalFinalCheck.focus();
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTime < CONFIG.SUBMISSION_COOLDOWN_MS) {
      return;
    }
    lastSubmitTime = now;

    modalConfirmSendBtn.disabled = true;
    modalSendText.classList.add('hidden');
    modalSendSpinner.classList.remove('hidden');

    const refId = 'PL-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const { bizName, bizIndustry, bizWebsite, bizContact, bizNotes, targetTier } = pendingLeadData;

    const payload = {
      _subject: `[${refId}] Confirmed Free Custom Preview Request — ${bizName}`,
      _template: 'table',
      _captcha: 'false',
      'Reference ID': refId,
      'Business Name': bizName,
      'Industry': bizIndustry,
      'Current Website': bizWebsite,
      'Contact Info': bizContact,
      'Target Package': targetTier,
      'Goals / Notes': bizNotes,
      'Email Consent': 'Yes (Explicitly Confirmed)',
      'Terms & Conditions': 'Agreed (Explicitly Confirmed)',
      'Intentional Double-Confirmed': 'Yes (2-Step Modal Verified)',
      'Submitted At': new Date().toISOString()
    };

    const deliverySuccess = await dispatchToGmail(payload);

    const confirmTitle = document.getElementById('preview-confirm-title');
    const confirmSubtitle = document.getElementById('preview-confirm-subtitle');
    if (deliverySuccess) {
      confirmTitle.textContent = `Request #${refId} Confirmed & Sent!`;
      confirmSubtitle.innerHTML = `We have received your confirmed brief directly at <strong class="text-cyan-400">${CONFIG.AGENCY_EMAIL}</strong>. Our team will build your custom preview within 24–48 hours and reach out to you.`;
    } else {
      confirmTitle.textContent = `Request #${refId} Ready — Click Email Below!`;
      confirmSubtitle.innerHTML = `Direct auto-send could not reach the network (you may be offline). Click <strong>Send via Email</strong> below to dispatch your brief directly to <strong class="text-cyan-400">${CONFIG.AGENCY_EMAIL}</strong>:`;
    }

    generatedBriefText = [
      `=== PEAKLINE WEB - CONFIRMED PREVIEW REQUEST (${refId}) ===`,
      `Business Name: ${bizName}`,
      `Industry: ${bizIndustry}`,
      `Current Website: ${bizWebsite}`,
      `Contact Info: ${bizContact}`,
      `Target Package: ${targetTier}`,
      `Goals / Notes: ${bizNotes}`,
      `Consent & Terms: Confirmed (Email Consent + Terms & Conditions)`,
      `Dispatched: ${new Date().toLocaleDateString()}`
    ].join('\n');

    document.getElementById('preview-brief-box').innerHTML = generatedBriefText
      .split('\n')
      .map(line => `<div>${escapeHtml(line)}</div>`)
      .join('');

    const emailSubject = encodeURIComponent(`[${refId}] Free Custom Preview Request — ${bizName}`);
    const emailBody = encodeURIComponent(
      `Hi PeakLine Web Team,\n\nI have confirmed my request for a free custom visual preview:\n\n${generatedBriefText}\n\nBest regards,\n${bizName}`
    );
    document.getElementById('mailto-launch-btn').href = `mailto:${CONFIG.AGENCY_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

    modalConfirmSendBtn.disabled = false;
    modalSendText.classList.remove('hidden');
    modalSendSpinner.classList.add('hidden');

    confirmModal.classList.add('hidden');
    previewForm.classList.add('hidden');
    previewConfirmation.classList.remove('hidden');
  });
}

const resetPreviewFormBtn = document.getElementById('reset-preview-form-btn');
if (resetPreviewFormBtn) {
  resetPreviewFormBtn.addEventListener('click', () => {
    previewConfirmation.classList.add('hidden');
    previewForm.classList.remove('hidden');
  });
}

const copyBriefBtn = document.getElementById('copy-brief-btn');
if (copyBriefBtn) {
  copyBriefBtn.addEventListener('click', () => {
    const copyPayload = generatedBriefText + `\n\nSend to: ${CONFIG.AGENCY_EMAIL} | ${CONFIG.AGENCY_HANDLE}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(copyPayload).then(() => {
        showCopySuccess();
      }).catch(() => fallbackCopy(copyPayload));
    } else {
      fallbackCopy(copyPayload);
    }
  });
}

function showCopySuccess() {
  const status = document.getElementById('copy-status');
  const icon = document.getElementById('copy-icon');
  if (icon) icon.textContent = '✓';
  if (status) {
    status.classList.remove('hidden');
    setTimeout(() => {
      status.classList.add('hidden');
      if (icon) icon.textContent = '📋';
    }, 3500);
  }
}

function fallbackCopy(text) {
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  showCopySuccess();
}

// 6. Smarter 24/7 AI Concierge Widget (With Rate-Limiting & XSS Defense)
chatWindow = document.getElementById('ai-chat-window');
openChatBtn = document.getElementById('open-chat-btn');
const closeChatBtn = document.getElementById('close-chat-btn');
const chatMessages = document.getElementById('ai-chat-messages');
const chatForm = document.getElementById('ai-chat-form');
const chatInput = document.getElementById('ai-chat-input');
const chatBadge = document.getElementById('chat-unread-badge');
let lastChatTime = 0;

if (openChatBtn && chatWindow) {
  openChatBtn.addEventListener('click', () => {
    const isClosed = chatWindow.classList.toggle('hidden');
    if (chatBadge) chatBadge.classList.add('hidden');
    openChatBtn.setAttribute('aria-expanded', isClosed ? 'false' : 'true');
    if (!isClosed && chatInput) {
      chatInput.focus();
    }
  });
}

if (closeChatBtn && chatWindow && openChatBtn) {
  closeChatBtn.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
    openChatBtn.setAttribute('aria-expanded', 'false');
  });
}

function appendChatMessage(htmlOrText, isUser = false) {
  if (!chatMessages) return;
  const bubble = document.createElement('div');
  if (isUser) {
    bubble.className = 'ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 px-3.5 py-2.5 text-slate-950 font-bold shadow-md break-words';
    bubble.textContent = htmlOrText;
  } else {
    bubble.className = 'mr-auto max-w-[90%] rounded-2xl rounded-tl-sm border border-slate-800 bg-[#0D1322] p-3.5 text-slate-200 leading-relaxed shadow-sm break-words';
    bubble.innerHTML = htmlOrText;
  }
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  if (!chatMessages) return;
  const typingElem = document.createElement('div');
  typingElem.id = 'ai-typing-indicator';
  typingElem.className = 'mr-auto flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-slate-800 bg-[#0D1322] px-4 py-3 text-cyan-400';
  typingElem.innerHTML = `
    <span class="typing-dot h-2 w-2 rounded-full bg-cyan-400"></span>
    <span class="typing-dot h-2 w-2 rounded-full bg-teal-400"></span>
    <span class="typing-dot h-2 w-2 rounded-full bg-emerald-400"></span>
  `;
  chatMessages.appendChild(typingElem);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const elem = document.getElementById('ai-typing-indicator');
  if (elem) elem.remove();
}

function queryKnowledgeBase(query) {
  const q = String(query).toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('pricing') || q.includes('tier') || q.includes('how much') || q.includes('rate')) {
    return `We believe in transparent pricing with <strong>zero heavy monthly server fees</strong>:
    <br><br>
    <strong>Global USD:</strong><br>
    • <em>Starter:</em> $250–$400 (High-converting mobile storefront)<br>
    • <em>Growth &amp; Booking:</em> $600–$900 (Multi-section + triage engine)<br>
    • <em>AI &amp; Authority:</em> $1,200+ (Custom UI + 24/7 AI Concierge)<br><br>
    <strong>Local INR:</strong><br>
    • <em>Starter:</em> ₹4,999 | <em>Growth:</em> ₹9,999<br>
    • <em>Conversion Pro:</em> ₹16,999 | <em>Brand Authority:</em> ₹27,999<br>
    • <em>Enterprise:</em> ₹55,000 + ₹5,500/mo<br><br>
    <a href="#claim-demo" class="text-cyan-400 underline font-semibold">👉 Claim your free custom preview first!</a>`;
  }

  if (q.includes('50/50') || q.includes('split') || q.includes('payment') || q.includes('terms') || q.includes('pay') || q.includes('milestone')) {
    return `Our payment model is 100% low-risk:
    <br><br>
    1. <strong>Free Custom Preview:</strong> We build an interactive preview mockup first.<br>
    2. <strong>50% Upfront:</strong> To lock scope &amp; initiate rapid build.<br>
    3. <strong>50% Upon Final Delivery:</strong> Paid only when you review and approve the site before live domain launch.`;
  }

  if (q.includes('fast') || q.includes('turnaround') || q.includes('time') || q.includes('days') || q.includes('delivery') || q.includes('how long')) {
    return `Standard builds are delivered in <strong>3 to 5 business days</strong> once your business details and photos are confirmed. Flagship AI/3D builds take 5 to 8 days.`;
  }

  if (q.includes('server') || q.includes('hosting') || q.includes('cloud') || q.includes('bloat') || q.includes('monthly') || q.includes('wordpress')) {
    return `We build high-performance static cloud-edge web systems (hosted on Cloudflare / GitHub Pages). 
    <br><br>
    Unlike WordPress or bloated CMS plugins, there is <strong>$0 server maintenance cost</strong>, zero plugin security vulnerabilities, and lightning-fast sub-second loading worldwide.`;
  }

  if (q.includes('demo') || q.includes('free') || q.includes('preview') || q.includes('start') || q.includes('claim')) {
    return `We operate on a strict <strong>Show-Don’t-Tell</strong> principle! We’ll build an interactive visual preview for your business first before you pay a penny.
    <br><br>
    <a href="#claim-demo" class="inline-block rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 mt-1 flex items-center gap-1">Jump to Free Preview Form
      <svg class="h-3 w-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
    </a>`;
  }

  if (q.includes('ai') || q.includes('chat') || q.includes('concierge') || q.includes('bot') || q.includes('assistant')) {
    return `Just like me! We train custom <strong>24/7 AI Assistants</strong> on your business services, pricing guidelines, FAQs, and booking intake rules so you never lose leads after business hours.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('instagram') || q.includes('handle')) {
    return `You can reach us directly at:
    <br><br>
    <svg class="inline h-4 w-4 text-cyan-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> <strong>Email:</strong> ${CONFIG.AGENCY_EMAIL}<br>
    <svg class="inline h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg> <strong>Social Handle:</strong> ${CONFIG.AGENCY_HANDLE}<br>
    <svg class="inline h-4 w-4 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> <strong>Company:</strong> PeakLine Web`;
  }

  return `Thanks for reaching out! At <strong>PeakLine Web</strong>, we engineer high-converting websites, booking flows, and 24/7 AI chat in <strong>3–5 days</strong> on a <strong>50/50 milestone split</strong>.
  <br><br>
  Feel free to email <strong>${CONFIG.AGENCY_EMAIL}</strong> (or DM <strong>${CONFIG.AGENCY_HANDLE}</strong>), or click <a href="#claim-demo" class="text-cyan-400 underline font-semibold">Claim Free Preview</a>!`;
}

function processUserMessage(rawText) {
  const text = sanitizeHeader(rawText);
  if (!text) return;

  const now = Date.now();
  if (now - lastChatTime < CONFIG.CHAT_RATE_LIMIT_MS) {
    return;
  }
  lastChatTime = now;

  appendChatMessage(text, true);
  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const reply = queryKnowledgeBase(text);
    appendChatMessage(reply, false);
  }, 450);
}

if (chatForm && chatInput) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    processUserMessage(val);
  });
}

document.querySelectorAll('.ai-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const q = chip.getAttribute('data-q');
    processUserMessage(q);
  });
});

setTimeout(() => {
  if (chatWindow && chatBadge && chatWindow.classList.contains('hidden')) {
    chatBadge.classList.remove('hidden');
  }
}, 4000);

// Page-to-page 3D transitions (matches legal pages)
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mainShell = document.getElementById('page-3d-main');
  window.addEventListener('pageshow', () => {
    if (mainShell) mainShell.classList.remove('page-3d-leaving');
  });
  if (!prefersReducedMotion && mainShell) {
    document.querySelectorAll('a[href^="/"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = link.getAttribute('href');
        if (!href || href === window.location.pathname) return;
        e.preventDefault();
        mainShell.classList.add('page-3d-leaving');
        setTimeout(() => { window.location.href = href; }, 210);
      });
    });
  }
})();