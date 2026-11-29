(function () {
  var items = [].slice.call(document.querySelectorAll('[data-ib]'));
  if (!items.length) return;
  var btns = [].slice.call(document.querySelectorAll('[data-goal]'));
  var list = document.querySelector('[data-ib-list]');
  function scrollTo(el) {
    if (!el || !el.scrollIntoView) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  function setGoal(goal, scroll) {
    var first = null;
    btns.forEach(function (b) {
      var on = b.getAttribute('data-goal') === goal;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
    items.forEach(function (it) {
      var goals = (it.getAttribute('data-goals') || '').split(/[\s,]+/);
      var show = goal === 'all' || goals.indexOf(goal) > -1;
      it.hidden = !show;
      if (show && !first) first = it;
    });
    if (goal !== 'all' && first) {
      items.forEach(function (it) { it.open = false; });
      first.open = true;
    }
    if (scroll) scrollTo(list);
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () { setGoal(b.getAttribute('data-goal'), true); });
  });
  function openById(id, smooth) {
    var el = id && document.getElementById(id);
    if (!el || !el.hasAttribute('data-ib')) return false;
    setGoal('all', false);
    el.open = true;
    if (smooth) scrollTo(el);
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (openById(id, true)) {
      e.preventDefault();
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    }
  });
  if (location.hash) {
    var id = location.hash.slice(1);
    setTimeout(function () { if (openById(id, false)) { var el = document.getElementById(id); if (el) el.scrollIntoView(); } }, 300);
  }
})();
