// =============================================================================
// 1. PORTFOLIO DATA (Strictly Verified Projects, Skills & Case Studies)
// =============================================================================
const PROJECTS = [
  {
    index: '001',
    title: 'Tiger Fitness — Gym Reception & Lead Tracker',
    stack: 'Java 17 / Spring Boot 3.5 / H2 SQL / REST APIs / Tailwind CSS',
    tags: ['Java 17', 'Spring Boot', 'H2 SQL', 'Generative AI', 'Full-Stack'],
    summary:
      'Gym enquiry app with an English/Telugu chat assistant, booking flow, beginner workout guide and lead dashboard. The Java backend stores enquiries in H2; the GitHub Pages demo uses browser storage.',
    liveUrl: 'https://kadaridhaman22.github.io/ai-booking-assistant/',
    repoUrl: 'https://github.com/kadaridhaman22/ai-booking-assistant',
    caseStudy: {
      problem:
        'Gym staff need a simple way to answer common questions and keep track of trial visits and new enquiries.',
      architecture:
        'Built a Spring Boot REST API with Spring Data JPA and H2, plus a JavaScript frontend that can run against the API or in static demo mode.',
      highlights: [
        '6-field conversational booking flow (Name, Phone, Visit Type, Fitness Goal, Body Fat %, Slot) persisted straight to H2 SQL.',
        'Built-in 4-Day Beginner Workout Program & Body Fat % Zone Recommender in both English and Telugu.',
        'Tamper-proof locked studio profile (HTTP 405 on PUT /api/gym) and 4/4 JUnit 5 & MockMvc tests passing.'
      ]
    }
  },
  {
    index: '002',
    title: 'LLM Evaluation — Ethara AI',
    stack: 'Python / Prompt Engineering / LLM Evaluation / Rubric Design',
    tags: ['Generative AI', 'Prompt Engineering', 'Python'],
    summary:
      'Evaluated AI-generated images during my LLM Prompt Engineer engagement at Ethara AI, checking visual realism, prompt adherence and image artefacts.',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      problem:
        'AI-generated media evaluation pipelines frequently suffer from inconsistent reviewer rationales and ambiguous prompt criteria.',
      architecture:
        'Applied structured prompt engineering patterns and comparative realism rubrics to standardize model output grading and evidence-backed technical justifications.',
      highlights: [
        'Evaluated AI-generated image outputs side-by-side for realism, artifact detection, and prompt adherence.',
        'Improved annotation consistency across the Multimango review pipeline through clear evaluation guidelines.'
      ]
    }
  },
  {
    index: '003',
    title: 'Enterprise Resource Planning (ERP) Solution',
    stack: 'Java / Full-Stack Web / Relational Database / System Design',
    tags: ['Full-Stack', 'Java 17', 'SQL'],
    summary:
      'Contributed to frontend and backend workflows for an Enterprise Resource Planning application, including business logic and relational data handling.',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      problem:
        'Enterprise operations needed unified full-stack workflows connecting client records and backend processing modules.',
      architecture:
        'Collaborated on system design and full-stack module implementation across UI views, service-layer logic, and structured database persistence.',
      highlights: [
        'Contributed across both frontend components and backend API/business workflows.',
        'Applied clean OOP design and modular full-stack development practices.'
      ]
    }
  },

  {
    index: '004',
    title: 'CareerFlow — Student Career Profile & Job Matching',
    stack: 'Java 17 / Spring Boot 3.5 / React 18 / PostgreSQL / Docker',
    tags: ['Java 17', 'Spring Boot', 'React', 'PostgreSQL', 'Resume Analysis', 'Full-Stack'],
    summary:
      'Student dashboard for profile details, resume upload, readiness scoring and skill-based job recommendations. Built with Spring Boot and React, with H2 for local use and PostgreSQL/Flyway for production.',
    liveUrl: 'https://campus-placement-management-nam4.onrender.com/',
    repoUrl: 'https://github.com/kadaridhaman22/campus-placement-management',
    caseStudy: {
      problem:
        'Students need clear feedback on their profiles and an explanation of how their skills compare with job requirements.',
      architecture:
        'Built a Java and Spring Boot API with JPA, Apache Tika resume extraction, readiness scoring and job matching services. The React/Vite frontend uses H2 locally and PostgreSQL with Flyway for production.',
      highlights: [
        'Accepts PDF, DOCX and DOC resumes up to 5 MB and extracts text for structured review.',
        'Calculates a transparent 100-point readiness score across skills, academics, projects, experience, resume quality and certifications.',
        'Ranks sample job opportunities by skill overlap and explains matched skills and skill gaps.',
        'Provides optional Gemini-assisted resume analysis with deterministic fallback when the provider is not configured or unavailable.',
        'GitHub Actions verifies backend tests, PostgreSQL migrations/schema validation, frontend production build and both Docker image builds.'
      ]
    }
  },
  {
    index: '005',
    title: 'AI Prompt Rubric Evaluator',
    stack: 'Java 17 / Spring Boot 3.5 / H2 SQL / JUnit 5 / MockMvc',
    tags: ['Java 17', 'Spring Boot', 'H2 SQL', 'Prompt Engineering', 'Generative AI'],
    summary:
      'Java and Spring Boot tool for saving prompt versions, scoring model outputs against a fixed rubric and comparing evaluation runs to spot regressions.',
    liveUrl: 'https://kadaridhaman22.github.io/kadari-dhaman-portfolio/prompt-rubric-evaluator/',
    repoUrl: 'https://github.com/kadaridhaman22/ai-prompt-rubric-evaluator',
    caseStudy: {
      problem:
        'A prompt change can improve one response and break another. This tool makes those changes easier to compare.',
      architecture:
        'Built a Spring Boot API with JPA and H2, a deterministic scoring service and a static HTML/JavaScript interface. Gemini can be enabled with an API key; an offline simulator is available by default.',
      highlights: [
        'Deterministic 100-point rubric generating evidence-based justifications for every test case.',
        'Side-by-side run comparison endpoint (/api/runs/compare) marking each case IMPROVED, REGRESSED, or UNCHANGED.',
        '7 automated JUnit 5 & MockMvc unit and integration tests passing.'
      ]
    }
  },
  {
    index: '006',
    title: 'Business Inventory System',
    stack: 'React / TypeScript / Vite / Axios',
    tags: ['React', 'TypeScript', 'Frontend', 'Full-Stack'],
    summary:
      'React and TypeScript interface for product, customer and sales workflows, with dashboard summaries and API integration through Axios.',
    liveUrl: '',
    repoUrl: 'https://github.com/kadaridhaman22/Business-Inventory-System',
    caseStudy: {
      problem:
        'Small inventory workflows need a clear way to review products, track stock and record sales.',
      architecture:
        'Built a React and TypeScript frontend with route-based pages for login, dashboard, products and sales. Axios handles requests to a separately hosted API, with sample data available for selected views.',
      highlights: [
        'Dashboard for inventory and sales summaries.',
        'Product and customer views with sales entry.',
        'API calls separated into a small Axios client and feature-specific modules.'
      ]
    }
  }
];

