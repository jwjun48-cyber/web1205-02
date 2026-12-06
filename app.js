document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. Scroll Progress Bar & Parallax Spheres
     -------------------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxSpheres = document.querySelectorAll('[data-parallax]');

  const updateScrollEffects = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;

    parallaxSpheres.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0');
      el.style.transform = `translateY(${scrollTop * speed}px)`;
    });
  };
  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* --------------------------------------------------------------------------
     2. Reveal Observer + Donut & Dual Bar Chart Animations
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const marketDonutCircle = document.getElementById('marketDonutCircle');
  const dualBarSection = document.getElementById('dualBarSection');
  let chartsAnimated = false;

  const animateCharts = () => {
    if (chartsAnimated) return;
    chartsAnimated = true;
    if (marketDonutCircle) {
      // Circumference = 2 * pi * 84 = 527.78; 78% fill => offset = 527.78 * (1 - 0.78) = 116.11
      marketDonutCircle.style.strokeDashoffset = '116.11';
    }
    if (dualBarSection) {
      dualBarSection.querySelectorAll('.bar-fill[data-width]').forEach((bar) => {
        bar.style.width = bar.dataset.width;
      });
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.id === 'market') animateCharts();
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));

  /* --------------------------------------------------------------------------
     3. Motion Graphic Video Controls
     -------------------------------------------------------------------------- */
  const video = document.getElementById('motionVideo');
  const togglePlayBtn = document.getElementById('togglePlayBtn');
  const toggleMuteBtn = document.getElementById('toggleMuteBtn');
  const restartVideoBtn = document.getElementById('restartVideoBtn');
  const speedControls = document.getElementById('speedControls');

  if (video) {
    togglePlayBtn?.addEventListener('click', () => {
      if (video.paused) video.play();
      else video.pause();
    });

    toggleMuteBtn?.addEventListener('click', () => {
      video.muted = !video.muted;
      toggleMuteBtn.classList.toggle('active', video.muted);
      toggleMuteBtn.textContent = video.muted ? '음소거 해제' : '음소거 전환';
    });

    restartVideoBtn?.addEventListener('click', () => {
      video.currentTime = 0;
      video.play();
    });

    speedControls?.querySelectorAll('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = parseFloat(btn.dataset.speed);
        video.playbackRate = rate;
        speedControls.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Mechanism Interactive Tabs (GLP-1 / GIP / Synergy)
     -------------------------------------------------------------------------- */
  const mechData = {
    glp1: {
      title: '중추 식욕 억제 및 포만감 유지',
      desc: '뇌의 식욕 중추에 직접 작용해 배고픔 신호를 줄이고 위 배출 속도를 늦춰 적은 식사량으로도 포만감을 오래 유지합니다.'
    },
    gip: {
      title: '인슐린 분비 촉진 및 체지방 대사 조절',
      desc: '혈당 농도에 반응하여 인슐린 분비를 정교하게 촉진하고, 지방 조직의 대사 균형을 개선해 인슐린 저항성을 낮춥니다.'
    },
    synergy: {
      title: '이중 작용 시너지: 감량률 22.5% & HbA1c 2.4% 개선',
      desc: '단일 GLP-1 작용제의 한계를 넘어, 최고 용량 72주 기준 평균 22.5% 체중 감량과 대사 지표 전반의 정상화를 달성합니다.'
    }
  };

  const mechDetailBox = document.getElementById('mechDetailBox');
  document.querySelectorAll('.mech-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mech-tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const item = mechData[btn.dataset.mech];
      if (item && mechDetailBox) {
        mechDetailBox.innerHTML = `
          <h4 style="font-size: 1.08rem; font-weight: 800; color: #FF6B1A; margin-bottom: 6px;">${item.title}</h4>
          <p style="font-size: 0.94rem; color: var(--text-secondary);">${item.desc}</p>
        `;
      }
    });
  });

  /* --------------------------------------------------------------------------
     5. 4-Step Titration Protocol Selector
     -------------------------------------------------------------------------- */
  const stepDetails = [
    {
      tag: 'STEP 01 · 1~4주차 (2.5mg)',
      title: '초기 신체 적응기 — 위장관 부담 최소화',
      desc: '약물에 신체가 적응하는 시작 용량으로, 체중 감량 목적보다 구역·구토 등 위장관 이상반응을 예방하는 데 초점을 둡니다.',
      badge: '주 1회 동일 요일 투여 권장'
    },
    {
      tag: 'STEP 02 · 5~8주차 (5.0mg)',
      title: '초기 유지 용량 도달 — 대사·식욕 조절 본격화',
      desc: '본격적인 혈당 강하 및 식욕 억제 효과가 안정적으로 나타나기 시작하는 첫 번째 유지 용량 단계입니다.',
      badge: '4주 경과 후 내약성 확인'
    },
    {
      tag: 'STEP 03 · 9~12주차 (7.5~10mg)',
      title: '체중 감량 가속화 — 단백질·수분 관리 핵심',
      desc: '감량 속도가 빨라지는 시기로 근손실(제지방 감소) 방어를 위해 체중 1kg당 1.2g 단백질 섭취와 근력 운동이 필수입니다.',
      badge: '소량 다빈도 식사 유지'
    },
    {
      tag: 'STEP 04 · 13주차 이후 (최대 15mg)',
      title: '개인별 맞춤 최대 효과 — 전문의 모니터링',
      desc: '환자 반응과 내약성에 따라 12.5~15mg까지 조절하며, 임의 증량·중단 없이 정기 진료로 유지 전략을 수립합니다.',
      badge: '임의 용량 조절 절대 금지'
    }
  ];

  const stepDetailBanner = document.getElementById('stepDetailBanner');
  document.querySelectorAll('#titrationCards .step-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#titrationCards .step-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      const info = stepDetails[parseInt(card.dataset.step, 10)];
      if (info && stepDetailBanner) {
        stepDetailBanner.innerHTML = `
          <div>
            <span style="font-size: 0.82rem; font-weight: 800; color: #FF6B1A;">${info.tag}</span>
            <h4 style="font-size: 1.15rem; font-weight: 800; margin: 4px 0;">${info.title}</h4>
            <p style="font-size: 0.92rem; color: var(--text-secondary);">${info.desc}</p>
          </div>
          <div class="meta-pill" style="margin-bottom: 0; background: #FFFFFF;">${info.badge}</div>
        `;
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. Protein & Hydration Calculator (1.2g/kg)
     -------------------------------------------------------------------------- */
  const weightRange = document.getElementById('weightRange');
  const weightInput = document.getElementById('weightInput');
  const proteinTarget = document.getElementById('proteinTarget');

  const syncWeight = (val) => {
    const num = Math.min(200, Math.max(35, Number(val) || 75));
    if (weightRange) weightRange.value = Math.min(150, Math.max(45, num));
    if (weightInput) weightInput.value = num;
    if (proteinTarget) proteinTarget.textContent = `${Math.round(num * 1.2)}g+`;
  };

  weightRange?.addEventListener('input', (e) => syncWeight(e.target.value));
  weightInput?.addEventListener('input', (e) => syncWeight(e.target.value));

  /* --------------------------------------------------------------------------
     7. Contraindication & Caution Interactive Screening Checklist
     -------------------------------------------------------------------------- */
  const screeningData = {
    contraindicated: [
      { title: '갑상선 수질암', desc: '본인 또는 직계 가족력 보유자' },
      { title: '다발성 내분비선종증 2형 (MEN2)', desc: '진단 이력이 있는 환자' },
      { title: '임신·수유부', desc: '임신 계획 중이거나 수유 중인 여성' },
      { title: '제1형 당뇨병', desc: '인슐린 의존성 당뇨병 환자' }
    ],
    caution: [
      { title: '췌장염·담낭질환 병력', desc: '과거 급성 췌장염 및 담석 병력자' },
      { title: '중증 위장관 질환', desc: '위마비 등 위 배출 장애 환자' },
      { title: '당뇨약 병용 투여자', desc: '인슐린·설폰요소제 복용 시 저혈당 위험' },
      { title: '당뇨병성 망막병증', desc: '급격한 혈당 변화 시 안과 검진 필요' }
    ]
  };

  let currentScreenTab = 'contraindicated';
  const screeningGrid = document.getElementById('screeningGrid');
  const screeningAlertBanner = document.getElementById('screeningAlertBanner');

  const renderScreening = (tab) => {
    currentScreenTab = tab;
    const items = screeningData[tab] || [];
    if (!screeningGrid) return;

    screeningGrid.innerHTML = items
      .map(
        (item, idx) => `
      <label class="screen-item ${tab === 'contraindicated' ? 'danger' : 'caution'}">
        <input type="checkbox" data-screen-idx="${idx}" />
        <div>
          <strong style="display: block; font-size: 0.96rem; color: var(--text-primary);">${item.title}</strong>
          <span style="font-size: 0.85rem; color: var(--text-secondary);">${item.desc}</span>
        </div>
      </label>`
      )
      .join('');

    updateScreeningBanner();
    screeningGrid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', updateScreeningBanner);
    });
  };

  const updateScreeningBanner = () => {
    if (!screeningGrid || !screeningAlertBanner) return;
    const checkedCount = screeningGrid.querySelectorAll('input[type="checkbox"]:checked').length;
    if (checkedCount === 0) {
      screeningAlertBanner.className = 'screening-alert-banner';
      screeningAlertBanner.textContent = '';
      return;
    }

    if (currentScreenTab === 'contraindicated') {
      screeningAlertBanner.className = 'screening-alert-banner show red';
      screeningAlertBanner.textContent = `선택된 ${checkedCount}개 항목은 마운자로 절대 금기 대상에 해당합니다. 투약이 불가하므로 반드시 대체 치료를 상담하세요.`;
    } else {
      screeningAlertBanner.className = 'screening-alert-banner show amber';
      screeningAlertBanner.textContent = `선택된 ${checkedCount}개 항목은 신중 투여군입니다. 처방 전 반드시 담당 전문의에게 병력 및 복용 약물을 알리세요.`;
    }
  };

  document.querySelectorAll('[data-screen-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-screen-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderScreening(btn.dataset.screenTab);
    });
  });
  renderScreening('contraindicated');

  /* --------------------------------------------------------------------------
     8. PDF Preview Modal
     -------------------------------------------------------------------------- */
  const pdfModal = document.getElementById('pdfModal');
  const openModal = () => pdfModal?.classList.add('open');
  const closeModal = () => pdfModal?.classList.remove('open');

  document.getElementById('openPdfModalBtn')?.addEventListener('click', openModal);
  document.getElementById('openPdfModalBtn2')?.addEventListener('click', openModal);
  document.getElementById('closePdfModalBtn')?.addEventListener('click', closeModal);
  pdfModal?.addEventListener('click', (e) => {
    if (e.target === pdfModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
