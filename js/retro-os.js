/* Retro desktops (retro/95, retro/warp, retro/be).
   Shared icons, desktop and window manager. Each page sets
   <body data-os="95|warp|be" data-root="../../"> and supplies its own chrome:
   [data-desktop] icon list, [data-windows] window layer, [data-tasks] task lists,
   [data-applist] menus, [data-pop] popup toggles, [data-clock], img[data-icon]. */
(function () {
  'use strict';

  var body = document.body;
  var OS = body.getAttribute('data-os') || '95';
  var ROOT = body.getAttribute('data-root') || '../../';
  var PIXEL = OS === '95';
  var ICON_SIZE = { '95': 32, warp: 40, be: 48 }[OS];
  var small = window.matchMedia('(max-width: 720px)');

  var APPS = [
    { id: 'home', label: 'xris.net', icon: 'computer', href: '', title: 'xris.net' },
    { id: 'about', label: 'About Xris', icon: 'badge', href: 'about/', title: 'About Xris' },
    { id: 'portfolio', label: 'Portfolio', icon: 'folder', href: 'portfolio/', title: 'Portfolio' },
    { id: 'nbc', label: 'NBCUniversal', icon: 'tv', href: 'portfolio/nbc/', title: 'NBCUniversal' },
    { id: 'px', label: 'PX Guidelines', icon: 'binder', href: 'portfolio/nbc/px/', title: 'PX Guidelines' },
    { id: 'aws', label: 'AWS', icon: 'server', href: 'portfolio/aws/', title: 'AWS' },
    { id: 'lila', label: 'Lila', icon: 'phone', href: 'portfolio/cogstate/lila/', title: 'Lila case study' },
    { id: 'reel', label: 'Showreel', icon: 'video', href: 'projects/motion/xrisnet-showreel/lottie/', title: 'xris.net showreel' },
    { id: 'blog', label: '21cGeek blog', icon: 'notepad', href: '21cgeek/', title: '21cGeek blog' },
    { id: 'mail', label: 'Mail Xris', icon: 'envelope', href: 'mailto:xrisparsell@gmail.com', ext: true },
    { id: 'readme', label: 'Read me', icon: 'doc', title: 'README' },
    { id: 'trash', label: { '95': 'Recycle Bin', warp: 'Shredder', be: 'Trash' }[OS], icon: 'trash', href: 'index2019.html', title: 'xris.net, 2019 edition' }
  ];
  var byId = {};
  APPS.forEach(function (a) { byId[a.id] = a; });

  /* ---------- Icons: 32-unit SVG drawings. Flat fills for the pixel OS, shaded for the others. ---------- */
  var S = 'stroke="#000" stroke-width="1"';
  var ICONS = {
    computer: function (g) {
      return '<rect x="4.5" y="2.5" width="23" height="18" fill="' + g('#f3eedc', '#b9b196') + '" ' + S + '/>' +
        '<rect x="7.5" y="5.5" width="17" height="12" fill="' + g('#1b2030', '#0b0d12') + '" ' + S + '/>' +
        '<rect x="9" y="7" width="8" height="2" fill="#00d2ff"/><rect x="9" y="10" width="11" height="1" fill="#f2f2ee"/>' +
        '<rect x="9" y="12" width="9" height="1" fill="#a7aab3"/><rect x="9" y="14" width="4" height="2" fill="#ff2e88"/>' +
        '<rect x="22" y="18" width="2" height="1" fill="#2fbf4a"/>' +
        '<rect x="12.5" y="20.5" width="7" height="2" fill="' + g('#d6cfb5', '#9c9479') + '" ' + S + '/>' +
        '<path d="M3.5 23.5h25l1 5h-27z" fill="' + g('#f3eedc', '#b9b196') + '" ' + S + '/>' +
        '<path d="M6 25.5h20M5 27.5h22" stroke="#8a836b"/>';
    },
    badge: function (g) {
      return '<rect x="12.5" y="2.5" width="7" height="5" fill="' + g('#e6e6e6', '#9a9a9a') + '" ' + S + '/>' +
        '<rect x="3.5" y="6.5" width="25" height="20" fill="' + g('#ffffff', '#d4d4d4') + '" ' + S + '/>' +
        '<rect x="4" y="7" width="24" height="4" fill="' + g('#2fd8ff', '#008fb3') + '"/>' +
        '<rect x="14" y="8" width="4" height="1" fill="#13161d"/>' +
        '<rect x="6.5" y="13.5" width="8" height="10" fill="' + g('#dfe9f2', '#9fb3c6') + '" ' + S + '/>' +
        '<circle cx="10.5" cy="17" r="2.2" fill="#7a4f2c"/>' +
        '<path d="M7 23.5c.5-2.6 2-3.5 3.5-3.5s3 .9 3.5 3.5z" fill="#13161d"/>' +
        '<rect x="17" y="14" width="9" height="2" fill="#13161d"/><rect x="17" y="18" width="7" height="1" fill="#777"/>' +
        '<rect x="17" y="20" width="8" height="1" fill="#777"/><rect x="17" y="22" width="5" height="1" fill="#ff2e88"/>';
    },
    folder: function (g) {
      return '<path d="M2.5 6.5h10l2 2h15v19h-27z" fill="' + g('#f7d774', '#c99a1e') + '" ' + S + '/>' +
        '<rect x="5.5" y="9.5" width="20" height="8" fill="#fff" ' + S + '/>' +
        '<path d="M7 12h12M7 14.5h15" stroke="#9a9a9a"/>' +
        '<path d="M2.5 13.5h27l-1.5 14h-25.5z" fill="' + g('#ffe79a', '#d9a72a') + '" ' + S + '/>' +
        '<path d="M4 15h24" stroke="#fff6cf"/>';
    },
    tv: function (g) {
      var bars = ['#f2f2f2', '#f5e800', '#00d2ff', '#22c55e', '#ff2e88', '#e11d1d', '#1d3fe1', '#13161d'];
      var out = '<path d="M12.5 6.5 8.5 1.5M19.5 6.5l4-5" stroke="#444"/>' +
        '<rect x="2.5" y="6.5" width="27" height="20" fill="' + g('#a46b35', '#5e3714') + '" ' + S + '/>' +
        '<rect x="5.5" y="9.5" width="17" height="14" fill="#111" ' + S + '/>';
      bars.forEach(function (c, i) { out += '<rect x="' + (6 + i * 2) + '" y="10" width="2" height="10" fill="' + c + '"/>'; });
      return out + '<rect x="6" y="20" width="16" height="3" fill="#13161d"/><rect x="14" y="21" width="4" height="1" fill="#f2f2f2"/>' +
        '<circle cx="26" cy="12.5" r="1.6" fill="' + g('#f0f0f0', '#9a9a9a') + '" ' + S + '/>' +
        '<circle cx="26" cy="17.5" r="1.6" fill="' + g('#f0f0f0', '#9a9a9a') + '" ' + S + '/>' +
        '<path d="M24.5 21.5h3M24.5 23.5h3" stroke="#2b1a0a"/>' +
        '<rect x="5.5" y="26.5" width="4" height="2" fill="#2b1a0a"/><rect x="22.5" y="26.5" width="4" height="2" fill="#2b1a0a"/>';
    },
    binder: function (g) {
      return '<rect x="10.5" y="5.5" width="18" height="24" fill="#fff" ' + S + '/>' +
        '<rect x="8.5" y="3.5" width="18" height="25" fill="' + g('#ff5aa2', '#a80e52') + '" ' + S + '/>' +
        '<rect x="5.5" y="3.5" width="4" height="25" fill="' + g('#c0115f', '#6e0835') + '" ' + S + '/>' +
        '<rect x="12.5" y="8.5" width="11" height="7" fill="#f2f2ee" ' + S + '/>' +
        '<rect x="14" y="10" width="8" height="2" fill="#13161d"/><rect x="14" y="13" width="5" height="1" fill="#777"/>' +
        '<path d="M12 21.5h12M12 23.5h9" stroke="#ffd0e4"/>';
    },
    server: function (g) {
      return '<path d="M9.5 4.5l4-3h14l-4 3z" fill="' + g('#f4f4f4', '#cfcfcf') + '" ' + S + '/>' +
        '<path d="M23.5 4.5l4-3v24l-4 3z" fill="' + g('#9b9b9b', '#5f5f5f') + '" ' + S + '/>' +
        '<rect x="9.5" y="4.5" width="14" height="24" fill="' + g('#e8e8e8', '#a9a9a9') + '" ' + S + '/>' +
        '<rect x="11.5" y="7.5" width="10" height="3" fill="' + g('#cfcfcf', '#8d8d8d') + '" ' + S + '/>' +
        '<rect x="11.5" y="12.5" width="10" height="3" fill="' + g('#cfcfcf', '#8d8d8d') + '" ' + S + '/>' +
        '<rect x="12" y="18" width="9" height="1" fill="#ff9900"/>' +
        '<path d="M12 20.5h9M12 22.5h9" stroke="#666"/>' +
        '<rect x="19" y="25" width="2" height="1" fill="#22c55e"/>';
    },
    phone: function (g) {
      return '<rect x="9.5" y="2.5" width="14" height="27" rx="' + (PIXEL ? 1 : 3) + '" fill="' + g('#454b59', '#0b0d12') + '" ' + S + '/>' +
        '<rect x="11.5" y="5.5" width="10" height="19" fill="' + g('#e6f9ff', '#8fdcf2') + '" ' + S + '/>' +
        '<rect x="13" y="7" width="7" height="2" fill="#13161d"/>' +
        '<rect x="13" y="10" width="3" height="3" fill="#ff2e88"/><rect x="17" y="10" width="3" height="3" fill="#00a8d6"/>' +
        '<rect x="13" y="14" width="3" height="3" fill="#22c55e"/><rect x="17" y="14" width="3" height="3" fill="#f5b800"/>' +
        '<rect x="13" y="19" width="7" height="1" fill="#555"/><rect x="13" y="21" width="5" height="1" fill="#555"/>' +
        '<rect x="14.5" y="26" width="4" height="1.5" fill="#888"/>';
    },
    notepad: function (g) {
      return '<rect x="4.5" y="5.5" width="18" height="24" fill="' + g('#fffbd0', '#eadb72') + '" ' + S + '/>' +
        '<path d="M8.5 6v23" stroke="#e5484d"/>' +
        '<path d="M5 11.5h17M5 14.5h17M5 17.5h17M5 20.5h17M5 23.5h17M5 26.5h17" stroke="#7fa3e0"/>' +
        '<rect x="4.5" y="3.5" width="18" height="3" fill="' + g('#6b6b6b', '#2e2e2e') + '" ' + S + '/>' +
        '<path d="M26 6.5l3 3-11 11-3.5 1 1-3.5z" fill="' + g('#ffd24d', '#e09a00') + '" ' + S + '/>' +
        '<path d="M26 6.5l1.5-1.5 3 3-1.5 1.5z" fill="#ff8fb8" ' + S + '/>' +
        '<path d="M15.5 18l3 3-4 1z" fill="#f0c9a0"/>';
    },
    video: function (g) {
      return '<rect x="2.5" y="7.5" width="27" height="18" fill="' + g('#454b59', '#0b0d12') + '" ' + S + '/>' +
        '<rect x="5.5" y="9.5" width="21" height="6" fill="' + g('#ffffff', '#d8d8d8') + '" ' + S + '/>' +
        '<rect x="6" y="11" width="10" height="1" fill="#13161d"/><rect x="6" y="13" width="6" height="1" fill="#777"/>' +
        '<rect x="20" y="10" width="6" height="5" fill="#00d2ff"/>' +
        '<rect x="8.5" y="17.5" width="15" height="6" fill="#5a5f6a" ' + S + '/>' +
        '<path d="M12 22.5h8" stroke="#2b2b2b"/>' +
        '<circle cx="12" cy="20.5" r="2.2" fill="#1a1a1a" stroke="#999"/><circle cx="12" cy="20.5" r=".8" fill="#ddd"/>' +
        '<circle cx="20" cy="20.5" r="2.2" fill="#1a1a1a" stroke="#999"/><circle cx="20" cy="20.5" r=".8" fill="#ddd"/>' +
        '<circle cx="25.5" cy="25" r="5" fill="' + g('#ff5aa2', '#b0105a') + '" ' + S + '/>' +
        '<path d="M24 22.5v5l4-2.5z" fill="#fff"/>';
    },
    envelope: function (g) {
      return '<rect x="2.5" y="7.5" width="27" height="18" fill="' + g('#ffffff', '#cfcfcf') + '" ' + S + '/>' +
        '<path d="M2.5 25.5l11-9M29.5 25.5l-11-9" stroke="#8a8a8a" fill="none"/>' +
        '<path d="M2.5 7.5 16 18.5 29.5 7.5z" fill="' + g('#f7f7f7', '#d4d4d4') + '" ' + S + '/>' +
        '<circle cx="16" cy="17.5" r="2.5" fill="' + g('#ff5aa2', '#b0105a') + '" ' + S + '/>';
    },
    trash: function (g) {
      return '<path d="M8.5 9.5h15l-1.5 19h-12z" fill="' + g('#e3e6ea', '#7d848f') + '" ' + S + '/>' +
        '<path d="M12.5 12v14M16 12v14M19.5 12v14" stroke="#6b717b"/>' +
        '<rect x="6.5" y="6.5" width="19" height="3" fill="' + g('#f0f2f4', '#9aa1ab') + '" ' + S + '/>' +
        '<rect x="13.5" y="4.5" width="5" height="2" fill="#9aa1ab" ' + S + '/>';
    },
    doc: function (g) {
      return '<path d="M6.5 2.5h14l6 6v21h-20z" fill="' + g('#ffffff', '#dcdcdc') + '" ' + S + '/>' +
        '<path d="M20.5 2.5v6h6z" fill="#c8c8c8" ' + S + '/>' +
        '<rect x="9" y="11" width="10" height="2" fill="#13161d"/>' +
        '<path d="M9 15.5h14M9 18.5h14M9 21.5h11M9 24.5h13" stroke="#8a8a8a"/>';
    },
    windows: function (g) {
      return '<rect x="2.5" y="4.5" width="19" height="15" fill="' + g('#ffffff', '#cfcfcf') + '" ' + S + '/>' +
        '<rect x="3" y="5" width="18" height="3" fill="#7a7a7a"/>' +
        '<rect x="10.5" y="12.5" width="19" height="15" fill="' + g('#ffffff', '#cfcfcf') + '" ' + S + '/>' +
        '<rect x="11" y="13" width="18" height="3" fill="' + g('#2fd8ff', '#008fb3') + '"/>' +
        '<path d="M13 19.5h13M13 22.5h10" stroke="#8a8a8a"/>';
    },
    power: function (g) {
      return '<circle cx="16" cy="17" r="11.5" fill="' + g('#f0f0f0', '#a0a0a0') + '" ' + S + '/>' +
        '<path d="M11.5 11.5a7 7 0 1 0 9 0" fill="none" stroke="#c0112e" stroke-width="2.5"/>' +
        '<path d="M16 8v8" stroke="#c0112e" stroke-width="2.5"/>';
    }
  };

  function svgFor(name) {
    var defs = '', n = 0;
    function g(a, b) {
      if (PIXEL) return a;
      var id = 'g' + (n++);
      defs += '<linearGradient id="' + id + '" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="' + a +
        '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
      return 'url(#' + id + ')';
    }
    var shapes = ICONS[name](g);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" shape-rendering="' +
      (PIXEL ? 'crispEdges' : 'geometricPrecision') + '"><defs>' + defs + '</defs>' + shapes + '</svg>';
  }
  function dataUrl(svg) { return 'data:image/svg+xml,' + encodeURIComponent(svg); }

  var iconCache = {};
  /* The pixel OS draws each icon into a real 32x32 (or 16x16) bitmap so it scales up with hard pixels. */
  function raster(name, size) {
    return new Promise(function (resolve) {
      var src = dataUrl(svgFor(name));
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = c.height = size;
        var ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, size, size);
        try { resolve(c.toDataURL('image/png')); } catch (e) { resolve(src); }
      };
      img.onerror = function () { resolve(src); };
      img.src = src;
    });
  }
  function prepareIcons() {
    var names = Object.keys(ICONS);
    if (!PIXEL) {
      names.forEach(function (nm) { iconCache[nm + '@16'] = iconCache[nm + '@32'] = dataUrl(svgFor(nm)); });
      return Promise.resolve();
    }
    var jobs = [];
    names.forEach(function (nm) {
      [16, 32].forEach(function (sz) {
        jobs.push(raster(nm, sz).then(function (u) { iconCache[nm + '@' + sz] = u; }));
      });
    });
    return Promise.all(jobs);
  }
  function icon(name, size) { return iconCache[name + '@' + (size <= 16 ? 16 : 32)]; }

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function pageUrl(app) { return ROOT + app.href; }

  var README =
    '<div class="note" tabindex="0">' +
    '<p><b>XRIS.NET</b></p>' +
    '<p>Xris Parsell leads UI/UX and workflow design at Pfizer’s Commercial Applied AI Accelerator. ' +
    'Earlier work for NBCUniversal, AWS and Cogstate is in the Portfolio folder.</p>' +
    '<p>Open any icon on the desktop to see that part of the site in a window. Drag a window by its title bar, ' +
    'or use the menu bar to open the page in its own tab.</p>' +
    '<p>Other desktops: <a href="../95/">Xris 95</a>, <a href="../warp/">XR/2</a> and <a href="../be/">XeOS</a>. ' +
    'Back to the current site: <a href="' + ROOT + '">xris.net</a>.</p>' +
    '</div>';

  /* ---------- Window manager ---------- */
  var layer = document.querySelector('[data-windows]');
  var wins = [];
  var z = 20;
  var cascade = 0;

  function find(id) {
    for (var i = 0; i < wins.length; i++) if (wins[i].id === id) return wins[i];
    return null;
  }

  function openApp(app) {
    if (!app) return;
    closePops();
    if (app.ext) { window.location.href = app.href; return; }
    var w = find(app.id);
    if (w) { w.el.classList.remove('min'); focusWin(w); return; }

    var internal = app.id === 'readme';
    var url = internal ? '' : pageUrl(app);
    var t = esc(app.title || app.label);
    var el = document.createElement('section');
    el.className = 'win';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', app.title || app.label);
    el.innerHTML =
      '<header class="tb">' +
        '<span class="tb-sys" aria-hidden="true"><img alt="" src="' + icon(app.icon, 16) + '"></span>' +
        '<span class="tb-t">' + t + '</span>' +
        '<button type="button" class="tb-b tb-min" data-act="min" aria-label="Minimize ' + t + '"></button>' +
        '<button type="button" class="tb-b tb-max" data-act="max" aria-label="Maximize ' + t + '"></button>' +
        '<button type="button" class="tb-b tb-close" data-act="close" aria-label="Close ' + t + '"></button>' +
      '</header>' +
      '<div class="wf">' +
        (internal ? '' :
          '<nav class="mb" aria-label="' + t + ' menu">' +
            '<a href="' + url + '" target="_blank" rel="noopener">Open in new tab</a>' +
            '<a href="' + url + '">Go to page</a>' +
          '</nav>') +
        '<div class="wb">' + (internal ? README : '<iframe src="' + url + '" title="' + t + '"></iframe>') + '</div>' +
        '<footer class="sb"><span class="sb-t">' + (internal ? 'README' : esc('xris.net/' + app.href)) + '</span>' +
          '<span class="wg" aria-hidden="true"></span></footer>' +
      '</div>';

    var vw = window.innerWidth, vh = window.innerHeight;
    var W, H, x, y;
    if (internal) {
      W = Math.min(460, vw - 40); H = Math.min(360, vh - 120);
      x = Math.max(20, Math.round(vw / 2 - W / 2)); y = Math.max(20, Math.round(vh * 0.16));
    } else {
      W = Math.min(900, vw - 220); H = Math.min(600, vh - 150);
      x = Math.min(240, Math.max(20, vw - W - 40)) + (cascade % 6) * 32; y = 36 + (cascade % 6) * 28;
      cascade++;
    }
    el.style.left = x + 'px'; el.style.top = y + 'px';
    el.style.width = Math.max(300, W) + 'px'; el.style.height = Math.max(220, H) + 'px';
    layer.appendChild(el);

    w = { id: app.id, app: app, el: el };
    wins.push(w);
    wireWin(w);
    focusWin(w);
  }

  function topVisible() {
    var best = null;
    wins.forEach(function (w) {
      if (w.el.classList.contains('min')) return;
      if (!best || +w.el.style.zIndex > +best.el.style.zIndex) best = w;
    });
    return best;
  }

  function focusWin(w) {
    wins.forEach(function (o) { o.el.classList.toggle('active', o === w); });
    if (w) w.el.style.zIndex = ++z;
    renderTasks();
  }

  function act(w, what) {
    if (what === 'min') {
      w.el.classList.add('min');
      w.el.classList.remove('active');
      focusWin(topVisible());
    } else if (what === 'max') {
      var on = w.el.classList.toggle('max');
      w.el.querySelector('.tb-max').setAttribute('aria-label', (on ? 'Restore ' : 'Maximize ') + (w.app.title || w.app.label));
      focusWin(w);
    } else if (what === 'close') {
      w.el.remove();
      wins.splice(wins.indexOf(w), 1);
      focusWin(topVisible());
    }
  }

  function wireWin(w) {
    var el = w.el;
    var tb = el.querySelector('.tb');
    el.addEventListener('pointerdown', function () { if (!el.classList.contains('active')) focusWin(w); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (b) act(w, b.getAttribute('data-act'));
    });
    tb.addEventListener('dblclick', function (e) { if (!e.target.closest('button')) act(w, 'max'); });

    drag(tb, el, function (dx, dy, s) {
      if (el.classList.contains('max') || small.matches) return false;
      var vw = window.innerWidth, vh = window.innerHeight;
      var nx = Math.min(vw - 80, Math.max(80 - el.offsetWidth, s.left + dx));
      var ny = Math.min(vh - 40, Math.max(0, s.top + dy));
      el.style.left = nx + 'px'; el.style.top = ny + 'px';
    });
    drag(el.querySelector('.wg'), el, function (dx, dy, s) {
      if (el.classList.contains('max') || small.matches) return false;
      el.style.width = Math.max(300, s.width + dx) + 'px';
      el.style.height = Math.max(220, s.height + dy) + 'px';
    });
  }

  function drag(handle, el, move) {
    handle.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button')) return;
      var sx = e.clientX, sy = e.clientY;
      var s = { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
      var started = false;
      handle.setPointerCapture(e.pointerId);
      function onMove(ev) {
        if (!started) { started = true; body.classList.add('dragging'); }
        move(ev.clientX - sx, ev.clientY - sy, s);
      }
      function onUp() {
        body.classList.remove('dragging');
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onUp);
        handle.removeEventListener('pointercancel', onUp);
      }
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onUp);
      handle.addEventListener('pointercancel', onUp);
    });
  }

  /* Clicking inside a page in a window moves focus into its iframe: bring that window forward. */
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (a && a.tagName === 'IFRAME') {
        for (var i = 0; i < wins.length; i++) if (wins[i].el.contains(a)) { focusWin(wins[i]); break; }
      }
    }, 0);
  });

  /* ---------- Task lists (taskbar, Deskbar, window list) ---------- */
  var taskLists = Array.prototype.slice.call(document.querySelectorAll('[data-tasks]'));
  function renderTasks() {
    taskLists.forEach(function (box) {
      if (!wins.length) {
        var empty = box.getAttribute('data-empty');
        box.innerHTML = empty ? '<p class="task-empty">' + esc(empty) + '</p>' : '';
        return;
      }
      box.innerHTML = wins.map(function (w) {
        var on = w.el.classList.contains('active') && !w.el.classList.contains('min');
        return '<button type="button" class="task" data-task="' + w.id + '" aria-pressed="' + on + '">' +
          '<img alt="" src="' + icon(w.app.icon, 16) + '"><span>' + esc(w.app.title || w.app.label) + '</span></button>';
      }).join('');
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-task]');
    if (!b) return;
    var w = find(b.getAttribute('data-task'));
    if (!w) return;
    if (w.el.classList.contains('active') && !w.el.classList.contains('min')) act(w, 'min');
    else { w.el.classList.remove('min'); focusWin(w); }
  });

  /* ---------- Menus and popups ---------- */
  function closePops(except) {
    document.querySelectorAll('[data-pop]').forEach(function (b) {
      var p = document.getElementById(b.getAttribute('data-pop'));
      if (p && p !== except) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); }
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-pop]');
    if (t) {
      var p = document.getElementById(t.getAttribute('data-pop'));
      var open = p.hidden;
      closePops(p);
      p.hidden = !open;
      document.querySelectorAll('[data-pop="' + p.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', String(open)); });
      if (open) { var first = p.querySelector('button, a'); if (first) first.focus(); }
      return;
    }
    if (!e.target.closest('.pop')) closePops();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePops(); });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-app]');
    if (b) { e.preventDefault(); openApp(byId[b.getAttribute('data-app')]); }
  });

  function renderAppLists() {
    document.querySelectorAll('[data-applist]').forEach(function (ul) {
      var ids = ul.getAttribute('data-applist').split(',');
      var sz = +(ul.getAttribute('data-size') || 16);
      ul.innerHTML = ids.map(function (id) {
        var a = byId[id.trim()];
        return '<li><button type="button" data-app="' + a.id + '"><img alt="" width="' + sz + '" height="' + sz +
          '" src="' + icon(a.icon, sz) + '"><span>' + esc(a.label) + '</span></button></li>';
      }).join('');
    });
    document.querySelectorAll('img[data-icon]').forEach(function (img) {
      img.src = icon(img.getAttribute('data-icon'), +(img.getAttribute('data-size') || 16));
    });
  }

  /* ---------- Desktop icons: click selects, double-click / Enter / tap opens ---------- */
  function renderDesktop() {
    var ul = document.querySelector('[data-desktop]');
    var order = ['home', 'about', 'portfolio', 'nbc', 'px', 'aws', 'lila', 'reel', 'blog', 'mail', 'readme', 'trash'];
    ul.innerHTML = order.map(function (id) {
      var a = byId[id];
      return '<li><button type="button" class="icon" data-id="' + id + '">' +
        '<img alt="" width="' + ICON_SIZE + '" height="' + ICON_SIZE + '" src="' + icon(a.icon, 32) + '">' +
        '<span class="lbl">' + esc(a.label) + '</span></button></li>';
    }).join('');

    var lastPointer = 'mouse';
    ul.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; });
    function select(b) {
      ul.querySelectorAll('.icon').forEach(function (i) { i.classList.toggle('sel', i === b); });
    }
    ul.addEventListener('click', function (e) {
      var b = e.target.closest('.icon');
      select(b);
      if (b && lastPointer !== 'mouse') openApp(byId[b.getAttribute('data-id')]);
    });
    ul.addEventListener('dblclick', function (e) {
      var b = e.target.closest('.icon');
      if (b) openApp(byId[b.getAttribute('data-id')]);
    });
    ul.addEventListener('keydown', function (e) {
      var b = e.target.closest('.icon');
      if (b && e.key === 'Enter') { e.preventDefault(); select(b); openApp(byId[b.getAttribute('data-id')]); }
    });
    ul.addEventListener('focusin', function (e) { var b = e.target.closest('.icon'); if (b) select(b); });
    document.querySelector('.desk').addEventListener('pointerdown', function (e) {
      if (!e.target.closest('.icon') && !e.target.closest('.win')) select(null);
    });
  }

  /* ---------- Clock ---------- */
  function tick() {
    var d = new Date();
    var h = d.getHours(), m = ('0' + d.getMinutes()).slice(-2);
    var txt = (h % 12 || 12) + ':' + m + ' ' + (h < 12 ? 'AM' : 'PM');
    document.querySelectorAll('[data-clock]').forEach(function (c) { c.textContent = txt; c.setAttribute('datetime', d.toISOString()); });
  }

  prepareIcons().then(function () {
    renderDesktop();
    renderAppLists();
    renderTasks();
    tick();
    setInterval(tick, 15000);
    body.classList.add('ready');
    if (!small.matches) openApp(byId.readme);
  });
})();
