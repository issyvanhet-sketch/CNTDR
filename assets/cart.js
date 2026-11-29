/* Cart page enhancement: update quantity / remove without a full reload and keep the header counter in sync.
   Without JS the cart form (updates[]) and the remove links still work. */
(function () {
  var root = document.querySelector('[data-cart-root]');
  if (!root) return;
  document.documentElement.classList.remove('no-js');
  document.documentElement.classList.add('js');

  var msgs = { updated: root.getAttribute('data-msg-updated') || '', error: root.getAttribute('data-msg-error') || '' };
  var busy = false;

  function setCount(n) {
    var els = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      els[i].hidden = !(n > 0);
    }
  }

  function status(text) {
    var el = root.querySelector('[data-cart-status]');
    if (el) el.textContent = text || '';
  }

  function refresh(count) {
    var url = window.location.pathname + '?section_id=' + encodeURIComponent(root.getAttribute('data-section-id'));
    return fetch(url, { headers: { Accept: 'text/html' } })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var fresh = doc.querySelector('[data-cart-root]');
        if (fresh) root.innerHTML = fresh.innerHTML;
        setCount(count);
        status(msgs.updated);
      });
  }

  function change(line, quantity) {
    if (busy) return;
    busy = true;
    root.setAttribute('aria-busy', 'true');
    fetch(root.getAttribute('data-change-url') + '.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ line: Number(line), quantity: Number(quantity) })
    })
      .then(function (r) { if (!r.ok) throw new Error('change failed'); return r.json(); })
      .then(function (cart) { return refresh(cart.item_count); })
      .catch(function () { window.location.reload(); })
      .then(function () { busy = false; root.removeAttribute('aria-busy'); });
  }

  function lineOf(el) {
    var row = el.closest('[data-line]');
    return row ? row.getAttribute('data-line') : null;
  }

  root.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    var minus = t.closest('[data-qty-minus]');
    var plus = t.closest('[data-qty-plus]');
    var remove = t.closest('[data-remove]');
    var max = Number(root.getAttribute('data-max')) || 10;
    if (minus || plus) {
      var input = (minus || plus).parentNode.querySelector('[data-qty]');
      if (!input) return;
      var q = Math.max(0, Math.min(max, Number(input.value || 0) + (plus ? 1 : -1)));
      input.value = q;
      change(lineOf(input), q);
    } else if (remove) {
      e.preventDefault();
      change(lineOf(remove), 0);
    }
  });

  root.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.matches && t.matches('[data-qty]')) {
      var max = Number(root.getAttribute('data-max')) || 10;
      var q = Math.max(0, Math.min(max, Number(t.value || 0)));
      t.value = q;
      change(lineOf(t), q);
    }
  });
})();
