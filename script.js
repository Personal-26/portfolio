/* =====================================================================
   SETTINGS: everything you will want to change is in this block.
   ===================================================================== */
const CONFIG = {
  githubUser: 'Suprit-S',
  email: 'mail.me.suprit@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suprit-s/',

  // CV download: true shows the "Download CV" buttons, false hides them.
  showResume: true,
  // Put your PDF in the same folder as index.html and write its file name here.
  resumeFile: 'Suprit-Somashekaraiah-CV.pdf',

  // Words that rotate in the hero line.
  roles: ['Odoo & Python Developer', 'ERP Problem Solver', 'Future Cybersecurity Engineer'],

  // Repos you never want to show (exact repo names).
  hiddenRepos: [],

  // Repos to show first, in this order, with a "Featured" badge.
  featuredRepos: ['unified-phishing-detection', 'edufinance'],

  // Nicer display names for repos (otherwise "my-repo" becomes "My Repo").
  displayNames: {
    'edufinance': 'EduFinance',
    'unified-phishing-detection': 'Unified Phishing Detection',
  },

  // If ANY of your repos has the GitHub topic "portfolio", the site shows
  // ONLY repos with that topic. If none has it, it shows all your own
  // public repos (no forks, no archived repos).
  portfolioTopic: 'portfolio',
};

const EXPERIENCE = [
  {
    role: 'Odoo Developer',
    company: 'byteeIT India · Pune (remote)',
    dates: 'Dec 2024 – Mar 2025',
    points: [
      'Developed and customised Odoo modules for client ERP projects in the ERP department.',
      'Left to begin my M.Sc. in Computer Science in Germany.',
    ],
    tags: ['Odoo', 'Python', 'PostgreSQL'],
  },
  {
    role: 'Odoo Developer',
    company: 'Loyal IT Solutions · Thrissur, India (remote)',
    dates: 'Jun 2024 – Oct 2024',
    points: [
      'Developed, customised and migrated Odoo modules across versions 13 to 17, including controllers and backend automation.',
      'Integrated third-party systems with Odoo through REST APIs.',
    ],
    tags: ['Odoo 13–17', 'Migrations', 'REST APIs'],
  },
  {
    role: 'Software Engineer',
    company: 'Prime Minds Consulting · Bengaluru, India',
    dates: 'May 2022 – Apr 2024',
    progression: ['Trainee', 'Junior Software Engineer', 'Software Engineer'],
    points: [
      'Owned an end-to-end Odoo implementation for a global employee-rewards enterprise (supply chain, warehouse, finance), from requirements to go-live and support. Received written appreciation from the client.',
      'Ran requirement meetings with the client on-site and online, and visited warehouses to turn physical processes into Odoo workflows.',
      'Integrated the HSBC banking API into Odoo to automate bank reconciliation.',
      'Sped up version and database migrations by generating SQL dynamically in Python.',
      'Built dynamic Excel and PDF reports, scheduled actions, server and client actions, and custom widgets.',
      'Delivered multi-company projects for EV/mobility and finance clients across most Odoo modules.',
      'Deployed and maintained production on AWS, Ubuntu and Odoo.sh with Nginx, SSL/TLS, SSH and backups; designed access rights and record rules per company and user group.',
      'Worked in Scrum sprints and trained junior developers in Python, XML and Odoo.',
    ],
    tags: ['Odoo', 'Python', 'PostgreSQL', 'AWS', 'Nginx', 'Scrum'],
  },
];

const SKILLS = {
  'Odoo & ERP': ['Odoo 8–18', 'Module development', 'ORM', 'XML views', 'QWeb reports', 'Excel reports', 'Scheduled, server & client actions', 'OWL widgets', 'Controllers', 'Access rights & record rules', 'Multi-company', 'Version & data migration', 'Odoo.sh', 'Inventory', 'Purchase', 'Sales', 'Accounting'],
  'Languages & Data': ['Python', 'SQL', 'PostgreSQL', 'MySQL', 'JavaScript', 'XML', 'JSON', 'pandas', 'NumPy', 'scikit-learn'],
  'Web & APIs': ['REST APIs', 'Bank API integration', 'HTML', 'CSS', 'Bootstrap'],
  'Servers & Cloud': ['Linux / Ubuntu', 'Server administration', 'Nginx', 'SSL/TLS', 'SSH', 'SFTP', 'Backups', 'Docker', 'AWS', 'Azure', 'Git & GitHub', 'GitHub Actions'],
  'Security': ['Role-based access control', 'Server hardening', 'Secrets management', 'ML phishing detection'],
  'Ways of working': ['Scrum', 'Client requirement workshops', 'Mentoring junior developers', 'Technical support', 'Cross-functional teams'],
};

