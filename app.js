'use strict';

const CONTACT_EMAIL = 'hello@peaklinekmr.com';
const WHATSAPP_URL = 'https://wa.me/919541038061';
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/hello@peaklinekmr.com';
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showToast(message) {
  const toast = document.getElementById('pl-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}

// 0. PeakLine Web Architectural Entrance Curtain
(function initPeakLineEntrance() {
  const entrance = document.getElementById('pl-entrance');
  if (!entrance) return;

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    entrance.classList.add('is-hidden');
    document.body.classList.remove('pl-loading');
    setTimeout(() => entrance.remove(), prefersReducedMotion ? 0 : 750);
  };

  if (prefersReducedMotion) {
    dismiss();
    return;
  }

  if (document.readyState === 'complete') {
    setTimeout(dismiss, 350);
  } else {
    window.addEventListener('load', () => setTimeout(dismiss, 350), { once: true });
  }

  setTimeout(dismiss, 1200);
})();

// 0b. Spatial Scroll Transitions & Parallax Depth
(function initSpatialScroll() {
  const progressLine = document.getElementById('scroll-progress-line');
  const heroCard = document.getElementById('hero-spatial-card');
  const orbViolet = document.getElementById('hero-orb-violet');
  const orbBlue = document.getElementById('hero-orb-blue');

  const revealEls = document.querySelectorAll('.spatial-reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressLine && maxScroll > 0) {
      progressLine.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }

    if (prefersReducedMotion || !heroCard) return;

    if (scrollTop < 700) {
      const factor = scrollTop / 700;
      heroCard.style.transform = `translateY(${factor * 18}px) scale(${1 - factor * 0.025})`;
      if (orbViolet) orbViolet.style.transform = `translate(${-factor * 30}px, ${factor * 40}px)`;
      if (orbBlue) orbBlue.style.transform = `translate(${factor * 30}px, ${-factor * 35}px)`;
    } else {
      heroCard.style.transform = '';
      if (orbViolet) orbViolet.style.transform = '';
      if (orbBlue) orbBlue.style.transform = '';
    }
  }, { passive: true });
})();

// 0c. Mobile Navigation Drawer (<768px)
(function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const openIcon = document.getElementById('mobile-menu-open-icon');
  const closeIcon = document.getElementById('mobile-menu-close-icon');
  if (!menuBtn || !drawer) return;

  function setDrawerOpen(isOpen) {
    drawer.classList.toggle('hidden', !isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (openIcon) openIcon.classList.toggle('hidden', isOpen);
    if (closeIcon) closeIcon.classList.toggle('hidden', !isOpen);
  }

  menuBtn.addEventListener('click', () => {
    const currentlyOpen = !drawer.classList.contains('hidden');
    setDrawerOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      setDrawerOpen(false);
    }
  });
})();