const SKILLS = [
  { name: 'Java 17 & OOP', category: 'Java & Backend', level: 'Core', usedIn: 'Tiger Fitness, DSA' },
  { name: 'Spring Boot 3.5', category: 'Java & Backend', level: 'Project use', usedIn: 'CareerFlow, Tiger Fitness' },
  { name: 'Spring Data JPA & H2 SQL', category: 'Java & Backend', level: 'Project use', usedIn: 'CareerFlow, Tiger Fitness' },
  { name: 'Python', category: 'AI & Prompting', level: 'Certified', usedIn: 'Python Essentials 1 & 2' },
  { name: 'LLM Prompt Engineering', category: 'AI & Prompting', level: 'Experience', usedIn: 'Ethara AI, Gemini API' },
  { name: 'Generative AI (Gemini API)', category: 'AI & Prompting', level: 'Project use', usedIn: 'AI-assisted app features' },
  { name: 'Data Structures & Algorithms', category: 'Java & Backend', level: 'Core', usedIn: 'B.Tech CSE' },
  { name: 'HTML5, CSS3 & Tailwind CSS', category: 'Frontend & Web', level: 'Project use', usedIn: 'Portfolio, web apps' },
  { name: 'JavaScript (ES6+)', category: 'Frontend & Web', level: 'Project use', usedIn: 'Portfolio, web apps' },
  { name: 'React & TypeScript', category: 'Frontend & Web', level: 'Project use', usedIn: 'CareerFlow, Business Inventory' },
  { name: 'JUnit 5 & MockMvc', category: 'Cloud & DevTools', level: 'Project use', usedIn: 'Java API tests' },
  { name: 'AWS Academy (Cloud & Web)', category: 'Cloud & DevTools', level: 'Certified', usedIn: '3 AWS Badges' },
  { name: 'Oracle Cloud (OCI)', category: 'Cloud & DevTools', level: 'Certified', usedIn: 'Cloud Fundamentals' },
  { name: 'Git, GitHub & Pages', category: 'Cloud & DevTools', level: 'Project use', usedIn: 'Source control, deployments' },
  { name: 'Maven Build Tool', category: 'Cloud & DevTools', level: 'Project use', usedIn: 'Java projects' }
];

