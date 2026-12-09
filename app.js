(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');

  function applyLanguage(lang) {
    const selected = lang === 'en' ? 'en' : 'he';
    root.lang = selected;
    root.dir = selected === 'he' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-he][data-en]').forEach((node) => {
      node.textContent = node.dataset[selected];
    });
    document.querySelectorAll('[data-he-alt][data-en-alt]').forEach((node) => {
      node.alt = node.dataset[selected + 'Alt'];
    });
    document.querySelectorAll('[data-he-aria][data-en-aria]').forEach((node) => {
      node.setAttribute('aria-label', node.dataset[selected + 'Aria']);
    });

    const title = document.querySelector('title[data-he-title][data-en-title]');
    if (title) document.title = title.dataset[selected + 'Title'];
    const description = document.querySelector('meta[name="description"][data-he-description][data-en-description]');
    if (description) description.content = description.dataset[selected + 'Description'];

    document.querySelectorAll('[data-lang-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.langChoice === selected));
    });
    try { localStorage.setItem('kaya-villas-language', selected); } catch (_) {}
  }

  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.langChoice));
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

  let language = 'he';
  try { language = localStorage.getItem('kaya-villas-language') || 'he'; } catch (_) {}
  applyLanguage(language);
})();
