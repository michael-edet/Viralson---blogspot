/* Shared script: nav-more
   On laptop and wide screens the menu shows only the main links and puts the rest inside a
   modern "More" drop-down. The number of visible links adapts to the screen width.
   On phones / small tablets (868px and below) the normal mobile menu is used. */
(function () {
    var menu = document.getElementById('navMenu');
    if (!menu) return;
    var items = Array.prototype.slice.call(menu.children);
    if (items.length < 4) return;

    var ICONS = { Lifestyle: 'fa-leaf', Community: 'fa-users', About: 'fa-circle-info', Contact: 'fa-envelope',
                  Sports: 'fa-futbol', Technology: 'fa-microchip', Entertainment: 'fa-clapperboard', News: 'fa-newspaper', Home: 'fa-house' };

    var more = document.createElement('li');
    more.className = 'nav-more';
    more.hidden = true;
    more.innerHTML =
        '<button type="button" class="nav-more-btn" aria-haspopup="true" aria-expanded="false" aria-controls="navMoreMenu">' +
        '<span>More</span><i class="fas fa-chevron-down"></i></button>' +
        '<ul class="nav-more-menu" id="navMoreMenu"></ul>';
    menu.appendChild(more);
    var btn = more.querySelector('.nav-more-btn'), drop = more.querySelector('.nav-more-menu');

    function visibleCount() {
        var w = window.innerWidth;
        if (w <= 868) return items.length;      // mobile: everything stays in the hamburger menu
        if (w < 1100) return 3;                 // small laptop
        if (w < 1400) return 5;                 // laptop
        return 6;                               // wide screen
    }
    function close() { more.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    function layout() {
        close();
        var n = visibleCount();
        items.forEach(function (li, i) {
            var a = li.querySelector('a');
            if (i < n) { menu.insertBefore(li, more); li.classList.remove('in-more'); if (a) { var ic = a.querySelector('.nav-more-icon'); if (ic) ic.remove(); } }
        });
        drop.innerHTML = '';
        var hasActive = false;
        if (n >= items.length) { more.hidden = true; return; }
        items.slice(n).forEach(function (li) {
            var a = li.querySelector('a'); if (!a) return;
            if (!a.querySelector('.nav-more-icon')) {
                var i = document.createElement('i'); i.className = 'fas ' + (ICONS[a.textContent.trim()] || 'fa-angle-right') + ' nav-more-icon';
                a.insertBefore(i, a.firstChild);
            }
            li.classList.add('in-more'); drop.appendChild(li);
            if (a.classList.contains('active')) hasActive = true;
        });
        more.hidden = false;
        more.classList.toggle('has-active', hasActive);
    }

    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = !more.classList.contains('is-open');
        more.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) { if (!more.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); } });
    more.addEventListener('focusout', function (e) { if (!more.contains(e.relatedTarget)) close(); });

    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(layout, 120); });
    layout();
})();
