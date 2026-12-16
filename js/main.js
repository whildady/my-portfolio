const PROJECT_CASE_STUDIES = {
  'egm-music': {
    title: 'EGM MUSIC ACADEMY',
    category: 'Web App • EdTech Platform',
    summary: 'Digital platform for music education management, automating student enrollment, scheduling, and course tracking with real-time cloud sync.',
    problem: 'Manual student registration, scattered course records, and slow administrative follow-ups created bottlenecks for academy instructors and students.',
    solution: 'Built a responsive web portal integrated with Google Firestore for real-time enrollment updates, structured student profiles, and streamlined course management.',
    impact: 'Eliminated paper-based enrollment friction and gave staff instant, centralized visibility over active cohorts and student progress.',
    stack: ['HTML5 / CSS3', 'JavaScript ES6+', 'Google Firestore', 'Real-Time Sync'],
    liveUrl: 'https://egm-music.wuaze.com/',
    githubUrl: 'https://github.com/whildady'
  },
  'smart-landlord': {
    title: 'Smart Landlord AI',
    category: 'Cloud & GenAI • PropTech',
    summary: 'AI-powered property management platform leveraging the Gemini API for automated document data extraction and tenant portfolio insights.',
    problem: 'Property managers spend hours manually extracting lease details, tracking tenant billing, and organizing unstructured property records.',
    solution: 'Engineered a cloud-connected platform backed by Firebase and Google Gemini API to parse property documents automatically and surface portfolio analytics.',
    impact: 'Demonstrates practical Generative AI integration that cuts manual data entry and accelerates property portfolio decision-making.',
    stack: ['Gemini AI API', 'Firebase', 'Cloud Architecture', 'Web Engineering'],
    liveUrl: 'http://smartlandlord.great-site.net',
    githubUrl: 'https://github.com/whildady'
  },
  'telecom-churn': {
    title: 'Tanzania Telecom Customer Churn Prediction',
    category: 'Data Science & ML • Telco Analytics',
    summary: 'End-to-end machine learning pipeline predicting subscriber churn in Tanzania’s telecommunication sector using behavioral and usage features.',
    problem: 'Telecom operators lose significant recurring revenue when high-risk subscribers leave without early retention interventions.',
    solution: 'Built a supervised ML workflow with data cleaning, feature engineering, MySQL integration, and Scikit-learn classification models evaluated across precision/recall metrics.',
    impact: 'Identifies at-risk customer segments early so retention teams can target offers proactively and reduce preventable subscriber attrition.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'MySQL'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  },
  'fraud-detection': {
    title: 'Fraud Detection System',
    category: 'Data Science & ML • FinTech Security',
    summary: 'Supervised machine learning pipeline engineered to detect anomalous and fraudulent financial transactions with high precision.',
    problem: 'High-volume transaction streams contain rare fraudulent events hidden among legitimate activity, making rule-based checks brittle.',
    solution: 'Implemented class-imbalance handling, domain-driven feature engineering, and supervised classification models in Python to flag suspicious patterns.',
    impact: 'Improved anomaly detection reliability while keeping false-positive alerts low for smoother legitimate customer experiences.',
    stack: ['Python', 'Scikit-learn', 'Pandas & NumPy', 'Feature Engineering'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  },
  'customer-segmentation': {
    title: 'Customer Segmentation Engine',
    category: 'Data Science & Analytics • Clustering',
    summary: 'Unsupervised K-Means clustering and SQL analytics solution grouping customers into actionable behavioral personas.',
    problem: 'One-size-fits-all marketing campaigns waste budget because customer purchasing frequency, recency, and value vary widely.',
    solution: 'Extracted and aggregated customer metrics with SQL, applied feature scaling and K-Means clustering, and translated clusters into clear business segments.',
    impact: 'Enabled targeted marketing strategies tailored to high-value, growth, and dormant customer cohorts.',
    stack: ['SQL', 'Python', 'K-Means Clustering', 'Data Visualization'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  },
  'cloud-webapp': {
    title: 'Cloud-Native Full-Stack Web App',
    category: 'Cloud & API Engineering',
    summary: 'Decoupled full-stack application pairing a responsive frontend with a Flask REST API deployed across modern cloud platforms.',
    problem: 'Portfolio and data-driven applications require reliable cross-origin APIs, environment-based secret management, and zero-downtime cloud hosting.',
    solution: 'Architected a Flask REST backend with Gunicorn, CORS configuration, and health endpoints deployed on Render alongside static frontend delivery.',
    impact: 'Provides live API telemetry, clean separation of concerns, and production-ready deployment workflows via GitHub CI/CD.',
    stack: ['Flask / Python', 'REST APIs', 'AWS & Render', 'Vercel'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  },
  'hackathon-solutions': {
    title: 'Hackathon Rapid Prototypes',
    category: 'Agile Engineering • Prototyping',
    summary: 'Time-boxed collaborative prototypes addressing real-world community and enterprise challenges under strict hackathon deadlines.',
    problem: 'Complex community problems need rapid validation and working technical demos before committing to long development cycles.',
    solution: 'Collaborated in cross-functional teams using agile sprints to scope MVPs, wire data/API layers, and present functional prototypes.',
    impact: 'Strengthened rapid problem-solving, technical pitching, and resilient delivery under tight time constraints.',
    stack: ['Agile Sprints', 'Rapid Prototyping', 'APIs & Data', 'Team Collaboration'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  }
};

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast-notification';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

  /* Mobile nav */
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('nav-open'));
    });
  }

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (nav) nav.classList.remove('nav-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* Scroll: nav + progress + back-to-top */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (nav) nav.classList.toggle('nav-scrolled', scrollY > 40);
    if (progressBar) progressBar.style.width = progress + '%';
    if (backToTop) backToTop.classList.toggle('visible', scrollY > 500);
  });

  /* Active nav on scroll */
  const sections = document.querySelectorAll('section[id], div[id].section-anchor');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navAnchors.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      let current = '';
      sections.forEach(section => {
        if (scrollY >= section.offsetTop - 120) current = section.id;
      });
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    });
  }

  /* Initialize animated skill bars at 0 before intersection */
  document.querySelectorAll('.skill-bars[data-animate] .skill-bar-fill').forEach(bar => {
    if (!bar.dataset.width) {
      bar.dataset.width = bar.style.width || '0%';
    }
    bar.style.width = '0%';
  });

  /* Fade-in, counter, and skill-bar observer */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.dataset.counter) animateCounter(entry.target);
          entry.target.querySelectorAll('[data-counter]').forEach(animateCounter);
          if (entry.target.classList.contains('skill-bars')) animateSkillBars(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-in, .skill-bars[data-animate], [data-counter]').forEach(el => observer.observe(el));

  /* Typing effect */
  const typedEl = document.querySelector('.typed-text');
  if (typedEl) {
    const roles = ['Data Scientist', 'GenAI & ML Engineer', 'Cloud Architect', 'Full-Stack Builder'];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
      const current = roles[roleIdx];
      typedEl.textContent = deleting
        ? current.substring(0, charIdx--)
        : current.substring(0, charIdx++);

      if (!deleting && charIdx === current.length + 1) {
        deleting = true;
        setTimeout(typeLoop, 2000);
        return;
      }
      if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
      setTimeout(typeLoop, deleting ? 40 : 80);
    }
    typeLoop();
  }

  /* Counter animation */
  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = parseInt(el.dataset.counter, 10);
    if (Number.isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + suffix;
    }, 30);
  }

  /* Skill bars */
  function animateSkillBars(container) {
    container.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width || bar.style.width;
    });
  }

  /* Back to top */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Project filter tabs */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      projectCards.forEach(card => {
        card.style.display = cat === 'all' || card.dataset.category === cat ? '' : 'none';
      });
    });
  });

  /* Case Study Modal Controller */
  const modalBackdrop = document.getElementById('caseModalBackdrop');
  if (modalBackdrop) {
    const closeBtn = modalBackdrop.querySelector('.case-modal-close');
    const titleEl = document.getElementById('caseModalTitle');
    const categoryEl = document.getElementById('caseModalCategory');
    const summaryEl = document.getElementById('caseModalSummary');
    const problemEl = document.getElementById('caseModalProblem');
    const solutionEl = document.getElementById('caseModalSolution');
    const impactEl = document.getElementById('caseModalImpact');
    const tagsEl = document.getElementById('caseModalTags');
    const liveLinkEl = document.getElementById('caseModalLive');
    const githubLinkEl = document.getElementById('caseModalGithub');

    function openCaseStudy(key) {
      const item = PROJECT_CASE_STUDIES[key];
      if (!item) return;

      titleEl.textContent = item.title;
      categoryEl.textContent = item.category;
      summaryEl.textContent = item.summary;
      problemEl.textContent = item.problem;
      solutionEl.textContent = item.solution;
      impactEl.textContent = item.impact;

      tagsEl.textContent = '';
      item.stack.forEach(tech => {
        const span = document.createElement('span');
        span.textContent = tech;
        tagsEl.appendChild(span);
      });

      if (item.liveUrl) {
        liveLinkEl.href = item.liveUrl;
        liveLinkEl.style.display = 'inline-flex';
      } else {
        liveLinkEl.style.display = 'none';
      }

      if (githubLinkEl) {
        githubLinkEl.href = item.githubUrl || 'https://github.com/whildady';
      }

      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeCaseStudy() {
      modalBackdrop.classList.remove('open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-case-study]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        openCaseStudy(trigger.dataset.caseStudy);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeCaseStudy);
    modalBackdrop.addEventListener('click', e => {
      if (e.target === modalBackdrop) closeCaseStudy();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (modalBackdrop.classList.contains('open')) closeCaseStudy();
        if (nav && nav.classList.contains('nav-open')) {
          nav.classList.remove('nav-open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  } else {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav && nav.classList.contains('nav-open')) {
        nav.classList.remove('nav-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Copy Email Handler */
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Email copied: ' + email);
      }
    });
  });

  /* Quick Inquiry Topic Chips */
  const inquiryChips = document.querySelectorAll('.inquiry-chip');
  const messageField = document.getElementById('message');
  inquiryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const wasActive = chip.classList.contains('active');
      inquiryChips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });

      if (!messageField) return;
      const cleaned = messageField.value.replace(/^\[Topic:[^\]]+\]\s*\n?/i, '');
      if (wasActive) {
        messageField.value = cleaned;
        return;
      }

      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      const topic = chip.dataset.topic || chip.textContent.trim();
      messageField.value = `[Topic: ${topic}]\n` + cleaned;
      messageField.focus();
    });
  });

  /* FAQ Accordion */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* Nav Entrance Animation */
  const navItems = document.querySelectorAll('.nav-links li');
  navItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('nav-item-visible');
    }, 100 * (index + 1));
  });

  /* Lucide Icons Init */
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
