(function () {
  var body = document.querySelector('[data-legal-body]');
  if (!body) return;
  var heads = [].slice.call(body.querySelectorAll('h2'));
  var wraps = [].slice.call(document.querySelectorAll('[data-toc-wrap]'));
  var used = {};
  function slug(t) { return (t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'; }
  if (heads.length) {
    var links = [];
    var lists = [].slice.call(document.querySelectorAll('[data-toc]'));
    heads.forEach(function (h) {
      if (!h.id) { var base = slug(h.textContent), id = base, n = 2; while (used[id] || document.getElementById(id)) { id = base + '-' + n++; } h.id = id; }
      used[h.id] = true;
    });
    lists.forEach(function (list) {
      heads.forEach(function (h) {
        var a = document.createElement('a'); a.className = 'lg__t'; a.href = '#' + h.id; a.textContent = h.textContent; list.appendChild(a); links.push({ a: a, h: h });
      });
    });
    wraps.forEach(function (w) { w.hidden = false; });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) { l.a.classList.toggle('is-on', l.h === e.target); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }
  var cb = document.querySelector('[data-cookie-prefs]');
  if (cb) {
    cb.hidden = false;
    cb.addEventListener('click', function () {
      var cp = window.Shopify && window.Shopify.customerPrivacy;
      if (cp && typeof cp.showPreferences === 'function') { cp.showPreferences(); }
      else { document.dispatchEvent(new CustomEvent('cntdr:cookie-preferences')); }
    });
  }
})();
