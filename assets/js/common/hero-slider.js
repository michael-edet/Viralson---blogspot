/* Shared script: hero-slider
   Rotating hero images. Slides move horizontally, change every 3 seconds (data-interval),
   and visitors can rotate them by hand with the arrow buttons, the dots, the keyboard arrows
   or by swiping. The Pause / Play button stops or starts the automatic rotation. */
(function () {
    document.querySelectorAll('[data-hero-slider]').forEach(init);

    function init(root) {
        var track = root.querySelector('.hero-slider-track');
        var slides = Array.prototype.slice.call(track.children);
        var n = slides.length;
        if (n < 2) return;
        var interval = parseInt(root.getAttribute('data-interval'), 10) || 3000;   // 3000 = 3 seconds

        var clone = slides[0].cloneNode(true);                  // copy of slide 1 at the end = seamless loop
        clone.setAttribute('aria-hidden', 'true');
        clone.removeAttribute('data-first');
        Array.prototype.forEach.call(clone.querySelectorAll('a'), function (a) { a.tabIndex = -1; });
        if (clone.tagName === 'A') clone.tabIndex = -1;
        track.appendChild(clone);

        var dots = root.querySelectorAll('.hero-dot');
        var counter = root.querySelector('.hero-counter');
        var playBtn = root.querySelector('.hero-play');
        var idx = 0, timer = null, playing = true, busy = false, hovering = false;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) playing = false;

        function setX(i, animate) {
            track.style.transition = animate ? 'transform 0.65s cubic-bezier(0.22, 0.61, 0.36, 1)' : 'none';
            track.style.transform = 'translateX(-' + (i * 100) + '%)';
        }
        function mark(i) {
            var r = i % n;
            slides.forEach(function (s, k) { s.classList.toggle('is-current', k === r); });
            Array.prototype.forEach.call(dots, function (d, k) {
                d.classList.toggle('is-active', k === r); d.setAttribute('aria-current', k === r ? 'true' : 'false');
            });
            if (counter) counter.textContent = (r + 1) + ' / ' + n;
        }
        function go(i) { busy = true; idx = i; setX(idx, true); mark(idx); setTimeout(function () { busy = false; }, 800); }
        function next() { if (busy) return; go(idx + 1); }
        function prev() {
            if (busy) return;
            if (idx === 0) { setX(n, false); void track.offsetWidth; idx = n; }
            go(idx - 1);
        }
        function jump(i) { if (busy) return; go(i); }
        track.addEventListener('transitionend', function (e) {
            if (e.target !== track) return;
            if (idx >= n) { idx = 0; setX(0, false); }
            busy = false;
        });

        function stop() { clearInterval(timer); timer = null; }
        function start() { stop(); if (playing && !hovering && !document.hidden) timer = setInterval(next, interval); }
        function paintPlay() {
            if (!playBtn) return;
            playBtn.innerHTML = '<i class="fas ' + (playing ? 'fa-pause' : 'fa-play') + '"></i>';
            playBtn.setAttribute('aria-label', playing ? 'Pause automatic rotation' : 'Start automatic rotation');
            playBtn.setAttribute('title', playing ? 'Pause' : 'Play');
        }
        function manual(fn) { return function (e) { if (e) e.preventDefault(); fn(); start(); }; }   // a manual click restarts the 3-second wait

        var bPrev = root.querySelector('.hero-nav.prev'), bNext = root.querySelector('.hero-nav.next');
        if (bPrev) bPrev.addEventListener('click', manual(prev));
        if (bNext) bNext.addEventListener('click', manual(next));
        Array.prototype.forEach.call(dots, function (d, k) { d.addEventListener('click', manual(function () { jump(k); })); });
        if (playBtn) playBtn.addEventListener('click', function () { playing = !playing; paintPlay(); start(); });

        root.addEventListener('mouseenter', function () { hovering = true; stop(); });
        root.addEventListener('mouseleave', function () { hovering = false; start(); });
        root.addEventListener('focusin', function () { hovering = true; stop(); });
        root.addEventListener('focusout', function () { hovering = false; start(); });
        document.addEventListener('visibilitychange', start);
        root.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { prev(); start(); } else if (e.key === 'ArrowRight') { next(); start(); }
        });

        // swipe on touch screens
        var x0 = null, moved = false;
        var frame = root.querySelector('.hero-slider-frame');
        frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
        frame.addEventListener('touchmove', function (e) { if (x0 !== null && Math.abs(e.touches[0].clientX - x0) > 10) moved = true; }, { passive: true });
        frame.addEventListener('touchend', function (e) {
            if (x0 === null) return;
            var dx = e.changedTouches[0].clientX - x0; x0 = null;
            if (Math.abs(dx) > 40) { if (dx < 0) next(); else prev(); start(); }
        });
        frame.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);

        mark(0); paintPlay(); setX(0, false); start();
    }
})();
