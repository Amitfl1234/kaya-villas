(() => {
  const header = document.querySelector('.site-header');

  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.langChoice === 'en' ? 'en' : 'he';
      const target = language === 'en' ? '/en/' : '/';
      try { window.localStorage.setItem('kayaPreferredLanguage', language); } catch {}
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

  const viewer = document.querySelector('.photo-viewer');
  const viewerImage = viewer?.querySelector('img');
  const closeButton = viewer?.querySelector('.photo-viewer-close');
  if (viewer && viewerImage && closeButton) {
    document.querySelectorAll('.villa-gallery img').forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `${document.documentElement.lang === 'he' ? 'פתיחת תמונה בגודל מלא' : 'Open full-size image'}: ${image.alt}`);
      const openViewer = () => {
        viewerImage.src = image.currentSrc || image.src;
        viewerImage.alt = image.alt;
        viewer.showModal();
      };
      image.addEventListener('click', openViewer);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openViewer(); }
      });
    });
    closeButton.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  }
})();
