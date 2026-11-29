/* Product page: plan summary, gallery, variant select, community photo strip. Vanilla JS; the page works without it. */
(function () {
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function setText(sel, value) { all(sel).forEach(function (el) { el.textContent = value || ''; }); }

  var form = document.querySelector('[data-product-form]');
  if (form) {
    var radios = form.querySelectorAll('input[name="selling_plan"]');
    var apply = function (r) {
      var d = r.dataset;
      setText('[data-sum-due]', d.due);
      setText('[data-sum-then]', d.then);
      setText('[data-sum-name]', d.name);
      setText('[data-sum-kit]', d.kit);
      all('[data-sum-cta]:not([disabled])').forEach(function (b) { b.textContent = d.cta; });
      all('[data-sum-guarantee]').forEach(function (a) { a.textContent = d.guarantee; });
      all('[data-sum-diy]').forEach(function (el) { el.hidden = d.diy !== 'true'; });
    };
    Array.prototype.forEach.call(radios, function (r) {
      r.addEventListener('change', function () { if (r.checked) apply(r); });
    });
    var select = form.querySelector('[data-variant-select]');
    if (select) {
      select.addEventListener('change', function () {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', select.value);
        var checked = form.querySelector('input[name="selling_plan"]:checked');
        if (checked && checked.value) url.searchParams.set('selling_plan', checked.value); else url.searchParams.delete('selling_plan');
        window.location.href = url.toString();
      });
    }
  }

  var thumbs = all('[data-thumb]');
  if (thumbs.length) {
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        var i = t.getAttribute('data-thumb');
        all('[data-slide]').forEach(function (s) { s.hidden = s.getAttribute('data-slide') !== i; });
        thumbs.forEach(function (o) { o.removeAttribute('aria-current'); });
        t.setAttribute('aria-current', 'true');
      });
    });
  }

  var strip = document.querySelector('[data-ugc]');
  var arrows = document.querySelector('[data-ugc-arrows]');
  if (strip && arrows) {
    arrows.hidden = false;
    var go = function (dir) { strip.scrollBy({ left: dir * strip.clientWidth * 0.5, behavior: 'smooth' }); };
    var prev = arrows.querySelector('[data-ugc-prev]');
    var next = arrows.querySelector('[data-ugc-next]');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
  }
})();
