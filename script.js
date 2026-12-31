(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('yearNow');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // Theme Toggle
  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nb-theme', next);
  });

  // Mobile Menu
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Copy Buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  // Recruiter Role Focus Switcher
  const focusButtons = document.querySelectorAll('.focus-btn');
  const focusSummary = document.getElementById('focusSummary');
  const summaryMap = {
    all: 'Showing complete full-stack experience across Angular, PHP, ASP.NET, and NestJS.',
    angular: 'Highlighting Angular 15 UI architecture, TypeScript, RxJS, ASP.NET Web API & NestJS work.',
    php: 'Highlighting PHP (CodeIgniter/Laravel), MySQL hierarchical systems, REST APIs & Ubuntu server ops.'
  };

  focusButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const focus = btn.getAttribute('data-focus') || 'all';
      focusButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (focusSummary) {
        focusSummary.textContent = summaryMap[focus] || summaryMap.all;
      }

      // Highlight matching project cards, timeline blocks, and skills without disabling non-matches
      document.querySelectorAll('[data-tracks]').forEach((el) => {
        if (focus === 'all') {
          el.classList.remove('dimmed', 'highlighted');
        } else {
          const tracks = (el.getAttribute('data-tracks') || '').split(' ');
          const match = tracks.includes(focus);
          el.classList.toggle('dimmed', !match);
          el.classList.toggle('highlighted', match);
        }
      });

      document.querySelectorAll('.skill-pill').forEach((pill) => {
        const track = pill.getAttribute('data-track') || 'core';
        if (focus === 'all') {
          pill.classList.remove('dimmed', 'highlighted');
        } else {
          const match = track === focus || track === 'core';
          pill.classList.toggle('dimmed', !match);
          pill.classList.toggle('highlighted', track === focus);
        }
      });
    });
  });

  // Architecture Modal Data
  const projectDetails = {
    switchlyx: {
      badge: 'AI-Built Case Study · Kotlin + Gemini + Serverless',
      title: 'SwitchLyx — Personal AI Career & Job-Switch Assistant',
      summary: 'End-to-end AI-assisted mobile assistant uniting a native Kotlin Android client, serverless Google Apps Script REST API, Google Sheets database, and Gemini API for automated job scanning, fit scoring, and interview prep.',
      flow: [
        'Kotlin Android App (Local Cache & Share Target)',
        'Google Apps Script API (Parallel Sources Scanner)',
        'Gemini AI (Batch Scoring & Sheet CRUD)',
        'Google Sheets DB (Jobs · Sources · StudyLog · Chat)'
      ],
      bullets: [
        'Built a Sheet-driven job scanner (Sources tab) using parallel UrlFetchApp.fetchAll() requests across Remotive, Arbeitnow, Jobicy, Himalayas, We Work Remotely, RemoteOK, Working Nomads, and Greenhouse ATS boards, plus generic JSON/RSS & token support.',
        'Integrated Gemini API for one-call batch job fit evaluation against verified profile RAG and conversational Sheet actions across Jobs, Sources, and StudyLog.',
        'Engineered zero-waste mobile caching (SharedPreferences + session flags) so tab/Settings switches use zero extra API calls, alongside local filters, custom Match & Apply sheet, Android Share-to-Score target, and Quiz Me study flows.',
        'Implemented salted SHA-256 token login, daily Apps Script triggers, reboot-safe local study alarms, and automated GitHub Actions APK builds.'
      ],
      tags: ['Kotlin (Android)', 'Gemini API', 'Google Apps Script', 'Google Sheets', 'UrlFetchApp.fetchAll', 'GitHub Actions', 'Google Antigravity']
    },
    'golf-pos': {
      badge: 'Enterprise SaaS · Club Caddie (Define Labs)',
      title: 'Enterprise Golf Web POS & Booking Engine (Club Caddie)',
      summary: 'Multi-tenant golf course POS and embedded booking ecosystem serving 400+ golf courses, 100+ external client websites, and Reserve with Google.',
      flow: [
        'Angular 15 Web POS (10+ Modules)',
        'ASP.NET Web API (Real-Time Sync)',
        'PHP (CodeIgniter) Portal & API Manager',
        '100+ Client Iframes & Reserve with Google'
      ],
      bullets: [
        'Designed reusable Angular base components and UI architecture reused across 10+ POS modules.',
        'Contributed to upgrading the Web POS codebase from Angular 10 to Angular 15.',
        'Built multi-mode POS payment screens, real-time financial tracking, memberships, vouchers, and admin reports.',
        'Built the PHP API manager powering iframe booking widgets across 100+ client websites and set up Reserve with Google ("Book online" redirect) integration for Club Caddie business profiles.',
        'Lead a 3-person team (2 devs, 1 QA), run code reviews & Jira sprints, and manage Ubuntu production deployments.'
      ],
      tags: ['Angular 15', 'TypeScript', 'RxJS', 'PHP (CodeIgniter)', 'ASP.NET Web API', 'MySQL', 'Ubuntu Linux', 'Copilot & Claude Code']
    },
    'mock-test': {
      badge: 'Personal Full-Stack Project',
      title: 'Mock Test Portal (MPSC, Talathi & Police Bharti)',
      summary: 'Full-stack TypeScript exam-prep platform supporting student test sessions, admin exam management, and online payments.',
      flow: [
        'Angular Student & Admin UI',
        'NestJS / Node.js REST API',
        'MySQL Exam & Attempt Store',
        'Razorpay Payment Flow'
      ],
      bullets: [
        'Built distinct admin and student user journeys in Angular and NestJS.',
        'Modeled MySQL schema for exam catalogs, questions, student attempts, and payment records.',
        'Integrated Razorpay checkout for paid mock-test access.'
      ],
      tags: ['Angular', 'NestJS', 'Node.js', 'TypeScript', 'MySQL', 'Razorpay']
    },
    hms: {
      badge: 'Freelance End-to-End Delivery',
      title: 'Hospital Management System (Ahilyanagar)',
      summary: 'Complete clinical, diagnostic, pharmacy, and billing web platform built independently for a hospital in Ahilyanagar.',
      flow: [
        'Role-Based Portal UI',
        'PHP (CodeIgniter) MVC Backend',
        'MySQL Clinical & Billing DB',
        'OPD / IPD / Pharmacy / Lab Reports'
      ],
      bullets: [
        'Architected and delivered the entire system solo from requirements to deployment.',
        'Implemented patient registration, OPD/IPD workflows, billing & payments, pharmacy, and lab tracking.',
        'Created hospital administration dashboards and operational reports.'
      ],
      tags: ['PHP', 'CodeIgniter', 'MySQL', 'HTML5', 'CSS3', 'JavaScript']
    },
    govtech: {
      badge: 'GovTech · R & R Trading Solutions',
      title: 'Government Hierarchical Data Tracking Systems',
      summary: 'Centralized PHP reporting portals for Maharashtra Forest Department (CCF Pune) and Social Welfare Department (Konkan Bhavan).',
      flow: [
        'RFO / Regional Offices',
        'Division-Level Aggregation',
        'PHP Web Portal',
        'CCF / Konkan Bhavan Executive Reports'
      ],
      bullets: [
        'Connected 5 Forest Division offices and their Range Forest Officer (RFO) networks for CCF Pune.',
        'Designed multi-level hierarchical MySQL schemas for real-time plantation, budget, forest offence, and staff tracking.',
        'Delivered scheme application, beneficiary, hostel, and fund disbursement tracking for Samaj Kalyan (Konkan Bhavan).'
      ],
      tags: ['Core PHP', 'MySQL', 'Hierarchical DB Design', 'JavaScript', 'jQuery', 'AJAX']
    },
    quickpick: {
      badge: 'AI-Built Case Study · Android + Serverless',
      title: 'QuickPick — Driver Assistant App & Serverless Admin Platform',
      summary: 'End-to-end mobile product built with AI-assisted development to help drivers filter trips, get voice alerts in their preferred language, and run on a zero-cost serverless backend.',
      flow: [
        'Kotlin Android App (EN / HI / MR + Voice)',
        'Device-Bound Auth & Preferences',
        'Google Apps Script Web App API',
        'Google Sheets DB & Admin Panel'
      ],
      bullets: [
        'Built with AI-assisted development workflows from architecture and UI design to CI/CD release automation.',
        'Designed for drivers: minimum fare controls, preferred drop-area filters, pickup distance limits, and instant voice alerts in English, Hindi, and Marathi.',
        'Implemented device-bound sign-in, live subscription checks, and automated GitHub Actions signed APK builds.',
        'Managed the entire backend with Google Apps Script and Google Sheets—handling user management, payment & plan activation dialogs, dynamic app rules, and usage stats with zero server hosting fees.'
      ],
      tags: ['Kotlin (Android)', 'Google Apps Script', 'Google Sheets', 'REST API', 'GitHub Actions', 'Google Antigravity']
    }
  };

  const modal = document.getElementById('archModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalFlow = document.getElementById('modalFlow');
  const modalBullets = document.getElementById('modalBullets');
  const modalTags = document.getElementById('modalTags');

  function openProjectModal(id) {
    const data = projectDetails[id];
    if (!data || !modal) return;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalFlow.innerHTML = data.flow
      .map((node, idx) => {
        const arrow = idx < data.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : '';
        return `<span class="flow-node">${node}</span>${arrow}`;
      })
      .join('');

    modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
    modalTags.innerHTML = data.tags.map((t) => `<span class="skill-pill">${t}</span>`).join('');

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.view-arch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  modalClose?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  // Contact Form -> mailto
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim() || '';
    const role = document.getElementById('senderRole')?.value.trim() || '';
    const message = document.getElementById('senderMessage')?.value.trim() || '';
    const subject = encodeURIComponent(`Opportunity for Nitin Borade — ${role}`);
    const body = encodeURIComponent(`Hi Nitin,\n\n${message}\n\nBest regards,\n${name}`);
    window.location.href = `mailto:nitinborade432@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email app...');
  });
})();
