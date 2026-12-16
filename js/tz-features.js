document.addEventListener('DOMContentLoaded', () => {
  const TZ = window.PORTFOLIO_TZ_DATA || {};
  const t = window.t || (k => k);
  const getLang = window.getPortfolioLang || (() => 'en');
  const notify = msg => {
    if (typeof window.showToast === 'function') window.showToast(msg);
  };

  /* =========================================================
   * 1. VOICE-ENABLED ASK JIMSON AI (Feature #4)
   * ========================================================= */
  const aiForm = document.getElementById('aiForm');
  const aiInput = document.getElementById('aiInput');
  const aiSendBtn = document.getElementById('aiSendBtn');
  const aiHeaderActions = document.querySelector('.ai-drawer-header .ai-header-actions');
  const aiDrawerEl = document.querySelector('.ai-drawer');

  let ttsEnabled = false;
  let recognition = null;
  let isListening = false;
  let voiceBtn = null;
  let ttsBtn = null;

  function stopTts() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function speakText(text, lang) {
    if (!ttsEnabled || !('speechSynthesis' in window) || !text) return;
    stopTts();
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'sw' ? 'sw-TZ' : lang === 'fr' ? 'fr-FR' : 'en-US';
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function syncVoiceUiText() {
    if (voiceBtn) {
      const label = isListening ? t('ai_voice_listening') : t('ai_voice_start');
      voiceBtn.setAttribute('aria-label', label);
      voiceBtn.title = label;
    }
    if (ttsBtn) {
      const label = ttsEnabled ? t('ai_tts_on') : t('ai_tts_off');
      ttsBtn.setAttribute('aria-label', label);
      ttsBtn.title = label;
      ttsBtn.classList.toggle('active', ttsEnabled);
    }
  }

  if (aiForm && aiInput && aiSendBtn) {
    voiceBtn = document.createElement('button');
    voiceBtn.type = 'button';
    voiceBtn.id = 'aiVoiceBtn';
    voiceBtn.className = 'ai-voice-btn';
    voiceBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>';
    aiForm.insertBefore(voiceBtn, aiSendBtn);

    voiceBtn.addEventListener('click', () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        notify(t('ai_voice_unsupported'));
        return;
      }

      if (isListening && recognition) {
        try { recognition.stop(); } catch {}
        return;
      }

      recognition = new SpeechRec();
      const lang = getLang();
      recognition.lang = lang === 'sw' ? 'sw-TZ' : lang === 'fr' ? 'fr-FR' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add('listening');
        syncVoiceUiText();
        notify(t('ai_voice_listening'));
      };
      recognition.onresult = e => {
        const transcript = e.results && e.results[0] && e.results[0][0] ? e.results[0][0].transcript : '';
        if (transcript.trim()) {
          aiInput.value = transcript.trim();
          aiForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }
      };
      recognition.onerror = () => {
        notify(t('ai_voice_error'));
      };
      recognition.onend = () => {
        isListening = false;
        voiceBtn.classList.remove('listening');
        syncVoiceUiText();
      };

      try {
        recognition.start();
      } catch {
        isListening = false;
        voiceBtn.classList.remove('listening');
      }
    });
  }

  if (aiHeaderActions) {
    ttsBtn = document.createElement('button');
    ttsBtn.type = 'button';
    ttsBtn.id = 'aiTtsToggle';
    ttsBtn.className = 'ai-tts-btn';
    ttsBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    aiHeaderActions.insertBefore(ttsBtn, aiHeaderActions.firstChild);

    ttsBtn.addEventListener('click', () => {
      ttsEnabled = !ttsEnabled;
      if (!ttsEnabled) stopTts();
      syncVoiceUiText();
      notify(ttsEnabled ? t('ai_tts_on') : t('ai_tts_off'));
    });

    const closeAiBtn = aiDrawerEl ? aiDrawerEl.querySelector('.case-modal-close') : null;
    if (closeAiBtn) closeAiBtn.addEventListener('click', stopTts);
  }

  window.addEventListener('portfolio-ai-reply', e => {
    if (e.detail && e.detail.text) speakText(e.detail.text, e.detail.lang || getLang());
  });
  syncVoiceUiText();

  /* =========================================================
   * 2. DIGITAL BUSINESS CARD MODAL — QR + .VCF (Feature #5)
   * ========================================================= */
  const vcardBackdrop = document.createElement('div');
  vcardBackdrop.id = 'vcardModalBackdrop';
  vcardBackdrop.className = 'vcard-modal-backdrop';
  vcardBackdrop.setAttribute('role', 'dialog');
  vcardBackdrop.setAttribute('aria-modal', 'true');
  vcardBackdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(vcardBackdrop);

  let activeQrMode = 'web';

  function getPortfolioShareUrl() {
    if (window.location.protocol === 'https:') {
      return window.location.origin + '/';
    }
    return 'https://github.com/whildady';
  }

  function renderVCardModal() {
    const wasOpen = vcardBackdrop.classList.contains('open');
    const targetUrl = activeQrMode === 'wa' ? 'https://wa.me/255738050514' : getPortfolioShareUrl();
    const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&bgcolor=ffffff&color=0f172a&margin=8&data=' + encodeURIComponent(targetUrl);

    vcardBackdrop.setAttribute('aria-label', t('vcard_title'));
    vcardBackdrop.innerHTML = `
      <div class="vcard-modal">
        <div class="vcard-modal-header">
          <div>
            <h3>${t('vcard_title')}</h3>
            <p>${t('vcard_subtitle')}</p>
          </div>
          <button type="button" id="vcardCloseBtn" class="case-modal-close" aria-label="Close">&times;</button>
        </div>

        <div class="vcard-identity">
          <img src="assets/images/profile1.jpg" alt="Jimson John Kitinusa" width="64" height="64">
          <div>
            <h4>Jimson John Kitinusa</h4>
            <p class="vcard-role">${t('vcard_role')}</p>
            <p class="vcard-loc">${t('vcard_loc')}</p>
          </div>
        </div>

        <div class="vcard-qr-tabs" role="group">
          <button type="button" class="vcard-qr-tab${activeQrMode === 'web' ? ' active' : ''}" data-qr-mode="web">${t('vcard_qr_tab_web')}</button>
          <button type="button" class="vcard-qr-tab${activeQrMode === 'wa' ? ' active' : ''}" data-qr-mode="wa">${t('vcard_qr_tab_wa')}</button>
        </div>

        <div class="vcard-qr-box">
          <img id="vcardQrImg" src="${qrSrc}" alt="QR Code" width="180" height="180">
          <div id="vcardQrFallback" class="vcard-qr-fallback" style="display:none;">${t('vcard_qr_offline')}</div>
          <span class="vcard-qr-url">${targetUrl}</span>
          <small>${t('vcard_qr_hint')}</small>
        </div>

        <div class="vcard-contact-pills">
          <span>+255 738 050 514</span>
          <span>jimsonjohn014@gmail.com</span>
          <span>github.com/whildady</span>
        </div>

        <div class="vcard-actions">
          <button type="button" id="vcardSaveVcfBtn" class="btn-primary">${t('vcard_save_vcf')}</button>
          <button type="button" id="vcardCopyBtn" class="btn-outline">${t('vcard_copy_link')}</button>
          <button type="button" id="vcardShareBtn" class="btn-outline">${t('vcard_share_btn')}</button>
        </div>
      </div>
    `;

    const qrImg = vcardBackdrop.querySelector('#vcardQrImg');
    const qrFb = vcardBackdrop.querySelector('#vcardQrFallback');
    if (qrImg && qrFb) {
      qrImg.addEventListener('error', () => {
        qrImg.style.display = 'none';
        qrFb.style.display = 'block';
      });
    }

    vcardBackdrop.querySelectorAll('.vcard-qr-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeQrMode = tab.dataset.qrMode || 'web';
        renderVCardModal();
      });
    });

    vcardBackdrop.querySelector('#vcardCloseBtn').addEventListener('click', closeVCardModal);

    vcardBackdrop.querySelector('#vcardSaveVcfBtn').addEventListener('click', () => {
      const vcf = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Kitinusa;Jimson;John;;',
        'FN:Jimson John Kitinusa',
        'TITLE:Data Scientist | GenAI & ML Engineer | Cloud Architect',
        'TEL;TYPE=CELL,VOICE:+255738050514',
        'EMAIL;TYPE=INTERNET:jimsonjohn014@gmail.com',
        'ADR;TYPE=WORK:;;Dar es Salaam;;;Tanzania',
        'URL:https://github.com/whildady',
        'NOTE:Bilingual Data Science, Machine Learning, Gemini AI & Cloud Systems (Dar es Salaam, EAT).',
        'END:VCARD'
      ].join('\r\n');
      const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Jimson-John-Kitinusa.vcf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify(t('vcard_vcf_saved'));
    });

    vcardBackdrop.querySelector('#vcardCopyBtn').addEventListener('click', () => {
      const link = getPortfolioShareUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => notify(t('vcard_copied'))).catch(() => {});
      }
    });

    vcardBackdrop.querySelector('#vcardShareBtn').addEventListener('click', async () => {
      const link = getPortfolioShareUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Jimson John | Data Scientist & AI Engineer',
            text: t('vcard_role'),
            url: link
          });
          return;
        } catch {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => notify(t('vcard_copied'))).catch(() => {});
      }
    });

    if (wasOpen) {
      vcardBackdrop.classList.add('open');
      vcardBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  function openVCardModal() {
    renderVCardModal();
    vcardBackdrop.classList.add('open');
    vcardBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVCardModal() {
    vcardBackdrop.classList.remove('open');
    vcardBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.openVCardModal = openVCardModal;
  renderVCardModal();

  vcardBackdrop.addEventListener('click', e => {
    if (e.target === vcardBackdrop) closeVCardModal();
  });
  document.querySelectorAll('[data-open-vcard]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      openVCardModal();
    });
  });

  /* =========================================================
   * 3. PROJECT COST & TIMELINE ESTIMATOR (Feature #1)
   * ========================================================= */
  const estRoot = document.getElementById('estimator');
  let renderEstimatorFn = null;
  if (estRoot && TZ.ESTIMATOR) {
    const estServicesGrid = document.getElementById('estServicesGrid');
    const estBudgetVal = document.getElementById('estBudgetVal');
    const estTimelineVal = document.getElementById('estTimelineVal');
    const estDeliverablesList = document.getElementById('estDeliverablesList');
    const estWaBtn = document.getElementById('estWaBtn');
    const estPrefillBtn = document.getElementById('estPrefillBtn');

    const selectedModules = new Set(['web', 'ai']);
    let selectedTier = 'pro';
    let selectedSpeed = 'standard';
    let selectedCurr = 'TZS';
    let lastEstSummary = { mods: '', tier: '', speed: '', budget: '', timeline: '' };

    function formatMoney(tzsVal, curr) {
      if (curr === 'USD') {
        const usd = Math.round((tzsVal / TZ.ESTIMATOR.rateTzsPerUsd) / 10) * 10;
        return '$' + usd.toLocaleString();
      }
      const rounded = Math.round(tzsVal / 50000) * 50000;
      if (rounded >= 1000000) {
        const m = (rounded / 1000000).toFixed(rounded % 1000000 === 0 ? 0 : 1);
        return m + 'M TZS';
      }
      return rounded.toLocaleString() + ' TZS';
    }

    function renderEstimator() {
      const lang = getLang();
      const cfg = TZ.ESTIMATOR;
      const lbls = cfg.labels[lang] || cfg.labels.en;

      if (estServicesGrid) {
        estServicesGrid.textContent = '';
        cfg.services.forEach(svc => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const isSel = selectedModules.has(svc.id);
          btn.className = 'est-service-chip' + (isSel ? ' active' : '');
          btn.setAttribute('aria-pressed', String(isSel));

          const nameSpan = document.createElement('span');
          nameSpan.textContent = lbls.serviceNames[svc.id];
          const priceSpan = document.createElement('small');
          priceSpan.textContent = `${formatMoney(svc.minTzs, selectedCurr)} – ${formatMoney(svc.maxTzs, selectedCurr)}`;

          btn.append(nameSpan, priceSpan);
          btn.addEventListener('click', () => {
            if (selectedModules.has(svc.id) && selectedModules.size > 1) {
              selectedModules.delete(svc.id);
            } else {
              selectedModules.add(svc.id);
            }
            renderEstimator();
          });
          estServicesGrid.appendChild(btn);
        });
      }

      const tierMult = cfg.tiers[selectedTier] || cfg.tiers.pro;
      const spdMult = cfg.speeds[selectedSpeed] || cfg.speeds.standard;

      let totalMin = 0;
      let totalMax = 0;
      let totalWeeks = 0;
      const activeSvcs = cfg.services.filter(s => selectedModules.has(s.id));
      const bundleDiscount = activeSvcs.length >= 3 ? 0.92 : 1.0;

      activeSvcs.forEach(s => {
        totalMin += s.minTzs;
        totalMax += s.maxTzs;
        totalWeeks += s.weeks * 0.78;
      });
      totalMin = totalMin * tierMult.mult * spdMult.mult * bundleDiscount;
      totalMax = totalMax * tierMult.mult * spdMult.mult * bundleDiscount;

      const minWeeks = Math.max(1, Math.round(totalWeeks * tierMult.timeMult * spdMult.timeMult));
      const maxWeeks = Math.max(minWeeks + 1, Math.round(minWeeks * 1.35));

      const budgetText = `${formatMoney(totalMin, selectedCurr)} – ${formatMoney(totalMax, selectedCurr)}`;
      const timeText = `${minWeeks}–${maxWeeks} ${lbls.weeksUnit}`;

      if (estBudgetVal) estBudgetVal.textContent = budgetText;
      if (estTimelineVal) estTimelineVal.textContent = timeText;

      if (estDeliverablesList) {
        estDeliverablesList.textContent = '';
        activeSvcs.forEach(s => {
          const li = document.createElement('li');
          li.textContent = lbls.deliverables[s.id];
          estDeliverablesList.appendChild(li);
        });
      }

      const tierLabelMap = { mvp: t('est_tier_mvp'), pro: t('est_tier_pro'), enterprise: t('est_tier_ent') };
      const spdLabelMap = { standard: t('est_spd_std'), fast: t('est_spd_fast') };
      const modNames = activeSvcs.map(s => lbls.serviceNames[s.id]).join(', ');

      lastEstSummary = {
        mods: modNames,
        tier: tierLabelMap[selectedTier],
        speed: spdLabelMap[selectedSpeed],
        budget: budgetText,
        timeline: timeText
      };

      if (estWaBtn) {
        const waMsg = lbls.waMessage(lastEstSummary.mods, lastEstSummary.tier, lastEstSummary.speed, budgetText, timeText);
        estWaBtn.href = 'https://wa.me/255738050514?text=' + encodeURIComponent(waMsg);
      }
    }

    estRoot.querySelectorAll('[data-est-tier]').forEach(btn => {
      btn.addEventListener('click', () => {
        estRoot.querySelectorAll('[data-est-tier]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedTier = btn.dataset.estTier;
        renderEstimator();
      });
    });

    estRoot.querySelectorAll('[data-est-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        estRoot.querySelectorAll('[data-est-speed]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSpeed = btn.dataset.estSpeed;
        renderEstimator();
      });
    });

    estRoot.querySelectorAll('[data-est-curr]').forEach(btn => {
      btn.addEventListener('click', () => {
        estRoot.querySelectorAll('[data-est-curr]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCurr = btn.dataset.estCurr;
        renderEstimator();
      });
    });

    if (estPrefillBtn) {
      estPrefillBtn.addEventListener('click', () => {
        const lang = getLang();
        const lbls = TZ.ESTIMATOR.labels[lang] || TZ.ESTIMATOR.labels.en;
        const msgBox = document.getElementById('message');
        const formWrap = document.getElementById('portfolioContactForm');
        if (msgBox) {
          msgBox.value = lbls.formPrefix(
            lastEstSummary.mods,
            lastEstSummary.tier,
            lastEstSummary.speed,
            lastEstSummary.budget,
            lastEstSummary.timeline
          );
          if (formWrap) formWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => msgBox.focus(), 350);
          notify(t('est_prefill_toast'));
        }
      });
    }

    renderEstimatorFn = renderEstimator;
    renderEstimator();
  }

  /* =========================================================
   * 4. FINTECH MOBILE MONEY FRAUD & CREDIT LAB (Feature #2)
   * ========================================================= */
  const ftRoot = document.getElementById('fintech-demo');
  let renderFintechFn = null;
  if (ftRoot && TZ.FINTECH_DEMO) {
    const ftTabs = ftRoot.querySelectorAll('[data-fintech-tab]');
    const fraudPanel = document.getElementById('ftPanelFraud');
    const creditPanel = document.getElementById('ftPanelCredit');
    const CIRC = 2 * Math.PI * 56;

    // Fraud controls
    const ftAmount = document.getElementById('ftAmount');
    const ftHour = document.getElementById('ftHour');
    const ftVelocity = document.getElementById('ftVelocity');
    const ftNewRecip = document.getElementById('ftNewRecip');
    const ftFraudFill = document.getElementById('ftFraudGaugeFill');
    const ftFraudVal = document.getElementById('ftFraudGaugeVal');
    const ftFraudBadge = document.getElementById('ftFraudBadge');
    const ftFraudFactors = document.getElementById('ftFraudFactors');
    const ftFraudAdvice = document.getElementById('ftFraudAdvice');

    // Credit controls
    const ftTurnover = document.getElementById('ftTurnover');
    const ftBizAge = document.getElementById('ftBizAge');
    const ftRepay = document.getElementById('ftRepay');
    const ftDebt = document.getElementById('ftDebt');
    const ftCreditFill = document.getElementById('ftCreditGaugeFill');
    const ftCreditVal = document.getElementById('ftCreditGaugeVal');
    const ftCreditBadge = document.getElementById('ftCreditBadge');
    const ftCreditLimit = document.getElementById('ftCreditLimit');
    const ftCreditFactors = document.getElementById('ftCreditFactors');
    const ftCreditAdvice = document.getElementById('ftCreditAdvice');

    if (ftFraudFill) ftFraudFill.style.strokeDasharray = String(CIRC);
    if (ftCreditFill) ftCreditFill.style.strokeDasharray = String(CIRC);

    function updateFraudSim() {
      if (!ftAmount || !ftHour || !ftVelocity || !ftNewRecip) return;
      const fd = TZ.FINTECH_DEMO[getLang()] || TZ.FINTECH_DEMO.en;
      const amt = Number(ftAmount.value);
      const hr = Number(ftHour.value);
      const vel = Number(ftVelocity.value);
      const isNew = ftNewRecip.checked;

      const amtValEl = document.getElementById('ftAmountVal');
      const hrValEl = document.getElementById('ftHourVal');
      const velValEl = document.getElementById('ftVelocityVal');
      if (amtValEl) amtValEl.textContent = amt.toLocaleString() + ' TZS';
      if (hrValEl) hrValEl.textContent = String(hr).padStart(2, '0') + ':00 EAT';
      if (velValEl) velValEl.textContent = vel + ' ' + fd.txUnit;

      const isNight = hr >= 22 || hr <= 4;
      const z = -2.2 + (amt / 950000) + (isNight ? 1.45 : -0.25) + (vel * 0.42) + (isNew ? 1.35 : 0);
      const risk = Math.min(98, Math.max(4, Math.round((1 / (1 + Math.exp(-z))) * 100)));

      if (ftFraudFill) {
        ftFraudFill.style.strokeDashoffset = String(CIRC * (1 - risk / 100));
        ftFraudFill.style.stroke = risk >= 70 ? '#ef4444' : risk >= 35 ? '#f59e0b' : '#10b981';
      }
      if (ftFraudVal) ftFraudVal.textContent = risk + '%';

      if (ftFraudBadge) {
        if (risk >= 70) {
          ftFraudBadge.textContent = fd.fraudHigh;
          ftFraudBadge.style.background = 'rgba(239, 68, 68, 0.2)';
          ftFraudBadge.style.color = '#fca5a5';
        } else if (risk >= 35) {
          ftFraudBadge.textContent = fd.fraudMed;
          ftFraudBadge.style.background = 'rgba(245, 158, 11, 0.2)';
          ftFraudBadge.style.color = '#fcd34d';
        } else {
          ftFraudBadge.textContent = fd.fraudLow;
          ftFraudBadge.style.background = 'rgba(16, 185, 129, 0.2)';
          ftFraudBadge.style.color = '#6ee7b7';
        }
      }

      const sigs = [];
      if (amt >= 1200000) sigs.push(fd.sigAmt(amt));
      if (isNight) sigs.push(fd.sigNight(hr));
      if (vel >= 4) sigs.push(fd.sigVel(vel));
      if (isNew) sigs.push(fd.sigNew);
      if (!sigs.length) sigs.push(fd.sigSafe);

      if (ftFraudFactors) ftFraudFactors.textContent = fd.fraudPrefix + sigs.join(', ') + '.';
      if (ftFraudAdvice) ftFraudAdvice.textContent = risk >= 70 ? fd.advBlock : risk >= 35 ? fd.advStep : fd.advApprove;
    }

    function updateCreditSim() {
      if (!ftTurnover || !ftBizAge || !ftRepay || !ftDebt) return;
      const fd = TZ.FINTECH_DEMO[getLang()] || TZ.FINTECH_DEMO.en;
      const turn = Number(ftTurnover.value);
      const age = Number(ftBizAge.value);
      const repay = Number(ftRepay.value);
      const debt = Number(ftDebt.value);

      const turnEl = document.getElementById('ftTurnoverVal');
      const ageEl = document.getElementById('ftBizAgeVal');
      const repayEl = document.getElementById('ftRepayVal');
      const debtEl = document.getElementById('ftDebtVal');
      if (turnEl) turnEl.textContent = turn.toLocaleString() + ' TZS';
      if (ageEl) ageEl.textContent = age + ' ' + fd.yrUnit;
      if (repayEl) repayEl.textContent = repay + '%';
      if (debtEl) debtEl.textContent = debt + '%';

      const normScore = 300
        + Math.min(180, (turn / 12000000) * 180)
        + Math.min(120, (age / 48) * 120)
        + Math.min(200, ((repay - 50) / 50) * 200)
        + Math.max(0, 50 - debt * 0.7);
      const score = Math.min(850, Math.max(320, Math.round(normScore)));
      const pct = (score - 300) / 550;

      if (ftCreditFill) {
        ftCreditFill.style.strokeDashoffset = String(CIRC * (1 - pct));
        ftCreditFill.style.stroke = score >= 710 ? '#10b981' : score >= 580 ? '#f59e0b' : '#ef4444';
      }
      if (ftCreditVal) ftCreditVal.textContent = String(score);

      const mult = score >= 710 ? 0.45 : score >= 580 ? 0.25 : 0.1;
      const limitTzs = Math.round((turn * mult) / 50000) * 50000;
      if (ftCreditLimit) ftCreditLimit.textContent = limitTzs.toLocaleString() + ' TZS';

      if (ftCreditBadge) {
        if (score >= 710) {
          ftCreditBadge.textContent = fd.creditTierA;
          ftCreditBadge.style.background = 'rgba(16, 185, 129, 0.2)';
          ftCreditBadge.style.color = '#6ee7b7';
        } else if (score >= 580) {
          ftCreditBadge.textContent = fd.creditTierB;
          ftCreditBadge.style.background = 'rgba(245, 158, 11, 0.2)';
          ftCreditBadge.style.color = '#fcd34d';
        } else {
          ftCreditBadge.textContent = fd.creditTierC;
          ftCreditBadge.style.background = 'rgba(239, 68, 68, 0.2)';
          ftCreditBadge.style.color = '#fca5a5';
        }
      }

      const csigs = [];
      csigs.push(turn >= 3500000 ? fd.sigTurnGood(turn) : fd.sigTurnLow(turn));
      csigs.push(age >= 18 ? fd.sigAgeGood(age) : fd.sigAgeLow(age));
      csigs.push(repay >= 85 ? fd.sigRepayGood(repay) : fd.sigRepayLow(repay));
      if (debt >= 40) csigs.push(fd.sigDebtHigh(debt));

      if (ftCreditFactors) ftCreditFactors.textContent = fd.creditPrefix + csigs.join(', ') + '.';
      if (ftCreditAdvice) ftCreditAdvice.textContent = score >= 710 ? fd.creditAdvA : score >= 580 ? fd.creditAdvB : fd.creditAdvC;
    }

    ftTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        ftTabs.forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        const which = tab.dataset.fintechTab;
        if (fraudPanel && creditPanel) {
          fraudPanel.style.display = which === 'fraud' ? '' : 'none';
          creditPanel.style.display = which === 'credit' ? '' : 'none';
        }
      });
    });

    [ftAmount, ftHour, ftVelocity, ftNewRecip].forEach(el => el && el.addEventListener('input', updateFraudSim));
    if (ftNewRecip) ftNewRecip.addEventListener('change', updateFraudSim);
    [ftTurnover, ftBizAge, ftRepay, ftDebt].forEach(el => el && el.addEventListener('input', updateCreditSim));

    ftRoot.querySelectorAll('[data-ft-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        ftRoot.querySelectorAll('[data-ft-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const p = btn.dataset.ftPreset;
        if (p === 'wakala') { ftAmount.value = 180000; ftHour.value = 13; ftVelocity.value = 1; ftNewRecip.checked = false; }
        else if (p === 'night') { ftAmount.value = 1450000; ftHour.value = 2; ftVelocity.value = 5; ftNewRecip.checked = false; }
        else if (p === 'sim') { ftAmount.value = 3800000; ftHour.value = 1; ftVelocity.value = 7; ftNewRecip.checked = true; }
        updateFraudSim();
      });
    });

    ftRoot.querySelectorAll('[data-ft-credit-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        ftRoot.querySelectorAll('[data-ft-credit-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const p = btn.dataset.ftCreditPreset;
        if (p === 'micro') { ftTurnover.value = 1800000; ftBizAge.value = 8; ftRepay.value = 82; ftDebt.value = 38; }
        else if (p === 'grow') { ftTurnover.value = 6200000; ftBizAge.value = 22; ftRepay.value = 93; ftDebt.value = 22; }
        else if (p === 'est') { ftTurnover.value = 13500000; ftBizAge.value = 44; ftRepay.value = 98; ftDebt.value = 14; }
        updateCreditSim();
      });
    });

    renderFintechFn = () => { updateFraudSim(); updateCreditSim(); };
    renderFintechFn();
  }

  /* =========================================================
   * 5. TANZANIA REGIONAL BI DASHBOARD (Feature #3)
   * ========================================================= */
  const biRoot = document.getElementById('tz-bi-dashboard');
  let renderBiFn = null;
  if (biRoot && TZ.BI_DASHBOARD) {
    const biRegionSel = document.getElementById('biRegionSelect');
    const biSectorSel = document.getElementById('biSectorSelect');
    const biExportBtn = document.getElementById('biExportCsvBtn');
    const biKpiRev = document.getElementById('biKpiRev');
    const biKpiGrowth = document.getElementById('biKpiGrowth');
    const biKpiAcc = document.getElementById('biKpiAccounts');
    const biKpiForecast = document.getElementById('biKpiForecast');
    const biChartWrap = document.getElementById('biChartSvgWrap');
    const biChartLegend = document.getElementById('biChartLegend');
    const biTableBody = document.getElementById('biTableBody');

    function getFilteredRows() {
      const reg = biRegionSel ? biRegionSel.value : 'all';
      const sec = biSectorSel ? biSectorSel.value : 'all';
      return TZ.BI_DASHBOARD.rows.filter(r =>
        (reg === 'all' || r.regionKey === reg) && (sec === 'all' || r.sectorKey === sec)
      );
    }

    function renderBiDashboard() {
      const lang = getLang();
      const bi = TZ.BI_DASHBOARD;
      let rows = getFilteredRows();
      if (!rows.length) rows = bi.rows;

      const totalRevM = rows.reduce((s, r) => s + r.revM, 0);
      const totalAcc = rows.reduce((s, r) => s + r.accounts, 0);
      const avgGrowth = (rows.reduce((s, r) => s + r.growth, 0) / rows.length).toFixed(1);
      const trendSums = [0, 1, 2, 3, 4, 5, 6].map(idx => rows.reduce((s, r) => s + r.trend[idx], 0));
      const forecastM = trendSums[6];

      if (biKpiRev) biKpiRev.textContent = totalRevM.toLocaleString() + 'M TZS';
      if (biKpiGrowth) biKpiGrowth.textContent = '+' + avgGrowth + '%';
      if (biKpiAcc) biKpiAcc.textContent = totalAcc.toLocaleString();
      if (biKpiForecast) biKpiForecast.textContent = forecastM.toLocaleString() + 'M TZS';

      if (biChartLegend) biChartLegend.textContent = bi.forecastTag[lang] || bi.forecastTag.en;

      // Responsive SVG Bar + Trend chart
      if (biChartWrap) {
        const months = bi.months[lang] || bi.months.en;
        const maxVal = Math.max(...trendSums, 100);
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 640 210');
        svg.setAttribute('class', 'bi-svg-chart');

        const padL = 42;
        const padB = 30;
        const chartW = 580;
        const chartH = 155;
        const stepX = chartW / months.length;

        const points = [];
        trendSums.forEach((val, idx) => {
          const barH = Math.max(10, (val / maxVal) * chartH);
          const x = padL + idx * stepX + 14;
          const y = 18 + (chartH - barH);
          const w = Math.max(26, stepX - 28);
          const isForecast = idx === trendSums.length - 1;

          const rect = document.createElementNS(svgNS, 'rect');
          rect.setAttribute('x', String(x));
          rect.setAttribute('y', String(y));
          rect.setAttribute('width', String(w));
          rect.setAttribute('height', String(barH));
          rect.setAttribute('rx', '6');
          rect.setAttribute('fill', isForecast ? '#06b6d4' : '#10b981');
          rect.setAttribute('opacity', isForecast ? '0.95' : '0.82');
          svg.appendChild(rect);

          const valTxt = document.createElementNS(svgNS, 'text');
          valTxt.setAttribute('x', String(x + w / 2));
          valTxt.setAttribute('y', String(y - 5));
          valTxt.setAttribute('text-anchor', 'middle');
          valTxt.setAttribute('font-size', '11');
          valTxt.setAttribute('fill', '#cbd5e1');
          valTxt.setAttribute('font-family', 'Roboto Mono, monospace');
          valTxt.textContent = String(val) + 'M';
          svg.appendChild(valTxt);

          const lblTxt = document.createElementNS(svgNS, 'text');
          lblTxt.setAttribute('x', String(x + w / 2));
          lblTxt.setAttribute('y', String(18 + chartH + 20));
          lblTxt.setAttribute('text-anchor', 'middle');
          lblTxt.setAttribute('font-size', '12');
          lblTxt.setAttribute('fill', isForecast ? '#67e8f9' : '#94a3b8');
          lblTxt.textContent = months[idx];
          svg.appendChild(lblTxt);

          points.push(`${x + w / 2},${y}`);
        });

        const poly = document.createElementNS(svgNS, 'polyline');
        poly.setAttribute('fill', 'none');
        poly.setAttribute('stroke', '#34d399');
        poly.setAttribute('stroke-width', '2.2');
        poly.setAttribute('stroke-dasharray', '4 3');
        poly.setAttribute('points', points.join(' '));
        svg.appendChild(poly);

        biChartWrap.textContent = '';
        biChartWrap.appendChild(svg);
      }

      if (biTableBody) {
        const sNames = bi.sectorNames[lang] || bi.sectorNames.en;
        biTableBody.textContent = '';
        rows.forEach(r => {
          const tr = document.createElement('tr');
          const c1 = document.createElement('td'); c1.textContent = r.region;
          const c2 = document.createElement('td'); c2.textContent = sNames[r.sectorKey] || r.sectorKey;
          const c3 = document.createElement('td'); c3.textContent = r.revM.toLocaleString() + 'M TZS';
          const c4 = document.createElement('td'); c4.textContent = '+' + r.growth + '%'; c4.className = 'bi-pos';
          const c5 = document.createElement('td'); c5.textContent = r.accounts.toLocaleString();
          tr.append(c1, c2, c3, c4, c5);
          biTableBody.appendChild(tr);
        });
      }
    }

    if (biRegionSel) biRegionSel.addEventListener('change', renderBiDashboard);
    if (biSectorSel) biSectorSel.addEventListener('change', renderBiDashboard);

    if (biExportBtn) {
      biExportBtn.addEventListener('click', () => {
        const lang = getLang();
        const sNames = TZ.BI_DASHBOARD.sectorNames[lang] || TZ.BI_DASHBOARD.sectorNames.en;
        let rows = getFilteredRows();
        if (!rows.length) rows = TZ.BI_DASHBOARD.rows;
        const header = ['Region', 'Sector', 'Monthly Volume (Million TZS)', 'YoY Growth (%)', 'Active Accounts', 'Next-Month ML Forecast (Million TZS)'];
        const lines = [header.join(',')];
        rows.forEach(r => {
          lines.push([
            `"${r.region}"`,
            `"${sNames[r.sectorKey] || r.sectorKey}"`,
            r.revM,
            r.growth,
            r.accounts,
            r.trend[6]
          ].join(','));
        });
        const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tanzania-bi-report-2026.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        notify(t('bi_csv_toast'));
      });
    }

    renderBiFn = renderBiDashboard;
    renderBiDashboard();
  }

  /* =========================================================
   * 6. QUICK DISCOVERY CALL SCHEDULER (Feature #6)
   * ========================================================= */
  const schedRoot = document.getElementById('book-call');
  let renderSchedFn = null;
  if (schedRoot && TZ.SCHEDULER) {
    const dateGrid = document.getElementById('schedDateGrid');
    const timeGrid = document.getElementById('schedTimeGrid');
    const nameInput = document.getElementById('schedName');
    const noteInput = document.getElementById('schedNote');
    const summaryVal = document.getElementById('schedSummaryVal');
    const waBtn = document.getElementById('schedWaBtn');
    const icsBtn = document.getElementById('schedIcsBtn');

    function getUpcomingWeekdays(count) {
      const list = [];
      const cur = new Date();
      cur.setDate(cur.getDate() + 1);
      while (list.length < count) {
        const day = cur.getDay();
        if (day !== 0 && day !== 6) {
          list.push(new Date(cur.getTime()));
        }
        cur.setDate(cur.getDate() + 1);
      }
      return list;
    }

    const dates = getUpcomingWeekdays(5);
    let selectedDateIdx = 0;
    let selectedTime = TZ.SCHEDULER.slots[1];
    let selectedTypeKey = 'sched_t_15';
    let selectedChanKey = 'sched_c_meet';

    function formatUtcIcsStamp(dateObj, timeHHMM, addMinutes) {
      const [hh, mm] = timeHHMM.split(':').map(Number);
      // EAT is UTC+3 => UTC hour = hh - 3
      const utc = new Date(Date.UTC(
        dateObj.getFullYear(),
        dateObj.getMonth(),
        dateObj.getDate(),
        hh - 3,
        mm + (addMinutes || 0),
        0
      ));
      const p = n => String(n).padStart(2, '0');
      return `${utc.getUTCFullYear()}${p(utc.getUTCMonth() + 1)}${p(utc.getUTCDate())}T${p(utc.getUTCHours())}${p(utc.getUTCMinutes())}00Z`;
    }

    function renderScheduler() {
      const lang = getLang();
      const loc = TZ.SCHEDULER.localeMap[lang] || 'en-GB';
      const chosenDate = dates[selectedDateIdx] || dates[0];
      const dateStr = chosenDate.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' });

      if (dateGrid) {
        dateGrid.textContent = '';
        dates.forEach((d, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sched-slot-btn' + (idx === selectedDateIdx ? ' active' : '');
          btn.textContent = d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' });
          btn.addEventListener('click', () => {
            selectedDateIdx = idx;
            renderScheduler();
          });
          dateGrid.appendChild(btn);
        });
      }

      if (timeGrid) {
        timeGrid.textContent = '';
        TZ.SCHEDULER.slots.forEach(slot => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sched-slot-btn' + (slot === selectedTime ? ' active' : '');
          btn.textContent = slot + ' EAT';
          btn.addEventListener('click', () => {
            selectedTime = slot;
            renderScheduler();
          });
          timeGrid.appendChild(btn);
        });
      }

      const typeLbl = t(selectedTypeKey);
      const chanLbl = t(selectedChanKey);
      const userName = nameInput ? nameInput.value.trim() : '';
      const userNote = noteInput ? noteInput.value.trim() : '';

      if (summaryVal) {
        summaryVal.textContent = `${typeLbl} • ${chanLbl} • ${dateStr} (${selectedTime} EAT)`;
      }

      if (waBtn) {
        const sTxt = TZ.SCHEDULER.text[lang] || TZ.SCHEDULER.text.en;
        const msg = sTxt.waMsg(typeLbl, chanLbl, dateStr, selectedTime, userName, userNote);
        waBtn.href = 'https://wa.me/255738050514?text=' + encodeURIComponent(msg);
      }
    }

    schedRoot.querySelectorAll('[data-sched-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        schedRoot.querySelectorAll('[data-sched-type]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedTypeKey = btn.dataset.schedType;
        renderScheduler();
      });
    });

    schedRoot.querySelectorAll('[data-sched-chan]').forEach(btn => {
      btn.addEventListener('click', () => {
        schedRoot.querySelectorAll('[data-sched-chan]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedChanKey = btn.dataset.schedChan;
        renderScheduler();
      });
    });

    if (nameInput) nameInput.addEventListener('input', renderScheduler);
    if (noteInput) noteInput.addEventListener('input', renderScheduler);

    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        const lang = getLang();
        const sTxt = TZ.SCHEDULER.text[lang] || TZ.SCHEDULER.text.en;
        const chosenDate = dates[selectedDateIdx] || dates[0];
        const duration = selectedTypeKey === 'sched_t_15' ? 15 : 30;
        const dtStart = formatUtcIcsStamp(chosenDate, selectedTime, 0);
        const dtEnd = formatUtcIcsStamp(chosenDate, selectedTime, duration);
        const typeLbl = t(selectedTypeKey);
        const chanLbl = t(selectedChanKey);
        const userName = nameInput ? nameInput.value.trim() : '';
        const userNote = noteInput ? noteInput.value.trim() : '';

        const icsContent = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Jimson John Portfolio//EAT Scheduler//EN',
          'BEGIN:VEVENT',
          `UID:jimson-call-${Date.now()}@portfolio`,
          `DTSTAMP:${dtStart}`,
          `DTSTART:${dtStart}`,
          `DTEND:${dtEnd}`,
          `SUMMARY:${sTxt.icsTitle(typeLbl)}`,
          `DESCRIPTION:${sTxt.icsDesc(chanLbl, userName, userNote)}`,
          `LOCATION:${chanLbl}`,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jimson-discovery-call.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        notify(t('sched_ics_toast'));
      });
    }

    renderSchedFn = renderScheduler;
    renderScheduler();
  }

  /* =========================================================
   * 7. TECH INSIGHTS MODAL READER (Feature #8)
   * ========================================================= */
  const insightBackdrop = document.createElement('div');
  insightBackdrop.id = 'insightModalBackdrop';
  insightBackdrop.className = 'case-modal-backdrop';
  insightBackdrop.setAttribute('role', 'dialog');
  insightBackdrop.setAttribute('aria-modal', 'true');
  insightBackdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(insightBackdrop);

  let activeInsightId = null;

  function renderInsightModal(id) {
    if (!TZ.INSIGHTS) return false;
    const langSet = TZ.INSIGHTS[getLang()] || TZ.INSIGHTS.en;
    const art = langSet[id];
    if (!art) return false;
    activeInsightId = id;

    insightBackdrop.innerHTML = `
      <div class="case-modal insight-modal">
        <div class="case-modal-header">
          <div>
            <span class="case-modal-category">${art.category} &bull; ${art.readTime}</span>
            <h3 class="case-modal-title">${art.title}</h3>
          </div>
          <button type="button" id="insightCloseBtn" class="case-modal-close" aria-label="Close">&times;</button>
        </div>
        <p class="case-modal-summary">${art.summary}</p>
        <div class="insight-sections" id="insightSectionsWrap"></div>
        <div class="insight-takeaways-box">
          <h4>${t('ins_takeaways_lbl')}</h4>
          <ul id="insightTakeawaysList"></ul>
        </div>
        <div class="case-modal-footer">
          <button type="button" id="insightCopyBtn" class="btn-outline">${t('ins_copy_btn')}</button>
          <a href="contact.html#estimator" class="btn-primary">${t('ins_discuss_btn')}</a>
        </div>
      </div>
    `;

    const secWrap = insightBackdrop.querySelector('#insightSectionsWrap');
    art.sections.forEach(s => {
      const box = document.createElement('div');
      box.className = 'case-modal-block';
      const h = document.createElement('h4'); h.textContent = s.heading;
      const p = document.createElement('p'); p.textContent = s.body;
      box.append(h, p);
      secWrap.appendChild(box);
    });

    const tkList = insightBackdrop.querySelector('#insightTakeawaysList');
    art.takeaways.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      tkList.appendChild(li);
    });

    insightBackdrop.querySelector('#insightCloseBtn').addEventListener('click', closeInsightModal);
    insightBackdrop.querySelector('#insightCopyBtn').addEventListener('click', () => {
      const summary = `${art.title}\n${art.summary}\n- ` + art.takeaways.join('\n- ');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(() => notify(t('ins_copied_toast'))).catch(() => {});
      }
    });
    return true;
  }

  function openInsightModal(id) {
    if (!renderInsightModal(id)) return;
    insightBackdrop.classList.add('open');
    insightBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeInsightModal() {
    activeInsightId = null;
    insightBackdrop.classList.remove('open');
    insightBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.openInsightModal = openInsightModal;

  insightBackdrop.addEventListener('click', e => {
    if (e.target === insightBackdrop) closeInsightModal();
  });

  document.querySelectorAll('[data-insight-id]').forEach(btn => {
    btn.addEventListener('click', () => openInsightModal(btn.dataset.insightId));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (vcardBackdrop.classList.contains('open')) closeVCardModal();
      if (insightBackdrop.classList.contains('open')) closeInsightModal();
    }
  });

  /* =========================================================
   * 8. GLOBAL LANGUAGE SWITCH SYNC
   * ========================================================= */
  window.addEventListener('portfolio-lang-change', () => {
    syncVoiceUiText();
    renderVCardModal();
    if (renderEstimatorFn) renderEstimatorFn();
    if (renderFintechFn) renderFintechFn();
    if (renderBiFn) renderBiFn();
    if (renderSchedFn) renderSchedFn();
    if (activeInsightId && insightBackdrop.classList.contains('open')) {
      renderInsightModal(activeInsightId);
    }
  });
});
