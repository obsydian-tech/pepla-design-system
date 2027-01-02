// PREVIEW ONLY, for the calm site kit pages: opens and closes the menu and switches Batsi's answers, so the frames can
// be tried. The site has its own code for both. It only sets attributes.
(() => {
  document.querySelectorAll('.pp-site-calm').forEach((root) => {
    const menu = root.querySelector('.pp-site-calm-menu');
    const openers = [...root.querySelectorAll('.pp-site-calm-bar [aria-controls]')];
    let opener = null;
    const set = (open) => { menu.hidden = !open; openers.forEach((b) => b.setAttribute('aria-expanded', String(open))); };
    if (menu) {
      openers.forEach((b) => b.addEventListener('click', () => { opener = b; set(menu.hidden); }));
      root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); if (opener) opener.focus(); } });
      document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.pp-site-calm-bar') ) set(false); if (e.target.closest('.pp-site-calm-menu a') && root.contains(e.target)) set(false); });
    }
    const qs = [...root.querySelectorAll('.pp-site-calm-ask__question')];
    const answers = [...root.querySelectorAll('.pp-site-calm-ask__answer')];
    qs.forEach((q, i) => q.addEventListener('click', () => {
      qs.forEach((other, k) => other.setAttribute('aria-pressed', String(k === i)));
      answers.forEach((a, k) => { a.hidden = k !== i; });
    }));
    root.addEventListener('click', (e) => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });
    root.addEventListener('submit', (e) => e.preventDefault());
  });
})();
