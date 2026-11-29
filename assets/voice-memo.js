(function () {
  var BARS = 48;
  function fmt(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function parse(d) { var m = /^(\d+):(\d{1,2})$/.exec(d || ''); return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : 0; }
  [].slice.call(document.querySelectorAll('[data-vm]')).forEach(function (root) {
    var wave = root.querySelector('[data-vm-wave]'), btn = root.querySelector('[data-vm-play]'), time = root.querySelector('[data-vm-time]');
    var src = root.getAttribute('data-src'), preview = root.hasAttribute('data-preview');
    var fallback = parse(root.getAttribute('data-duration')), audio = null, dur = fallback, drag = false, pending = null, bars = [];
    for (var i = 0; i < BARS; i++) {
      var v = Math.abs(Math.sin(i * 0.9) * 0.55 + Math.sin(i * 0.37 + 1) * 0.45);
      var b = document.createElement('span'); b.className = 'vm__b'; b.style.height = (20 + Math.min(7, Math.floor(v * 8)) * 11) + '%';
      wave.appendChild(b); bars.push(b);
    }
    function paint(frac) {
      var played = Math.min(BARS - 1, Math.floor(frac * BARS));
      bars.forEach(function (b, i) { b.classList.toggle('on', i < played || (frac > 0 && i === played)); });
      wave.setAttribute('aria-valuenow', Math.round(frac * 100));
    }
    function label(playing) { btn.setAttribute('aria-label', root.getAttribute(playing ? 'data-pause' : 'data-play') || ''); root.classList.toggle('is-playing', playing); }
    paint(preview ? 0.2 : 0);
    if (preview) return;
    function ensure() {
      if (audio || !src) return audio;
      audio = new Audio(); audio.preload = 'metadata'; audio.src = src;
      audio.addEventListener('loadedmetadata', function () {
        if (isFinite(audio.duration) && audio.duration > 0) { dur = audio.duration; if (pending != null) { audio.currentTime = pending * dur; pending = null; } if (!time.textContent) time.textContent = fmt(dur); }
      });
      audio.addEventListener('timeupdate', function () { if (drag || !dur) return; paint(audio.currentTime / dur); time.textContent = fmt(dur - audio.currentTime); });
      audio.addEventListener('ended', function () { audio.currentTime = 0; paint(0); label(false); time.textContent = fmt(dur); });
      audio.addEventListener('pause', function () { label(false); });
      audio.addEventListener('play', function () { label(true); });
      return audio;
    }
    function seek(f) {
      f = Math.max(0, Math.min(1, f)); var a = ensure(); if (!a) return;
      if (isFinite(a.duration) && a.duration > 0) { a.currentTime = f * a.duration; } else { pending = f; }
      paint(f);
    }
    btn.addEventListener('click', function () {
      var a = ensure(); if (!a) return;
      if (a.paused) { var r = a.play(); if (r && r.catch) r.catch(function () { label(false); }); } else { a.pause(); }
    });
    function ev(e) { var r = wave.getBoundingClientRect(); if (r.width > 0) seek((e.clientX - r.left) / r.width); }
    wave.addEventListener('pointerdown', function (e) { drag = true; try { wave.setPointerCapture(e.pointerId); } catch (x) {} ev(e); });
    wave.addEventListener('pointermove', function (e) { if (drag) ev(e); });
    wave.addEventListener('pointerup', function () { drag = false; });
    wave.addEventListener('pointercancel', function () { drag = false; });
    wave.addEventListener('keydown', function (e) {
      var d = dur || 1, cur = audio && dur ? audio.currentTime / dur : 0;
      if (e.key === 'ArrowRight') { e.preventDefault(); seek(cur + 5 / d); } else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(cur - 5 / d); }
    });
  });
})();
