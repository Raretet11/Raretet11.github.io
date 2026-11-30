(() => {
  const root = document.documentElement;
  const languageLinks = [...document.querySelectorAll('.languages a')];
  const bindings = [];
  for (const attribute of ['text', 'aria-label', 'title', 'href', 'content', 'class', 'data-mistyped']) {
    const translation = attribute === 'text' ? 'data-en' : `data-en-${attribute}`;
    for (const element of document.querySelectorAll(`[${translation}]`)) {
      const original = attribute === 'text' ? element.textContent : element.getAttribute(attribute);
      bindings.push({ element, attribute, ru: original, en: element.getAttribute(translation) });
    }
  }
  const languageContent = [...document.querySelectorAll('[data-lang-only]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const fadeOutDuration = 150;
  const fadeInDuration = 200;
  let timer;
  let destination;

  function urlLanguage() {
    return new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ru';
  }

  function languageURL(language) {
    const url = new URL(location.href);
    if (language === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    return url;
  }

  function updateLanguageLinks() {
    for (const link of languageLinks) {
      link.href = languageURL(link.hreflang);
      if (link.hreflang === root.lang) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function applyLanguage(language, preserveSection = false) {
    const activeLink = preserveSection && document.querySelector('#toc [aria-current]');
    const section = activeLink && document.getElementById(activeLink.hash.slice(1));
    const before = section && section.getBoundingClientRect().top;

    for (const { element, attribute, [language]: value } of bindings) {
      if (attribute === 'text') element.textContent = value;
      else if (value === null) element.removeAttribute(attribute);
      else element.setAttribute(attribute, value);
    }
    for (const element of languageContent) {
      element.hidden = element.dataset.langOnly !== language;
    }
    root.lang = language;
    updateLanguageLinks();

    if (section) {
      const delta = section.getBoundingClientRect().top - before;
      if (delta) scrollBy({ top: delta, behavior: 'instant' });
    }
    document.dispatchEvent(new Event('language-switch-end'));
  }

  function cleanup() {
    clearTimeout(timer);
    root.removeAttribute('data-language-fade');
    destination = undefined;
  }

  function switchLanguage(language, animate = false) {
    const url = languageURL(language);
    try {
      history.pushState(null, '', url);
    } catch (error) {
      if (location.protocol !== 'file:' || error.name !== 'SecurityError') throw error;
      const sectionHash = document.querySelector('#toc [aria-current]')?.hash;
      if (!url.hash && sectionHash) url.hash = sectionHash;
      cleanup();
      location.assign(url.href);
      return;
    }
    applyLanguage(language, true);
    if (animate) {
      destination = undefined;
      root.setAttribute('data-language-fade', 'in');
      timer = setTimeout(cleanup, fadeInDuration);
    } else {
      cleanup();
    }
  }

  for (const link of languageLinks) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const language = link.hreflang;
      if (destination || language === root.lang) return;

      document.dispatchEvent(new Event('language-switch-start'));
      if (!reducedMotion.matches) {
        cleanup();
        destination = language;
        root.setAttribute('data-language-fade', 'out');
        timer = setTimeout(() => switchLanguage(language, true), fadeOutDuration);
      } else {
        switchLanguage(language);
      }
    });
  }

  addEventListener('popstate', () => {
    cleanup();
    const language = urlLanguage();
    if (language !== root.lang) {
      document.dispatchEvent(new Event('language-switch-start'));
      applyLanguage(language);
    } else {
      updateLanguageLinks();
    }
  });
  addEventListener('hashchange', updateLanguageLinks);
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    const language = destination;
    cleanup();
    if (language) switchLanguage(language);
  });
  addEventListener('pagehide', cleanup);

  const language = urlLanguage();
  if (language !== root.lang) applyLanguage(language);
  else updateLanguageLinks();
})();
