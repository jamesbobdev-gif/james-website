const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Résumé request button: builds the mailto from data attributes so the address isn't plain text in the HTML.
const ask = document.getElementById('resume-request');
if (ask) {
  const { user, domain, subject } = ask.dataset;
  ask.href = 'mailto:' + user + '@' + domain + '?subject=' + encodeURIComponent(subject);
}

// Light/dark toggle. theme.js has already applied any saved choice before paint;
// with no saved choice the page follows the system setting.
const toggle = document.getElementById('theme-toggle');
if (toggle) {
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  const current = () => {
    const set = root.dataset.theme;
    if (set === 'light' || set === 'dark') return set;
    return media && media.matches ? 'dark' : 'light';
  };

  const sync = () => {
    const dark = current() === 'dark';
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };

  toggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });

  // Follow system changes only while the visitor hasn't picked a theme.
  if (media) {
    const onChange = () => { if (!root.dataset.theme) sync(); };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  sync();
}
