(function () {
  var root = document.querySelector('[data-faq]');
  if (!root) return;
  var items = [].slice.call(root.querySelectorAll('[data-faq-item]'));
  var groups = [].slice.call(root.querySelectorAll('[data-faq-group]'));
  var tabs = [].slice.call(root.querySelectorAll('[data-faq-tab]'));
  var none = root.querySelector('[data-faq-none]');
  var search = root.querySelector('[data-faq-search]');
  var tab = 'all', q = '';
  function apply() {
    var shown = 0;
    items.forEach(function (it) {
      var g = it.closest('[data-faq-group]');
      var inTab = tab === 'all' || (g && g.getAttribute('data-faq-group') === tab);
      var match = !q || (it.getAttribute('data-search') || '').indexOf(q) > -1;
      it.hidden = !(inTab && match);
      if (!it.hidden) { shown++; if (q) it.open = true; }
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('[data-faq-item]:not([hidden])'); });
    if (none) none.hidden = shown > 0;
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault(); tab = t.getAttribute('data-faq-tab');
      tabs.forEach(function (x) { x.classList.toggle('is-on', x === t); });
      apply();
    });
  });
  if (search) search.addEventListener('input', function () {
    var was = !!q; q = search.value.trim().toLowerCase();
    if (!q && was) items.forEach(function (it) { it.open = it.hasAttribute('data-open-default'); });
    apply();
  });
  if (location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.hasAttribute('data-faq-item')) { el.open = true; setTimeout(function () { el.scrollIntoView(); }, 300); }
  }
})();