let activeProjectTag = 'All';
let activeSkillCategory = 'All';
let showAllSkills = false;

// =============================================================================
// 2. PRELOADER & OVERLAY MENU
// =============================================================================
const preloader = document.getElementById('preloader');
const preloaderCounter = document.getElementById('preloader-counter');

function dismissPreloader() {
  if (!preloader || preloader.dataset.done === 'true') return;
  preloader.dataset.done = 'true';
  preloader.classList.add('opacity-0', 'pointer-events-none');
  setTimeout(() => preloader.classList.add('hidden'), 650);
}

(function runPreloader() {
  let count = 0;
  const timer = setInterval(() => {
    count = Math.min(100, count + 5);
    preloaderCounter.textContent = String(count).padStart(3, '0');
    if (count >= 100) {
      clearInterval(timer);
      setTimeout(dismissPreloader, 180);
    }
  }, 35);
})();

document.getElementById('skip-preloader-btn').addEventListener('click', dismissPreloader);

const overlayMenu = document.getElementById('overlay-menu');
function openMenu() {
  overlayMenu.classList.remove('hidden');
  overlayMenu.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}
function closeMenu() {
  overlayMenu.classList.add('hidden');
  overlayMenu.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

document.getElementById('menu-open-btn').addEventListener('click', openMenu);
document.getElementById('menu-close-btn').addEventListener('click', closeMenu);
document.querySelectorAll('.menu-link').forEach(link => link.addEventListener('click', closeMenu));

// =============================================================================
// 3. PROJECTS & CASE STUDY MODAL
// =============================================================================
function renderProjectFilters() {
  const tags = ['All', 'Java 17', 'Spring Boot', 'H2 SQL', 'PostgreSQL', 'React', 'Resume Analysis', 'Generative AI', 'Full-Stack', 'Prompt Engineering', 'Python'];
  const container = document.getElementById('project-filters');
  container.innerHTML = '';

  tags.forEach(tag => {
    const active = activeProjectTag === tag;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = tag === 'All' ? 'All Projects' : tag;
    btn.className = active
      ? 'px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-burnt text-obsidian transition cursor-pointer'
      : 'px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-espresso text-cream/75 border border-cream/15 hover:border-burnt hover:text-burnt transition cursor-pointer';
    btn.addEventListener('click', () => {
      activeProjectTag = tag;
      renderProjectFilters();
      renderProjects();
    });
    container.appendChild(btn);
  });
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  container.innerHTML = '';

  const filtered = activeProjectTag === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeProjectTag));

  filtered.forEach(proj => {
    const outer = document.createElement('article');
    outer.className = 'project-card-frame shadow-2xl';
    outer.innerHTML = `
      <div class="project-card-inner p-6 sm:p-10">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-cream/10">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <span class="font-mono text-xs font-bold text-burnt tracking-widest">${proj.index}</span>
              <span class="text-cream/30">/</span>
              <span class="font-mono text-xs text-cream/60">${proj.stack}</span>
            </div>
            <h3 class="font-display text-2xl sm:text-4xl font-extrabold text-cream tracking-tight">${proj.title}</h3>
          </div>

          <div class="flex flex-wrap items-center gap-3 shrink-0">
            ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-full bg-cream hover:bg-burnt text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition">View Project ↗</a>` : ''}
            ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-full border border-cream/25 hover:border-burnt hover:text-burnt text-cream font-mono text-xs font-bold uppercase tracking-wider transition">GitHub ↗</a>` : ''}
            <button type="button" data-case-index="${proj.index}" class="open-case-btn px-5 py-2.5 rounded-full bg-burnt/15 hover:bg-burnt text-burnt hover:text-obsidian border border-burnt/40 font-mono text-xs font-bold uppercase tracking-wider transition cursor-pointer">Case Study →</button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
          <p class="lg:col-span-8 text-sm sm:text-base text-cream/80 leading-relaxed">${proj.summary}</p>
          <div class="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
            ${proj.tags.map(t => `<span class="px-3 py-1 rounded-full bg-obsidian border border-cream/15 text-[11px] font-mono text-cream/75">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
    container.appendChild(outer);
  });

  document.querySelectorAll('.open-case-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const proj = PROJECTS.find(p => p.index === btn.dataset.caseIndex);
      if (proj) openCaseStudy(proj);
    });
  });
}

const caseModal = document.getElementById('case-study-modal');
function openCaseStudy(proj) {
  document.getElementById('case-index').textContent = `CASE STUDY ${proj.index}`;
  document.getElementById('case-title').textContent = proj.title;
  document.getElementById('case-stack').textContent = proj.stack;

  const body = document.getElementById('case-body');
  body.innerHTML = `
    <div>
      <p class="font-mono text-xs uppercase tracking-widest text-burnt font-bold mb-1">Challenge</p>
      <p>${proj.caseStudy.problem}</p>
    </div>
    <div>
      <p class="font-mono text-xs uppercase tracking-widest text-burnt font-bold mb-1">Architecture</p>
      <p>${proj.caseStudy.architecture}</p>
    </div>
    <div>
      <p class="font-mono text-xs uppercase tracking-widest text-burnt font-bold mb-1">Key Highlights</p>
      <ul class="list-disc pl-5 space-y-1">
        ${proj.caseStudy.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `;

  const links = document.getElementById('case-links');
  links.innerHTML = `
    ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-burnt text-obsidian font-mono text-xs font-bold uppercase tracking-wider">Live Demo ↗</a>` : ''}
    ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full border border-cream/25 hover:border-burnt text-cream font-mono text-xs font-bold uppercase tracking-wider">GitHub Repository ↗</a>` : ''}
  `;

  caseModal.classList.remove('hidden');
  caseModal.classList.add('flex');
}

function closeCaseStudy() {
  caseModal.classList.add('hidden');
  caseModal.classList.remove('flex');
}

document.getElementById('case-close-btn').addEventListener('click', closeCaseStudy);
caseModal.addEventListener('click', (e) => { if (e.target === caseModal) closeCaseStudy(); });

// =============================================================================
// 4. TECHNICAL STACK & EXPANDABLE SKILLS
// =============================================================================
function renderSkillTabs() {
  const categories = ['All', 'Java & Backend', 'AI & Prompting', 'Frontend & Web', 'Cloud & DevTools'];
  const container = document.getElementById('skill-tabs');
  container.innerHTML = '';

  categories.forEach(cat => {
    const active = activeSkillCategory === cat;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = cat;
    btn.className = active
      ? 'px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-burnt text-obsidian transition cursor-pointer'
      : 'px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-obsidian text-cream/75 border border-cream/15 hover:border-burnt hover:text-burnt transition cursor-pointer';
    btn.addEventListener('click', () => {
      activeSkillCategory = cat;
      renderSkillTabs();
      renderSkills();
    });
    container.appendChild(btn);
  });
}

function renderSkills() {
  const filtered = activeSkillCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeSkillCategory);

  const visible = showAllSkills || activeSkillCategory !== 'All' ? filtered : filtered.slice(0, 8);
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = '';

  visible.forEach(skill => {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-2xl bg-obsidian border border-cream/12 hover:border-burnt/60 transition flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <span class="font-mono text-[10px] uppercase tracking-widest text-cream/50">${skill.category}</span>
        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-burnt/15 text-burnt border border-burnt/30">${skill.level}</span>
      </div>
      <div>
        <h3 class="font-display font-bold text-lg text-cream">${skill.name}</h3>
        <p class="text-xs text-cream/60 mt-1">Applied in: ${skill.usedIn}</p>
      </div>
    `;
    grid.appendChild(card);
  });

  const toggleBtn = document.getElementById('toggle-skills-btn');
  if (activeSkillCategory !== 'All' || filtered.length <= 8) {
    toggleBtn.classList.add('hidden');
  } else {
    toggleBtn.classList.remove('hidden');
    toggleBtn.textContent = showAllSkills ? 'Show Fewer Skills' : `Unlock All Skills (+${filtered.length - 8})`;
  }
}

document.getElementById('toggle-skills-btn').addEventListener('click', () => {
  showAllSkills = !showAllSkills;
  renderSkills();
});

// =============================================================================
// 5. RESUME PREVIEW & CONTACT FORM
// =============================================================================
const resumePreviewBox = document.getElementById('resume-preview-box');
const toggleResumeBtn = document.getElementById('toggle-resume-preview-btn');

toggleResumeBtn.addEventListener('click', () => {
  const hidden = resumePreviewBox.classList.toggle('hidden');
  toggleResumeBtn.textContent = hidden ? 'Preview Here' : 'Hide Preview';
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const first = document.getElementById('first-name').value.trim();
  const last = document.getElementById('last-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  const mailBody = `From: ${first} ${last} (${email})\n\n${message}`;
  const mailtoUrl = `mailto:kadaridhaman22@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
  document.getElementById('contact-feedback').textContent = 'Opening your email client to send directly to kadaridhaman22@gmail.com...';
  window.location.href = mailtoUrl;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
    closeCaseStudy();
  }
});

// Initialize
renderProjectFilters();
renderProjects();
renderSkillTabs();
renderSkills();
