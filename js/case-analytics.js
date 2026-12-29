/* GA4 events for case study pages. Needs the gtag.js snippet in <head> and
   <body data-case-study="name">. Mark sections with data-track-section="name".
   Use data-track-location="name" to name a link area without counting views of it.
   <body data-track-screens> is for prototypes that put the current screen's name
   in the page title: each new title counts as a section view.

   case_section_view  a section reached the middle of the screen, or the page end (once per load)
   case_link_click    any link: where it sits, where it goes, last section seen
   case_image_click   a screenshot was clicked (people wanting a closer look) */
(function () {
  var caseStudy = document.body.getAttribute('data-case-study');
  if (!caseStudy) return;

  var lastSection = 'hero';

  function track(eventName, params) {
    if (typeof window.gtag !== 'function') return;
    params.case_study = caseStudy;
    window.gtag('event', eventName, params);
  }

  function sectionOf(el) {
    var sec = el.closest('[data-track-section]');
    return sec ? sec.getAttribute('data-track-section') : 'none';
  }

  function linkLocation(link) {
    var area = link.closest('[data-track-location]');
    if (area) return area.getAttribute('data-track-location');
    return link.closest('nav') ? 'breadcrumb' : sectionOf(link);
  }

  var sections = [].slice.call(document.querySelectorAll('[data-track-section]'));
  if ('IntersectionObserver' in window) {
    var seen = [];
    var view = function (el) {
      var name = sectionOf(el);
      lastSection = name;
      if (seen.indexOf(name) !== -1) return;
      seen.push(name);
      track('case_section_view', {
        section_name: name,
        section_number: sections.indexOf(el) + 1
      });
    };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) view(entry.target);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    sections.forEach(function (sec) { observer.observe(sec); });
    // a short last section never reaches the middle, so the end of the page counts
    window.addEventListener('scroll', function () {
      var bottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (sections.length && bottom < 4) view(sections[sections.length - 1]);
    }, { passive: true });
  }

  var title = document.querySelector('title');
  if (title && document.body.hasAttribute('data-track-screens') && 'MutationObserver' in window) {
    var seenScreens = [];
    new MutationObserver(function () {
      var name = document.title.trim();
      if (!name || /^InVision|% Loaded$/.test(name)) return; // loading titles
      lastSection = name;
      if (seenScreens.indexOf(name) !== -1) return;
      seenScreens.push(name);
      track('case_section_view', { section_name: name });
    }).observe(title, { childList: true, characterData: true, subtree: true });
  }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // middle click opens a tab
    var link = e.target.closest('a[href]');
    if (link) {
      track('case_link_click', {
        link_text: link.textContent.replace(/[←→]/g, '').trim() || link.getAttribute('aria-label') || '',
        link_url: link.href,
        link_location: linkLocation(link),
        last_section: lastSection
      });
      return;
    }
    var img = e.type === 'click' && e.target.closest('[data-track-section] img');
    if (img) {
      track('case_image_click', {
        image_name: decodeURIComponent(img.src.split('/').pop()),
        section_name: sectionOf(img)
      });
    }
  }
  document.addEventListener('click', onClick);
  document.addEventListener('auxclick', onClick);
})();