/* =====================================================================
   Below this line you normally don't need to change anything.
   ===================================================================== */

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function safeStorage(kind) {
  try { return window[kind]; } catch (e) { return null; }
}
const local = safeStorage('localStorage');
const session = safeStorage('sessionStorage');

function escapeHTML(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Theme toggle ---------- */
function setupTheme() {
  $('#themeToggle').addEventListener('click', () => {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { local && local.setItem('theme', next); } catch (e) {}
  });
}

/* ---------- Mobile menu ---------- */
function setupMenu() {
  const btn = $('#menuToggle');
  const links = $('#navLinks');
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    links.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
}

/* ---------- Rotating role line ---------- */
function setupRoles() {
  const el = $('#roleLine');
  if (reduceMotion || CONFIG.roles.length < 2) return;
  let i = 0;
  const cursor = '<span class="cursor" aria-hidden="true"></span>';
  async function type(text) {
    for (let n = 1; n <= text.length; n++) {
      el.innerHTML = escapeHTML(text.slice(0, n)) + cursor;
      await new Promise((r) => setTimeout(r, 55));
    }
  }
  async function erase(text) {
    for (let n = text.length; n >= 0; n--) {
      el.innerHTML = escapeHTML(text.slice(0, n)) + cursor;
      await new Promise((r) => setTimeout(r, 28));
    }
  }
  (async function loop() {
    el.innerHTML = escapeHTML(CONFIG.roles[0]) + cursor;
    for (;;) {
      await new Promise((r) => setTimeout(r, 2200));
      await erase(CONFIG.roles[i]);
      i = (i + 1) % CONFIG.roles.length;
      await type(CONFIG.roles[i]);
    }
  })();
}

/* ---------- Experience timeline ---------- */
function renderExperience() {
  const list = $('#timeline');
  list.innerHTML = EXPERIENCE.map((job, idx) => {
    const progression = job.progression
      ? `<div class="progression" aria-label="Promotions">${job.progression
          .map((p) => `<span class="step">${escapeHTML(p)}</span>`)
          .join('<span class="arrow" aria-hidden="true">→</span>')}</div>`
      : '';
    return `
      <li class="tl-item reveal${idx === EXPERIENCE.length - 1 ? ' open' : ''}">
        <div class="tl-card">
          <button class="tl-head" aria-expanded="${idx === EXPERIENCE.length - 1}" aria-controls="job-${idx}">
            <div>
              <h3>${escapeHTML(job.role)}</h3>
              <div class="tl-company">${escapeHTML(job.company)}</div>
            </div>
            <div class="tl-meta">
              <span class="date">${escapeHTML(job.dates)}</span>
              <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </button>
          <div class="tl-body" id="job-${idx}"><div><div class="tl-inner">
            ${progression}
            <ul>${job.points.map((p) => `<li>${escapeHTML(p)}</li>`).join('')}</ul>
            <div class="tl-tags">${job.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>
          </div></div></div>
        </div>
      </li>`;
  }).join('');

  list.querySelectorAll('.tl-head').forEach((head) => {
    head.addEventListener('click', () => {
      const item = head.closest('.tl-item');
      const open = item.classList.toggle('open');
      head.setAttribute('aria-expanded', String(open));
    });
  });
}

/* ---------- Skills with area filter ---------- */
function renderSkills() {
  const groups = $('#skillGroups');
  const filters = $('#skillFilters');
  const areas = Object.keys(SKILLS);

  groups.innerHTML = areas.map((area) => `
    <div class="skill-group reveal" data-area="${escapeHTML(area)}">
      <h3>${escapeHTML(area)}</h3>
      <div class="skill-list">${SKILLS[area].map((s) => `<span class="skill">${escapeHTML(s)}</span>`).join('')}</div>
    </div>`).join('');

  makeChips(filters, ['All', ...areas], (choice) => {
    groups.querySelectorAll('.skill-group').forEach((g) => {
      g.classList.toggle('hidden', choice !== 'All' && g.dataset.area !== choice);
    });
  });
}

function makeChips(container, labels, onPick) {
  container.innerHTML = labels.map((l, i) =>
    `<button class="chip" type="button" aria-pressed="${i === 0}" data-value="${escapeHTML(l)}">${escapeHTML(l)}</button>`).join('');
  container.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      container.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      onPick(chip.dataset.value);
    });
  });
}

/* ---------- Projects: loaded live from GitHub ---------- */
const LANG_COLORS = {
  Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c',
  'Jupyter Notebook': '#DA5B0B', Shell: '#89e051', Dockerfile: '#384d54', Go: '#00ADD8', Java: '#b07219',
};

