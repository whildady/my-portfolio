const PROJECT_CASE_STUDIES = {
  'egm-music': {
    title: 'EGM MUSIC ACADEMY',
    category: 'Web App • EdTech Platform',
    summary: 'Digital platform for music education management, automating student enrollment, scheduling, and course tracking with real-time cloud sync.',
    problem: 'Manual student registration, scattered course records, and slow administrative follow-ups created bottlenecks for academy instructors and students.',
    solution: 'Built a responsive web portal integrated with Google Firestore for real-time enrollment updates, structured student profiles, and streamlined course management.',
    impact: 'Eliminated paper-based enrollment friction and gave staff instant, centralized visibility over active cohorts and student progress.',
    architecture: [
      { layer: '01 Client UI', detail: 'Responsive HTML5 / CSS3 / ES6 Portal' },
      { layer: '02 Sync Layer', detail: 'Firestore SDK Real-Time Listeners' },
      { layer: '03 Cloud DB', detail: 'Google Cloud Firestore Collections' },
      { layer: '04 Hosting', detail: 'Production Web Deployment' }
    ],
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
    architecture: [
      { layer: '01 Frontend', detail: 'Property Manager Dashboard UI' },
      { layer: '02 AI Engine', detail: 'Google Gemini API Structured Parsing' },
      { layer: '03 Data Layer', detail: 'Firebase Auth & Realtime Storage' },
      { layer: '04 Insights', detail: 'Automated Portfolio Analytics' }
    ],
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
    architecture: [
      { layer: '01 Data Store', detail: 'MySQL Subscriber & Usage Tables' },
      { layer: '02 Pipeline', detail: 'Pandas Cleaning & Feature Engineering' },
      { layer: '03 ML Model', detail: 'Scikit-learn Stratified Classifiers' },
      { layer: '04 Retention', detail: 'Risk Scoring & Action Triggers' }
    ],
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
    architecture: [
      { layer: '01 Events', detail: 'Transaction Amount & Metadata Stream' },
      { layer: '02 Balance', detail: 'Imbalance Weighting & Scaling' },
      { layer: '03 Classifier', detail: 'Python / Scikit-learn Scoring' },
      { layer: '04 Triage', detail: 'Low-False-Positive Risk Alerts' }
    ],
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
    architecture: [
      { layer: '01 Warehouse', detail: 'SQL RFM Aggregation Queries' },
      { layer: '02 Transform', detail: 'Log Scaling & StandardScaler' },
      { layer: '03 Clustering', detail: 'K-Means (Elbow & Silhouette Tuned)' },
      { layer: '04 Strategy', detail: 'Persona Playbooks & Campaign ROI' }
    ],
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
    architecture: [
      { layer: '01 Client', detail: 'Static ES6+ Frontend (Vercel/CDN)' },
      { layer: '02 Gateway', detail: 'CORS + HTTPS REST Endpoints' },
      { layer: '03 Runtime', detail: 'Python Flask + Gunicorn (Render)' },
      { layer: '04 Ops', detail: 'GitHub CI/CD & Health Telemetry' }
    ],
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
    architecture: [
      { layer: '01 Discovery', detail: 'Rapid Problem Scoping & MVP Spec' },
      { layer: '02 Build', detail: 'Agile UI & API Sprint Integration' },
      { layer: '03 Data', detail: 'Live Demo Datasets & Validation' },
      { layer: '04 Pitch', detail: 'Stakeholder & Judge Walkthrough' }
    ],
    stack: ['Agile Sprints', 'Rapid Prototyping', 'APIs & Data', 'Team Collaboration'],
    liveUrl: null,
    githubUrl: 'https://github.com/whildady'
  }
};