// 0d. Live Brand & Spatial Identity Simulator
(function initBrandSimulator() {
  const brandInput = document.getElementById('sim-brand-input');
  const industrySelect = document.getElementById('sim-industry-select');
  const cityInput = document.getElementById('sim-city-input');
  const domainText = document.getElementById('sim-domain-text');
  const monogram = document.getElementById('sim-monogram');
  const navName = document.getElementById('sim-nav-name');
  const navCta = document.getElementById('sim-nav-cta');
  const sectorBadge = document.getElementById('sim-sector-badge');
  const cityBadge = document.getElementById('sim-city-badge');
  const heroBrand = document.getElementById('sim-hero-brand');
  const heroDesc = document.getElementById('sim-hero-desc');
  const claimBtn = document.getElementById('sim-claim-btn');
  const viewportBody = document.getElementById('sim-viewport-body');
  const themeBtns = document.querySelectorAll('.sim-theme-btn');

  if (!brandInput || !industrySelect || !cityInput || !domainText || !monogram || !navName || !navCta || !sectorBadge || !cityBadge || !heroBrand || !heroDesc || !claimBtn) {
    return;
  }

  const themes = {
    electric: {
      btnBg: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
      textGrad: 'linear-gradient(90deg, #60A5FA 0%, #A78BFA 100%)',
      viewportBg: 'linear-gradient(135deg, #070912 0%, #0B0D18 50%, #131026 100%)',
      accentClass: 'text-sky-400 font-medium'
    },
    emerald: {
      btnBg: 'linear-gradient(135deg, #059669 0%, #0D9488 100%)',
      textGrad: 'linear-gradient(90deg, #34D399 0%, #2DD4BF 100%)',
      viewportBg: 'linear-gradient(135deg, #06100E 0%, #091715 50%, #0D211E 100%)',
      accentClass: 'text-emerald-400 font-medium'
    },
    amber: {
      btnBg: 'linear-gradient(135deg, #D97706 0%, #EA580C 100%)',
      textGrad: 'linear-gradient(90deg, #FBBF24 0%, #FB923C 100%)',
      viewportBg: 'linear-gradient(135deg, #120D06 0%, #1A130A 50%, #24180B 100%)',
      accentClass: 'text-amber-400 font-medium'
    }
  };

  const sectorActionMap = {
    'Hospitality & Stays': 'Reserve Stay',
    'Clinic & Healthcare': 'Book Visit',
    'Architecture & Interiors': 'View Spaces',
    'E-Commerce & Retail': 'Shop Now',
    'SaaS & Tech Startup': 'Launch App'
  };

  function updateSimulator() {
    const rawBrand = (brandInput.value || '').trim() || 'Your Brand';
    const sector = industrySelect.value;
    const city = (cityInput.value || '').trim() || 'Srinagar, Kashmir';

    const slug = rawBrand.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourbrand';
    const words = rawBrand.split(/\s+/).filter(Boolean);
    const initials = words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : rawBrand.slice(0, 2).toUpperCase();

    domainText.textContent = slug;
    monogram.textContent = initials;
    navName.textContent = rawBrand.toUpperCase();
    navCta.textContent = sectorActionMap[sector] || 'Explore';
    sectorBadge.textContent = sector;
    cityBadge.textContent = city;
    heroBrand.textContent = rawBrand;
    heroDesc.textContent = `Engineered by PeakLine Web for ${rawBrand} — combining fast mobile UX, interactive spatial showcases, and SEO + AEO + GEO search visibility in ${city}.`;

    claimBtn.textContent = `Build Free Live Preview for "${rawBrand}" →`;
    claimBtn.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Free Live Preview Request: ${rawBrand} (${sector} - ${city})`)}`;
  }

  brandInput.addEventListener('input', updateSimulator);
  industrySelect.addEventListener('change', updateSimulator);
  cityInput.addEventListener('input', updateSimulator);

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const t = themes[btn.dataset.theme] || themes.electric;
      monogram.style.background = t.btnBg;
      navCta.style.background = t.btnBg;
      if (viewportBody) viewportBody.style.background = t.viewportBg;
      sectorBadge.className = t.accentClass;
      heroBrand.style.background = t.textGrad;
      heroBrand.style.webkitBackgroundClip = 'text';
      heroBrand.style.webkitTextFillColor = 'transparent';

      themeBtns.forEach(b => {
        if (b === btn) {
          b.className = 'sim-theme-btn min-h-[44px] px-4 py-2 rounded-full text-xs font-medium text-white active:scale-95 transition';
          b.style.background = t.btnBg;
        } else {
          b.className = 'sim-theme-btn min-h-[44px] px-4 py-2 rounded-full text-xs font-medium bg-white/5 border border-white/15 text-slate-300 hover:text-white active:scale-95 transition';
          b.style.background = '';
        }
      });
    });
  });

  updateSimulator();
})();

