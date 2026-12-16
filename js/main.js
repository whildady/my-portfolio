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

const ML_PIPELINES = {
  churn: {
    stages: [
      { step: '01 • Ingest', title: 'MySQL Telco Logs', desc: 'Extract subscriber usage, recharge cadence, call-drop rates, and tenure records.' },
      { step: '02 • Clean', title: 'Preprocessing', desc: 'Impute missing usage logs, encode categorical tariffs, and normalize numeric ranges.' },
      { step: '03 • Features', title: 'Behavioral Signals', desc: 'Engineer rolling 30-day usage deltas, ARPU trends, and complaint velocity.' },
      { step: '04 • Model', title: 'Scikit-learn Ensemble', desc: 'Train Random Forest & Logistic Regression classifiers with stratified CV.' },
      { step: '05 • Action', title: 'Retention Scoring', desc: 'Rank churn probabilities so CRM teams trigger targeted retention offers early.' }
    ],
    specs: [
      { label: 'Core Stack', value: 'Python · Scikit-learn · Pandas · MySQL' },
      { label: 'Problem Type', value: 'Binary Classification (Churn vs. Retain)' },
      { label: 'Evaluation Focus', value: 'Recall, F1-Score & ROC-AUC Balance' }
    ]
  },
  fraud: {
    stages: [
      { step: '01 • Stream', title: 'Transaction Events', desc: 'Capture transaction amounts, timestamps, merchant categories, and channel metadata.' },
      { step: '02 • Balance', title: 'Imbalance Handling', desc: 'Apply class weighting and resampling to isolate rare fraudulent anomalies.' },
      { step: '03 • Features', title: 'Velocity & Deviation', desc: 'Compute rolling spend spikes, geo-time anomalies, and behavioral baselines.' },
      { step: '04 • Detect', title: 'Supervised Classifier', desc: 'Score transactions in real time with calibrated decision thresholds.' },
      { step: '05 • Alert', title: 'Risk Triage', desc: 'Flag high-risk events for verification while keeping false positives minimal.' }
    ],
    specs: [
      { label: 'Core Stack', value: 'Python · Pandas · NumPy · Scikit-learn' },
      { label: 'Problem Type', value: 'Imbalanced Anomaly Classification' },
      { label: 'Evaluation Focus', value: 'Precision-Recall Curve & Low False Positives' }
    ]
  },
  segmentation: {
    stages: [
      { step: '01 • Query', title: 'SQL Aggregation', desc: 'Consolidate purchase frequency, recency, and total monetary spend per account.' },
      { step: '02 • Scale', title: 'Standardization', desc: 'Apply log transforms and StandardScaler to handle skewed revenue distributions.' },
      { step: '03 • Tune', title: 'Optimal K Search', desc: 'Validate cluster count via Elbow method and Silhouette scoring.' },
      { step: '04 • Cluster', title: 'K-Means Personas', desc: 'Partition customers into Champions, Loyal, At-Risk, and Dormant cohorts.' },
      { label: 'Insight', step: '05 • Strategy', title: 'Targeted ROI', desc: 'Map tailored promotions and retention playbooks to each customer cluster.' }
    ],
    specs: [
      { label: 'Core Stack', value: 'SQL · Python · K-Means · Matplotlib/BI' },
      { label: 'Problem Type', value: 'Unsupervised RFM Clustering' },
      { label: 'Evaluation Focus', value: 'Silhouette Score & Actionable Segments' }
    ]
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

function copyTextWithToast(text, label) {
  const done = () => showToast((label || 'Copied') + ': ' + text);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const temp = document.createElement('input');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  if (cb) cb();
}

function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch {}
  document.querySelectorAll('.nav-theme-btn').forEach(btn => {
    btn.setAttribute('aria-label', next === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    btn.title = next === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    btn.textContent = next === 'light' ? '☾' : '☀';
  });
}

// Apply saved theme early to avoid flash
try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
} catch {}

function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -9999, y: -9999 };
  const COUNT = window.innerWidth < 768 ? 24 : 42;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.1
      });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();
  createParticles();

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const nodeColor = isLight ? 'rgba(5, 150, 105, 0.45)' : 'rgba(52, 211, 153, 0.55)';
    const lineRgb = isLight ? '15, 118, 110' : '16, 185, 129';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const dm = Math.hypot(dxm, dym);
      if (dm < 130 && dm > 0) {
        p.x += (dxm / dm) * 0.45;
        p.y += (dym / dm) * 0.45;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 125) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function getAssistantReply(query) {
  const q = query.toLowerCase();
  if (q.includes('project') || q.includes('work') || q.includes('egm') || q.includes('landlord') || q.includes('churn') || q.includes('fraud')) {
    return 'Jimson has built 7+ projects: EGM MUSIC ACADEMY (live Firestore EdTech app), Smart Landlord AI (live Gemini API PropTech platform), Tanzania Telecom Customer Churn ML (Python/Scikit-learn/MySQL), Fraud Detection System, Customer Segmentation (K-Means/SQL), Cloud Web App (Flask/AWS/Render), and Hackathon Prototypes. Check Competencies -> Projects to open full case studies!';
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python') || q.includes('ai') || q.includes('cloud') || q.includes('aws')) {
    return 'Core 2026 stack: Python (Pandas, NumPy, Scikit-learn), Generative AI & LLMs (Gemini API, LangChain, RAG), Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), and Web/DB (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, JS, PHP, Stata, R).';
  }
  if (q.includes('cv') || q.includes('resume') || q.includes('education') || q.includes('experience') || q.includes('crdb') || q.includes('kinondoni') || q.includes('language')) {
    return 'Jimson John Kitinusa is pursuing a BSc in Data Science at Eastern Africa Statistical Training Centre (EASTC), completed field training at Kinondoni Municipal Council and professional training at CRDB Bank, and is fluent in English, Kiswahili, and French. You can download his CV directly via the Download CV button!';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('whatsapp') || q.includes('hire') || q.includes('available') || q.includes('reach')) {
    return 'You can reach Jimson via Email (jimsonjohn014@gmail.com), WhatsApp (+255 738 050 514), GitHub (github.com/whildady), or the Contact page form. He is based in Dar es Salaam, Tanzania and open to global remote or local roles.';
  }
  return 'Hi! Ask me about Jimson’s projects (like Smart Landlord AI or Telecom Churn ML), technical skills (Python, GenAI, AWS, Flask), education & CRDB/Kinondoni experience, languages, CV download, or contact info!';
}

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

  /* Sync theme toggle icon on load */
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  document.querySelectorAll('.nav-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(next === 'light' ? 'Light theme enabled' : 'Dark theme enabled');
    });
  });

  /* Neural particle background */
  initNeuralCanvas();

  /* Cursor spotlight glow on cards */
  document.querySelectorAll('.service-card, .spotlight-card, .stat-card, .bento-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  /* Live Dar es Salaam EAT clock */
  const eatClockEl = document.getElementById('liveEatClock');
  if (eatClockEl) {
    const updateClock = () => {
      try {
        const nowStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Dar_es_Salaam',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
        eatClockEl.textContent = nowStr + ' EAT';
      } catch {
        eatClockEl.textContent = new Date().toLocaleTimeString() + ' Local';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* Home Bento Render API live status */
  const homeApiStatus = document.getElementById('homeApiStatus');
  const homeApiLatency = document.getElementById('homeApiLatency');
  const homePingBtn = document.getElementById('homePingBtn');
  async function pingHomeApi() {
    if (!homeApiStatus) return;
    const t0 = performance.now();
    if (homePingBtn) {
      homePingBtn.disabled = true;
      homePingBtn.textContent = 'Pinging...';
    }
    homeApiStatus.textContent = 'Checking Render...';
    homeApiStatus.style.color = '#fbbf24';
    try {
      const res = await fetch('https://jimson-portfolio-api.onrender.com/api/status');
      const data = await res.json();
      const ms = Math.round(performance.now() - t0);
      homeApiStatus.textContent = (data.status || 'Online') + ' • v' + (data.version || '1.3.0');
      homeApiStatus.style.color = '#34d399';
      if (homeApiLatency) homeApiLatency.textContent = ms + ' ms';
    } catch {
      homeApiStatus.textContent = 'Waking Up (Free Tier)';
      homeApiStatus.style.color = '#fbbf24';
      if (homeApiLatency) homeApiLatency.textContent = 'Retry';
    } finally {
      if (homePingBtn) {
        homePingBtn.disabled = false;
        homePingBtn.textContent = 'Ping Live API';
      }
    }
  }
  if (homeApiStatus) pingHomeApi();
  if (homePingBtn) homePingBtn.addEventListener('click', pingHomeApi);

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

  /* Project filter tabs + Live Search */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const projectSearch = document.getElementById('projectSearch');
  const projectEmpty = document.getElementById('projectEmptyState');
  let activeCategory = 'all';

  function applyProjectFilters() {
    if (!projectCards.length) return;
    const query = projectSearch ? projectSearch.value.trim().toLowerCase() : '';
    let visibleCount = 0;

    projectCards.forEach(card => {
      const catMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
      const text = card.textContent.toLowerCase();
      const searchMatch = !query || text.includes(query);
      const show = catMatch && searchMatch;
      card.style.display = show ? '' : 'none';
      if (show) visibleCount++;
    });

    if (projectEmpty) {
      projectEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter || 'all';
      applyProjectFilters();
    });
  });

  if (projectSearch) {
    projectSearch.addEventListener('input', applyProjectFilters);
  }

  /* Interactive ML Pipeline Explorer */
  const mlTabs = document.querySelectorAll('.ml-tab');
  const mlStagesEl = document.getElementById('mlStageFlow');
  const mlSpecsEl = document.getElementById('mlSpecsGrid');

  function renderMlPipeline(key) {
    const data = ML_PIPELINES[key];
    if (!data || !mlStagesEl || !mlSpecsEl) return;

    mlStagesEl.textContent = '';
    data.stages.forEach(st => {
      const card = document.createElement('div');
      card.className = 'ml-stage';

      const stepEl = document.createElement('div');
      stepEl.className = 'ml-stage-step';
      stepEl.textContent = st.step;

      const titleEl = document.createElement('h4');
      titleEl.textContent = st.title;

      const descEl = document.createElement('p');
      descEl.textContent = st.desc;

      card.append(stepEl, titleEl, descEl);
      mlStagesEl.appendChild(card);
    });

    mlSpecsEl.textContent = '';
    data.specs.forEach(sp => {
      const spec = document.createElement('div');
      spec.className = 'ml-spec-card';

      const lbl = document.createElement('span');
      lbl.textContent = sp.label;

      const val = document.createElement('strong');
      val.textContent = sp.value;

      spec.append(lbl, val);
      mlSpecsEl.appendChild(spec);
    });
  }

  if (mlTabs.length && mlStagesEl && mlSpecsEl) {
    mlTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        mlTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderMlPipeline(tab.dataset.pipeline);
      });
    });
    renderMlPipeline('churn');
  }

  /* Case Study Modal Controller */
  const modalBackdrop = document.getElementById('caseModalBackdrop');
  let openCaseStudyFn = null;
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

    openCaseStudyFn = openCaseStudy;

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

    // Support ?case=<key> query param from Command Palette
    const params = new URLSearchParams(window.location.search);
    const reqCase = params.get('case');
    if (reqCase && PROJECT_CASE_STUDIES[reqCase]) {
      setTimeout(() => openCaseStudy(reqCase), 250);
    }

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
    btn.addEventListener('click', () => {
      const email = btn.dataset.copyEmail;
      if (email) copyTextWithToast(email, 'Email copied');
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

  /* Ask Jimson AI Assistant Drawer (dynamically injected once) */
  const aiLauncher = document.createElement('button');
  aiLauncher.type = 'button';
  aiLauncher.className = 'ai-launcher';
  aiLauncher.setAttribute('aria-label', 'Ask Jimson AI Assistant');
  aiLauncher.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z"/><path d="M5 18l.8 1.8L7.5 20l-1.7.6L5 22l-.8-1.4L2.5 20l1.7-.2L5 18z"/></svg><span>Ask AI</span>';

  const aiDrawer = document.createElement('div');
  aiDrawer.className = 'ai-drawer';
  aiDrawer.setAttribute('role', 'dialog');
  aiDrawer.setAttribute('aria-label', 'Ask Jimson AI');
  aiDrawer.innerHTML = `
    <div class="ai-drawer-header">
      <strong>Ask Jimson AI</strong>
      <button type="button" class="case-modal-close" style="width:28px;height:28px;font-size:1rem;" aria-label="Close assistant">&times;</button>
    </div>
    <div class="ai-messages" id="aiMessages">
      <div class="ai-msg bot">Hello! Ask me about Jimson’s Data Science projects, 2026 AI/Cloud stack, CRDB/Kinondoni experience, or CV.</div>
    </div>
    <div class="ai-chips">
      <button type="button" class="ai-chip" data-ask="Top projects?">Top projects?</button>
      <button type="button" class="ai-chip" data-ask="2026 tech stack?">2026 stack?</button>
      <button type="button" class="ai-chip" data-ask="Experience &amp; CV?">Experience &amp; CV</button>
      <button type="button" class="ai-chip" data-ask="How to contact?">Contact</button>
    </div>
    <form class="ai-input-row" id="aiForm">
      <input type="text" id="aiInput" placeholder="Ask about skills, projects, CV..." autocomplete="off">
      <button type="submit">Send</button>
    </form>
  `;

  document.body.append(aiDrawer, aiLauncher);

  const aiMessages = aiDrawer.querySelector('#aiMessages');
  const aiForm = aiDrawer.querySelector('#aiForm');
  const aiInput = aiDrawer.querySelector('#aiInput');
  const aiClose = aiDrawer.querySelector('.case-modal-close');

  function sendAiQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    const uMsg = document.createElement('div');
    uMsg.className = 'ai-msg user';
    uMsg.textContent = clean;
    aiMessages.appendChild(uMsg);

    const bMsg = document.createElement('div');
    bMsg.className = 'ai-msg bot';
    bMsg.textContent = getAssistantReply(clean);
    aiMessages.appendChild(bMsg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  aiLauncher.addEventListener('click', () => {
    const open = aiDrawer.classList.toggle('open');
    if (open && aiInput) aiInput.focus();
  });
  if (aiClose) aiClose.addEventListener('click', () => aiDrawer.classList.remove('open'));
  aiDrawer.querySelectorAll('.ai-chip').forEach(ch => {
    ch.addEventListener('click', () => sendAiQuery(ch.dataset.ask || ch.textContent));
  });
  aiForm.addEventListener('submit', e => {
    e.preventDefault();
    sendAiQuery(aiInput.value);
    aiInput.value = '';
  });

  /* Command Palette (Ctrl+K / Cmd+K) */
  const COMMANDS = [
    { label: 'Go to Home', tag: 'Page', action: () => { window.location.href = 'index.html'; } },
    { label: 'Go to Competencies & Projects', tag: 'Page', action: () => { window.location.href = 'about.html'; } },
    { label: 'Go to Contact Page', tag: 'Page', action: () => { window.location.href = 'contact.html'; } },
    { label: 'Download Jimson John CV (DOCX)', tag: 'CV', action: () => { const a = document.createElement('a'); a.href = 'assets/docs/Jimson-John-CV.docx'; a.download = 'Jimson-John-CV.docx'; a.click(); } },
    { label: 'Copy Email (jimsonjohn014@gmail.com)', tag: 'Action', action: () => copyTextWithToast('jimsonjohn014@gmail.com', 'Email copied') },
    { label: 'Chat on WhatsApp (+255 738 050 514)', tag: 'External', action: () => window.open('https://wa.me/255738050514', '_blank', 'noopener,noreferrer') },
    { label: 'Open GitHub (github.com/whildady)', tag: 'External', action: () => window.open('https://github.com/whildady', '_blank', 'noopener,noreferrer') },
    { label: 'Toggle Dark / Light Theme', tag: 'Theme', action: () => { const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; applyTheme(cur === 'light' ? 'dark' : 'light'); } },
    { label: 'Open Ask Jimson AI Assistant', tag: 'AI', action: () => { aiDrawer.classList.add('open'); if (aiInput) aiInput.focus(); } },
    { label: 'Case Study: EGM MUSIC ACADEMY', tag: 'Project', action: () => openCaseOrGo('egm-music') },
    { label: 'Case Study: Smart Landlord AI', tag: 'Project', action: () => openCaseOrGo('smart-landlord') },
    { label: 'Case Study: Tanzania Telecom Churn ML', tag: 'Project', action: () => openCaseOrGo('telecom-churn') },
    { label: 'Case Study: Fraud Detection System', tag: 'Project', action: () => openCaseOrGo('fraud-detection') }
  ];

  function openCaseOrGo(key) {
    if (openCaseStudyFn) {
      openCaseStudyFn(key);
    } else {
      window.location.href = 'about.html?case=' + encodeURIComponent(key) + '#projects';
    }
  }

  const cmdBackdrop = document.createElement('div');
  cmdBackdrop.className = 'cmd-backdrop';
  cmdBackdrop.setAttribute('role', 'dialog');
  cmdBackdrop.setAttribute('aria-modal', 'true');
  cmdBackdrop.setAttribute('aria-label', 'Command Palette');
  cmdBackdrop.innerHTML = `
    <div class="cmd-modal">
      <div class="cmd-input-wrap">
        <span style="color:#34d399;font-family:'Roboto Mono',monospace;">&gt;_</span>
        <input type="text" class="cmd-input" id="cmdInput" placeholder="Type a command or search projects, CV, theme...">
        <span class="kbd-hint">ESC</span>
      </div>
      <div class="cmd-list" id="cmdList"></div>
      <div class="cmd-footer">
        <span>↑↓ Navigate &bull; Enter Open</span>
        <span>Jimson Portfolio 2026</span>
      </div>
    </div>
  `;
  document.body.appendChild(cmdBackdrop);

  const cmdInput = cmdBackdrop.querySelector('#cmdInput');
  const cmdList = cmdBackdrop.querySelector('#cmdList');
  let filteredCmds = COMMANDS.slice();
  let selectedIdx = 0;

  function renderCmdList() {
    cmdList.textContent = '';
    if (!filteredCmds.length) {
      const empty = document.createElement('div');
      empty.style.padding = '1rem';
      empty.style.color = '#94a3b8';
      empty.style.fontSize = '0.85rem';
      empty.textContent = 'No matching commands.';
      cmdList.appendChild(empty);
      return;
    }
    filteredCmds.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === selectedIdx ? ' selected' : '');

      const lbl = document.createElement('span');
      lbl.textContent = cmd.label;

      const tag = document.createElement('span');
      tag.className = 'cmd-item-tag';
      tag.textContent = cmd.tag;

      btn.append(lbl, tag);
      btn.addEventListener('click', () => {
        closeCmd();
        cmd.action();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmd() {
    cmdBackdrop.classList.add('open');
    cmdInput.value = '';
    filteredCmds = COMMANDS.slice();
    selectedIdx = 0;
    renderCmdList();
    setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmd() {
    cmdBackdrop.classList.remove('open');
  }

  document.querySelectorAll('.nav-cmd-btn').forEach(btn => {
    btn.addEventListener('click', openCmd);
  });

  cmdBackdrop.addEventListener('click', e => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdInput.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
    selectedIdx = 0;
    renderCmdList();
  });

  cmdInput.addEventListener('keydown', e => {
    if (!filteredCmds.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % filteredCmds.length;
      renderCmdList();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filteredCmds.length) % filteredCmds.length;
      renderCmdList();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredCmds[selectedIdx];
      closeCmd();
      if (chosen) chosen.action();
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop.classList.contains('open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape') {
      if (cmdBackdrop.classList.contains('open')) closeCmd();
      if (aiDrawer.classList.contains('open')) aiDrawer.classList.remove('open');
    }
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
