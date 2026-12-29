/* GA4 events for case study pages. Needs the gtag.js snippet in <head> and
   <body data-case-study="name">. Mark sections with data-track-section="name".
   Use data-track-location="name" to name a link area without counting views of it.

   case_section_view  a section reached the middle of the screen (once per page load)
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
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var name = sectionOf(entry.target);
        lastSection = name;
        if (seen.indexOf(name) !== -1) return;
        seen.push(name);
        track('case_section_view', {
          section_name: name,
          section_number: sections.indexOf(entry.target) + 1
        });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    sections.forEach(function (sec) { observer.observe(sec); });
  }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // middle click opens a tab
    var link = e.target.closest('a[href]');
    if (link) {
      track('case_link_click', {
        link_text: link.textContent.replace(/[←→]/g, '').trim(),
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