// 1. Pricing Renderer (Safe DOM construction)
(function initPricing() {
  const pricingGrid = document.getElementById('pricing-grid');
  const currInrBtn = document.getElementById('curr-inr');
  const currUsdBtn = document.getElementById('curr-usd');
  if (!pricingGrid || !currInrBtn || !currUsdBtn || typeof pricingTiers === 'undefined') return;

  function renderPricing(mode) {
    const list = pricingTiers[mode] || pricingTiers.inr || [];
    pricingGrid.textContent = '';

    list.forEach(tier => {
      const card = document.createElement('div');
      card.className = `obsidian-card rounded-2xl p-7 flex flex-col justify-between space-y-6 ${tier.featured ? 'border-[#7C3AED]/60 ring-1 ring-[#7C3AED]/40 relative' : ''}`;

      const top = document.createElement('div');
      top.className = 'space-y-4';

      const header = document.createElement('div');
      header.className = 'flex items-center justify-between gap-2';

      const title = document.createElement('h3');
      title.className = 'text-lg font-semibold text-white';
      title.textContent = tier.name;

      const badge = document.createElement('span');
      badge.className = `text-xs px-2.5 py-1 rounded-full ${tier.featured ? 'gradient-accent text-white font-medium' : 'bg-white/5 text-slate-300 border border-white/10'}`;
      badge.textContent = tier.badge;

      header.append(title, badge);

      const priceRow = document.createElement('div');
      priceRow.className = 'text-3xl font-bold text-white';
      priceRow.textContent = `${tier.price} `;

      const suffix = document.createElement('span');
      suffix.className = 'text-xs font-normal text-slate-400';
      suffix.textContent = tier.suffix;
      priceRow.appendChild(suffix);

      const desc = document.createElement('p');
      desc.className = 'text-xs text-slate-300 leading-relaxed';
      desc.textContent = tier.desc;

      const ul = document.createElement('ul');
      ul.className = 'space-y-2.5 text-xs text-slate-200 pt-2';
      (tier.features || []).forEach(feat => {
        const li = document.createElement('li');
        li.textContent = feat;
        ul.appendChild(li);
      });

      top.append(header, priceRow, desc, ul);

      const cta = document.createElement('a');
      cta.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('PeakLine Web - ' + tier.name)}`;
      cta.className = `min-h-[44px] flex items-center justify-center w-full text-center py-2.5 rounded-full text-xs font-semibold ${tier.featured ? 'gradient-accent text-white hover:opacity-95' : 'border border-white/15 text-white hover:bg-white/10'} active:scale-95 transition`;
      cta.textContent = tier.cta;

      card.append(top, cta);
      pricingGrid.appendChild(card);
    });

    if (mode === 'inr') {
      currInrBtn.className = 'min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold gradient-accent text-white active:scale-95 transition';
      currUsdBtn.className = 'min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white active:scale-95 transition';
    } else {
      currUsdBtn.className = 'min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold gradient-accent text-white active:scale-95 transition';
      currInrBtn.className = 'min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white active:scale-95 transition';
    }
  }

  currInrBtn.addEventListener('click', () => renderPricing('inr'));
  currUsdBtn.addEventListener('click', () => renderPricing('usd'));
  renderPricing('inr');
})();

// 2. Sandboxes, Pagination, Inspector Modal & Context Menu
(function initSandboxes() {
  const sandboxGrid = document.getElementById('sandbox-grid');
  const paginationInfo = document.getElementById('pagination-info');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  const pageNumBtns = document.querySelectorAll('.page-num-btn');
  const searchForm = document.getElementById('sandbox-search-form');
  const searchInput = document.getElementById('sandbox-search-input');

  const sandboxModal = document.getElementById('sandbox-modal');
  const closeModalBtn = document.getElementById('close-sandbox-modal-btn');
  const modalTag = document.getElementById('sandbox-modal-tag');
  const modalTitle = document.getElementById('sandbox-modal-title');
  const modalSummary = document.getElementById('sandbox-modal-summary');
  const modalWa = document.getElementById('sandbox-modal-wa');
  const modalEmail = document.getElementById('sandbox-modal-email');

  const contextMenu = document.getElementById('context-menu');
  const ctxInspect = document.getElementById('ctx-inspect');
  const ctxCopyLink = document.getElementById('ctx-copy-link');

  if (!sandboxGrid || typeof sandboxes === 'undefined') return;

  let currentPage = 1;
  let searchQuery = '';
  let activeDemo = sandboxes[0] || null;
  const totalPages = Math.max(1, ...sandboxes.map(s => Number(s.page) || 1));

  function openSandboxModal(demo) {
    if (!sandboxModal || !demo) return;
    if (modalTag) modalTag.textContent = demo.tag;
    if (modalTitle) modalTitle.textContent = demo.title;
    if (modalSummary) modalSummary.textContent = demo.summary;
    if (modalWa) {
      modalWa.href = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi PeakLine Web, I'd like a demo of "${demo.title}".`)}`;
    }
    if (modalEmail) {
      modalEmail.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Demo Request: ' + demo.title)}`;
    }
    sandboxModal.classList.remove('hidden');
    sandboxModal.classList.add('flex');
  }

  function closeSandboxModal() {
    if (!sandboxModal) return;
    sandboxModal.classList.add('hidden');
    sandboxModal.classList.remove('flex');
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeSandboxModal);
  if (sandboxModal) {
    sandboxModal.addEventListener('click', e => {
      if (e.target === sandboxModal) closeSandboxModal();
    });
  }

  function renderSandboxes() {
    const filtered = sandboxes.filter(item => {
      const matchesQuery = !searchQuery ||
        item.title.toLowerCase().includes(searchQuery) ||
        item.tag.toLowerCase().includes(searchQuery) ||
        item.summary.toLowerCase().includes(searchQuery);
      const matchesPage = searchQuery ? true : item.page === currentPage;
      return matchesQuery && matchesPage;
    });

    sandboxGrid.textContent = '';

    if (filtered.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'md:col-span-3 obsidian-card rounded-2xl p-8 text-center text-sm text-slate-400';
      emptyBox.textContent = 'No matching 3D sandboxes found. Try clearing your search filter.';
      sandboxGrid.appendChild(emptyBox);
    } else {
      filtered.forEach(demo => {
        const card = document.createElement('article');
        card.className = 'sandbox-card obsidian-card rounded-2xl p-6 flex flex-col justify-between space-y-4 cursor-context-menu transition';
        card.dataset.demoTitle = demo.title;

        const top = document.createElement('div');
        top.className = 'space-y-2.5';

        const metaRow = document.createElement('div');
        metaRow.className = 'flex items-center justify-between gap-2';

        const tagBadge = document.createElement('span');
        tagBadge.className = 'text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2563EB]/20 text-blue-300 border border-[#2563EB]/40';
        tagBadge.textContent = demo.tag;

        const inspectBtn = document.createElement('button');
        inspectBtn.type = 'button';
        inspectBtn.className = 'min-h-[44px] px-2 text-[11px] font-medium text-slate-400 hover:text-white transition';
        inspectBtn.textContent = 'Inspect ↗';
        inspectBtn.addEventListener('click', () => openSandboxModal(demo));

        metaRow.append(tagBadge, inspectBtn);

        const h3 = document.createElement('h3');
        h3.className = 'text-lg font-semibold text-white';
        h3.textContent = demo.title;

        const p = document.createElement('p');
        p.className = 'text-xs text-slate-400 leading-relaxed';
        p.textContent = demo.summary;

        top.append(metaRow, h3, p);

        const footerRow = document.createElement('div');
        footerRow.className = 'pt-2 flex items-center justify-between border-t border-white/10 text-xs';

        const status = document.createElement('span');
        status.className = 'text-sky-400 font-medium';
        status.textContent = 'Interactive Preview';

        const reqLink = document.createElement('a');
        reqLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Demo Request: ' + demo.title)}`;
        reqLink.className = 'min-h-[44px] inline-flex items-center text-slate-200 hover:text-white underline underline-offset-4';
        reqLink.textContent = 'Request Demo →';

        footerRow.append(status, reqLink);
        card.append(top, footerRow);
        sandboxGrid.appendChild(card);
      });
    }

    if (paginationInfo) {
      paginationInfo.textContent = searchQuery
        ? `Showing ${filtered.length} search result(s) for "${searchQuery}"`
        : `Showing page ${currentPage} of ${totalPages}`;
    }

    if (prevPageBtn) prevPageBtn.disabled = currentPage === 1 || Boolean(searchQuery);
    if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages || Boolean(searchQuery);

    pageNumBtns.forEach(btn => {
      const p = Number(btn.dataset.page);
      btn.className = (p === currentPage && !searchQuery)
        ? 'page-num-btn min-w-[44px] min-h-[44px] rounded-full text-xs font-semibold gradient-accent text-white active:scale-95 transition'
        : 'page-num-btn min-w-[44px] min-h-[44px] rounded-full text-xs font-semibold text-slate-300 hover:bg-white/10 active:scale-95 transition';
    });
  }

  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => {
      if (currentPage > 1) { currentPage--; renderSandboxes(); }
    });
  }
  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => {
      if (currentPage < totalPages) { currentPage++; renderSandboxes(); }
    });
  }
  pageNumBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      currentPage = Number(btn.dataset.page) || 1;
      renderSandboxes();
    });
  });

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      searchQuery = searchInput.value.trim().toLowerCase();
      renderSandboxes();
    });
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderSandboxes();
    });
  }

  if (contextMenu) {
    document.addEventListener('contextmenu', e => {
      const card = e.target.closest('.sandbox-card');
      if (card) {
        e.preventDefault();
        const title = card.dataset.demoTitle;
        activeDemo = sandboxes.find(s => s.title === title) || { title: title || 'Sandbox', tag: '3D Demo', summary: '' };
        const x = Math.max(8, Math.min(e.clientX, window.innerWidth - 232));
        const y = Math.max(8, Math.min(e.clientY, window.innerHeight - 230));
        contextMenu.style.left = `${x}px`;
        contextMenu.style.top = `${y}px`;
        contextMenu.classList.remove('hidden');
      } else {
        contextMenu.classList.add('hidden');
      }
    });

    document.addEventListener('click', e => {
      if (!contextMenu.contains(e.target)) contextMenu.classList.add('hidden');
    });

    if (ctxInspect) {
      ctxInspect.addEventListener('click', () => {
        contextMenu.classList.add('hidden');
        openSandboxModal(activeDemo);
      });
    }

    if (ctxCopyLink) {
      ctxCopyLink.addEventListener('click', () => {
        contextMenu.classList.add('hidden');
        const shareUrl = new URL('#sandboxes', window.location.href).href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(
            () => showToast(`Demo link copied for ${activeDemo ? activeDemo.title : 'Sandbox'}`),
            () => showToast('Copy unavailable in this browser context.')
          );
        } else {
          showToast('Copy unavailable in this browser context.');
        }
      });
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSandboxModal();
      if (contextMenu) contextMenu.classList.add('hidden');
    }
  });

  renderSandboxes();
})();

