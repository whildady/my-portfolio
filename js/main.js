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

window.getPortfolioApiBase = function () {
  const h = window.location.hostname;
  if (
    h === '138.68.145.80' ||
    (h &&
      h !== 'localhost' &&
      h !== '127.0.0.1' &&
      !h.endsWith('.github.io') &&
      !h.endsWith('.vercel.app') &&
      !h.endsWith('.netlify.app') &&
      !h.endsWith('.onrender.com'))
  ) {
    return window.location.origin;
  }
  return 'https://jimson-portfolio-api.onrender.com';
};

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

  const swSignals = hasAny([
    'mambo', 'habari', 'niaje', 'ujambo', 'hujambo', 'za saa', 'vipi', 'salama', 'shikamoo',
    'asante', 'shukrani', 'kwaheri', 'poa', 'sawa', 'safi', 'nani', 'wapi', 'miradi',
    'kazi', 'ujuzi', 'elimu', 'chuo', 'vyeti', 'uzoefu', 'lugha', 'ajira', 'bei', 'malipo',
    'mawasiliano', 'namba', 'simu', 'unaweza', 'naomba', 'tengeneza', 'msaada', 'saa ngapi',
    'muda', 'nakili', 'futa', 'tafuta', 'kwanini', 'mchakato', 'malengo', 'unafanya', 'nini',
    'je ', 'taja', 'eleza', 'niambie', 'samahani', 'hali ya', 'seva', 'mtandao', 'pakua', 'salimia'
  ]);
  const frSignals = hasAny([
    'bonjour', 'salut', 'bonsoir', 'merci', 'au revoir', 'projets', 'compétences', 'competences',
    'expérience', 'experience', 'télécharger', 'telecharger', 'contacter', 'pourquoi', 'qui est',
    'quelle heure', 'langues', 'français', 'francais', 'effacer', 'vider', 'tester', 'copier'
  ]);

  const uiLang = window.getPortfolioLang ? window.getPortfolioLang() : 'en';
  const lang = swSignals ? 'sw' : frSignals ? 'fr' : uiLang;
  const isSw = lang === 'sw';
  const isFr = lang === 'fr';
  const tr = (en, sw, fr) => (isSw ? sw : isFr ? fr : en);

  if (hasAny(['clear chat', 'reset chat', 'futa chat', 'effacer', 'vider']) || hasWord(['clear', 'reset'])) {
    return {
      text: tr(
        'Conversation cleared! Ask me anything about Jimson John’s portfolio.',
        'Mazungumzo yamesafishwa! Niulize chochote kuhusu portfolio ya Jimson John.',
        'Discussion effacée ! Posez-moi vos questions sur le portfolio de Jimson John.'
      ),
      effect: 'clear-chat'
    };
  }

  if (hasAny(['copy email', 'nakili email', 'copier email', "copier l'email"])) {
    return {
      text: tr(
        "Jimson's email (jimsonjohn014@gmail.com) has been copied to your clipboard!",
        'Email ya Jimson (jimsonjohn014@gmail.com) imenakiliwa kwenye clipboard!',
        "L'adresse email de Jimson (jimsonjohn014@gmail.com) a été copiée !"
      ),
      effect: 'copy-email',
      actions: [
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true },
        { label: tr('Contact Page', 'Ukurasa wa Contact', 'Page Contact'), href: 'contact.html' }
      ]
    };
  }

  if (hasAny(['open search', 'command palette', 'tafuta', 'rechercher'])) {
    return {
      text: tr(
        'Opening the quick Command Palette search — type any page, project, or action!',
        'Nimefungua dirisha la Search (Command Palette) — andika jina la mradi, ukurasa, au CV!',
        'Ouverture de la recherche rapide — saisissez une page, un projet ou une action !'
      ),
      effect: 'open-search'
    };
  }

  if (hasAny(['ping api', 'api status', 'live api', 'check api', 'render', 'server', 'backend', 'hali ya api', 'seva', 'tester api', 'pima live api']) || hasWord(['api', 'online'])) {
    return {
      text: tr(
        'Pinging Jimson’s live Flask Backend API on Render right now...',
        'Ninapima seva ya Flask Backend API ya Jimson iliyoko Render sasa hivi...',
        'Test en direct de l’API Flask de Jimson sur Render en cours...'
      ),
      effect: 'ping-api'
    };
  }

  if (hasAny(['what time', 'current time', 'timezone', 'saa ngapi', 'muda gani', 'quelle heure']) || hasWord(['time', 'clock'])) {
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
      text: tr(
        `Current local time for Jimson in Dar es Salaam, Tanzania is ${eatNow}. He collaborates smoothly with local and global remote teams.`,
        `Saa ya sasa kwa Jimson (Dar es Salaam, Tanzania) ni ${eatNow}. Anapatikana kwa kazi za ndani na remote kimataifa.`,
        `Il est actuellement ${eatNow} pour Jimson à Dar es Salaam, Tanzanie. Il collabore aisément avec des équipes locales et internationales.`
      ),
      actions: [
        { label: 'WhatsApp Direct', href: 'https://wa.me/255738050514', external: true },
        { label: tr('Contact Form', 'Fomu ya Mawasiliano', 'Formulaire'), href: 'contact.html' }
      ]
    };
  }

  if (
    hasWord(['hi+', 'hey+', 'hello', 'hola', 'yo', 'mambo', 'habari', 'salam', 'niaje', 'ujambo', 'hujambo', 'vipi', 'salama', 'shikamoo', 'bonjour', 'salut', 'bonsoir', 'salimia']) ||
    hasAny(['good morning', 'good afternoon', 'good evening', 'how are you', 'how r u', "what's up", 'whats up', 'za saa', 'dire bonjour'])
  ) {
    return {
      text: tr(
        "Hey there! I'm Jimson's AI assistant. I can walk you through his 7+ live & ML projects, 2026 GenAI/Cloud stack, CRDB & Kinondoni experience, ping his live Render API, copy his email, or share his CV!",
        'Mambo! Mimi ni msaidizi wa AI wa Jimson John. Ninaweza kukueleza kuhusu miradi yake 7+, ujuzi wa 2026 (Python, GenAI, AWS, Flask), uzoefu wa CRDB & Kinondoni, kupima live Render API, kunakili email, au kukupa CV yake!',
        "Bonjour ! Je suis l'assistant IA de Jimson John. Je peux présenter ses 7+ projets, sa stack 2026 (Python, GenAI, AWS, Flask), son expérience CRDB & Kinondoni, tester l'API Render, copier son email ou ouvrir son CV !"
      ),
      actions: [
        { label: tr('Explore Projects', 'Miradi (7)', 'Projets (7)'), href: 'about.html#projects' },
        { label: tr('Ping Live API', 'Pima Live API', 'Tester API'), cmd: 'ping-api' },
        { label: tr('Preview CV', 'Tazama CV', 'Aperçu CV'), cmd: 'open-cv' }
      ]
    };
  }

  if (hasWord(['thanks', 'thank', 'asante', 'shukrani', 'bye', 'goodbye', 'kwaheri', 'poa', 'sawa', 'ok', 'okay', 'nice', 'awesome', 'great', 'cool', 'safi', 'merci']) || hasAny(['au revoir'])) {
    return {
      text: tr(
        "You're very welcome! Whenever you're ready to collaborate or hire Jimson, feel free to preview his CV or send a message.",
        'Karibu sana! Ukipenda kuwasiliana na Jimson moja kwa moja kwa mradi au ushirikiano, tumia WhatsApp au ukurasa wa Contact.',
        'Avec plaisir ! Quand vous souhaitez collaborer avec Jimson, consultez son CV ou contactez-le directement.'
      ),
      actions: [
        { label: 'WhatsApp (+255 738 050 514)', href: 'https://wa.me/255738050514', external: true },
        { label: tr('Contact Page', 'Tuma Ujumbe', 'Page Contact'), href: 'contact.html' }
      ]
    };
  }

  if (hasAny(['why hire', 'why jimson', 'pitch', 'strength', 'roi', 'value', 'what can you do', 'what does he do', 'kwanini', 'faida', 'unafanya nini', 'uwezo', 'pourquoi jimson'])) {
    return {
      text: tr(
        'Why hire Jimson? He bridges Data Science & ML (Python, Scikit-learn, SQL), Generative AI (Gemini, LangChain, RAG), and Cloud Engineering (AWS, Flask, FastAPI) — backed by real institutional experience at CRDB Bank & Kinondoni Municipal Council and fluency in English, Kiswahili, and French.',
        'Kwanini Jimson John? Anaunganisha Data Science/ML (Python, Scikit-learn, SQL), Generative AI (Gemini, LangChain, RAG), na Cloud Engineering (AWS, Flask, FastAPI) — akiwa na uzoefu wa vitendo CRDB Bank na Manispaa ya Kinondoni, pamoja na ufasaha wa Kiingereza, Kiswahili, na Kifaransa.',
        "Pourquoi recruter Jimson ? Il allie Data Science & ML (Python, Scikit-learn, SQL), IA Générative (Gemini, LangChain, RAG) et Cloud (AWS, Flask, FastAPI) — avec une expérience à CRDB Bank & Kinondoni et la maîtrise de l'anglais, du kiswahili et du français."
      ),
      actions: [
        { label: tr('Preview CV', 'Tazama CV', 'Aperçu CV'), cmd: 'open-cv' },
        { label: tr('View Projects', 'Miradi', 'Projets'), href: 'about.html#projects' },
        { label: tr('Hire / Contact', 'Wasiliana', 'Contacter'), href: 'contact.html' }
      ]
    };
  }

  if (hasAny(['vcard', 'business card', 'qr code', 'save contact', '.vcf', 'kadi ya', 'carte de visite']) || hasWord(['qr', 'kadi'])) {
    return {
      text: tr(
        'Jimson has an interactive Digital Business Card with scannable QR codes (Portfolio & WhatsApp) and one-tap Save Contact (.vcf) download for mobile phones.',
        'Jimson ana Kadi ya Biashara ya Kidijitali (QR Code ya Portfolio & WhatsApp) yenye kitufe cha kuhifadhi namba moja kwa moja kwenye simu (.vcf).',
        'Jimson dispose d’une Carte de Visite Digitale avec QR codes (Portfolio & WhatsApp) et téléchargement direct de contact (.vcf).'
      ),
      actions: [
        { label: tr('Open QR Card (.vcf)', 'Fungua Kadi (QR)', 'Ouvrir Carte QR'), cmd: 'open-vcard' },
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true }
      ]
    };
  }

  if (hasAny(['estimator', 'quote', 'budget', 'tzs', 'how much', 'kikokotoo', 'makadirio', 'gharama', 'devis'])) {
    return {
      text: tr(
        'Try Jimson’s interactive Project Cost & Timeline Estimator to calculate realistic TZS / USD ranges for Web Apps, BI Dashboards, Gemini AI Bots, ML models, and AzamPay/Selcom integrations.',
        'Tumia Kikokotoo cha Gharama & Muda kuona makadirio halisi ya TZS / USD kwa Website, Dashibodi ya BI, AI Bot ya WhatsApp, ML, au malipo ya AzamPay/Selcom.',
        'Utilisez l’Estimateur de Coût & Délai (TZS / USD) pour chiffrer applications web, tableaux BI, bots IA, modèles ML et APIs AzamPay/Selcom.'
      ),
      actions: [
        { label: tr('Open TZS/USD Estimator', 'Fungua Kikokotoo', 'Ouvrir Estimateur'), href: 'contact.html#estimator' },
        { label: tr('Book Discovery Call', 'Weka Miadi', 'Planifier Appel'), href: 'contact.html#book-call' }
      ]
    };
  }

  if (hasAny(['book a call', 'schedule', 'discovery call', 'appointment', 'meeting', 'miadi', 'kikao', 'panga muda', 'rendez-vous'])) {
    return {
      text: tr(
        'You can book a 15-min or 30-min Discovery Call in East Africa Time (EAT / UTC+3) via Google Meet, WhatsApp Call, or Zoom — and download an instant .ics calendar invite!',
        'Unaweza kupanga kikao cha dakika 15 au 30 (saa za EAT / UTC+3) kupitia Google Meet, WhatsApp Call, au Zoom — na kupakua mwaliko wa kalenda (.ics)!',
        'Réservez un appel découverte de 15 ou 30 min (heure EAT / UTC+3) via Google Meet, WhatsApp ou Zoom avec invitation calendrier (.ics) !'
      ),
      actions: [
        { label: tr('Book Discovery Call', 'Weka Miadi (EAT)', 'Réserver un Appel'), href: 'contact.html#book-call' },
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true }
      ]
    };
  }

  if (hasAny(['m-pesa', 'mpesa', 'mobile money', 'azampay', 'selcom', 'gepg', 'credit score', 'saccos', 'vicoba', 'fintech', 'miamala'])) {
    return {
      text: tr(
        'Explore Jimson’s live Tanzania FinTech ML Lab: simulate Mobile Money Fraud Risk (TZS, late-night EAT & SIM-swap alerts) and SME / VICOBA Credit Scoring, complete with an AzamPay / Selcom / GePG blueprint.',
        'Jaribu Maabara ya FinTech Tanzania: pima hatari ya udanganyifu wa Mobile Money (TZS, miamala ya usiku & SIM-swap) na alama ya mkopo wa SME / VICOBA pamoja na ramani ya AzamPay / Selcom / GePG.',
        'Testez le Labo ML FinTech Tanzanie : simulation de fraude Mobile Money (TZS) et scoring crédit PME / VICOBA avec architecture AzamPay / Selcom / GePG.'
      ),
      actions: [
        { label: tr('Open FinTech ML Lab', 'Fungua Maabara FinTech', 'Ouvrir Labo FinTech'), href: 'about.html#fintech-demo' },
        { label: tr('Try Churn Simulator', 'Simulator ya Churn', 'Simulateur Churn'), href: 'about.html#ml-demo' }
      ]
    };
  }

  if (hasAny(['bi dashboard', 'power bi', 'regional', 'mikoa', 'arusha', 'mwanza', 'zanzibar', 'dodoma', 'tableau de bord'])) {
    return {
      text: tr(
        'Jimson built an interactive Tanzania Regional Business Intelligence (BI) Dashboard covering Dar es Salaam, Arusha, Mwanza, Dodoma, and Zanzibar with 30-day ML forecasts and live CSV export.',
        'Jimson ameunda Dashibodi shirikishi ya Business Intelligence (BI) kwa mikoa ya Dar es Salaam, Arusha, Mwanza, Dodoma, na Zanzibar ikiwa na utabiri wa siku 30 na upakuaji wa CSV.',
        'Découvrez le Tableau de Bord BI Régional Tanzanie (Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar) avec prévision ML 30 jours et export CSV.'
      ),
      actions: [
        { label: tr('Explore BI Dashboard', 'Tazama Dashibodi BI', 'Voir Tableau BI'), href: 'about.html#tz-bi-dashboard' }
      ]
    };
  }

  if (hasAny(['insight', 'insights', 'article', 'articles', 'blog', 'makala'])) {
    return {
      text: tr(
        'Read Jimson’s East Africa Engineering & AI Notes covering Bilingual Swahili Gemini Bots, Mobile Money ML scoring, and AzamPay/Selcom REST architecture.',
        'Soma makala za kiufundi za Jimson kuhusu AI za Kiswahili, ML kwenye Mobile Money & Telecom, na usanifu wa API za AzamPay/Selcom.',
        'Lisez les notes techniques de Jimson sur les agents IA bilingues kiswahili, le ML Mobile Money et l’architecture AzamPay/Selcom.'
      ),
      actions: [
        { label: tr('Read Tech Insights', 'Soma Makala', 'Lire Articles'), href: 'index.html#insights' }
      ]
    };
  }

  if (hasAny(['need a website', 'build a web', 'build an app', 'make a site', 'need ml', 'need ai', 'chatbot', 'dashboard', 'power bi', 'tengeneza', 'nahitaji web', 'nahitaji mfumo', 'nahitaji app'])) {
    return {
      text: tr(
        'Yes! Jimson builds full-stack web apps (like EGM MUSIC ACADEMY), Gemini AI platforms (like Smart Landlord AI), predictive ML models (Churn & Fraud), and Flask/FastAPI cloud backends. Share your project scope via WhatsApp or the Contact form!',
        'Ndiyo, Jimson hutengeneza mifumo ya Web Full-Stack (kama EGM MUSIC ACADEMY), majukwaa ya AI/Gemini (kama Smart Landlord), mifumo ya ML (Churn & Fraud), na APIs za Flask/FastAPI. Tuma maelezo mafupi ya mradi wako kupitia WhatsApp au Contact Form!',
        'Oui ! Jimson conçoit des applications web full-stack (EGM MUSIC ACADEMY), des plateformes IA Gemini (Smart Landlord AI), des modèles ML (Churn & Fraude) et des backends Flask/FastAPI. Partagez votre besoin via WhatsApp ou le formulaire !'
      ),
      actions: [
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true },
        { label: tr('Contact Form', 'Fomu ya Ujumbe', 'Formulaire'), href: 'contact.html' }
      ]
    };
  }

  if (hasAny(['egm', 'music academy'])) {
    return {
      text: tr(
        'EGM MUSIC ACADEMY is a live EdTech web platform automating student enrollment, scheduling, and course tracking with real-time Google Firestore synchronization.',
        'EGM MUSIC ACADEMY ni jukwaa la EdTech lililo hewani linalorahisisha usajili wa wanafunzi, ratiba, na ufuatiliaji wa kozi kupitia Google Firestore.',
        "EGM MUSIC ACADEMY est une plateforme EdTech en ligne automatisant les inscriptions et le suivi des cours via Google Firestore."
      ),
      actions: [
        { label: tr('Visit Live Site', 'Tembelea Tovuti', 'Voir le Site'), href: 'https://egm-music.wuaze.com/', external: true },
        { label: tr('Full Case Study', 'Case Study', 'Étude de Cas'), href: 'about.html?case=egm-music#projects' }
      ]
    };
  }

  if (hasAny(['landlord', 'property', 'smart landlord'])) {
    return {
      text: tr(
        'Smart Landlord AI is a live PropTech platform powered by Google Gemini API and Firebase for automated document data extraction and property portfolio analytics.',
        'Smart Landlord AI ni jukwaa la usimamizi wa nyumba lililo hewani likitumia Google Gemini API na Firebase kuchambua nyaraka kiotomatiki.',
        "Smart Landlord AI est une plateforme immobilière propulsée par Google Gemini API et Firebase pour l'extraction automatique de documents."
      ),
      actions: [
        { label: tr('Visit Live Site', 'Tembelea Tovuti', 'Voir le Site'), href: 'http://smartlandlord.great-site.net', external: true },
        { label: tr('Full Case Study', 'Case Study', 'Étude de Cas'), href: 'about.html?case=smart-landlord#projects' }
      ]
    };
  }

  if (hasAny(['churn', 'telecom', 'telco'])) {
    return {
      text: tr(
        'Tanzania Telecom Customer Churn Prediction is an end-to-end ML pipeline (Python, Scikit-learn, Pandas, MySQL) built to identify high-risk subscribers early for proactive retention.',
        'Utabiri wa Telecom Churn Tanzania ni mfumo kamili wa ML (Python, Scikit-learn, Pandas, MySQL) unaowabaini wateja walio hatarini kuhama mtandao mapema.',
        'Prédiction d’Attrition Télécom Tanzanie est un pipeline ML complet (Python, Scikit-learn, Pandas, MySQL) identifiant les abonnés à risque.'
      ),
      actions: [
        { label: tr('Open Case Study', 'Fungua Case Study', "Ouvrir l'Étude"), href: 'about.html?case=telecom-churn#projects' },
        { label: tr('Try Live ML Simulator', 'Jaribu Simulator', 'Simulateur ML'), href: 'about.html#ml-demo' }
      ]
    };
  }

  if (hasAny(['fraud', 'fraude', 'udanganyifu'])) {
    return {
      text: tr(
        'The Fraud Detection System uses supervised ML, class-imbalance handling, and domain feature engineering in Python to flag anomalous financial transactions with minimal false positives.',
        'Mfumo wa Fraud Detection unatumia supervised ML na feature engineering kwenye Python kugundua miamala yenye udanganyifu kwa usahihi.',
        'Le système de détection de fraude utilise le ML supervisé et le rééquilibrage de classes sous Python pour repérer les transactions suspectes.'
      ),
      actions: [
        { label: tr('Open Case Study', 'Fungua Case Study', "Ouvrir l'Étude"), href: 'about.html?case=fraud-detection#projects' }
      ]
    };
  }

  if (hasAny(['segment', 'cluster', 'kmeans', 'k-means', 'ugawaji'])) {
    return {
      text: tr(
        'The Customer Segmentation Engine combines SQL behavioral aggregation with K-Means clustering to group customers into high-value, loyal, at-risk, and dormant personas.',
        'Mfumo wa Customer Segmentation unaunganisha SQL na K-Means clustering kupanga wateja kwenye makundi yenye manufaa kibiashara.',
        'Le moteur de segmentation combine SQL et clustering K-Means pour répartir les clients en profils exploitables.'
      ),
      actions: [
        { label: tr('Open Case Study', 'Fungua Case Study', "Ouvrir l'Étude"), href: 'about.html?case=customer-segmentation#projects' }
      ]
    };
  }

  if (hasAny(['hackathon', 'cloud web'])) {
    return {
      text: tr(
        'Jimson has also built a Cloud-Native Full-Stack Web App (Flask REST API + AWS/Render/Vercel) and rapid Agile Hackathon prototypes for community and enterprise challenges.',
        'Jimson pia amejenga Cloud Web Application (Flask REST API + AWS/Render/Vercel) na mifumo ya haraka ya Hackathon.',
        'Jimson a également conçu une App Web Cloud (Flask REST API + AWS/Render/Vercel) et des prototypes agiles de Hackathon.'
      ),
      actions: [
        { label: tr('View All Projects', 'Angalia Miradi', 'Voir les Projets'), href: 'about.html#projects' }
      ]
    };
  }

  if (hasAny(['project', 'portfolio', 'miradi', 'pipeline', 'projets']) || hasWord(['work', 'kazi'])) {
    return {
      text: tr(
        'Jimson has built 7+ projects across Data Science, Cloud, and Web Engineering: EGM MUSIC ACADEMY (live), Smart Landlord AI (live Gemini API), Tanzania Telecom Churn ML, Fraud Detection, Customer Segmentation, Cloud Web App (Flask/AWS/Render), and Hackathon Prototypes.',
        'Jimson amejenga miradi 7+: EGM MUSIC ACADEMY (live), Smart Landlord AI (live Gemini API), Tanzania Telecom Churn ML, Fraud Detection, Customer Segmentation, Cloud Web App (Flask/AWS/Render), na Hackathon Prototypes.',
        'Jimson a réalisé 7+ projets : EGM MUSIC ACADEMY (live), Smart Landlord AI (live Gemini API), Churn Télécom Tanzanie ML, Détection de Fraude, Segmentation Client, App Web Cloud et Prototypes Hackathon.'
      ),
      actions: [
        { label: tr('View All 7 Projects', 'Angalia Miradi Yote', 'Voir les 7 Projets'), href: 'about.html#projects' }
      ]
    };
  }

  if (hasAny(['process', 'methodology', 'how do you work', 'ethos', 'ethics', 'values', 'privacy', 'mchakato', 'maadili', 'méthodologie', 'éthique'])) {
    return {
      text: tr(
        'Jimson follows a 4-stage engineering process (01 Discovery → 02 Strategy → 03 Development → 04 Deployment) guided by 3 core values: Precision Driven, Value Centric (Business ROI), and Ethics First (data privacy & responsible AI).',
        'Mfumo wake wa kazi una hatua 4: 01 Uchunguzi → 02 Mkakati → 03 Ujenzi → 04 Uzinduzi, ukiongozwa na maadili matatu: Usahihi Kwanza, Thamani ya Biashara (ROI), na Maadili & Faragha.',
        'Jimson suit un processus en 4 étapes (01 Découverte → 02 Stratégie → 03 Développement → 04 Déploiement) guidé par la précision, la valeur métier (ROI) et l’éthique IA.'
      ),
      actions: [
        { label: tr('Home Overview', 'Nyumbani', 'Accueil'), href: 'index.html' }
      ]
    };
  }

  if (hasAny(['roadmap', 'future', 'learning', 'spark', 'edge ai', 'big data', 'malengo', 'feuille de route'])) {
    return {
      text: tr(
        '2026 Technical Roadmap: NOW — GenAI & LLMs (Gemini & LangChain); 2026 — MLOps (deployment & monitoring); NEXT — Big Data Ops (Apache Spark & high-throughput streaming).',
        'Ramani yake ya 2026: SASA — GenAI & LLMs (Gemini & LangChain); 2026 — MLOps (uzinduzi & ufuatiliaji); IJAYO — Big Data Ops (Apache Spark & uchakataji wa kasi).',
        'Feuille de route 2026 : ACTUEL — GenAI & LLMs (Gemini & LangChain) ; 2026 — MLOps (déploiement & monitoring) ; ENSUITE — Big Data Ops (Apache Spark).'
      ),
      actions: [
        { label: tr('View Roadmap', 'Tazama Ramani', 'Voir la Feuille'), href: 'about.html' }
      ]
    };
  }

  if (hasAny(['who is', 'about jimson', 'location', 'where is', 'dar es salaam', 'tanzania', 'background', 'bio', 'qui est']) || hasWord(['who', 'nani', 'wapi', 'jimson'])) {
    return {
      text: tr(
        'Jimson John Kitinusa is a Data Scientist, GenAI & ML Engineer, and Cloud Architect based in Dar es Salaam, Tanzania (UTC+3). He collaborates locally and globally across English, Kiswahili, and French teams.',
        'Jimson John Kitinusa ni Data Scientist, GenAI & ML Engineer, na Cloud Architect anayepatikana Dar es Salaam, Tanzania (EAT / UTC+3). Anafanya kazi na timu za ndani na za kimataifa (remote) kwa Kiingereza, Kiswahili, na Kifaransa.',
        'Jimson John Kitinusa est Data Scientist, Ingénieur GenAI & ML et Architecte Cloud basé à Dar es Salaam, Tanzanie (UTC+3). Il collabore en anglais, kiswahili et français.'
      ),
      actions: [
        { label: tr('Competencies', 'Ujuzi & Miradi', 'Compétences'), href: 'about.html' },
        { label: tr('Preview CV', 'Tazama CV', 'Aperçu CV'), cmd: 'open-cv' }
      ]
    };
  }

  if (hasAny(['language', 'english', 'swahili', 'kiswahili', 'french', 'kifaransa', 'lugha', 'langues', 'français'])) {
    return {
      text: tr(
        'Jimson is fluent in three languages (speaking, reading, and writing): English, Kiswahili, and French — ideal for international and cross-regional teams.',
        'Jimson anazungumza na kuandika kwa ufasaha lugha tatu: Kiingereza (Fasaha), Kiswahili (Fasaha), na Kifaransa (Fasaha) — tayari kwa timu za kimataifa.',
        'Jimson maîtrise couramment trois langues (parlé, lu, écrit) : l’anglais, le kiswahili et le français.'
      ),
      actions: [
        { label: tr('View Competencies', 'Tazama Uwezo', 'Voir Compétences'), href: 'about.html' }
      ]
    };
  }

  if (hasAny(['skill', 'stack', 'tech', 'python', 'machine learning', 'genai', 'llm', 'gemini', 'langchain', 'rag', 'cloud', 'aws', 'docker', 'mlops', 'flask', 'fastapi', 'sql', 'mysql', 'postgres', 'firestore', 'stata', 'php', 'c++', 'ujuzi', 'soft skill', 'compétences', 'competences'])) {
    return {
      text: tr(
        '2026 Tech Stack: Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini, LangChain, RAG), Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), and Web/Database (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++).',
        'Ujuzi mkuu wa 2026: Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini, LangChain, RAG), Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), na Web/Hifadhidata (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++).',
        'Stack 2026 : Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini, LangChain, RAG), Cloud & MLOps (AWS, Docker, GitHub Actions, Render, Vercel) et Web/BD (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++).'
      ),
      actions: [
        { label: tr('Full Skill Matrix', 'Ujuzi Wote', 'Compétences'), href: 'about.html' }
      ]
    };
  }

  if (hasWord(['ai', 'ml', 'ia'])) {
    return {
      text: tr(
        'In AI & ML, Jimson builds with Python (Scikit-learn, Pandas, NumPy), Generative AI (Gemini API, LangChain, RAG), and MLOps across Smart Landlord AI, Telecom Churn, and Fraud Detection.',
        'Kwenye AI & ML, Jimson hutumia Python (Scikit-learn, Pandas, NumPy), Generative AI (Gemini API, LangChain, RAG), na MLOps kwa mifumo kama Smart Landlord AI, Telecom Churn, na Fraud Detection.',
        'En IA & ML, Jimson développe avec Python (Scikit-learn, Pandas, NumPy), GenAI (Gemini API, LangChain, RAG) et MLOps sur Smart Landlord AI, Churn Télécom et Détection de Fraude.'
      ),
      actions: [
        { label: tr('View ML Explorer', 'Mchunguzi wa ML', 'Explorateur ML'), href: 'about.html#ml-demo' }
      ]
    };
  }

  if (hasAny(['education', 'degree', 'eastc', 'school', 'university', 'moshi', 'kasita', 'chuo', 'elimu', 'experience', 'crdb', 'kinondoni', 'training', 'intern', 'cert', 'vyeti', 'uzoefu', 'expérience', 'formation'])) {
    return {
      text: tr(
        'Jimson is pursuing a BSc in Data Science at Eastern Africa Statistical Training Centre (EASTC), completed Statistics Practical Training at Kinondoni Municipal Council and Professional Training at CRDB Bank, plus AWS Cloud Practitioner and Web Dev Bootcamps.',
        'Jimson anasoma Shahada ya Data Science (BSc) katika Eastern Africa Statistical Training Centre (EASTC). Amefanya mafunzo kwa vitendo Manispaa ya Kinondoni (Idara ya Takwimu) na mafunzo ya kitaaluma Benki ya CRDB, pamoja na AWS Cloud Practitioner & Web Dev Bootcamps.',
        "Jimson poursuit une Licence en Data Science à l'EASTC, avec un stage statistique au Conseil Municipal de Kinondoni, une formation professionnelle à CRDB Bank, AWS Cloud Practitioner et des bootcamps Web."
      ),
      actions: [
        { label: tr('Preview CV (PDF)', 'Tazama CV (PDF)', 'Aperçu CV (PDF)'), cmd: 'open-cv' },
        { label: tr('Timeline & Certs', 'Elimu & Vyeti', 'Parcours & Certs'), href: 'about.html' }
      ]
    };
  }

  if (hasAny(['hobby', 'hobbies', 'keyboard', 'interest', 'michezo', 'burudani'])) {
    return {
      text: tr(
        'Outside of code and data, Jimson enjoys playing the keyboard, visual arts, and watching movies.',
        'Nje ya coding na data, Jimson anapenda kupiga Keyboard (muziki), Sanaa (Arts), na kutazama filamu.',
        'En dehors du code, Jimson apprécie jouer du clavier, les arts visuels et le cinéma.'
      )
    };
  }

  if (hasAny(['referee', 'reference', 'mdhamini', 'wadhamini'])) {
    return {
      text: tr(
        "Jimson's academic and professional referees (from EASTC and Consultant Agency) are included inside his downloadable Curriculum Vitae.",
        'Wadhamini wa kitaaluma na kikazi wa Jimson (kutoka EASTC na Consultant Agency) wameorodheshwa kwa ukamilifu ndani ya CV yake inayopakuliwa.',
        'Les références académiques et professionnelles de Jimson figurent dans son Curriculum Vitae téléchargeable.'
      ),
      actions: [
        { label: 'Download DOCX', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  if (hasWord(['cv', 'resume']) || hasAny(['download', 'pakua', 'télécharger', 'telecharger'])) {
    return {
      text: tr(
        "Preview Jimson's Curriculum Vitae right here (with Save as PDF) or download the DOCX file!",
        'Unaweza kutazama CV moja kwa moja hapa (na kuhifadhi kama PDF) au kupakua faili la DOCX!',
        'Prévisualisez le CV de Jimson ici (avec enregistrement PDF) ou téléchargez le fichier DOCX !'
      ),
      actions: [
        { label: tr('Preview CV (PDF)', 'Tazama CV (PDF)', 'Aperçu CV (PDF)'), cmd: 'open-cv' },
        { label: 'Download DOCX', href: 'assets/docs/Jimson-John-CV.docx', download: 'Jimson-John-CV.docx' }
      ]
    };
  }

  if (hasAny(['contact', 'email', 'mail', 'whatsapp', 'phone', 'call', 'namba', 'simu', 'github', 'linkedin', 'hire', 'ajira', 'freelance', 'price', 'cost', 'bei', 'malipo', 'available', 'remote', 'mawasiliano', 'reach', 'contacter'])) {
    return {
      text: tr(
        'Reach Jimson directly: Email jimsonjohn014@gmail.com, WhatsApp +255 738 050 514, or GitHub github.com/whildady. Available for full-time roles, consulting (scoped per project), and remote collaborations!',
        'Wasiliana na Jimson moja kwa moja: Email ni jimsonjohn014@gmail.com, WhatsApp ni +255 738 050 514, na GitHub ni github.com/whildady. Anapatikana kwa miradi ya freelance na ajira (Dar es Salaam & Global Remote).',
        'Contactez Jimson directement : jimsonjohn014@gmail.com, WhatsApp +255 738 050 514 ou GitHub github.com/whildady. Disponible pour postes, missions et télétravail.'
      ),
      actions: [
        { label: tr('Copy Email', 'Nakili Email', 'Copier Email'), copy: 'jimsonjohn014@gmail.com' },
        { label: 'WhatsApp', href: 'https://wa.me/255738050514', external: true },
        { label: tr('Contact Form', 'Fomu ya Ujumbe', 'Formulaire'), href: 'contact.html' }
      ]
    };
  }

  return {
    text: tr(
      `Sorry, that topic ("${raw}") isn't related to Jimson John's portfolio or services. I'm dedicated strictly to Jimson's portfolio — please ask about his projects (AI, Data Science, Cloud, Web), skills, experience (CRDB Bank & Kinondoni), CV, live API check, or how to contact him.`,
      `Samahani, swali hilo ("${raw}") halihusiani na portfolio au huduma za Jimson John. Mimi ni msaidizi maalumu wa portfolio yake pekee — tafadhali niulize kuhusu miradi yake (AI, Data Science, Cloud, Web), ujuzi, uzoefu (CRDB & Kinondoni), CV, kupima live API, au mawasiliano.`,
      `Désolé, ce sujet (« ${raw} ») ne concerne pas le portfolio ni les services de Jimson John. Je suis dédié uniquement à son portfolio — interrogez-moi sur ses projets, compétences, expérience (CRDB & Kinondoni), CV, test API ou contact.`
    ),
    actions: [
      { label: tr('Projects (7)', 'Miradi (7)', 'Projets (7)'), href: 'about.html#projects' },
      { label: tr('Ping Live API', 'Pima Live API', 'Tester API'), cmd: 'ping-api' },
      { label: tr('Preview CV', 'Tazama CV', 'Aperçu CV'), cmd: 'open-cv' },
      { label: 'Contact', href: 'contact.html' }
    ]
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const I18N = window.PORTFOLIO_I18N || { UI: { en: {} }, TYPED_ROLES: { en: [] }, ML_PIPELINES: { en: {} }, CASE_STUDIES: { en: {} }, CV_CONTENT: { en: {} }, CHURN_DEMO: { en: {} } };
  const t = window.t || (k => k);
  const getLang = window.getPortfolioLang || (() => 'en');

  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const progressBar = document.querySelector('.scroll-progress');
  const backToTop = document.querySelector('.back-to-top');

  initNeuralCanvas();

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
  let homeApiState = 'checking';
  let homeApiVersion = '1.4.0';
  let homeApiStatusText = 'Online';
  let homeApiMs = '--';

  function renderHomeApiText() {
    if (!homeApiStatus) return;
    if (homePingBtn && !homePingBtn.disabled) {
      homePingBtn.textContent = t('bento_api_btn');
    }
    if (homeApiState === 'checking') {
      homeApiStatus.textContent = t('bento_checking_render');
      homeApiStatus.style.color = '#fbbf24';
    } else if (homeApiState === 'online') {
      homeApiStatus.textContent = `${homeApiStatusText} • v${homeApiVersion}`;
      homeApiStatus.style.color = '#34d399';
      if (homeApiLatency) homeApiLatency.textContent = homeApiMs + ' ms';
    } else {
      homeApiStatus.textContent = t('bento_waking');
      homeApiStatus.style.color = '#fbbf24';
      if (homeApiLatency) homeApiLatency.textContent = t('bento_retry');
    }
  }

  async function pingHomeApi() {
    if (!homeApiStatus) return;
    const t0 = performance.now();
    homeApiState = 'checking';
    if (homePingBtn) {
      homePingBtn.disabled = true;
      homePingBtn.textContent = t('bento_api_pinging');
    }
    renderHomeApiText();
    try {
      const res = await fetch(window.getPortfolioApiBase() + '/api/status');
      const data = await res.json();
      homeApiMs = Math.round(performance.now() - t0);
      homeApiStatusText = data.status || 'Online';
      homeApiVersion = data.version || '1.4.0';
      homeApiState = 'online';
    } catch {
      homeApiState = 'waking';
    } finally {
      if (homePingBtn) {
        homePingBtn.disabled = false;
      }
      renderHomeApiText();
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

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (nav) nav.classList.toggle('nav-scrolled', scrollY > 40);
    if (progressBar) progressBar.style.width = progress + '%';
    if (backToTop) backToTop.classList.toggle('visible', scrollY > 500);
  });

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

  document.querySelectorAll('.skill-bars[data-animate] .skill-bar-fill').forEach(bar => {
    if (!bar.dataset.width) {
      bar.dataset.width = bar.style.width || '0%';
    }
    bar.style.width = '0%';
  });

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

  /* Typing effect (localized) */
  const typedEl = document.querySelector('.typed-text');
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  if (typedEl) {
    function typeLoop() {
      const roles = (I18N.TYPED_ROLES[getLang()] || I18N.TYPED_ROLES.en);
      if (!roles.length) return;
      const current = roles[roleIdx % roles.length];
      typedEl.textContent = deleting
        ? current.substring(0, charIdx--)
        : current.substring(0, charIdx++);

      if (!deleting && charIdx === current.length + 1) {
        deleting = true;
        setTimeout(typeLoop, 2000);
        return;
      }
      if (deleting && charIdx <= 0) {
        deleting = false;
        charIdx = 0;
        roleIdx = (roleIdx + 1) % roles.length;
      }
      setTimeout(typeLoop, deleting ? 40 : 80);
    }
    typeLoop();
  }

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

  function animateSkillBars(container) {
    container.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width || bar.style.width;
    });
  }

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

  /* Interactive ML Pipeline Explorer (localized) */
  const mlTabs = document.querySelectorAll('.ml-tab');
  const mlStagesEl = document.getElementById('mlStageFlow');
  const mlSpecsEl = document.getElementById('mlSpecsGrid');
  let activePipelineKey = 'churn';

  function renderMlPipeline(key) {
    activePipelineKey = key || activePipelineKey;
    const langSet = I18N.ML_PIPELINES[getLang()] || I18N.ML_PIPELINES.en;
    const data = langSet[activePipelineKey];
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
        mlTabs.forEach(tbtn => tbtn.classList.remove('active'));
        tab.classList.add('active');
        renderMlPipeline(tab.dataset.pipeline);
      });
    });
    renderMlPipeline('churn');
  }

  /* Case Study Modal Controller (localized) */
  const modalBackdrop = document.getElementById('caseModalBackdrop');
  let openCaseStudyFn = null;
  let activeCaseKey = null;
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

    function populateCaseStudy(key) {
      const studies = I18N.CASE_STUDIES[getLang()] || I18N.CASE_STUDIES.en;
      const item = studies[key];
      if (!item) return false;
      activeCaseKey = key;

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
          heading.textContent = t('modal_arch_bp');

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
      return true;
    }

    function openCaseStudy(key) {
      if (!populateCaseStudy(key)) return;
      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    openCaseStudyFn = openCaseStudy;

    function closeCaseStudy() {
      activeCaseKey = null;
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

    const params = new URLSearchParams(window.location.search);
    const reqCase = params.get('case');
    if (reqCase && (I18N.CASE_STUDIES.en[reqCase])) {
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
      if (email) copyTextWithToast(email, t('toast_email_copied'));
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
      const topic = chip.textContent.trim();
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

  /* Web CV Preview Modal + Print/Save as PDF (localized) */
  const cvBackdrop = document.createElement('div');
  cvBackdrop.id = 'cvModalBackdrop';
  cvBackdrop.className = 'cv-modal-backdrop';
  cvBackdrop.setAttribute('role', 'dialog');
  cvBackdrop.setAttribute('aria-modal', 'true');
  cvBackdrop.setAttribute('aria-label', 'Curriculum Vitae Preview');
  document.body.appendChild(cvBackdrop);

  function renderCvModal() {
    const cv = I18N.CV_CONTENT[getLang()] || I18N.CV_CONTENT.en;
    const wasOpen = cvBackdrop.classList.contains('open');
    cvBackdrop.innerHTML = `
      <div class="cv-modal">
        <div class="cv-modal-toolbar">
          <strong id="cvToolbarTitle"></strong>
          <div class="cv-toolbar-actions">
            <button type="button" id="cvPrintBtn" class="btn-primary" style="padding:0.45rem 0.9rem;font-size:0.8rem;"></button>
            <a href="assets/docs/Jimson-John-CV.docx" download="Jimson-John-CV.docx" class="bento-mini-btn" id="cvDlBtn"></a>
            <button type="button" id="cvCloseBtn" class="case-modal-close" aria-label="Close CV preview">&times;</button>
          </div>
        </div>
        <div class="cv-sheet-scroll">
          <article class="cv-sheet">
            <header class="cv-sheet-header">
              <h2 id="cvName"></h2>
              <div class="cv-sheet-role" id="cvRole"></div>
              <div class="cv-sheet-meta">
                <span id="cvLoc"></span>
                <span>Email: jimsonjohn014@gmail.com</span>
                <span>WhatsApp: +255 738 050 514</span>
                <span>GitHub: github.com/whildady</span>
              </div>
            </header>

            <section class="cv-sheet-section">
              <h3 id="cvSecProfile"></h3>
              <p id="cvProfile"></p>
            </section>

            <section class="cv-sheet-section">
              <h3 id="cvSecExp"></h3>
              <ul>
                <li><strong id="cvExp1T"></strong> <span id="cvExp1D"></span></li>
                <li><strong id="cvExp2T"></strong> <span id="cvExp2D"></span></li>
              </ul>
            </section>

            <div class="cv-sheet-grid">
              <section class="cv-sheet-section">
                <h3 id="cvSecEdu"></h3>
                <ul>
                  <li><strong id="cvEdu1T"></strong> <span id="cvEdu1D"></span></li>
                  <li id="cvEdu2"></li>
                </ul>
              </section>
              <section class="cv-sheet-section">
                <h3 id="cvSecLang"></h3>
                <ul>
                  <li id="cvLang1"></li>
                  <li id="cvLang2"></li>
                  <li id="cvLang3"></li>
                </ul>
              </section>
            </div>

            <section class="cv-sheet-section">
              <h3 id="cvSecStack"></h3>
              <div class="cv-sheet-tags">
                <span>Python (Pandas, NumPy, Scikit-learn)</span><span>Gemini AI / LangChain / RAG</span>
                <span>AWS (SageMaker, Lambda, S3)</span><span>Flask &amp; FastAPI</span>
                <span>MySQL / PostgreSQL / Firestore</span><span>R &amp; Stata</span>
                <span>Docker &amp; MLOps</span><span>HTML5 / CSS3 / JS / PHP / C++</span>
              </div>
            </section>

            <section class="cv-sheet-section" style="margin-bottom:0;">
              <h3 id="cvSecProj"></h3>
              <ul>
                <li><strong id="cvP1T"></strong> <span id="cvP1D"></span></li>
                <li><strong id="cvP2T"></strong> <span id="cvP2D"></span></li>
                <li><strong id="cvP3T"></strong> <span id="cvP3D"></span></li>
                <li><strong id="cvP4T"></strong> <span id="cvP4D"></span></li>
              </ul>
            </section>
          </article>
        </div>
      </div>
    `;

    const set = (id, val) => { const el = cvBackdrop.querySelector('#' + id); if (el) el.textContent = val; };
    set('cvToolbarTitle', cv.toolbarTitle);
    set('cvPrintBtn', cv.printBtn);
    set('cvDlBtn', cv.dlBtn);
    set('cvName', cv.name);
    set('cvRole', cv.role);
    set('cvLoc', cv.loc);
    set('cvSecProfile', cv.secProfile);
    set('cvProfile', cv.profile);
    set('cvSecExp', cv.secExp);
    set('cvExp1T', cv.exp1Title);
    set('cvExp1D', cv.exp1Desc);
    set('cvExp2T', cv.exp2Title);
    set('cvExp2D', cv.exp2Desc);
    set('cvSecEdu', cv.secEdu);
    set('cvEdu1T', cv.edu1Title);
    set('cvEdu1D', cv.edu1Desc);
    set('cvEdu2', cv.edu2);
    set('cvSecLang', cv.secLang);
    set('cvLang1', cv.lang1);
    set('cvLang2', cv.lang2);
    set('cvLang3', cv.lang3);
    set('cvSecStack', cv.secStack);
    set('cvSecProj', cv.secProj);
    set('cvP1T', cv.proj1Title);
    set('cvP1D', cv.proj1Desc);
    set('cvP2T', cv.proj2Title);
    set('cvP2D', cv.proj2Desc);
    set('cvP3T', cv.proj3Title);
    set('cvP3D', cv.proj3Desc);
    set('cvP4T', cv.proj4Title);
    set('cvP4D', cv.proj4Desc);

    cvBackdrop.querySelector('#cvCloseBtn').addEventListener('click', closeCvModal);
    cvBackdrop.querySelector('#cvPrintBtn').addEventListener('click', () => window.print());
    if (wasOpen) cvBackdrop.classList.add('open');
  }

  function openCvModal() {
    cvBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCvModal() {
    cvBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  renderCvModal();
  cvBackdrop.addEventListener('click', e => {
    if (e.target === cvBackdrop) closeCvModal();
  });
  document.querySelectorAll('[data-open-cv]').forEach(btn => {
    btn.addEventListener('click', openCvModal);
  });

  /* Ask Jimson AI Assistant Floating Avatar & Drawer (localized) */
  const aiLauncherWrap = document.createElement('div');
  aiLauncherWrap.className = 'ai-launcher-wrap';

  const aiGreeting = document.createElement('div');
  aiGreeting.className = 'ai-greeting-bubble';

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
      <span class="ai-launcher-title" id="aiLauncherTitle"></span>
      <span class="ai-launcher-sub" id="aiLauncherSub"></span>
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
          <strong id="aiDrawerTitle"></strong>
          <span class="ai-drawer-sub" id="aiDrawerSub"></span>
        </div>
      </div>
      <div class="ai-header-actions">
        <button type="button" id="aiClearBtn" class="ai-clear-btn" title="Clear conversation" aria-label="Clear conversation"></button>
        <button type="button" class="case-modal-close" style="width:28px;height:28px;font-size:1rem;" aria-label="Close assistant">&times;</button>
      </div>
    </div>
    <div class="ai-messages" id="aiMessages">
      <div class="ai-msg bot" id="aiWelcomeMsg"></div>
    </div>
    <div class="ai-chips">
      <button type="button" class="ai-chip" id="aiChipHi" data-ask-key="hi"></button>
      <button type="button" class="ai-chip" id="aiChipWhy" data-ask-key="why"></button>
      <button type="button" class="ai-chip" id="aiChipApi" data-ask-key="api"></button>
      <button type="button" class="ai-chip" id="aiChipProj" data-ask-key="proj"></button>
      <button type="button" class="ai-chip" id="aiChipCv" data-ask-key="cv"></button>
      <button type="button" class="ai-chip" id="aiChipContact" data-ask-key="contact"></button>
    </div>
    <form class="ai-input-row" id="aiForm">
      <input type="text" id="aiInput" autocomplete="off">
      <button type="submit" id="aiSendBtn"></button>
    </form>
  `;

  document.body.append(aiDrawer, aiLauncherWrap);

  const aiMessages = aiDrawer.querySelector('#aiMessages');
  const aiForm = aiDrawer.querySelector('#aiForm');
  const aiInput = aiDrawer.querySelector('#aiInput');
  const aiClose = aiDrawer.querySelector('.case-modal-close');
  const aiClearBtn = aiDrawer.querySelector('#aiClearBtn');

  function syncAiStaticText() {
    aiGreeting.textContent = t('ai_greeting_bubble');
    const lTitle = aiLauncher.querySelector('#aiLauncherTitle');
    const lSub = aiLauncher.querySelector('#aiLauncherSub');
    if (lTitle) lTitle.textContent = t('ai_title');
    if (lSub) lSub.textContent = t('ai_sub');

    const dTitle = aiDrawer.querySelector('#aiDrawerTitle');
    const dSub = aiDrawer.querySelector('#aiDrawerSub');
    const wMsg = aiDrawer.querySelector('#aiWelcomeMsg');
    const sBtn = aiDrawer.querySelector('#aiSendBtn');
    if (dTitle) dTitle.textContent = t('ai_title');
    if (dSub) dSub.textContent = t('ai_drawer_sub');
    if (aiClearBtn) aiClearBtn.textContent = t('ai_clr');
    if (wMsg) wMsg.textContent = t('ai_welcome');
    if (aiInput) aiInput.placeholder = t('ai_ph');
    if (sBtn) sBtn.textContent = t('ai_send');

    const chipMap = [
      ['#aiChipHi', 'ai_chip_hi'],
      ['#aiChipWhy', 'ai_chip_why'],
      ['#aiChipApi', 'ai_chip_api'],
      ['#aiChipProj', 'ai_chip_proj'],
      ['#aiChipCv', 'ai_chip_cv'],
      ['#aiChipContact', 'ai_chip_contact']
    ];
    chipMap.forEach(([sel, key]) => {
      const el = aiDrawer.querySelector(sel);
      if (el) el.textContent = t(key);
    });
  }

  function clearAiChat() {
    aiMessages.textContent = '';
    const welcome = document.createElement('div');
    welcome.className = 'ai-msg bot';
    welcome.id = 'aiWelcomeMsg';
    welcome.textContent = t('ai_cleared');
    aiMessages.appendChild(welcome);
  }

  async function runAiLiveApiPing() {
    const t0 = performance.now();
    const statusMsg = document.createElement('div');
    statusMsg.className = 'ai-msg bot';
    try {
      const res = await fetch(window.getPortfolioApiBase() + '/api/status');
      const data = await res.json();
      const ms = Math.round(performance.now() - t0);
      statusMsg.textContent = t('ai_ping_live')
        .replace('{status}', data.status || 'Online')
        .replace('{ver}', data.version || '1.4.0')
        .replace('{ms}', String(ms));
    } catch {
      statusMsg.textContent = t('ai_ping_wake');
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
          btn.addEventListener('click', () => copyTextWithToast(act.copy, t('toast_email_copied')));
          row.appendChild(btn);
        } else if (act.cmd === 'ping-api') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', () => sendAiQuery(t('ai_chip_api')));
          row.appendChild(btn);
        } else if (act.cmd === 'open-cv') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', openCvModal);
          row.appendChild(btn);
        } else if (act.cmd === 'open-vcard') {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-action-link';
          btn.textContent = act.label;
          btn.addEventListener('click', () => {
            if (typeof window.openVCardModal === 'function') window.openVCardModal();
          });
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

    window.dispatchEvent(new CustomEvent('portfolio-ai-reply', { detail: { text: res.text, lang: getLang() } }));

    if (res.effect === 'copy-email') {
      copyTextWithToast('jimsonjohn014@gmail.com', t('toast_email_copied'));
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

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const resp = await fetch(window.getPortfolioApiBase() + '/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, lang: getLang() }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.status === 'ok' && data.reply) {
          typing.remove();
          renderBotReply({ text: data.reply, actions: localRes.actions }, t('ai_gemini_tag'));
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
    ch.addEventListener('click', () => sendAiQuery(ch.textContent));
  });
  aiForm.addEventListener('submit', e => {
    e.preventDefault();
    sendAiQuery(aiInput.value);
    aiInput.value = '';
  });

  /* Command Palette (Ctrl+K / Cmd+K, localized) */
  function openCaseOrGo(key) {
    if (openCaseStudyFn) {
      openCaseStudyFn(key);
    } else {
      window.location.href = 'about.html?case=' + encodeURIComponent(key) + '#projects';
    }
  }

  function getCommands() {
    return [
      { label: t('cmd_go_home'), tag: t('cmd_tag_page'), action: () => { window.location.href = 'index.html'; } },
      { label: t('cmd_go_comp'), tag: t('cmd_tag_page'), action: () => { window.location.href = 'about.html'; } },
      { label: t('cmd_go_contact'), tag: t('cmd_tag_page'), action: () => { window.location.href = 'contact.html'; } },
      { label: t('cmd_prev_cv'), tag: t('cmd_tag_cv'), action: () => openCvModal() },
      { label: t('cmd_dl_cv'), tag: t('cmd_tag_cv'), action: () => { const a = document.createElement('a'); a.href = 'assets/docs/Jimson-John-CV.docx'; a.download = 'Jimson-John-CV.docx'; a.click(); } },
      { label: t('cmd_copy_email'), tag: t('cmd_tag_action'), action: () => copyTextWithToast('jimsonjohn014@gmail.com', t('toast_email_copied')) },
      { label: t('cmd_wa'), tag: t('cmd_tag_ext'), action: () => window.open('https://wa.me/255738050514', '_blank', 'noopener,noreferrer') },
      { label: t('cmd_gh'), tag: t('cmd_tag_ext'), action: () => window.open('https://github.com/whildady', '_blank', 'noopener,noreferrer') },
      { label: t('cmd_ai'), tag: t('cmd_tag_ai'), action: () => setAiOpen(true) },
      { label: t('cmd_vcard'), tag: t('cmd_tag_action'), action: () => { if (typeof window.openVCardModal === 'function') window.openVCardModal(); } },
      { label: t('cmd_estimator'), tag: t('cmd_tag_page'), action: () => { window.location.href = 'contact.html#estimator'; } },
      { label: t('cmd_scheduler'), tag: t('cmd_tag_page'), action: () => { window.location.href = 'contact.html#book-call'; } },
      { label: t('cmd_fintech'), tag: t('cmd_tag_proj'), action: () => { window.location.href = 'about.html#fintech-demo'; } },
      { label: t('cmd_bi'), tag: t('cmd_tag_proj'), action: () => { window.location.href = 'about.html#tz-bi-dashboard'; } },
      { label: t('cmd_case_egm'), tag: t('cmd_tag_proj'), action: () => openCaseOrGo('egm-music') },
      { label: t('cmd_case_landlord'), tag: t('cmd_tag_proj'), action: () => openCaseOrGo('smart-landlord') },
      { label: t('cmd_case_churn'), tag: t('cmd_tag_proj'), action: () => openCaseOrGo('telecom-churn') },
      { label: t('cmd_case_fraud'), tag: t('cmd_tag_proj'), action: () => openCaseOrGo('fraud-detection') }
    ];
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
        <input type="text" class="cmd-input" id="cmdInput">
        <span class="kbd-hint">ESC</span>
        <button type="button" class="cmd-close-btn" aria-label="Close search">&times;</button>
      </div>
      <div class="cmd-list" id="cmdList"></div>
      <div class="cmd-footer">
        <span id="cmdNavHint"></span>
        <span id="cmdBrand"></span>
      </div>
    </div>
  `;
  document.body.appendChild(cmdBackdrop);

  const cmdInput = cmdBackdrop.querySelector('#cmdInput');
  const cmdList = cmdBackdrop.querySelector('#cmdList');
  const cmdCloseBtn = cmdBackdrop.querySelector('.cmd-close-btn');
  const cmdNavHint = cmdBackdrop.querySelector('#cmdNavHint');
  const cmdBrand = cmdBackdrop.querySelector('#cmdBrand');
  let filteredCmds = getCommands();
  let selectedIdx = 0;

  function syncCmdStaticText() {
    if (cmdInput) cmdInput.placeholder = t('cmd_ph');
    if (cmdNavHint) cmdNavHint.textContent = t('cmd_nav_hint');
    if (cmdBrand) cmdBrand.textContent = t('cmd_brand');
  }

  function renderCmdList() {
    cmdList.textContent = '';
    if (!filteredCmds.length) {
      const empty = document.createElement('div');
      empty.style.padding = '1rem';
      empty.style.color = '#94a3b8';
      empty.style.fontSize = '0.85rem';
      empty.textContent = t('cmd_empty');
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
    syncCmdStaticText();
    cmdBackdrop.classList.add('open');
    cmdInput.value = '';
    filteredCmds = getCommands();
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
    filteredCmds = getCommands().filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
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
      if (cvBackdrop.classList.contains('open')) closeCvModal();
    }
  });

  /* Live Interactive Telecom Churn ML Simulator (localized) */
  const mlSpend = document.getElementById('mlSpend');
  const mlTenure = document.getElementById('mlTenure');
  const mlCalls = document.getElementById('mlCalls');
  const mlDrops = document.getElementById('mlDrops');
  let updateChurnDemoFn = null;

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
      const cd = I18N.CHURN_DEMO[getLang()] || I18N.CHURN_DEMO.en;
      const spend = Number(mlSpend.value);
      const tenure = Number(mlTenure.value);
      const calls = Number(mlCalls.value);
      const drops = Number(mlDrops.value);

      if (mlSpendVal) mlSpendVal.textContent = spend.toLocaleString() + ' TZS';
      if (mlTenureVal) mlTenureVal.textContent = tenure + ' ' + cd.mo;
      if (mlCallsVal) mlCallsVal.textContent = calls + ' ' + cd.calls;
      if (mlDropsVal) mlDropsVal.textContent = drops + '%';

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
          mlRiskBadge.textContent = cd.high;
          mlRiskBadge.style.background = 'rgba(239, 68, 68, 0.2)';
          mlRiskBadge.style.color = '#fca5a5';
        } else if (prob >= 35) {
          mlRiskBadge.textContent = cd.mod;
          mlRiskBadge.style.background = 'rgba(245, 158, 11, 0.2)';
          mlRiskBadge.style.color = '#fcd34d';
        } else {
          mlRiskBadge.textContent = cd.low;
          mlRiskBadge.style.background = 'rgba(16, 185, 129, 0.2)';
          mlRiskBadge.style.color = '#6ee7b7';
        }
      }

      const drivers = [];
      if (calls >= 3) drivers.push(cd.sigCalls(calls));
      if (drops >= 8) drivers.push(cd.sigDrops(drops));
      if (tenure <= 8) drivers.push(cd.sigTenure(tenure));
      if (spend < 15000) drivers.push(cd.sigSpend(spend));
      if (!drivers.length) drivers.push(cd.sigHealthy);

      if (mlFactorsEl) {
        mlFactorsEl.textContent = cd.prefix + drivers.join(', ') + '.';
      }
      if (mlAdviceEl) {
        mlAdviceEl.textContent = prob >= 65 ? cd.advHigh : prob >= 35 ? cd.advMod : cd.advLow;
      }
    }

    updateChurnDemoFn = updateChurnDemo;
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

  /* Live GitHub Activity & Repositories Feed (localized) */
  const ghReposGrid = document.getElementById('ghReposGrid');
  const ghStatsBar = document.getElementById('ghStatsBar');
  let ghUserCache = null;
  let ghReposCache = null;
  let ghFailed = false;

  function renderGitHubFeed() {
    if (!ghReposGrid || !ghStatsBar) return;
    if (ghUserCache && ghReposCache) {
      ghStatsBar.textContent = '';
      [
        `GitHub: @${ghUserCache.login || 'whildady'}`,
        `${t('gh_repos')}: ${ghUserCache.public_repos ?? ghReposCache.length}`,
        `${t('gh_followers')}: ${ghUserCache.followers ?? 0}`
      ].forEach(label => {
        const pill = document.createElement('span');
        pill.className = 'gh-stat-pill';
        pill.textContent = label;
        ghStatsBar.appendChild(pill);
      });

      ghReposGrid.textContent = '';
      ghReposCache.slice(0, 6).forEach(repo => {
        const card = document.createElement('a');
        card.className = 'gh-repo-card';
        card.href = repo.html_url || 'https://github.com/whildady';
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const top = document.createElement('div');
        const title = document.createElement('h4');
        title.textContent = repo.name;
        const desc = document.createElement('p');
        desc.textContent = repo.description || t('gh_repo_fallback_desc');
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
    } else if (ghFailed) {
      ghStatsBar.textContent = '';
      const fallbackPill = document.createElement('span');
      fallbackPill.className = 'gh-stat-pill';
      fallbackPill.textContent = t('gh_fallback');
      ghStatsBar.appendChild(fallbackPill);
    }
  }

  if (ghReposGrid && ghStatsBar) {
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/whildady'),
          fetch('https://api.github.com/users/whildady/repos?sort=updated&per_page=6')
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub API limit');
        ghUserCache = await uRes.json();
        ghReposCache = await rRes.json();
      } catch {
        ghFailed = true;
      }
      renderGitHubFeed();
    })();
  }

  /* Complete Trilingual Switcher (EN | SW | FR) */
  function applyLanguage(lang) {
    const chosen = I18N.UI[lang] ? lang : 'en';
    const dict = I18N.UI[chosen];
    document.documentElement.setAttribute('lang', chosen);
    try { localStorage.setItem('portfolio-lang', chosen); } catch {}

    const titleKey = document.body.dataset.pageTitleKey;
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isAct = btn.dataset.lang === chosen;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Reset typing cursor smoothly onto translated role list
    if (typedEl) {
      charIdx = 0;
      deleting = false;
    }

    renderHomeApiText();
    renderMlPipeline(activePipelineKey);
    if (updateChurnDemoFn) updateChurnDemoFn();
    if (activeCaseKey && modalBackdrop && modalBackdrop.classList.contains('open')) {
      populateCaseStudy(activeCaseKey);
    }
    renderCvModal();
    syncAiStaticText();
    syncCmdStaticText();
    if (cmdBackdrop.classList.contains('open')) {
      filteredCmds = getCommands();
      renderCmdList();
    }
    renderGitHubFeed();

    window.dispatchEvent(new CustomEvent('portfolio-lang-change', { detail: { lang: chosen } }));
  }

  let initialLang = 'en';
  try { initialLang = localStorage.getItem('portfolio-lang') || 'en'; } catch {}
  applyLanguage(initialLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
      showToast(t('toast_lang'));
    });
  });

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
