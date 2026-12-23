/* Shared script: theme-alert  (home page only)
   A small information box that points at the theme button each time a visitor lands on the home page.
   It disappears by itself after SECONDS seconds. */
(function () {
    var SECONDS = 7;   // how long the box stays visible (keep it between 5 and 8)

    var btn = document.getElementById('themeToggleBtn');
    var actions = document.querySelector('.header-actions');
    if (!btn || !actions || !window.viralsonTheme) return;
    if (document.body.getAttribute('data-page') !== 'home') return;

    var theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var now = new Date();
    var h = now.getHours();
    var is12 = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hour12;
    var time = new Intl.DateTimeFormat(undefined, { hour: is12 ? 'numeric' : '2-digit', minute: '2-digit' }).format(now); // 6:30 PM  or  18:30 (follows the device)
    var greet = h < 5 ? 'Good night' : (h < 12 ? 'Good morning' : (h < 18 ? 'Good afternoon' : (h < 22 ? 'Good evening' : 'Good night')));
    var why = window.viralsonTheme.isManual() ? 'the theme you picked' : (theme === 'dark' ? 'night theme' : 'day theme');

    var box = document.createElement('div');
    box.className = 'theme-alert';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.innerHTML =
        '<span class="theme-alert-icon"><i class="fas ' + (theme === 'dark' ? 'fa-moon' : 'fa-sun') + '"></i></span>' +
        '<div class="theme-alert-text"><strong>' + (theme === 'dark' ? 'Dark' : 'Light') + ' theme is on</strong>' +
        '<span>' + greet + '! It is ' + time + ' for you, so we set the ' + why + '. Not comfortable? Tap the button above to switch.</span></div>' +
        '<button type="button" class="theme-alert-close" aria-label="Dismiss">&times;</button>';
    actions.appendChild(box);

    // put the little arrow exactly under the theme button
    var a = actions.getBoundingClientRect(), b = btn.getBoundingClientRect();
    box.style.setProperty('--arrow-right', Math.max(14, a.right - b.right + b.width / 2 - 7) + 'px');

    var done = false;
    function hide() {
        if (done) return; done = true;
        box.classList.add('is-leaving');
        setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 400);
    }
    requestAnimationFrame(function () { box.classList.add('is-visible'); });
    var timer = setTimeout(hide, SECONDS * 1000);
    box.querySelector('.theme-alert-close').addEventListener('click', function () { clearTimeout(timer); hide(); });
    btn.addEventListener('click', function () { clearTimeout(timer); hide(); });
})();