// 3. Architecture & Stack Switcher
(function initStackTabs() {
  if (typeof tabContent === 'undefined') return;
  const tabBadge = document.getElementById('tab-badge');
  const tabTitle = document.getElementById('tab-title');
  const tabDesc = document.getElementById('tab-desc');
  if (!tabBadge || !tabTitle || !tabDesc) return;

  document.querySelectorAll('input[name="stack-tab"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const data = tabContent[radio.value];
      if (!data) return;
      tabBadge.textContent = data.badge;
      tabTitle.textContent = data.title;
      tabDesc.textContent = data.desc;
    });
  });
})();

// 4. Interactive AEO FAQ Accordion
(function initFaqAccordion() {
  const toggles = document.querySelectorAll('#faq-accordion .faq-toggle');
  if (!toggles.length) return;

  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.classList.toggle('hidden', isExpanded);
      if (icon) icon.textContent = isExpanded ? '+' : '−';
    });
  });
})();

// 5. Forms (Validation, Honeypot, Error-Preserving Submission)
(function initForms() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function submitFormPayload(formEl, payload, statusEl, successText) {
    if (!statusEl) return false;
    const honeypot = formEl.querySelector('input[name="_peakline_hp"]');
    if (honeypot && honeypot.value.trim() !== '') {
      return false;
    }

    statusEl.classList.remove('hidden');

    if (!emailRegex.test(payload.email || '')) {
      statusEl.className = 'text-xs text-rose-400 mt-2';
      statusEl.textContent = 'Please enter a valid email address.';
      return false;
    }

    const submitBtn = formEl.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    statusEl.className = 'text-xs text-slate-300 mt-2';
    statusEl.textContent = 'Sending...';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: payload.email,
          _subject: `PeakLine Web (${payload.form})`,
          source: payload.form
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      statusEl.className = 'text-xs text-emerald-400 mt-2';
      statusEl.textContent = successText;
      return true;
    } catch {
      statusEl.className = 'text-xs text-rose-400 mt-2';
      statusEl.textContent = `Could not send right now. Please email ${CONTACT_EMAIL} or WhatsApp +91 95410 38061.`;
      return false;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  const quickBriefForm = document.getElementById('quick-brief-form');
  if (quickBriefForm) {
    quickBriefForm.addEventListener('submit', async e => {
      e.preventDefault();
      const emailInput = document.getElementById('brief-email');
      const statusEl = document.getElementById('brief-status');
      const email = emailInput ? emailInput.value.trim() : '';
      const ok = await submitFormPayload(
        quickBriefForm,
        { form: 'quick-brief', email },
        statusEl,
        `Scope request received. We will reply from ${CONTACT_EMAIL} or on WhatsApp +91 95410 38061.`
      );
      if (ok) quickBriefForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async e => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const statusEl = document.getElementById('newsletter-msg');
      const email = emailInput ? emailInput.value.trim() : '';
      const ok = await submitFormPayload(
        newsletterForm,
        { form: 'newsletter', email },
        statusEl,
        'Subscribed to PeakLine Web build notes.'
      );
      if (ok) newsletterForm.reset();
    });
  }
})();

