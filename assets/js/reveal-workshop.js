/* One Markdown <section> per slide. Reveal owns navigation and speaker notes;
   Jekyll renders the Markdown so the deck needs no client-side Markdown plugin. */
(function () {
  'use strict';

  const overview = document.querySelector('[data-deck-overview]');
  const isPrint = new URLSearchParams(location.search).has('print-pdf');
  if (!isPrint && matchMedia('(max-width: 44rem)').matches) {
    document.body.classList.add('deck-reading');

    const slides = Array.from(document.querySelectorAll('.slides > section'));
    const index = document.getElementById('deck-index');
    const list = index.querySelector('ol');
    slides.forEach((slide, i) => {
      const entry = document.createElement('li');
      const link = document.createElement('a');
      const heading = slide.querySelector('h1, h2, h3');
      link.textContent = (heading && heading.textContent.trim()) || 'Slide ' + (i + 1);
      link.href = '#/' + (slide.id || i + 1);
      entry.append(link);
      list.append(entry);
    });
    overview.addEventListener('click', () => {
      index.hidden = !index.hidden;
      overview.setAttribute('aria-expanded', String(!index.hidden));
      if (!index.hidden) list.querySelector('a').focus();
    });
    overview.setAttribute('aria-expanded', 'false');
    overview.setAttribute('aria-controls', index.id);
    index.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        index.hidden = true;
        overview.setAttribute('aria-expanded', 'false');
        const href = event.target.closest('a').getAttribute('href');
        if (location.hash === href) goToSlide();
      }
    });
    function goToSlide() {
      if (!location.hash.startsWith('#/')) return;
      let key;
      try {
        key = decodeURIComponent(location.hash.slice(2).split('/')[0]);
      } catch {
        return;
      }
      const slide = document.getElementById(key) || slides[Number(key) - 1];
      if (slide) slide.scrollIntoView();
    }
    addEventListener('hashchange', goToSlide);
    addEventListener('load', goToSlide, { once: true });
    goToSlide();
    return;
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Reveal.initialize({
    width: 1280,
    height: 720,
    margin: 0.045,
    minScale: 0.15,
    maxScale: 2,
    center: false,
    display: 'grid',
    hash: true,
    hashOneBasedIndex: true,
    controls: true,
    controlsTutorial: false,
    progress: true,
    slideNumber: 'c/t',
    transition: reducedMotion ? 'none' : 'fade',
    backgroundTransition: 'none',
    // Keep the same presentation on phones. The full tutorial is the reading view.
    scrollActivationWidth: null,
    pdfSeparateFragments: false,
    totalTime: 45 * 60,
    plugins: [RevealNotes]
  });

  overview.addEventListener('click', function () {
    Reveal.toggleOverview();
  });
})();