function prettyName(name) {
  if (CONFIG.displayNames[name]) return CONFIG.displayNames[name];
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  if (days < 1) return 'today';
  if (days < 2) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? 's' : ''} ago`;
}

async function fetchRepos() {
  const cacheKey = 'repos-cache';
  try {
    const cached = session && JSON.parse(session.getItem(cacheKey) || 'null');
    if (cached && Date.now() - cached.time < 10 * 60 * 1000) return cached.repos;
  } catch (e) {}

  const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?per_page=100&sort=pushed`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const repos = await res.json();
  try { session && session.setItem(cacheKey, JSON.stringify({ time: Date.now(), repos })); } catch (e) {}
  return repos;
}

function chooseRepos(all) {
  let repos = all.filter((r) => !r.fork && !r.archived && !CONFIG.hiddenRepos.includes(r.name));
  const tagged = repos.filter((r) => (r.topics || []).includes(CONFIG.portfolioTopic));
  if (tagged.length) repos = tagged;
  const rank = (r) => {
    const i = CONFIG.featuredRepos.indexOf(r.name);
    return i === -1 ? Infinity : i;
  };
  return repos.sort((a, b) => rank(a) - rank(b) || new Date(b.pushed_at) - new Date(a.pushed_at));
}

function projectCard(r) {
  const featured = CONFIG.featuredRepos.includes(r.name);
  const lang = r.language
    ? `<span><span class="lang-dot" style="background:${LANG_COLORS[r.language] || '#8b949e'}"></span>${escapeHTML(r.language)}</span>`
    : '';
  const stars = r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : '';
  const topics = (r.topics || []).filter((t) => t !== CONFIG.portfolioTopic).slice(0, 5)
    .map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join('');
  const demo = r.homepage ? `<a href="${escapeHTML(r.homepage)}" target="_blank" rel="noopener">Live demo ↗</a>` : '';
  return `
    <article class="card reveal visible" data-lang="${escapeHTML(r.language || 'Other')}">
      ${featured ? '<span class="badge-featured">Featured</span>' : ''}
      <h3>${escapeHTML(prettyName(r.name))}</h3>
      <p>${escapeHTML(r.description || 'Description coming soon.')}</p>
      ${topics ? `<div class="card-topics">${topics}</div>` : ''}
      <div class="card-meta">${lang}${stars}<span>Updated ${timeAgo(r.pushed_at)}</span></div>
      <div class="card-links">
        <a href="${escapeHTML(r.html_url)}" target="_blank" rel="noopener">Code ↗</a>
        ${demo}
      </div>
    </article>`;
}

async function renderProjects() {
  const grid = $('#projectGrid');
  const filters = $('#projectFilters');
  grid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';

  try {
    const repos = chooseRepos(await fetchRepos());
    if (!repos.length) {
      grid.innerHTML = '<p class="notice">New projects are on the way. Check back soon.</p>';
      return;
    }
    grid.innerHTML = repos.map(projectCard).join('');
    const langs = [...new Set(repos.map((r) => r.language || 'Other'))];
    if (langs.length > 1) {
      makeChips(filters, ['All', ...langs], (choice) => {
        grid.querySelectorAll('.card').forEach((c) => {
          c.style.display = choice === 'All' || c.dataset.lang === choice ? '' : 'none';
        });
      });
    }
  } catch (err) {
    grid.innerHTML = `<p class="notice">Projects could not load right now.
      <a href="https://github.com/${CONFIG.githubUser}" target="_blank" rel="noopener">See them on GitHub ↗</a></p>`;
  }
}

/* ---------- Contact ---------- */
function setupContact() {
  $('#emailLink').href = `mailto:${CONFIG.email}`;
  $('#linkedinLink').href = CONFIG.linkedin;
  $('#githubLink').href = `https://github.com/${CONFIG.githubUser}`;
  $('#githubAll').href = `https://github.com/${CONFIG.githubUser}?tab=repositories`;
  $('#copyEmail').addEventListener('click', async () => {
    const toast = $('#toast');
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      toast.textContent = `Copied ${CONFIG.email}`;
    } catch (e) {
      toast.textContent = CONFIG.email;
    }
    setTimeout(() => { toast.textContent = ''; }, 3000);
  });
  $('#year').textContent = new Date().getFullYear();

  document.querySelectorAll('.resume-btn').forEach((btn) => {
    btn.href = CONFIG.resumeFile;
    btn.hidden = !CONFIG.showResume;
  });
}

/* ---------- Highlight the current section in the menu ---------- */
function setupScrollEffects() {
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => s && spy.observe(s));

  if (reduceMotion) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    return;
  }
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
}

/* ---------- Start ---------- */
setupTheme();
setupMenu();
setupRoles();
renderExperience();
renderSkills();
setupContact();
setupScrollEffects();
renderProjects();
