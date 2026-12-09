(function () {
  var API_URL =
    './21cgeek/index.php/wp-json/wp/v2/posts?per_page=4&orderby=date&order=desc&_fields=id,date,link,title,excerpt';
  var EXCERPT_MAX = 140;

  function stripHtml(html) {
    var el = document.createElement('div');
    el.innerHTML = html || '';
    return (el.textContent || el.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function truncate(text, max) {
    if (!text || text.length <= max) return text || '';
    var cut = text.slice(0, max);
    var lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > max * 0.6) cut = cut.slice(0, lastSpace);
    return cut.replace(/[.,;:!?–—-]+$/, '') + '…';
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function renderCard(post) {
    var title = stripHtml(post.title && post.title.rendered);
    var excerpt = truncate(stripHtml(post.excerpt && post.excerpt.rendered), EXCERPT_MAX);
    var link = post.link || './21cgeek/';
    var dateLabel = formatDate(post.date);

    var figure = document.createElement('figure');
    figure.className = 'thumb';

    var wrap = document.createElement('div');
    wrap.style.cssText = 'padding:20px; text-align:center;';

    var h3 = document.createElement('h3');
    h3.style.cssText = 'margin:0 0 10px; font-size:18px;';

    var a = document.createElement('a');
    a.href = link;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = title || 'Untitled';
    h3.appendChild(a);

    if (dateLabel) {
      var time = document.createElement('time');
      time.dateTime = post.date;
      time.style.cssText = 'display:block; margin:-4px 0 10px; color:#7a8796; font-size:12px;';
      time.textContent = dateLabel;
      wrap.appendChild(h3);
      wrap.appendChild(time);
    } else {
      wrap.appendChild(h3);
    }

    var p = document.createElement('p');
    p.style.cssText = 'color:#aab6c5; font-size:14px;';
    p.textContent = excerpt || '';
    wrap.appendChild(p);

    figure.appendChild(wrap);
    return figure;
  }

  function showFallback(container) {
    container.innerHTML = '';
    var figure = document.createElement('figure');
    figure.className = 'thumb';
    figure.innerHTML =
      '<div style="padding:20px; text-align:center;">' +
      '<h3 style="margin:0 0 10px; font-size:18px;"><a href="./21cgeek/" target="_blank" rel="noopener noreferrer">Visit the blog</a></h3>' +
      '<p style="color:#aab6c5; font-size:14px;">Unable to load recent posts.</p>' +
      '</div>';
    container.appendChild(figure);
    container.setAttribute('aria-busy', 'false');
  }

  function loadRecentPosts() {
    var container = document.getElementById('recent-blog-posts');
    if (!container) return;

    fetch(API_URL)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (posts) {
        if (!Array.isArray(posts) || !posts.length) {
          showFallback(container);
          return;
        }
        container.innerHTML = '';
        posts.slice(0, 4).forEach(function (post) {
          container.appendChild(renderCard(post));
        });
        container.setAttribute('aria-busy', 'false');
      })
      .catch(function () {
        showFallback(container);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadRecentPosts);
  } else {
    loadRecentPosts();
  }
})();
