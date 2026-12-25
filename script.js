/* =====================================================================
   SETTINGS: everything you will want to change is in this block.
   Jobs, projects and skills are written directly in index.html, so they
   show even if JavaScript or GitHub fails.
   ===================================================================== */
const CONFIG = {
  githubUser: 'Suprit-S',
  email: 'mail.me.suprit@gmail.com',

  // The "Download CV" buttons appear only if this file exists in the site folder.
  resumeFile: 'Suprit-Somashekaraiah-CV.pdf',

  // Repositories already shown as project cards, so "More on GitHub" skips them.
  featuredRepos: ['edufinance', 'retail-realtime-backend', 'unified-phishing-detection'],

  // Repositories you never want to list (exact names).
  hiddenRepos: [],

  // "Last updated" date in the footer.
  // mode 'auto'   = date of the latest commit to your portfolio repository
  // mode 'manual' = always show manualDate
  lastUpdated: {
    mode: 'auto',
    // mode: 'manual',
    owner: 'Personal-26',
    repo: 'portfolio',   // your portfolio repository name on GitHub
    // manualDate: '2026-12-26',      // YYYY-MM-DD; also used if 'auto' fails
  },
};

const $ = (sel) => document.querySelector(sel);

function escapeHTML(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Theme toggle ---------- */
$('#themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menuToggle');
const navLinks = $('#navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

/* ---------- One open item per group, also in browsers without <details name> ---------- */
document.querySelectorAll('details[name]').forEach((d) => {
  d.addEventListener('toggle', () => {
    if (!d.open) return;
    document.querySelectorAll(`details[name="${d.getAttribute('name')}"]`).forEach((o) => {
      if (o !== d) o.open = false;
    });
  });
});

/* ---------- Highlight the current section in the menu ---------- */
const links = [...navLinks.querySelectorAll('a')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

/* ---------- Contact ---------- */
$('#year').textContent = new Date().getFullYear();
$('#copyEmail').addEventListener('click', async () => {
  const toast = $('#toast');
  try { await navigator.clipboard.writeText(CONFIG.email); toast.textContent = `Copied ${CONFIG.email}`; }
  catch (e) { toast.textContent = CONFIG.email; }
  setTimeout(() => { toast.textContent = ''; }, 3000);
});

/* ---------- Show CV buttons only if the CV file exists ---------- */
fetch(CONFIG.resumeFile, { method: 'HEAD' })
  .then((r) => { if (r.ok) document.querySelectorAll('.resume-btn').forEach((b) => { b.href = CONFIG.resumeFile; b.hidden = false; }); })
  .catch(() => {});

/* ---------- "More on GitHub": loaded only when opened ---------- */
const more = document.querySelector('.item-more');
let loaded = false;
more.addEventListener('toggle', async () => {
  if (!more.open || loaded) return;
  loaded = true;
  const list = $('#repoList');
  const all = `<li><a href="https://github.com/${CONFIG.githubUser}?tab=repositories" target="_blank" rel="noopener">See all repositories on GitHub ↗</a></li>`;
  try {
    const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?per_page=100&sort=pushed`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter((r) => !r.fork && !r.archived &&
      !CONFIG.featuredRepos.includes(r.name) && !CONFIG.hiddenRepos.includes(r.name));
    list.innerHTML = repos.map((r) => `<li><a href="${escapeHTML(r.html_url)}" target="_blank" rel="noopener">${escapeHTML(r.name)} ↗</a>${r.description ? ` · ${escapeHTML(r.description)}` : ''}</li>`).join('') + all;
  } catch (e) {
    list.innerHTML = all;
  }
});

/* ---------- "Last updated" date in the footer ---------- */
(function showLastUpdated() {
  const { mode, owner, repo, manualDate } = CONFIG.lastUpdated;
  const wrap = $('#siteUpdatedWrap');
  const t = $('#siteUpdated');
  const show = (iso) => {
    const d = new Date(iso && iso.length === 10 ? iso + 'T12:00:00' : iso);
    if (isNaN(d)) return;
    t.dateTime = d.toISOString().slice(0, 10);
    t.textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    wrap.hidden = false;
  };
  if (mode === 'manual') return show(manualDate);
fetch(`https://api.github.com/repos/${owner || CONFIG.githubUser}/${repo}/commits?per_page=1`)    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then(([c]) => show(c.commit.committer.date))
    .catch(() => { if (manualDate) show(manualDate); });
})();
<script data-goatcounter="https://personal26.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>