// 6. Lightweight 2D Motion Preview Canvas (DPR-scaled, visibility-aware)
(function initSpatialCanvas() {
  const canvas = document.getElementById('spatial-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const shaderToggle = document.getElementById('shader-toggle');
  const gridToggle = document.getElementById('grid-toggle');
  const progressBar = document.getElementById('pipeline-progress-bar');
  const progressLabel = document.getElementById('progress-label');

  let t = 0;
  let isVisible = true;
  let rafId = null;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.max(240, Math.round(rect.width || 420));
    const cssH = Math.max(140, Math.round(rect.height || 176));
    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: cssW, h: cssH };
  }

  function updateReadiness() {
    let val = 70;
    if (shaderToggle && shaderToggle.checked) val += 8;
    if (gridToggle && gridToggle.checked) val += 10;
    if (progressBar) progressBar.style.width = `${val}%`;
    if (progressLabel) progressLabel.textContent = `${val}%`;
    if (prefersReducedMotion) renderFrame();
  }

  if (shaderToggle) shaderToggle.addEventListener('change', updateReadiness);
  if (gridToggle) gridToggle.addEventListener('change', updateReadiness);

  function renderFrame() {
    const { w, h } = resizeCanvas();
    ctx.clearRect(0, 0, w, h);

    if (gridToggle && gridToggle.checked) {
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.22)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    }

    if (shaderToggle && shaderToggle.checked) {
      ctx.shadowColor = '#7C3AED';
      ctx.shadowBlur = 14;
    } else {
      ctx.shadowBlur = 0;
    }

    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, '#2563EB');
    grad.addColorStop(0.5, '#38BDF8');
    grad.addColorStop(1, '#7C3AED');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 20; x <= w - 20; x += 10) {
      const norm = (x - 20) / (w - 40);
      const peakShape = Math.sin(norm * Math.PI * 2 + t) * 26 + (1 - norm) * 70 + 35;
      const y = Math.max(24, Math.min(h - 24, peakShape));
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  function tick() {
    if (!isVisible || document.hidden || prefersReducedMotion) {
      rafId = null;
      return;
    }
    t += 0.02;
    renderFrame();
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (prefersReducedMotion) {
      renderFrame();
      return;
    }
    if (!rafId && isVisible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  if ('IntersectionObserver' in window) {
    const canvasObserver = new IntersectionObserver(entries => {
      isVisible = entries[0] ? entries[0].isIntersecting : true;
      if (isVisible) startLoop();
    }, { threshold: 0.05 });
    canvasObserver.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startLoop();
  });

  window.addEventListener('resize', () => {
    if (prefersReducedMotion) renderFrame();
  });

  updateReadiness();
  startLoop();
})();
