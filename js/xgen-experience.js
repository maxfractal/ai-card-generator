/* Generated experience for the "Generate my experience" prompt on the xris.net homepage.
   Reads the chosen topics and output (Summary or Case studies) from #generate and shows a short "composing" screen.
   Summary assembles a page from the approved facts below: edit FACTS / SECTIONS / CASES to change content.
   Case studies lists the portfolio pages tagged with the chosen topics: edit PAGES to add or retag one.
   Every fact cites the page on this site it comes from. */
(function () {
  'use strict';

  var FACTS = {
    'XF-01': { t: 'Xris is a senior product and UX leader with 15+ years building large-scale, award-winning experiences across media and technology.', src: ['Homepage', './'] },
    'XF-02': { t: 'Emmy Award for Outstanding Interactive Experience, 2024 Olympics.', org: 'NBCUniversal', period: '2024', src: ['Homepage', './'] },
    'XF-03': { t: 'Webby Award for Best UX, AWS Unified Navigation.', org: 'Amazon Web Services', src: ['Homepage', './'] },
    'XF-04': { t: 'Senior Product UX Manager, Creative Products, Content Distribution at NBCUniversal in New York.', org: 'NBCUniversal', period: 'Jan 2023 – Dec 2025', src: ['About', './about/'] },
    'XF-05': { t: 'Directed product strategy and UX for artwork pipelines and metadata infrastructure powering content discovery across streaming, VOD, broadcast, and FAST.', org: 'NBCUniversal', src: ['About', './about/'] },
    'XF-06': { t: 'Integrated AI-driven tools and generative design workflows (Figma AI, ChatGPT, MidJourney) to accelerate ideation and prototyping across content platforms.', org: 'NBCUniversal', src: ['About', './about/'] },
    'XF-07': { t: 'Designed a unified, metadata-driven Paris 2024 Olympics experience for Comcast Xfinity, Verizon Fios, Dish Network, and Sling, bringing live, replay, and highlights together.', org: 'NBCUniversal', period: '2024', src: ['Paris 2024 case study', './portfolio/nbc/paris_app/index.html'] },
    'XF-08': { t: 'Connected Gracenote and Connector APIs to fill hero banners, trays, and athlete modules automatically, so thousands of daily event updates needed no manual curation.', org: 'NBCUniversal', src: ['Paris 2024 case study', './portfolio/nbc/paris_app/index.html'] },
    'XF-09': { t: 'The Paris 2024 Olympics app by the numbers: 70M+ households reached, 25+ cross-platform launches, 35% faster content discovery, 51% increase in tune-ins.', org: 'NBCUniversal', period: '2024', src: ['Homepage', './'] },
    'XF-10': { t: 'As Product Manager and UX Lead, created AWS Utility Centers: seven role-based Console dashboards (Billing, Compliance, DevOps and more) grouping services by job function.', org: 'Amazon Web Services', src: ['AWS Utility Centers case study', './portfolio/aws/uc/index.html'] },
    'XF-11': { t: 'At AWS, introduced and operationalized UX practices in engineering-led teams building tools for deeply technical users at enterprise scale.', org: 'Amazon Web Services', src: ['AWS overview', './portfolio/aws/index.html'] },
    'XF-12': { t: 'Lead User Experience Engineer at Cogstate; increased product adoption by 35% through data-driven UX improvements.', org: 'Cogstate', period: 'Mar 2015 – Oct 2021', src: ['About', './about/'] },
    'XF-13': { t: 'Redesigned Cogstate’s International Shopping List Test, used in clinical trials, to reduce data errors and simplify administration for raters.', org: 'Cogstate', src: ['ISLT case study', './portfolio/cogstate/islt/index.html'] },
    'XF-14': { t: 'Taught product management and UX: Instructor at Product School (2018 – 2021) and Lead Instructor, UX Design at BrainStation (2025 – 2026).', src: ['About', './about/'] },
    'XF-15': { t: 'Earlier roles: Director, Internet Applications at CBS Interactive and at Viacom Interactive Services / MTV Networks; Senior Interactive Designer at IBM.', period: '1995 – 2003', src: ['About', './about/'] },
    'XF-16': { t: 'MA in Media Studies from Parsons / The New School and a BFA in Digital Design from the School of the Art Institute of Chicago.', src: ['About', './about/'] },
    'XF-17': { t: 'Across a career: 8 international companies, 33 responsive apps shipped, 16 SaaS platforms designed.', src: ['Homepage', './'] },
    'XF-18': { t: 'Builds scalable design systems, including Olympic-themed adaptive components for Paris 2024 and the 2026 Milan Olympics design system.', org: 'NBCUniversal', src: ['Portfolio', './portfolio/'] },
    'XF-19': { t: 'Director, UI/UX & Workflow at Pfizer’s Commercial AI Accelerator in New York, leading design strategy across a portfolio of AI-enabled products.', org: 'Pfizer', period: 'Jan 2026 – present', src: ['About', './about/'] }
  };

  var SECTIONS = [
    { id: 'about', k: 'About Xris', t: 'Designing Systems, Not Just Screens', tags: ['Design Leadership', 'Systems Thinking'],
      ev: ['XF-19', 'XF-01', 'XF-02', 'XF-03', 'XF-17'],
      link: ['More about Xris', './about/'],
      p: 'Xris has spent more than fifteen years on large-scale, award-winning experiences across media and technology, with an Emmy for the 2024 Olympics and a Webby for AWS navigation along the way. Today Xris leads UI/UX and workflow design at Pfizer’s Commercial AI Accelerator.',
      m: ['The thread through that work is translating complex systems into simple, powerful workflows: partnering closely with engineering, data and business leads so the structure behind a product is as considered as its screens.',
          'That has added up to work at 8 international companies, 33 responsive apps shipped and 16 SaaS platforms designed.'] },
    { id: 'nbcu', k: 'Recent leadership', t: 'Making Content Findable at Broadcast Scale', tags: ['Design Leadership', 'Enterprise UX'],
      ev: ['XF-04', 'XF-05', 'XF-06', 'XF-07'],
      link: ['See the NBCUniversal work', './portfolio/nbc/index.html'],
      p: 'At NBCUniversal, Xris led UX for Creative Products in Content Distribution, directing product strategy for the artwork pipelines and metadata infrastructure behind discovery across streaming, VOD, broadcast and FAST.',
      m: ['That remit included the Paris 2024 Olympics experience shipped across Comcast Xfinity, Verizon Fios, Dish Network and Sling: one Olympics, many partner systems, one consistent and real-time UI.',
          'Xris also brought AI-driven tools and generative design workflows into the team’s practice to speed up ideation and prototyping across content platforms.'] },
    { id: 'aws', k: 'Systems thinking', t: 'Organizing the Console Around How People Work', tags: ['Systems Thinking', 'Enterprise UX'],
      ev: ['XF-10', 'XF-11', 'XF-03', 'XF-18'],
      link: ['See the AWS Utility Centers work', './portfolio/aws/uc/index.html'],
      p: 'At Amazon Web Services, Xris brought UX practice into engineering-led teams and designed for deeply technical users, turning abstract platform capabilities into coherent workflows.',
      m: ['As Product Manager and UX Lead on Utility Centers, Xris grouped services by job function into seven role-based dashboards, so Billing, Compliance and DevOps users could act from one screen instead of hopping across consoles.',
          'The same systems lens shows up in design-system work, from AWS navigation to adaptive Olympic components at NBCUniversal.'] },
    { id: 'measure', k: 'Evidence and craft', t: 'Measuring What Good UX Changes', tags: ['UX Measurement', 'Design Leadership'],
      ev: ['XF-09', 'XF-12', 'XF-13', 'XF-14', 'XF-15', 'XF-16'],
      link: ['See the Cogstate clinical UX work', './portfolio/cogstate/islt/index.html'],
      stats: true,
      p: 'Across roles, Xris has tied design decisions to outcomes, from adoption in clinical software to tune-ins for the Olympics.',
      m: ['At Cogstate, data-driven UX improvements increased product adoption by 35%, and a redesign of a core cognitive test targeted the interface problems behind data errors in clinical trials.',
          'That practice has carried into teaching: Xris taught product management and UX at Product School and BrainStation, building on a career that runs from IBM, Viacom/MTV and CBS Interactive through an MA from Parsons.'] }
  ];
  var PROOF = { k: 'Proof in practice', t: 'Selected Work', ev: ['XF-07', 'XF-08', 'XF-10', 'XF-13'],
    p: 'Three projects that show the range: a live-sports streaming platform, a cloud console, and clinical-trial software.',
    link: ['Browse the full portfolio', './portfolio/'] };

  var CASES = [
    { t: '2024 Paris Olympics App', img: './portfolio/nbc/paris_app/assets/images/Landing Screen.png', href: './portfolio/nbc/paris_app/index.html', ev: ['XF-07', 'XF-08', 'XF-09', 'XF-02'],
      p: 'A metadata-driven Olympics experience for four distribution partners, with live, replay and highlights in one consistent UI that updated itself in real time.' },
    { t: 'AWS Utility Centers', img: './portfolio/aws/uc/assets/images/UC1.00_01_10_02.Still001.png', href: './portfolio/aws/uc/index.html', ev: ['XF-10', 'XF-11'],
      p: 'Seven role-based Console dashboards giving Billing, Compliance and DevOps users one-click access to the services they use together.' },
    { t: 'Cogstate ISLT', img: '', href: './portfolio/cogstate/islt/index.html', ev: ['XF-13', 'XF-12'],
      p: 'A redesign of a cognitive test used in clinical trials, aimed at the mis-taps and unclear test phases behind field data errors.' }
  ];

  // Every portfolio page the "Case studies" output can list. Tags are the topic names used on the homepage tiles.
  var PAGES = [
    { t: 'Paris 2024 Olympics App', org: 'NBCUniversal', kind: 'Case study', href: './portfolio/nbc/paris_app/index.html', tags: ['Design Leadership', 'Systems Thinking', 'UX Measurement'],
      p: 'One metadata-driven Olympics experience for Comcast Xfinity, Verizon Fios, Dish Network and Sling, with its impact on discovery and tune-ins.' },
    { t: 'Platform Experience Guidelines', org: 'NBCUniversal', kind: 'Case study', href: './portfolio/nbc/px/index.html', tags: ['Design Leadership', 'Systems Thinking', 'Enterprise UX'],
      p: 'The playbook distribution partners used to build consistent, compliant Paris 2024 Olympic hubs.' },
    { t: 'Olympic Content Experience', org: 'NBCUniversal', kind: 'Case study', href: './portfolio/nbc/px_system/2024_paris_olympics_platform_exp.html', tags: ['Design Leadership', 'Systems Thinking'],
      p: 'A shared content language, metadata model and UX writing system for finding and watching the Games on any platform.' },
    { t: 'AWS Utility Centers', org: 'Amazon Web Services', kind: 'Case study', href: './portfolio/aws/uc/index.html', tags: ['Systems Thinking', 'Enterprise UX', 'UX Measurement'],
      p: 'Seven role-based Console dashboards that group services by job function, with success defined by task completion, time to resolution and adoption.' },
    { t: 'International Shopping List Test', org: 'Cogstate', kind: 'Case study', href: './portfolio/cogstate/islt/index.html', tags: ['Enterprise UX', 'UX Measurement'],
      p: 'Research and redesign of a clinical-trial cognitive test, tracing data errors back to the interface and designing them out.' },
    { t: 'Lila', org: 'Cogstate', kind: 'Case study', href: './portfolio/cogstate/lila/index.html', tags: ['UX Measurement'],
      p: 'A voice-enabled memory game that turns a clinical assessment into a calm mobile experience, shaped by interviews and usability testing.' },
    { t: 'Paris 2024 App Wireframes', org: 'NBCUniversal', kind: 'Wireframes', href: './portfolio/nbc/paris_app/wireframes.html', tags: ['Systems Thinking'],
      p: 'Early prototypes that set the core architecture: On Now, highlights, sports navigation, athletes and medals.' },
    { t: 'eSelect', org: 'etouches', kind: 'Prototype', href: './portfolio/etouches/eselect/', tags: ['Enterprise UX'],
      p: 'A clickable prototype of a SaaS tool for managing academic calls for papers.' },
    { t: 'NBCUniversal', org: 'NBCUniversal', kind: 'Portfolio page', href: './portfolio/nbc/index.html', tags: ['Design Leadership'],
      p: 'An overview of the streaming and digital TV work, with every NBCUniversal case study.' },
    { t: 'Amazon Web Services', org: 'Amazon Web Services', kind: 'Portfolio page', href: './portfolio/aws/index.html', tags: ['Design Leadership', 'Systems Thinking', 'Enterprise UX'],
      p: 'How UX practice was introduced and put to work in engineering-led teams building for deeply technical users.' }
  ];

  var LOAD = {
    summary: { k: 'Composing your portfolio', words: ['Matching…', 'Selecting…', 'Shaping…', 'Building…'],
      steps: ['Matching your interests to Xris’s experience', 'Selecting the strongest supporting evidence', 'Shaping your narrative', 'Building your experience'] },
    cases: { k: 'Finding case studies', words: ['Matching…', 'Selecting…', 'Sorting…', 'Building…'],
      steps: ['Matching your topics to the portfolio', 'Selecting related case studies', 'Sorting by closest match', 'Building your list'] }
  };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var root, dlg, lastFocus, timer;

  function shell() {
    root = document.createElement('div');
    root.id = 'xgen';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Your generated experience');
    root.innerHTML =
      '<section class="view" data-v="load" aria-live="polite"><div class="load"><div class="load-l" aria-hidden="true"><div class="monos"></div><div class="haz"><i></i></div></div><div class="load-r"><p class="k" id="xgen-loadk"></p><div><h2 id="xgen-word"></h2>' +
      '<ol class="steps"></ol></div></div></div></section>' +
      '<section class="view" data-v="exp"></section>' +
      '<section class="view" data-v="facts"></section>';
    document.body.appendChild(root);
    dlg = document.createElement('dialog');
    dlg.id = 'xgen-dlg';
    dlg.setAttribute('aria-labelledby', 'xgen-dlg-t');
    dlg.innerHTML = '<div class="dh"><div><h2 id="xgen-dlg-t">Evidence behind this</h2><small id="xgen-dlg-s"></small></div><button type="button" class="x" aria-label="Close">✕</button></div><div class="evs" id="xgen-evs"></div>';
    document.body.appendChild(dlg);
    dlg.querySelector('.x').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('open') && !dlg.open) close();
      var r = root.querySelector('.cases');
      if (r && document.activeElement === r && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); slide(e.key === 'ArrowRight' ? 1 : -1); }
    });
  }

  function chrome(sub, back) {
    return '<header class="chrome"><div><p class="brandline">Xris Parsell</p>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + '</div><div class="acts">' +
      (back ? '<button type="button" class="pill" data-a="exp" aria-label="Back to your experience">← <span class="hide-s">Back to your experience</span></button>'
            : '<button type="button" class="pill" data-a="facts">All facts</button><button type="button" class="pill" data-a="reshape" aria-label="Reshape experience"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg><span class="hide-s">Reshape experience</span></button>') +
      '<button type="button" class="pill" data-a="close" aria-label="Close and return to xris.net">✕</button></div></header>';
  }

  function evLink(ids, title) {
    return '<div class="ev"><strong>Evidence behind this</strong><button type="button" data-ev="' + ids.join(',') + '" data-t="' + esc(title) + '">' + ids.length + ' approved point' + (ids.length > 1 ? 's' : '') + '</button></div>';
  }

  function secLink(l) {
    return l ? '<a class="seclink" href="' + esc(l[1]) + '">' + esc(l[0]) + ' <span aria-hidden="true">→</span></a>' : '';
  }

  function head(n, s) {
    return '<div class="bh"><p class="k">// 0' + n + ' ' + esc(s.k) + '</p><h2>' + esc(s.t) + '</h2></div>';
  }

  function buildCases(topics) {
    var hits = function (c) { return c.tags.filter(function (t) { return topics.indexOf(t) > -1; }).length; };
    var list = PAGES.filter(function (c) { return !topics.length || hits(c); }).sort(function (a, b) { return hits(b) - hits(a); });
    var one = topics.length === 1, lead = topics[0];
    var name = one ? lead.charAt(0) + lead.slice(1).toLowerCase().replace(/\bux\b/g, 'UX') : '';
    var count = list.length + ' portfolio page' + (list.length > 1 ? 's' : '') + ' and case studies';
    root.querySelector('[data-v=exp]').innerHTML = chrome(topics.length ? 'Filtered by ' + topics.join(', ') : 'All topics') +
      '<div class="lead"><p class="k">Your case studies</p><h1 tabindex="-1">' + (one ? esc(name) + ',<br>case by case.' : topics.length ? 'Case studies,<br>matched to you.' : 'Case studies,<br>the full list.') + '</h1><p>' +
      count + (one ? ' related to ' + esc(lead) + '.' : topics.length ? ' related to your topics, closest match first.' : ' across every topic.') + '</p></div>' +
      '<ul class="clist">' + list.map(function (c) {
        return '<li><a href="' + esc(c.href) + '"><span class="ttl"><span class="org">' + esc(c.org === c.t ? c.kind : c.org + ', ' + c.kind.toLowerCase()) + '</span><span class="ct">' + esc(c.t) + '</span></span>' +
          '<span class="inf"><span class="cd">' + esc(c.p) + '</span><span class="tp">' + c.tags.map(function (t) { return '<span' + (topics.indexOf(t) > -1 ? ' class="on"' : '') + '>' + esc(t) + '</span>'; }).join('') + '</span></span><span class="ar" aria-hidden="true">→</span></a></li>';
      }).join('') + '</ul>' +
      '<footer class="foot"><p>Want a different mix? Change your topics, or switch to Summary for the story behind the work.</p><button type="button" class="again" data-a="reshape">Reshape experience</button></footer>';
  }

  function build(topics) {
    var lead = topics[0];
    var score = function (s) { return s.tags.filter(function (t) { return topics.indexOf(t) > -1; }).length; };
    var order = SECTIONS.slice().sort(function (a, b) { return score(b) - score(a); });
    var title = lead ? esc(lead.charAt(0) + lead.slice(1).toLowerCase()) + ',<br><em>assembled for you.</em>' : 'A design career,<br><em>assembled for you.</em>';
    var html = chrome(topics.length ? 'Framed around ' + topics.join(', ') : 'A general overview') +
      '<div class="lead"><p class="k">Your generated experience</p><h1 tabindex="-1">' + title + '</h1><p>Framed from a bounded set of approved <a href="#" data-a="facts">facts about Xris</a>, each linked to its source on this site.</p></div>';
    order.forEach(function (s, n) {
      var pid = 'xgen-p-' + s.id;
      html += '<article class="band">' + head(n + 1, s) + '<div class="body"><p class="txt">' + esc(s.p) + '</p>' +
        (s.stats ? '<div class="stats"><div class="stat"><b>70M+</b><span>households reached, Paris 2024</span></div><div class="stat"><b>51%</b><span>increase in tune-ins</span></div><div class="stat"><b>35%</b><span>faster content discovery</span></div><div class="stat"><b>35%</b><span>adoption lift at Cogstate</span></div></div>' : '') +
        '<div class="more"><button type="button" aria-expanded="false" aria-controls="' + pid + '">Tell me more about ' + esc(s.t) + '</button><div class="panel" id="' + pid + '">' + s.m.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div></div>' +
        evLink(s.ev, s.t) + secLink(s.link) + '</div></article>';
    });
    html += '<article class="band dark">' + head(order.length + 1, PROOF) + '<div class="body"><p class="txt">' + esc(PROOF.p) + '</p>' + evLink(PROOF.ev, PROOF.t) + secLink(PROOF.link) + '</div>' +
      '<div class="cases" tabindex="0" role="region" aria-label="Selected case studies">' + CASES.map(function (c) {
        return '<div class="case"><div class="shot' + (c.img ? '' : ' blank') + '">' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy">' : esc(c.t)) + '</div><div class="cb"><h3>' + esc(c.t) + '</h3><p>' + esc(c.p) + '</p>' + evLink(c.ev, c.t) + '<a class="go" href="' + esc(c.href) + '">Read the case study <span aria-hidden="true">→</span></a></div></div>';
      }).join('') + '</div><div class="cnav"><button type="button" data-c="-1" aria-label="Previous case">‹</button><button type="button" data-c="1" aria-label="Next case">›</button></div></article>';
    html += '<footer class="foot"><p>This experience is assembled only from approved facts about Xris, each traceable to a page on xris.net.</p><button type="button" class="again" data-a="reshape">Reshape experience</button></footer>';
    root.querySelector('[data-v=exp]').innerHTML = html;
  }

  function buildFacts() {
    var ids = Object.keys(FACTS);
    root.querySelector('[data-v=facts]').innerHTML = chrome('', true) +
      '<div class="fhero"><p class="k">A factual reference</p><h1 tabindex="-1">Facts About <em>Xris.</em></h1><p>The approved facts every generated experience is built from, with the page each one comes from.</p></div>' +
      ids.map(function (id) {
        var f = FACTS[id];
        return '<div class="fact"><div class="id">' + id + '</div><div class="fb"><p>' + esc(f.t) + '</p><div class="meta">' + (f.org ? '<span><b>Organization</b>' + esc(f.org) + '</span>' : '') + (f.period ? '<span><b>Period</b>' + esc(f.period) + '</span>' : '') + '<span><b>Source</b><a href="' + esc(f.src[1]) + '">' + esc(f.src[0]) + '</a></span></div></div></div>';
      }).join('');
  }

  function show(v) {
    root.querySelectorAll('.view').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-v') === v); });
    root.scrollTop = 0;
    var h = root.querySelector('[data-v=' + v + '] h1');
    if (h) h.focus({ preventScroll: true });
  }

  function open(topics, mode, monos) {
    var skin = mode === 'cases' ? 'mono' : 'neutral', load = LOAD[mode];
    if (!root) shell();
    lastFocus = document.activeElement;
    root.setAttribute('data-skin', skin);
    dlg.setAttribute('data-skin', skin);
    root.classList.add('open');
    document.body.classList.add('xgen-lock');
    (mode === 'cases' ? buildCases : build)(topics);
    buildFacts();
    root.querySelector('#xgen-loadk').textContent = load.k;
    root.querySelector('.steps').innerHTML = load.steps.map(function (t) { return '<li><span class="dot"></span>' + esc(t) + '</li>'; }).join('');
    var mono = root.querySelector('.monos');
    mono.className = 'monos' + (monos.length > 1 ? '' : ' solo');
    mono.innerHTML = (monos.length ? monos : ['XR']).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('');
    show('load');
    var lis = root.querySelectorAll('.steps li'), i = 0;
    var fast = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(timer);
    (function tick() {
      lis.forEach(function (l, j) { l.className = j < i ? 'done' : j === i ? 'act' : ''; });
      root.style.setProperty('--step', i);
      root.querySelector('#xgen-word').textContent = load.words[Math.min(i, 3)];
      if (i < 4) { i++; timer = setTimeout(tick, fast ? 150 : 850); } else { show('exp'); }
    })();
  }

  function close() {
    clearTimeout(timer);
    root.classList.remove('open');
    document.body.classList.remove('xgen-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function slide(dir) {
    var r = root.querySelector('.cases'), c = r && r.querySelector('.case');
    if (c) r.scrollBy({ left: dir * (c.offsetWidth + 20), behavior: 'smooth' });
  }

  function onClick(e) {
    var a = e.target.closest('[data-a]');
    if (a) {
      e.preventDefault();
      var act = a.getAttribute('data-a');
      if (act === 'close' || act === 'reshape') { close(); if (act === 'reshape') { var g = document.getElementById('generate'); if (g) g.scrollIntoView({ behavior: 'smooth' }); } }
      else show(act);
      return;
    }
    var t = e.target.closest('.more>button');
    if (t) { var o = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', o); document.getElementById(t.getAttribute('aria-controls')).classList.toggle('open', o); return; }
    var c = e.target.closest('[data-c]');
    if (c) { slide(+c.getAttribute('data-c')); return; }
    var ev = e.target.closest('[data-ev]');
    if (ev) {
      var ids = ev.getAttribute('data-ev').split(',');
      dlg.querySelector('#xgen-dlg-s').textContent = ids.length + ' approved point' + (ids.length > 1 ? 's' : '') + ' supporting “' + ev.getAttribute('data-t') + '”';
      dlg.querySelector('#xgen-evs').innerHTML = ids.map(function (id, i) {
        var f = FACTS[id];
        return '<div class="evc"><p class="kk">Evidence ' + (i + 1) + ' of ' + ids.length + ' · ' + id + '</p><p>' + esc(f.t) + '</p><div class="src">Source: <a href="' + esc(f.src[1]) + '">' + esc(f.src[0]) + '</a></div></div>';
      }).join('');
      dlg.showModal();
    }
  }

  function trackExperience(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  document.addEventListener('click', function (e) {
    var chip = e.target.closest('#generate .xgen-chip[data-topic]');
    if (!chip) return;
    trackExperience('experience_topic_change', {
      topic: chip.getAttribute('data-topic'),
      action: chip.getAttribute('aria-pressed') === 'true' ? 'selected' : 'deselected'
    });
  });

  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-xgen-go]');
    if (!go) return;
    e.preventDefault();
    var sec = document.getElementById('generate');
    var picked = sec.querySelectorAll('.xgen-chip[aria-pressed=true]');
    var monos = [].map.call(picked, function (b) { var m = b.querySelector('b'); return m ? m.textContent.trim() : ''; }).filter(Boolean);
    var topics = [].map.call(picked, function (b) { return b.getAttribute('data-topic') || b.textContent.trim(); });
    var mode = sec.querySelector('.xgen-mode[aria-pressed=true]');
    var outputMode = mode && mode.getAttribute('data-mode') === 'cases' ? 'cases' : 'summary';
    trackExperience('generate_experience', {
      topics: topics.join(', ') || 'none',
      topic_count: topics.length,
      output_mode: outputMode
    });
    open(topics, outputMode, monos);
  });
})();
