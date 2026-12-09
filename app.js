(() => {
  const header = document.querySelector('.site-header');

  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.langChoice === 'en' ? '/en/' : '/';
      if (window.location.pathname !== target) window.location.assign(target);
    });
  });

  const menuButton = document.querySelector('[data-menu-toggle]');
  if (menuButton && header) {
    menuButton.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.site-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