const TRANSLATIONS = {
  en: {
    nav_home: 'Home',
    nav_comp: 'Competencies',
    nav_talk: "Let's Talk",
    hero_badge: 'Data Science & Cloud',
    hero_tagline: 'Building intelligent, scalable systems at the intersection of data science, cloud computing, and modern web development.',
    hero_work_btn: 'View My Work',
    hero_touch_btn: 'Get In Touch',
    hero_cv_btn: 'Download CV',
    hero_preview_cv: 'Preview CV',
    hero_available: 'Available for new opportunities',
    sec_what_i_do: 'What I Do',
    sec_spotlight: 'Featured Work Spotlight',
    sec_about: "Hey, I'm Jimson John, a Data Scientist",
    sec_process: 'My Working Process',
    sec_ethos: 'Professional Ethos',
    comp_title: 'Core Competencies',
    comp_tech: 'Technical Expertise',
    comp_projects: 'Featured Projects Portfolio',
    comp_ml_demo: 'Live Telecom Churn ML Simulator',
    comp_github: 'Live GitHub Activity & Repositories',
    contact_title: "Let's Talk Business",
    contact_info: 'Contact Information',
    contact_send: 'Send a Message',
    contact_faq: 'Frequently Asked Questions'
  },
  sw: {
    nav_home: 'Nyumbani',
    nav_comp: 'Ujuzi & Miradi',
    nav_talk: 'Tuwasiliane',
    hero_badge: 'Sayansi ya Data & Cloud',
    hero_tagline: 'Ninajenga mifumo mahiri inayokua kwa urahisi katika Sayansi ya Data, Cloud Computing, na Web Development ya kisasa.',
    hero_work_btn: 'Angalia Kazi Zangu',
    hero_touch_btn: 'Wasiliana Nami',
    hero_cv_btn: 'Pakua CV',
    hero_preview_cv: 'Tazama CV',
    hero_available: 'Napatikana kwa fursa mpya',
    sec_what_i_do: 'Ninachofanya',
    sec_spotlight: 'Miradi Iliyoangaziwa',
    sec_about: 'Hujambo, Mimi ni Jimson John, Data Scientist',
    sec_process: 'Mchakato Wangu wa Kazi',
    sec_ethos: 'Maadili ya Kitaaluma',
    comp_title: 'Uwezo na Ujuzi Mkuu',
    comp_tech: 'Utaalamu wa Kiufundi',
    comp_projects: 'Orodha ya Miradi Bora',
    comp_ml_demo: 'Jaribu Model ya Telecom Churn Moja kwa Moja',
    comp_github: 'Shughuli za Moja kwa Moja za GitHub',
    contact_title: 'Tuzungumze Biashara',
    contact_info: 'Taarifa za Mawasiliano',
    contact_send: 'Tuma Ujumbe',
    contact_faq: 'Maswali Yanayoulizwa Mara kwa Mara'
  },
  fr: {
    nav_home: 'Accueil',
    nav_comp: 'Compétences',
    nav_talk: 'Discutons',
    hero_badge: 'Science des Données & Cloud',
    hero_tagline: 'Conception de systèmes intelligents et évolutifs à la croisée de la data science, du cloud et du développement web.',
    hero_work_btn: 'Voir Mes Projets',
    hero_touch_btn: 'Me Contacter',
    hero_cv_btn: 'Télécharger CV',
    hero_preview_cv: 'Aperçu CV',
    hero_available: 'Disponible pour de nouvelles opportunités',
    sec_what_i_do: 'Ce Que Je Fais',
    sec_spotlight: 'Projets en Vedette',
    sec_about: 'Bonjour, je suis Jimson John, Data Scientist',
    sec_process: 'Ma Méthodologie',
    sec_ethos: 'Éthique Professionnelle',
    comp_title: 'Compétences Clés',
    comp_tech: 'Expertise Technique',
    comp_projects: 'Portfolio des Projets',
    comp_ml_demo: 'Simulateur ML de Churn Télécom en Direct',
    comp_github: 'Activité GitHub en Direct',
    contact_title: 'Parlons Projets',
    contact_info: 'Coordonnées',
    contact_send: 'Envoyer un Message',
    contact_faq: 'Questions Fréquentes'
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

// Always keep the single signature dark theme
try {
  localStorage.removeItem('portfolio-theme');
} catch {}
document.documentElement.removeAttribute('data-theme');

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
    const nodeColor = 'rgba(52, 211, 153, 0.55)';
    const lineRgb = '16, 185, 129';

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

function getAssistantResponse(query) {
  const raw = query.trim();
  const q = raw.toLowerCase();
  const hasWord = words => words.some(w => new RegExp('\\b' + w + '\\b', 'i').test(q));
  const hasAny = words => words.some(w => q.includes(w));
  const isSwahili = hasAny([
    'mambo', 'habari', 'niaje', 'ujambo', 'hujambo', 'za saa', 'vipi', 'salama', 'shikamoo',
    'asante', 'shukrani', 'kwaheri', 'poa', 'sawa', 'safi', 'nani', 'wapi', 'miradi',
    'kazi', 'ujuzi', 'elimu', 'chuo', 'vyeti', 'uzoefu', 'lugha', 'ajira', 'bei', 'malipo',
    'mawasiliano', 'namba', 'simu', 'unaweza', 'naomba', 'tengeneza', 'msaada', 'saa ngapi',
    'muda', 'nakili', 'futa', 'tafuta', 'kwanini', 'mchakato', 'malengo', 'unafanya', 'nini',
    'je ', 'taja', 'eleza', 'niambie', 'samahani', 'hali ya', 'seva', 'mtandao'
  ]);

  // 1. Live Actions (Clear Chat, Copy Email, Open Search, Live Render API Ping, Live EAT Time)
  if (hasAny(['clear chat', 'reset chat', 'futa chat']) || hasWord(['clear', 'reset'])) {
    return {
      text: isSwahili
        ? 'Mazungumzo yamesafishwa! Niulize chochote kuhusu portfolio ya Jimson John.'
        : 'Conversation cleared! Ask me anything about Jimson John’s portfolio.',
      effect: 'clear-chat'
    };
  }

  if (hasAny(['copy email', 'nakili email'])) {
    return {
      text: isSwahili
        ? 'Email ya Jimson (jimsonjohn014@gmail.com) imenakiliwa kwenye clipboard!'
        : "Jimson's email (jimsonjohn014@gmail.com) has been copied to your clipboard!",
      effect: 'copy-email',
      actions: [
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true },
        { label: 'Contact Page', href: 'contact.html' }
      ]
    };
  }

  if (hasAny(['open search', 'command palette', 'tafuta'])) {
    return {
      text: isSwahili
        ? 'Nimefungua dirisha la Search (Command Palette) — andika jina la mradi, ukurasa, au CV!'
        : 'Opening the quick Command Palette search — type any page, project, or action!',
      effect: 'open-search'
    };
  }

  if (hasAny(['ping api', 'api status', 'live api', 'check api', 'render', 'server', 'backend', 'hali ya api', 'seva']) || hasWord(['api', 'online'])) {
    return {
      text: isSwahili
        ? 'Ninapima seva ya Flask Backend API ya Jimson iliyoko Render sasa hivi...'
        : 'Pinging Jimson’s live Flask Backend API on Render right now...',
      effect: 'ping-api'
    };
  }

  if (hasAny(['what time', 'current time', 'timezone', 'saa ngapi', 'muda gani']) || hasWord(['time', 'clock'])) {
    let eatNow = 'UTC+3 (EAT)';
    try {
      eatNow = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Dar_es_Salaam',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date()) + ' EAT (UTC+3)';
    } catch {}
    return {
      text: isSwahili
        ? `Saa ya sasa kwa Jimson (Dar es Salaam, Tanzania) ni ${eatNow}. Anapatikana kwa kazi za ndani na remote kimataifa.`
        : `Current local time for Jimson in Dar es Salaam, Tanzania is ${eatNow}. He collaborates smoothly with local and global remote teams.`,
      actions: [
        { label: 'WhatsApp Direct', href: 'https://wa.me/255738050514', external: true },
        { label: 'Contact Form', href: 'contact.html' }
      ]
    };
  }

  // 2. Greetings & Small Talk
  if (
    hasWord(['hi+', 'hey+', 'hello', 'hola', 'yo', 'mambo', 'habari', 'salam', 'niaje', 'ujambo', 'hujambo', 'vipi', 'salama', 'shikamoo']) ||
    hasAny(['good morning', 'good afternoon', 'good evening', 'how are you', 'how r u', "what's up", 'whats up', 'za saa'])
  ) {
    if (isSwahili) {
      return {
        text: 'Mambo! Mimi ni msaidizi wa AI wa Jimson John. Ninaweza kukueleza kuhusu miradi yake 7+, ujuzi wa 2026 (Python, GenAI, AWS, Flask), uzoefu wa CRDB & Kinondoni, kupima live Render API, kunakili email, au kukupa CV yake!',
        actions: [
          { label: 'Miradi (7)', href: 'about.html#projects' },
          { label: 'Pima Live API', cmd: 'ping-api' },
          { label: 'Pakua CV', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
        ]
      };
    }
    return {
      text: "Hey there! I'm Jimson's AI assistant. I can walk you through his 7+ live & ML projects, 2026 GenAI/Cloud stack, CRDB & Kinondoni experience, ping his live Render API, copy his email, or share his CV!",
      actions: [
        { label: 'Explore Projects', href: 'about.html#projects' },
        { label: 'Ping Live API', cmd: 'ping-api' },
        { label: 'Download CV', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  // 3. Thanks / Positive / Goodbye
  if (hasWord(['thanks', 'thank', 'asante', 'shukrani', 'bye', 'goodbye', 'kwaheri', 'poa', 'sawa', 'ok', 'okay', 'nice', 'awesome', 'great', 'cool', 'safi'])) {
    if (isSwahili) {
      return {
        text: 'Karibu sana! Ukipenda kuwasiliana na Jimson moja kwa moja kwa mradi au ushirikiano, tumia WhatsApp au ukurasa wa Contact.',
        actions: [
          { label: 'WhatsApp (+255 738 050 514)', href: 'https://wa.me/255738050514', external: true },
          { label: 'Tuma Ujumbe', href: 'contact.html' }
        ]
      };
    }
    return {
      text: "You're very welcome! Whenever you're ready to collaborate or hire Jimson, feel free to download his CV or send a message.",
      actions: [
        { label: 'WhatsApp Chat', href: 'https://wa.me/255738050514', external: true },
        { label: 'Contact Page', href: 'contact.html' }
      ]
    };
  }

  // 4. Recruiter Pitch / Why Hire Jimson / Strengths
  if (hasAny(['why hire', 'why jimson', 'pitch', 'strength', 'roi', 'value', 'what can you do', 'what does he do', 'kwanini', 'faida', 'unafanya nini', 'uwezo'])) {
    return {
      text: isSwahili
        ? 'Kwanini Jimson John? Anaunganisha Data Science/ML (Python, Scikit-learn, SQL), Generative AI (Gemini, LangChain, RAG), na Cloud Engineering (AWS, Flask, FastAPI, Render) — akiwa na uzoefu wa vitendo CRDB Bank na Kinondoni Municipal Council, pamoja na ufasaha wa Kiingereza, Kiswahili, na Kifaransa.'
        : 'Why hire Jimson? He bridges Data Science & ML (Python, Scikit-learn, SQL), Generative AI (Gemini, LangChain, RAG), and Cloud Engineering (AWS, Flask, FastAPI) — backed by real institutional experience at CRDB Bank & Kinondoni Municipal Council and fluency in English, Kiswahili, and French.',
      actions: [
        { label: 'Download CV', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' },
        { label: 'View Projects', href: 'about.html#projects' },
        { label: 'Hire / Contact', href: 'contact.html' }
      ]
    };
  }

  // 5. Client Service Matcher ("I need a website / ML / chatbot / dashboard")
  if (hasAny(['need a website', 'build a web', 'build an app', 'make a site', 'need ml', 'need ai', 'chatbot', 'dashboard', 'power bi', 'tengeneza', 'nahitaji web', 'nahitaji mfumo', 'nahitaji app'])) {
    return {
      text: isSwahili
        ? 'Ndiyo, Jimson hutengeneza mifumo ya Web Full-Stack (kama EGM MUSIC ACADEMY), majukwaa ya AI/Gemini (kama Smart Landlord), mifumo ya ML (Churn & Fraud), na APIs za Flask/FastAPI. Tuma maelezo mafupi ya mradi wako kupitia WhatsApp au Contact Form!'
        : 'Yes! Jimson builds full-stack web apps (like EGM MUSIC ACADEMY), Gemini AI platforms (like Smart Landlord AI), predictive ML models (Churn & Fraud), and Flask/FastAPI cloud backends. Share your project scope via WhatsApp or the Contact form!',
      actions: [
        { label: 'WhatsApp Project Scope', href: 'https://wa.me/255738050514', external: true },
        { label: 'Contact Form', href: 'contact.html' }
      ]
    };
  }

  // 6. Individual Project Deep-Dives
  if (hasAny(['egm', 'music academy'])) {
    return {
      text: 'EGM MUSIC ACADEMY is a live EdTech web platform automating student enrollment, scheduling, and course tracking with real-time Google Firestore synchronization.',
      actions: [
        { label: 'Visit Live Site', href: 'https://egm-music.wuaze.com/', external: true },
        { label: 'Full Case Study', href: 'about.html?case=egm-music#projects' }
      ]
    };
  }
  if (hasAny(['landlord', 'property', 'smart landlord'])) {
    return {
      text: 'Smart Landlord AI is a live PropTech platform powered by Google Gemini API and Firebase for automated document data extraction and property portfolio analytics.',
      actions: [
        { label: 'Visit Live Site', href: 'http://smartlandlord.great-site.net', external: true },
        { label: 'Full Case Study', href: 'about.html?case=smart-landlord#projects' }
      ]
    };
  }
  if (hasAny(['churn', 'telecom', 'telco'])) {
    return {
      text: 'Tanzania Telecom Customer Churn Prediction is an end-to-end ML pipeline (Python, Scikit-learn, Pandas, MySQL) built to identify high-risk subscribers early for proactive retention.',
      actions: [
        { label: 'Open Case Study', href: 'about.html?case=telecom-churn#projects' }
      ]
    };
  }
  if (hasAny(['fraud'])) {
    return {
      text: 'The Fraud Detection System uses supervised ML, class-imbalance handling, and domain feature engineering in Python to flag anomalous financial transactions with minimal false positives.',
      actions: [
        { label: 'Open Case Study', href: 'about.html?case=fraud-detection#projects' }
      ]
    };
  }
  if (hasAny(['segment', 'cluster', 'kmeans', 'k-means'])) {
    return {
      text: 'The Customer Segmentation Engine combines SQL behavioral aggregation with K-Means clustering to group customers into high-value, loyal, at-risk, and dormant personas.',
      actions: [
        { label: 'Open Case Study', href: 'about.html?case=customer-segmentation#projects' }
      ]
    };
  }
  if (hasAny(['hackathon', 'cloud web'])) {
    return {
      text: 'Jimson has also built a Cloud-Native Full-Stack Web App (Flask REST API + AWS/Render/Vercel) and rapid Agile Hackathon prototypes for community and enterprise challenges.',
      actions: [
        { label: 'View All Projects', href: 'about.html#projects' }
      ]
    };
  }

  // 7. General Projects & ML Pipeline
  if (hasAny(['project', 'portfolio', 'miradi', 'pipeline']) || hasWord(['work', 'kazi'])) {
    return {
      text: isSwahili
        ? 'Jimson amejenga miradi 7+: EGM MUSIC ACADEMY (live), Smart Landlord AI (live Gemini API), Tanzania Telecom Churn ML, Fraud Detection System, Customer Segmentation, Cloud Web App (Flask/AWS/Render), na Hackathon Prototypes.'
        : 'Jimson has built 7+ projects across Data Science, Cloud, and Web Engineering: EGM MUSIC ACADEMY (live), Smart Landlord AI (live Gemini API), Tanzania Telecom Churn ML, Fraud Detection, Customer Segmentation, Cloud Web App (Flask/AWS/Render), and Hackathon Prototypes.',
      actions: [
        { label: isSwahili ? 'Angalia Miradi Yote' : 'View All 7 Projects', href: 'about.html#projects' }
      ]
    };
  }

  // 8. Working Process / Methodology, Ethos, Roadmap
  if (hasAny(['process', 'methodology', 'how do you work', 'ethos', 'ethics', 'values', 'privacy', 'mchakato', 'maadili'])) {
    return {
      text: isSwahili
        ? 'Mfumo wake wa kazi una hatua 4: 01 Discovery → 02 Strategy → 03 Development → 04 Deployment, ukiongozwa na maadili matatu: Precision Driven (usahihi wa data), Value Centric (ROI ya biashara), na Ethics First (faragha na AI salama).'
        : 'Jimson follows a 4-stage engineering process (01 Discovery → 02 Strategy → 03 Development → 04 Deployment) guided by 3 core values: Precision Driven, Value Centric (Business ROI), and Ethics First (data privacy & responsible AI).',
      actions: [
        { label: 'Home Overview', href: 'index.html' }
      ]
    };
  }

  if (hasAny(['roadmap', 'future', 'learning', 'spark', 'edge ai', 'big data', 'malengo'])) {
    return {
      text: isSwahili
        ? 'Ramani yake ya 2026: GenAI & LLMs (Gemini & LangChain sasa), MLOps (model deployment & monitoring), na Big Data Ops (Apache Spark & real-time streaming).'
        : '2026 Technical Roadmap: NOW — GenAI & LLMs (Gemini & LangChain); 2026 — MLOps (deployment & monitoring); NEXT — Big Data Ops (Apache Spark & high-throughput streaming).',
      actions: [
        { label: 'View Roadmap', href: 'about.html' }
      ]
    };
  }

  // 9. Who is Jimson / Location
  if (hasAny(['who is', 'about jimson', 'location', 'where is', 'dar es salaam', 'tanzania', 'background', 'bio']) || hasWord(['who', 'nani', 'wapi', 'jimson'])) {
    return {
      text: isSwahili
        ? 'Jimson John Kitinusa ni Data Scientist, GenAI & ML Engineer, na Cloud Architect anayepatikana Dar es Salaam, Tanzania (EAT / UTC+3). Anafanya kazi na timu za ndani na za kimataifa (remote) kwa Kiingereza, Kiswahili, na Kifaransa.'
        : 'Jimson John Kitinusa is a Data Scientist, GenAI & ML Engineer, and Cloud Architect based in Dar es Salaam, Tanzania (UTC+3). He collaborates locally and globally across English, Kiswahili, and French teams.',
      actions: [
        { label: 'Competencies', href: 'about.html' },
        { label: 'Download CV', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  // 10. Languages
  if (hasAny(['language', 'english', 'swahili', 'kiswahili', 'french', 'kifaransa', 'lugha'])) {
    return {
      text: isSwahili
        ? 'Jimson anazungumza na kuandika kwa ufasaha lugha tatu: Kiingereza (Fluent), Kiswahili (Fluent), na Kifaransa (Fluent) — tayari kwa timu za kimataifa.'
        : 'Jimson is fluent in three languages (speaking, reading, and writing): English, Kiswahili, and French — ideal for international and cross-regional teams.',
      actions: [
        { label: 'View Competencies', href: 'about.html' }
      ]
    };
  }

  // 11. Skills & 2026 Tech Stack
  if (hasAny(['skill', 'stack', 'tech', 'python', 'machine learning', 'genai', 'llm', 'gemini', 'langchain', 'rag', 'cloud', 'aws', 'docker', 'mlops', 'flask', 'fastapi', 'sql', 'mysql', 'postgres', 'firestore', 'stata', 'php', 'c++', 'ujuzi', 'soft skill'])) {
    return {
      text: isSwahili
        ? 'Ujuzi mkuu wa 2026: Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini, LangChain, RAG), Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), na Web/Database (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++).'
        : '2026 Tech Stack: Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini, LangChain, RAG), Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), and Web/Database (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++).',
      actions: [
        { label: 'Full Skill Matrix', href: 'about.html' }
      ]
    };
  }
  if (hasWord(['ai', 'ml'])) {
    return {
      text: isSwahili
        ? 'Kwenye AI & ML, Jimson hutumia Python (Scikit-learn, Pandas, NumPy), Generative AI (Gemini API, LangChain, RAG), na MLOps kwa mifumo kama Smart Landlord AI, Telecom Churn, na Fraud Detection.'
        : 'In AI & ML, Jimson builds with Python (Scikit-learn, Pandas, NumPy), Generative AI (Gemini API, LangChain, RAG), and MLOps across Smart Landlord AI, Telecom Churn, and Fraud Detection.',
      actions: [
        { label: 'View ML Explorer', href: 'about.html' }
      ]
    };
  }

  // 12. Education, Experience, CRDB, Kinondoni, Hobbies, Referees
  if (hasAny(['education', 'degree', 'eastc', 'school', 'university', 'moshi', 'kasita', 'chuo', 'elimu', 'experience', 'crdb', 'kinondoni', 'training', 'intern', 'cert', 'vyeti', 'uzoefu'])) {
    return {
      text: isSwahili
        ? 'Jimson anasoma Shahada ya Data Science (BSc) katika Eastern Africa Statistical Training Centre (EASTC). Amefanya mafunzo kwa vitendo Kinondoni Municipal Council (Statistics Dept) na mafunzo ya kitaaluma CRDB Bank, pamoja na AWS Cloud Practitioner & Web Dev Bootcamps.'
        : 'Jimson is pursuing a BSc in Data Science at Eastern Africa Statistical Training Centre (EASTC), completed Statistics Practical Training at Kinondoni Municipal Council and Professional Training at CRDB Bank, plus AWS Cloud Practitioner and Web Dev Bootcamps.',
      actions: [
        { label: 'Download CV (DOCX)', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' },
        { label: 'Timeline & Certs', href: 'about.html' }
      ]
    };
  }

  if (hasAny(['hobby', 'hobbies', 'keyboard', 'interest', 'michezo', 'burudani'])) {
    return {
      text: isSwahili
        ? 'Nje ya coding na data, Jimson anapenda kupiga Keyboard (muziki), Sanaa (Arts), na kutazama filamu.'
        : 'Outside of code and data, Jimson enjoys playing the keyboard, visual arts, and watching movies.'
    };
  }

  if (hasAny(['referee', 'reference', 'mdhamini', 'wadhamini'])) {
    return {
      text: isSwahili
        ? 'Wadhamini wa kitaaluma na kikazi wa Jimson (kutoka EASTC na Consultant Agency) wameorodheshwa kwa ukamilifu ndani ya CV yake inayopakuliwa.'
        : "Jimson's academic and professional referees (from EASTC and Consultant Agency) are included inside his downloadable Curriculum Vitae.",
      actions: [
        { label: 'Download CV (DOCX)', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  // 13. CV / Resume
  if (hasWord(['cv', 'resume']) || hasAny(['download'])) {
    return {
      text: isSwahili
        ? 'Unaweza kutazama CV moja kwa moja hapa (na kuhifadhi kama PDF) au kupakua faili la DOCX!'
        : "Preview Jimson's Curriculum Vitae right here (with Save as PDF) or download the DOCX file!",
      actions: [
        { label: isSwahili ? 'Tazama CV (PDF)' : 'Preview CV (PDF)', cmd: 'open-cv' },
        { label: 'Download DOCX', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  // 14. Contact / Hire / Pricing / WhatsApp / Email / GitHub / LinkedIn
  if (hasAny(['contact', 'email', 'mail', 'whatsapp', 'phone', 'call', 'namba', 'simu', 'github', 'linkedin', 'hire', 'ajira', 'freelance', 'price', 'cost', 'bei', 'malipo', 'available', 'remote', 'mawasiliano', 'reach'])) {
    return {
      text: isSwahili
        ? 'Wasiliana na Jimson moja kwa moja: Email ni jimsonjohn014@gmail.com, WhatsApp ni +255 738 050 514, na GitHub ni github.com/whildady. Anapatikana kwa miradi ya freelance (bei kulingana na ukubwa wa mradi) na ajira (Dar es Salaam & Global Remote).'
        : 'Reach Jimson directly: Email jimsonjohn014@gmail.com, WhatsApp +255 738 050 514, or GitHub github.com/whildady. Available for full-time roles, consulting (scoped per project), and remote collaborations!',
      actions: [
        { label: 'Copy Email', copy: 'jimsonjohn014@gmail.com' },
        { label: 'WhatsApp Chat', href: 'https://wa.me/255738050514', external: true },
        { label: 'Contact Form', href: 'contact.html' }
      ]
    };
  }

  // 15. Strict & Honest Off-Topic Guardrail
  return {
    text: isSwahili
      ? `Samahani, swali hilo ("${raw}") halihusiani na portfolio au huduma za Jimson John. Mimi ni msaidizi maalumu wa portfolio yake pekee — tafadhali niulize kuhusu miradi yake (AI, Data Science, Cloud, Web), ujuzi, uzoefu (CRDB & Kinondoni), CV, kupima live API, au mawasiliano.`
      : `Sorry, that topic ("${raw}") isn't related to Jimson John's portfolio or services. I'm dedicated strictly to Jimson's portfolio — please ask about his projects (AI, Data Science, Cloud, Web), skills, experience (CRDB Bank & Kinondoni), CV, live API check, or how to contact him.`,
    actions: [
      { label: isSwahili ? 'Miradi (7)' : 'Projects (7)', href: 'about.html#projects' },
      { label: isSwahili ? 'Pima Live API' : 'Ping Live API', cmd: 'ping-api' },
      { label: isSwahili ? 'Pakua CV' : 'Download CV', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' },
      { label: 'Contact', href: 'contact.html' }
    ]
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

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

  /* Fade-in, staggered cascade, counter, and skill-bar observer */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  const staggerContainers = document.querySelectorAll(
    '.stats-row, .services-grid, .featured-spotlight-grid, .bento-grid, .projects-grid, .skills-categories, .process-steps, .ethos-grid, .timeline, .cert-grid, .soft-skills-grid, .faq-list'
  );
  staggerContainers.forEach(container => {
    Array.from(container.children).forEach((child, idx) => {
      if (!child.classList.contains('stagger-item')) {
        child.classList.add('stagger-item', 'stagger-delay');
        child.style.setProperty('--stagger', String(Math.min(idx, 6)));
      }
    });
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stagger-delay')) {
            setTimeout(() => entry.target.classList.remove('stagger-delay'), 750);
          }
          if (entry.target.dataset.counter) animateCounter(entry.target);
          entry.target.querySelectorAll('[data-counter]').forEach(animateCounter);
          if (entry.target.classList.contains('skill-bars')) animateSkillBars(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  document.querySelectorAll('.fade-in, .stagger-item, .skill-bars[data-animate], [data-counter]').forEach(el => observer.observe(el));

  /* 60fps 3D Perspective Tilt + Magnetic Buttons + Ambient Cursor Aura (Desktop Fine Pointer Only) */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.hero-image-frame, .spotlight-card, .bento-card, .service-card, .project-card, .cert-card').forEach(card => {
      const maxDeg = card.classList.contains('hero-image-frame') ? 6 : 4.5;
      card.classList.add('tilt-card');
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-py * maxDeg * 2).toFixed(2);
        const ry = (px * maxDeg * 2).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn-primary, .btn-outline, .btn-download, .btn-story, .nav-cta').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    const aura = document.createElement('div');
    aura.className = 'cursor-aura';
    aura.setAttribute('aria-hidden', 'true');
    document.body.appendChild(aura);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    window.addEventListener('pointermove', e => {
      targetX = e.clientX;
      targetY = e.clientY;
      aura.style.opacity = '1';
    });
    document.addEventListener('mouseleave', () => {
      aura.style.opacity = '0';
    });

    function animateAura() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      aura.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      requestAnimationFrame(animateAura);
    }
    requestAnimationFrame(animateAura);
  }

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
    data.stages.forEach((st, idx) => {
      const card = document.createElement('div');
      card.className = 'ml-stage ml-stage-anim';
      card.style.setProperty('--ml-idx', String(idx));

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
    const archEl = document.getElementById('caseModalArch');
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

      if (archEl) {
        archEl.textContent = '';
        if (Array.isArray(item.architecture) && item.architecture.length) {
          const heading = document.createElement('div');
          heading.className = 'case-arch-title';
          heading.textContent = 'System Architecture Blueprint';

          const flow = document.createElement('div');
          flow.className = 'case-arch-flow';
          item.architecture.forEach(node => {
            const box = document.createElement('div');
            box.className = 'case-arch-node';
            const lbl = document.createElement('span');
            lbl.textContent = node.layer;
            const val = document.createElement('strong');
            val.textContent = node.detail;
            box.append(lbl, val);
            flow.appendChild(box);
          });
          archEl.append(heading, flow);
        }
      }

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

  /* Ask Jimson AI Assistant Floating Avatar & Drawer (dynamically injected once) */
  const aiLauncherWrap = document.createElement('div');
  aiLauncherWrap.className = 'ai-launcher-wrap';

  const aiGreeting = document.createElement('div');
  aiGreeting.className = 'ai-greeting-bubble';
  aiGreeting.textContent = 'Hi! Ask me anything';

  const aiLauncher = document.createElement('button');
  aiLauncher.type = 'button';
  aiLauncher.className = 'ai-launcher';
  aiLauncher.setAttribute('aria-label', 'Ask Jimson AI Assistant');
  aiLauncher.innerHTML = `
    <span class="ai-avatar-ring">
      <span class="ai-avatar-inner">
        <img src="assets/images/profile1.jpg" alt="Jimson John AI" class="ai-avatar-img" width="44" height="44">
      </span>
      <span class="ai-sparkle-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z"/></svg>
      </span>
      <span class="ai-online-dot" aria-hidden="true"></span>
    </span>
    <span class="ai-launcher-text">
      <span class="ai-launcher-title">Ask Jimson AI</span>
      <span class="ai-launcher-sub">Online &bull; Tap to chat</span>
    </span>
  `;

  aiLauncherWrap.append(aiGreeting, aiLauncher);

  const aiDrawer = document.createElement('div');
  aiDrawer.className = 'ai-drawer';
  aiDrawer.setAttribute('role', 'dialog');
  aiDrawer.setAttribute('aria-label', 'Ask Jimson AI');
  aiDrawer.innerHTML = `
    <div class="ai-drawer-header">
      <div class="ai-drawer-identity">
        <img src="assets/images/profile1.jpg" alt="Jimson John" class="ai-drawer-avatar" width="32" height="32">
        <div>
          <strong>Ask Jimson AI</strong>
          <span class="ai-drawer-sub">AI Portfolio Twin &bull; Online</span>
        </div>
      </div>
      <div class="ai-header-actions">
        <button type="button" id="aiClearBtn" class="ai-clear-btn" title="Clear conversation" aria-label="Clear conversation">Clr</button>
        <button type="button" class="case-modal-close" style="width:28px;height:28px;font-size:1rem;" aria-label="Close assistant">&times;</button>
      </div>
    </div>
    <div class="ai-messages" id="aiMessages">
      <div class="ai-msg bot">Hello / Mambo! Ask me anything about Jimson’s projects, 2026 AI &amp; Cloud skills, CRDB/Kinondoni experience, live Render API, or CV. (Off-topic questions outside his portfolio will be declined.)</div>
    </div>
    <div class="ai-chips">
      <button type="button" class="ai-chip" data-ask="Hi!">Say Hi</button>
      <button type="button" class="ai-chip" data-ask="Why hire Jimson?">Why Hire Jimson?</button>
      <button type="button" class="ai-chip" data-ask="Ping live API">Ping Live API</button>
      <button type="button" class="ai-chip" data-ask="Top projects?">Top Projects</button>
      <button type="button" class="ai-chip" data-ask="Download CV">Download CV</button>
      <button type="button" class="ai-chip" data-ask="How to contact?">Contact</button>
    </div>
    <form class="ai-input-row" id="aiForm">
      <input type="text" id="aiInput" placeholder="Ask about skills, projects, API, CV..." autocomplete="off">
      <button type="submit">Send</button>
    </form>
  `;

  document.body.append(aiDrawer, aiLauncherWrap);

  const aiMessages = aiDrawer.querySelector('#aiMessages');
  const aiForm = aiDrawer.querySelector('#aiForm');
  const aiInput = aiDrawer.querySelector('#aiInput');
  const aiClose = aiDrawer.querySelector('.case-modal-close');
  const aiClearBtn = aiDrawer.querySelector('#aiClearBtn');

  function clearAiChat() {
    aiMessages.textContent = '';
    const welcome = document.createElement('div');
    welcome.className = 'ai-msg bot';
    welcome.textContent = 'Chat cleared! Ask me about Jimson’s projects, 2026 skills, experience, live API status, or CV.';
    aiMessages.appendChild(welcome);
  }

  async function runAiLiveApiPing() {
    const t0 = performance.now();
    const statusMsg = document.createElement('div');
    statusMsg.className = 'ai-msg bot';
    try {
      const res = await fetch('https://jimson-portfolio-api.onrender.com/api/status');
      const data = await res.json();
      const ms = Math.round(performance.now() - t0);
      statusMsg.textContent = `Render API is ${data.status || 'Online'} (v${data.version || '1.3.0'}) • Response latency: ${ms} ms.`;
    } catch {
      statusMsg.textContent = 'Render API free-tier instance is currently waking up (~30s). Try pinging again in a moment.';
    }
    aiMessages.appendChild(statusMsg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function renderBotReply(res, sourceLabel) {
    if (res.effect === 'clear-chat') {
      clearAiChat();
      return;
    }

    const bMsg = document.createElement('div');
    bMsg.className = 'ai-msg bot';

    const txt = document.createElement('div');
    txt.textContent = res.text;
    bMsg.appendChild(txt);

    if (sourceLabel) {
      const tag = document.createElement('div');
      tag.style.fontSize = '0.66rem';
      tag.style.color = '#6ee7b7';
      tag.style.marginTop = '0.35rem';
      tag.style.fontFamily = "'Roboto Mono', monospace";
      tag.textContent = sourceLabel;
      bMsg.appendChild(tag);
    }

    if (Array.isArray(res.actions) && res.actions.length) {
      const row = document.createElement('div');
      row.className = 'ai-action-row';
      res.actions.forEach(act => {
        if (act.copy) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', () => copyTextWithToast(act.copy, 'Email copied'));
          row.appendChild(btn);
        } else if (act.cmd === 'ping-api') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', () => sendAiQuery('Ping live API'));
          row.appendChild(btn);
        } else if (act.cmd === 'open-cv') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', openCvModal);
          row.appendChild(btn);
        } else if (act.href) {
          const link = document.createElement('a');
          link.className = 'ai-action-link';
          link.href = act.href;
          link.textContent = act.label;
          if (act.download) link.setAttribute('download', act.download);
          if (act.external) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          row.appendChild(link);
        }
      });
      bMsg.appendChild(row);
    }

    aiMessages.appendChild(bMsg);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    if (res.effect === 'copy-email') {
      copyTextWithToast('jimsonjohn014@gmail.com', 'Email copied');
    } else if (res.effect === 'open-search') {
      setTimeout(openCmd, 150);
    } else if (res.effect === 'ping-api') {
      runAiLiveApiPing();
    }
  }

  async function sendAiQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    const uMsg = document.createElement('div');
    uMsg.className = 'ai-msg user';
    uMsg.textContent = clean;
    aiMessages.appendChild(uMsg);

    const typing = document.createElement('div');
    typing.className = 'ai-msg bot ai-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    aiMessages.appendChild(typing);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    const localRes = getAssistantResponse(clean);
    if (localRes.effect) {
      setTimeout(() => {
        typing.remove();
        renderBotReply(localRes);
      }, 260);
      return;
    }

    // Try live Gemini endpoint on Render (3.5s timeout), fall back cleanly to local AI brain
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const activeLang = document.documentElement.getAttribute('lang') || 'en';
      const resp = await fetch('https://jimson-portfolio-api.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, lang: activeLang }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.status === 'ok' && data.reply) {
          typing.remove();
          renderBotReply({ text: data.reply, actions: localRes.actions }, 'Powered by Gemini Live API');
          return;
        }
      }
    } catch {}

    typing.remove();
    renderBotReply(localRes);
  }

  if (aiClearBtn) aiClearBtn.addEventListener('click', clearAiChat);

  function setAiOpen(isOpen) {
    aiDrawer.classList.toggle('open', isOpen);
    aiLauncherWrap.classList.toggle('drawer-open', isOpen);
    if (isOpen && aiInput) aiInput.focus();
  }

  aiLauncher.addEventListener('click', e => {
    const rect = aiLauncher.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ai-ripple';
    ripple.style.left = (e.clientX ? e.clientX - rect.left : rect.width / 2) + 'px';
    ripple.style.top = (e.clientY ? e.clientY - rect.top : rect.height / 2) + 'px';
    aiLauncher.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    aiLauncher.classList.remove('ai-pop');
    void aiLauncher.offsetWidth;
    aiLauncher.classList.add('ai-pop');

    setAiOpen(!aiDrawer.classList.contains('open'));
  });
  if (aiClose) aiClose.addEventListener('click', () => setAiOpen(false));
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
    { label: 'Preview CV (Web / Save as PDF)', tag: 'CV', action: () => openCvModal() },
    { label: 'Download Jimson John CV (DOCX)', tag: 'CV', action: () => { const a = document.createElement('a'); a.href = 'assets/docs/Jimson-John-CV.docx'; a.download = 'Jimson-John-CV.docx'; a.click(); } },
    { label: 'Copy Email (jimsonjohn014@gmail.com)', tag: 'Action', action: () => copyTextWithToast('jimsonjohn014@gmail.com', 'Email copied') },
    { label: 'Chat on WhatsApp (+255 738 050 514)', tag: 'External', action: () => window.open('https://wa.me/255738050514', '_blank', 'noopener,noreferrer') },
    { label: 'Open GitHub (github.com/whildady)', tag: 'External', action: () => window.open('https://github.com/whildady', '_blank', 'noopener,noreferrer') },
    { label: 'Open Ask Jimson AI Assistant', tag: 'AI', action: () => setAiOpen(true) },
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
        <input type="text" class="cmd-input" id="cmdInput" placeholder="Search pages, projects, CV, contact...">
        <span class="kbd-hint">ESC</span>
        <button type="button" class="cmd-close-btn" aria-label="Close search">&times;</button>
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
  const cmdCloseBtn = cmdBackdrop.querySelector('.cmd-close-btn');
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

  if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmd);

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
      if (aiDrawer.classList.contains('open')) setAiOpen(false);
    }
  });

  /* Web CV Preview Modal + Print/Save as PDF */
  const cvBackdrop = document.createElement('div');
  cvBackdrop.id = 'cvModalBackdrop';
  cvBackdrop.className = 'cv-modal-backdrop';
  cvBackdrop.setAttribute('role', 'dialog');
  cvBackdrop.setAttribute('aria-modal', 'true');
  cvBackdrop.setAttribute('aria-label', 'Curriculum Vitae Preview');
  cvBackdrop.innerHTML = `
    <div class="cv-modal">
      <div class="cv-modal-toolbar">
        <strong>Curriculum Vitae &mdash; Jimson John Kitinusa</strong>
        <div class="cv-toolbar-actions">
          <button type="button" id="cvPrintBtn" class="btn-primary" style="padding:0.45rem 0.9rem;font-size:0.8rem;">Print / Save as PDF</button>
          <a href="assets/docs/Jimson-John-CV.docx" download="Jimson-John-CV.docx" class="bento-mini-btn">Download DOCX</a>
          <button type="button" id="cvCloseBtn" class="case-modal-close" aria-label="Close CV preview">&times;</button>
        </div>
      </div>
      <div class="cv-sheet-scroll">
        <article class="cv-sheet">
          <header class="cv-sheet-header">
            <h2>JIMSON JOHN KITINUSA</h2>
            <div class="cv-sheet-role">Data Scientist &bull; GenAI &amp; ML Engineer &bull; Cloud Architect</div>
            <div class="cv-sheet-meta">
              <span>Dar es Salaam, Tanzania (EAT / UTC+3)</span>
              <span>Email: jimsonjohn014@gmail.com</span>
              <span>WhatsApp: +255 738 050 514</span>
              <span>GitHub: github.com/whildady</span>
            </div>
          </header>

          <section class="cv-sheet-section">
            <h3>Professional Profile</h3>
            <p>Dedicated Data Science scholar and full-stack cloud builder combining statistical modeling, machine learning, Generative AI (Gemini / RAG), and production web APIs to turn complex data into measurable business value.</p>
          </section>

          <section class="cv-sheet-section">
            <h3>Experience &amp; Practical Training</h3>
            <ul>
              <li><strong>Statistics Practical Training &mdash; Kinondoni Municipal Council:</strong> Collected, cleaned, validated, and analyzed municipal datasets under the Statistics Department to support statistical reporting and evidence-based planning.</li>
              <li><strong>Professional Training &mdash; CRDB Bank (2024):</strong> Gained hands-on enterprise experience in data collection, validation, analytical reporting, and decision support.</li>
            </ul>
          </section>

          <div class="cv-sheet-grid">
            <section class="cv-sheet-section">
              <h3>Education</h3>
              <ul>
                <li><strong>BSc. Data Science</strong> &mdash; Eastern Africa Statistical Training Centre (EASTC)</li>
                <li><strong>AWS Cloud Practitioner &amp; Full-Stack Web Dev Bootcamps</strong> (2024&ndash;2025)</li>
              </ul>
            </section>
            <section class="cv-sheet-section">
              <h3>Languages</h3>
              <ul>
                <li><strong>English</strong> &mdash; Fluent (Speaking, Reading, Writing)</li>
                <li><strong>Kiswahili</strong> &mdash; Fluent (Speaking, Reading, Writing)</li>
                <li><strong>French</strong> &mdash; Fluent (Speaking, Reading, Writing)</li>
              </ul>
            </section>
          </div>

          <section class="cv-sheet-section">
            <h3>Core Technical Stack</h3>
            <div class="cv-sheet-tags">
              <span>Python (Pandas, NumPy, Scikit-learn)</span><span>Gemini AI / LangChain / RAG</span>
              <span>AWS (SageMaker, Lambda, S3)</span><span>Flask &amp; FastAPI</span>
              <span>MySQL / PostgreSQL / Firestore</span><span>R &amp; Stata</span>
              <span>Docker &amp; MLOps</span><span>HTML5 / CSS3 / JS / PHP / C++</span>
            </div>
          </section>

          <section class="cv-sheet-section" style="margin-bottom:0;">
            <h3>Key Engineering Projects</h3>
            <ul>
              <li><strong>EGM MUSIC ACADEMY:</strong> Live EdTech management platform with Google Firestore real-time synchronization.</li>
              <li><strong>Smart Landlord AI:</strong> Live PropTech platform integrating Gemini API &amp; Firebase for automated property document parsing.</li>
              <li><strong>Tanzania Telecom Customer Churn Prediction:</strong> Supervised ML pipeline using Python, Scikit-learn, and MySQL.</li>
              <li><strong>Fraud Detection &amp; Customer Segmentation:</strong> Anomaly detection and K-Means RFM clustering solutions.</li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  `;
  document.body.appendChild(cvBackdrop);

  function openCvModal() {
    cvBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCvModal() {
    cvBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  cvBackdrop.querySelector('#cvCloseBtn').addEventListener('click', closeCvModal);
  cvBackdrop.querySelector('#cvPrintBtn').addEventListener('click', () => window.print());
  cvBackdrop.addEventListener('click', e => {
    if (e.target === cvBackdrop) closeCvModal();
  });
  document.querySelectorAll('[data-open-cv]').forEach(btn => {
    btn.addEventListener('click', openCvModal);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && cvBackdrop.classList.contains('open')) closeCvModal();
  });

  /* Trilingual Switcher (EN | SW | FR) */
  function applyLanguage(lang) {
    const chosen = TRANSLATIONS[lang] ? lang : 'en';
    const dict = TRANSLATIONS[chosen];
    document.documentElement.setAttribute('lang', chosen);
    try { localStorage.setItem('portfolio-lang', chosen); } catch {}
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isAct = btn.dataset.lang === chosen;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }

  let initialLang = 'en';
  try { initialLang = localStorage.getItem('portfolio-lang') || 'en'; } catch {}
  applyLanguage(initialLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
      const labels = { en: 'English selected', sw: 'Kiswahili kimechaguliwa', fr: 'Français sélectionné' };
      showToast(labels[btn.dataset.lang] || 'Language updated');
    });
  });

  /* Live Interactive Telecom Churn ML Simulator (about.html) */
  const mlSpend = document.getElementById('mlSpend');
  const mlTenure = document.getElementById('mlTenure');
  const mlCalls = document.getElementById('mlCalls');
  const mlDrops = document.getElementById('mlDrops');

  if (mlSpend && mlTenure && mlCalls && mlDrops) {
    const mlSpendVal = document.getElementById('mlSpendVal');
    const mlTenureVal = document.getElementById('mlTenureVal');
    const mlCallsVal = document.getElementById('mlCallsVal');
    const mlDropsVal = document.getElementById('mlDropsVal');
    const mlGaugeFill = document.getElementById('mlGaugeFill');
    const mlGaugeText = document.getElementById('mlGaugeValue');
    const mlRiskBadge = document.getElementById('mlRiskBadge');
    const mlFactorsEl = document.getElementById('mlFactors');
    const mlAdviceEl = document.getElementById('mlAdvice');

    const CIRCUMFERENCE = 2 * Math.PI * 56;
    if (mlGaugeFill) {
      mlGaugeFill.style.strokeDasharray = String(CIRCUMFERENCE);
    }

    function updateChurnDemo() {
      const spend = Number(mlSpend.value);
      const tenure = Number(mlTenure.value);
      const calls = Number(mlCalls.value);
      const drops = Number(mlDrops.value);

      if (mlSpendVal) mlSpendVal.textContent = spend.toLocaleString() + ' TZS';
      if (mlTenureVal) mlTenureVal.textContent = tenure + ' mo';
      if (mlCallsVal) mlCallsVal.textContent = calls + ' calls';
      if (mlDropsVal) mlDropsVal.textContent = drops + '%';

      // Logistic risk scoring grounded in telco churn drivers
      const z = -1.35 + (calls * 0.42) + (drops * 0.11) - (tenure * 0.055) - ((spend - 15000) / 38000);
      const prob = Math.min(96, Math.max(5, Math.round((1 / (1 + Math.exp(-z))) * 100)));

      if (mlGaugeFill) {
        const offset = CIRCUMFERENCE * (1 - prob / 100);
        mlGaugeFill.style.strokeDashoffset = String(offset);
        mlGaugeFill.style.stroke = prob >= 65 ? '#ef4444' : prob >= 35 ? '#f59e0b' : '#10b981';
      }
      if (mlGaugeText) mlGaugeText.textContent = prob + '%';

      if (mlRiskBadge) {
        if (prob >= 65) {
          mlRiskBadge.textContent = 'High Churn Risk';
          mlRiskBadge.style.background = 'rgba(239, 68, 68, 0.2)';
          mlRiskBadge.style.color = '#fca5a5';
        } else if (prob >= 35) {
          mlRiskBadge.textContent = 'Moderate Churn Risk';
          mlRiskBadge.style.background = 'rgba(245, 158, 11, 0.2)';
          mlRiskBadge.style.color = '#fcd34d';
        } else {
          mlRiskBadge.textContent = 'Low Risk (Loyal)';
          mlRiskBadge.style.background = 'rgba(16, 185, 129, 0.2)';
          mlRiskBadge.style.color = '#6ee7b7';
        }
      }

      const drivers = [];
      if (calls >= 3) drivers.push(`frequent support calls (${calls}/mo)`);
      if (drops >= 8) drivers.push(`elevated call-drop rate (${drops}%)`);
      if (tenure <= 8) drivers.push(`early subscriber tenure (${tenure} mo)`);
      if (spend < 15000) drivers.push(`low monthly ARPU (${spend.toLocaleString()} TZS)`);
      if (!drivers.length) drivers.push('strong tenure, low complaints & stable network quality');

      if (mlFactorsEl) {
        mlFactorsEl.textContent = 'Top Model Signals: ' + drivers.join(', ') + '.';
      }
      if (mlAdviceEl) {
        mlAdviceEl.textContent = prob >= 65
          ? 'Recommended Action: Trigger proactive retention bundle (bonus data + priority care callback) within 24h.'
          : prob >= 35
            ? 'Recommended Action: Enroll subscriber in loyalty check-in & targeted tariff optimization.'
            : 'Recommended Action: Maintain standard engagement; candidate for value-added upsell.';
      }
    }

    [mlSpend, mlTenure, mlCalls, mlDrops].forEach(input => input.addEventListener('input', updateChurnDemo));

    document.querySelectorAll('.ml-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.ml-preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const p = btn.dataset.preset;
        if (p === 'loyal') { mlSpend.value = 55000; mlTenure.value = 36; mlCalls.value = 0; mlDrops.value = 2; }
        else if (p === 'at-risk') { mlSpend.value = 22000; mlTenure.value = 9; mlCalls.value = 3; mlDrops.value = 10; }
        else if (p === 'critical') { mlSpend.value = 9000; mlTenure.value = 3; mlCalls.value = 6; mlDrops.value = 18; }
        updateChurnDemo();
      });
    });

    updateChurnDemo();
  }

  /* Live GitHub Activity & Repositories Feed (about.html) */
  const ghReposGrid = document.getElementById('ghReposGrid');
  const ghStatsBar = document.getElementById('ghStatsBar');
  if (ghReposGrid && ghStatsBar) {
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/whildady'),
          fetch('https://api.github.com/users/whildady/repos?sort=updated&per_page=6')
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub API limit');
        const user = await uRes.json();
        const repos = await rRes.json();

        ghStatsBar.textContent = '';
        [
          `GitHub: @${user.login || 'whildady'}`,
          `Public Repos: ${user.public_repos ?? repos.length}`,
          `Followers: ${user.followers ?? 0}`
        ].forEach(label => {
          const pill = document.createElement('span');
          pill.className = 'gh-stat-pill';
          pill.textContent = label;
          ghStatsBar.appendChild(pill);
        });

        ghReposGrid.textContent = '';
        repos.slice(0, 6).forEach(repo => {
          const card = document.createElement('a');
          card.className = 'gh-repo-card';
          card.href = repo.html_url || 'https://github.com/whildady';
          card.target = '_blank';
          card.rel = 'noopener noreferrer';

          const top = document.createElement('div');
          const title = document.createElement('h4');
          title.textContent = repo.name;
          const desc = document.createElement('p');
          desc.textContent = repo.description || 'Data Science, Cloud, or Full-Stack engineering repository.';
          top.append(title, desc);

          const meta = document.createElement('div');
          meta.className = 'gh-repo-meta';
          const langSpan = document.createElement('span');
          const dot = document.createElement('span');
          dot.className = 'gh-lang-dot';
          langSpan.append(dot, document.createTextNode(repo.language || 'Code'));
          const starsSpan = document.createElement('span');
          starsSpan.textContent = '★ ' + (repo.stargazers_count || 0);
          meta.append(langSpan, starsSpan);

          card.append(top, meta);
          ghReposGrid.appendChild(card);
        });
      } catch {
        ghStatsBar.textContent = '';
        const fallbackPill = document.createElement('span');
        fallbackPill.className = 'gh-stat-pill';
        fallbackPill.textContent = 'GitHub Profile: github.com/whildady (Live Feed Ready)';
        ghStatsBar.appendChild(fallbackPill);
      }
    })();
  }

  /* PWA Service Worker Registration */
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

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
