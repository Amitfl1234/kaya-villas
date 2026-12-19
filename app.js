(() => {
  const GA_ID = 'G-0BFHQG9X2J';
  const PRODUCTION_HOST = 'rentals.mecanestate.com';
  const header = document.querySelector('.site-header');
  const language = document.documentElement.lang === 'he' ? 'he' : 'en';
  const productionHost = window.location.hostname === PRODUCTION_HOST;
  const previewTest = !productionHost && window.__KAYA_GA4_TEST__ === true;
  const consentKey = 'kayaAnalyticsConsent';
  const deniedConsent = {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied',
    ad_personalization: 'denied', functionality_storage: 'denied',
    personalization_storage: 'denied', security_storage: 'granted'
  };
  const grantedConsent = { ...deniedConsent, analytics_storage: 'granted' };
  let analyticsAccepted = false;
  let googleTagLoaded = false;
  let pageViewSent = false;

  try { analyticsAccepted = window.localStorage.getItem(consentKey) === 'granted'; } catch {}
  window[`ga-disable-${GA_ID}`] = true;

  function languageNow() { return document.documentElement.lang === 'he' ? 'he' : 'en'; }
  function cleanPageLocation() {
    const allowedPaths = new Set(['/', '/en/', '/privacy/', '/en/privacy/']);
    const path = allowedPaths.has(window.location.pathname) ? window.location.pathname : '/';
    return `${window.location.origin}${path}`;
  }
  function pageTitle() {
    const titles = {
      '/': 'Kaya Villas | Hebrew',
      '/en/': 'Kaya Villas | English',
      '/privacy/': 'Kaya Villas | Privacy Policy — Hebrew',
      '/en/privacy/': 'Kaya Villas | Privacy Policy — English'
    };
    return titles[window.location.pathname] || (languageNow() === 'he' ? titles['/'] : titles['/en/']);
  }
  function cleanReferrerOrigin() {
    try { return document.referrer ? new URL(document.referrer).origin : ''; } catch { return ''; }
  }
  function loadGoogleTag() {
    if (!productionHost || googleTagLoaded || !analyticsAccepted) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', deniedConsent);
    window.gtag('js', new Date());
    window.gtag('consent', 'update', grantedConsent);
    window.gtag('config', GA_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: cleanPageLocation(),
      page_referrer: cleanReferrerOrigin(),
      page_title: pageTitle()
    });
    window[`ga-disable-${GA_ID}`] = false;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    script.dataset.kayaGa4 = 'true';
    document.head.appendChild(script);
    googleTagLoaded = true;
  }
  function trackEvent(name, parameters = {}, callback) {
    if (!analyticsAccepted) { if (callback) callback(); return false; }
    const payload = { ...parameters, language: languageNow() };
    if (previewTest) {
      window.__KAYA_GA4_TEST_EVENTS__ = window.__KAYA_GA4_TEST_EVENTS__ || [];
      window.__KAYA_GA4_TEST_EVENTS__.push({ event_name: name, params: payload });
      if (callback) callback();
      return true;
    }
    if (!productionHost || typeof window.gtag !== 'function') { if (callback) callback(); return false; }
    if (callback) {
      let completed = false;
      const finish = () => { if (completed) return; completed = true; callback(); };
      window.gtag('event', name, { ...payload, event_callback: finish, event_timeout: 700 });
      window.setTimeout(finish, 800);
    } else {
      window.gtag('event', name, payload);
    }
    return true;
  }
  function emitPageView() {
    if (!analyticsAccepted || pageViewSent) return;
    pageViewSent = true;
    trackEvent('page_view', {
      page_location: cleanPageLocation(), page_referrer: cleanReferrerOrigin(),
      page_title: pageTitle()
    });
  }
  function setConsent(choice) {
    analyticsAccepted = choice === 'granted';
    try { window.localStorage.setItem(consentKey, choice); } catch {}
    if (analyticsAccepted) {
      loadGoogleTag();
      emitPageView();
    } else {
      window[`ga-disable-${GA_ID}`] = true;
      if (googleTagLoaded && typeof window.gtag === 'function') window.gtag('consent', 'update', deniedConsent);
    }
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-consent';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'analytics-consent-title');
  panel.setAttribute('aria-describedby', 'analytics-consent-copy');
  panel.dir = language === 'he' ? 'rtl' : 'ltr';
  const consentTitle = document.createElement('h2');
  consentTitle.id = 'analytics-consent-title';
  consentTitle.textContent = language === 'he' ? 'הגדרות פרטיות' : 'Privacy settings';
  const consentCopy = document.createElement('p');
  consentCopy.id = 'analytics-consent-copy';
  consentCopy.textContent = language === 'he'
    ? 'אם תסכימו, Google Analytics עשוי להשתמש במזהה מדידה פסאודונימי. לא נשלחים שמות או פרטי קשר. אותות פרסום נשארים כבויים, ואפשר לשנות את הבחירה בהגדרות הפרטיות.'
    : 'If you agree, Google Analytics may use a pseudonymous analytics identifier. Names and contact details are not sent. Advertising signals stay off. You can change this choice in Privacy settings.';
  const controls = document.createElement('div');
  controls.className = 'analytics-consent-actions';
  const acceptButton = document.createElement('button');
  acceptButton.type = 'button';
  acceptButton.className = 'analytics-consent-accept';
  acceptButton.textContent = language === 'he' ? 'אישור מדידה' : 'Allow analytics';
  const rejectButton = document.createElement('button');
  rejectButton.type = 'button';
  rejectButton.className = 'analytics-consent-reject';
  rejectButton.textContent = language === 'he' ? 'דחייה' : 'Decline';
  controls.append(acceptButton, rejectButton);
  panel.append(consentTitle, consentCopy, controls);
  document.body.appendChild(panel);

  const footer = document.querySelector('.site-footer');
  const settingsButton = document.createElement('button');
  settingsButton.type = 'button';
  settingsButton.className = 'analytics-settings';
  settingsButton.textContent = language === 'he' ? 'הגדרות פרטיות' : 'Privacy settings';
  settingsButton.setAttribute('aria-expanded', 'false');
  footer?.appendChild(settingsButton);
  function showConsentPanel() { panel.hidden = false; settingsButton.setAttribute('aria-expanded', 'true'); }
  function hideConsentPanel() { panel.hidden = true; settingsButton.setAttribute('aria-expanded', 'false'); }
  settingsButton.addEventListener('click', showConsentPanel);
  acceptButton.addEventListener('click', () => { setConsent('granted'); hideConsentPanel(); });
  rejectButton.addEventListener('click', () => { setConsent('denied'); hideConsentPanel(); });

  if (analyticsAccepted) { loadGoogleTag(); emitPageView(); } else { showConsentPanel(); }

  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const selectedLanguage = button.dataset.langChoice === 'en' ? 'en' : 'he';
      const isPolicyPage = window.location.pathname === '/privacy/' || window.location.pathname === '/en/privacy/';
      const target = isPolicyPage
        ? (selectedLanguage === 'en' ? '/en/privacy/' : '/privacy/')
        : (selectedLanguage === 'en' ? '/en/' : '/');
      try { window.localStorage.setItem('kayaPreferredLanguage', selectedLanguage); } catch {}
      if (languageNow() === selectedLanguage || window.location.pathname === target) return;
      trackEvent('language_selection', {
        language_from: languageNow(), language_to: selectedLanguage
      }, () => window.location.assign(target));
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
  let activeGallery = null;
  let activeImageIndex = 0;
  if (viewer && viewerImage && closeButton) {
    document.querySelectorAll('.villa-gallery img').forEach((image, imageIndex) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `${language === 'he' ? 'פתיחת תמונה בגודל מלא' : 'Open full-size image'}: ${image.alt}`);
      const openViewer = () => {
        const villa = image.closest('.villa-card');
        activeGallery = villa;
        activeImageIndex = imageIndex;
        viewerImage.src = image.currentSrc || image.src;
        viewerImage.alt = image.alt;
        viewer.showModal();
        trackEvent('gallery_open', {
          villa_id: villa?.id || 'unknown',
          villa_name: villa?.querySelector('h2, h3')?.textContent.trim() || villa?.id || 'unknown',
          image_index: imageIndex + 1
        });
      };
      image.addEventListener('click', openViewer);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openViewer(); }
      });
    });
    closeButton.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => {
      if (activeGallery) {
        trackEvent('gallery_close', {
          villa_id: activeGallery.id || 'unknown',
          villa_name: activeGallery.querySelector('h2, h3')?.textContent.trim() || activeGallery.id || 'unknown',
          image_index: activeImageIndex + 1
        });
      }
      activeGallery = null;
    });
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    const villa = link.closest('.villa-card');
    let destinationHost = '';
    try { destinationHost = new URL(link.href, window.location.href).hostname.toLowerCase(); } catch {}
    if (villa && destinationHost.includes('airbnb.')) {
      trackEvent('airbnb_booking_intent', {
        villa_id: villa.id || 'unknown',
        villa_name: villa.querySelector('h2, h3')?.textContent.trim() || villa.id || 'unknown',
        destination_domain: 'airbnb.com'
      });
      return;
    }
    if (link.matches('.map-directions')) {
      trackEvent('map_directions_click', { map_provider: 'google_maps' });
      return;
    }
    if (link.hash && link.pathname === window.location.pathname) {
      const targetSection = link.hash.slice(1).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'top';
      trackEvent('site_navigation_click', {
        target_section: targetSection,
        navigation_area: link.closest('.site-nav') ? 'header' : link.closest('.hero') ? 'hero' : 'content'
      });
    }
  });
})();
