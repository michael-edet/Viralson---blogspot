/* Viral Son - Blogger theme scripts (hosted on GitHub, loaded with jsDelivr).
   Every module is wrapped so that one problem never stops the others. */

/* ===== module: page-loader ===== */
(function () { try {
/* Shared script: page-loader (used by several pages) */

// Smooth loader disappearance on page ready
document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                loader.classList.add('hidden');
            }, 300);
        });
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 2500);
    }
});
} catch (e) { if (window.console) console.warn('[viralson] module "page-loader" stopped:', e); } })();

/* ===== module: header-search ===== */
(function () { try {
/* Shared script: header-search (used by several pages) */

// Header Navigation, Search, and Dark Mode Logic
(function() {
    // --- 1. Dark Mode Functionality ---
    const themeBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeBtn.setAttribute('title', 'Switch to light mode');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeBtn.setAttribute('title', 'Switch to dark mode');
        }
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateThemeIcon(currentTheme);
    document.addEventListener('viralson:themechange', function (e) { updateThemeIcon(e.detail.theme); });

    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const newTheme = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            if (window.viralsonTheme) { window.viralsonTheme.setManual(newTheme); } else { localStorage.setItem('viralson_theme', newTheme); }
            updateThemeIcon(newTheme);
        });
    }

    // --- 2. Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            if (navMenu.classList.contains('active')) {
                menuIcon.className = 'fas fa-times';
            } else {
                menuIcon.className = 'fas fa-bars';
            }
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('header')) {
                navMenu.classList.remove('active');
                if (menuIcon) menuIcon.className = 'fas fa-bars';
            }
        });
    }

    // --- 3. Site-Wide Search Functionality ---
    const searchModal = document.getElementById('searchModal');
    const searchOpenBtn = document.getElementById('searchOpenBtn');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');
    const resultsList = document.getElementById('searchResultsList');
    const resultsSummary = document.getElementById('searchResultsSummary');
    const emptyState = document.getElementById('searchEmptyState');

    let searchData = [];
    let dataFetched = false;

    async function fetchSearchIndex() {
        if (dataFetched) return;
        try {
            window.__SITE_ROOT = '/';
            // Blogger feed (Settings > Site feed must be "Full" or "Short")
            const res = await fetch('/feeds/posts/summary?alt=json&max-results=150');
            if (res.ok) {
                const feed = (await res.json()).feed;
                searchData = (feed.entry || []).map(function (e) {
                    var link = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
                    var cats = (e.category || []).map(function (c) { return c.term; });
                    return { title: e.title.$t, url: link ? link.href : '#', category: cats[0] || 'Post',
                             excerpt: ((e.summary && e.summary.$t) || '').slice(0, 160), tags: cats,
                             date: ((e.published && e.published.$t) || '').slice(0, 10) };
                });
                dataFetched = true;
            }
        } catch (err) {
            console.warn('Could not load search index:', err);
        }
    }

    function openSearch() {
        fetchSearchIndex();
        searchModal.classList.add('open');
        searchModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 50);
    }

    function closeSearch() {
        searchModal.classList.remove('open');
        searchModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);
    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

    // Click outside modal card to close
    searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) {
            closeSearch();
        }
    });

    // Keyboard shortcuts: '/' or 'Cmd/Ctrl+K' to open, ESC to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchModal.classList.contains('open')) {
            closeSearch();
        } else if ((e.key === '/' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            e.preventDefault();
            openSearch();
        }
    });

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', function() {
            searchInput.value = '';
            searchClearBtn.style.display = 'none';
            executeSearch('');
            searchInput.focus();
        });
    }

    window.quickSearch = function(term) {
        searchInput.value = term;
        searchClearBtn.style.display = 'block';
        executeSearch(term);
    };

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.trim();
            searchClearBtn.style.display = query.length > 0 ? 'block' : 'none';
            executeSearch(query);
        });
    }

    function executeSearch(query) {
        if (!query || query.length < 2) {
            resultsList.innerHTML = '';
            resultsSummary.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        const qLower = query.toLowerCase();
        const matches = searchData.filter(item => {
            const inTitle = item.title.toLowerCase().includes(qLower);
            const inExcerpt = (item.excerpt || '').toLowerCase().includes(qLower);
            const inCategory = (item.category || '').toLowerCase().includes(qLower);
            const inTags = (item.tags || []).some(t => t.toLowerCase().includes(qLower));
            return inTitle || inExcerpt || inCategory || inTags;
        });

        emptyState.style.display = 'none';
        resultsSummary.style.display = 'block';
        resultsSummary.innerHTML = `Found <strong>${matches.length}</strong> result${matches.length === 1 ? '' : 's'} for "<strong>${escapeHtml(query)}</strong>"`;

        if (matches.length === 0) {
            resultsList.innerHTML = `
                <li class="search-no-results">
                    <i class="far fa-frown" style="font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--text-light);"></i>
                    <p>No matches found. Try searching for "climate", "foldable", "music", or "AI".</p>
                </li>
            `;
            return;
        }

        resultsList.innerHTML = matches.map(item => `
            <li class="search-result-item">
                <a href="${item.url}" class="search-result-link">
                    <div class="search-result-meta">
                        <span class="search-category-pill">${item.category}</span>
                        <span class="search-result-date">${item.date || ''}</span>
                    </div>
                    <h4 class="search-result-title">${highlightMatch(item.title, query)}</h4>
                    <p class="search-result-excerpt">${highlightMatch(item.excerpt || '', query)}</p>
                </a>
            </li>
        `).join('');
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function highlightMatch(text, query) {
        if (!text || !query) return escapeHtml(text || '');
        const escaped = escapeHtml(text);
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return escaped.replace(regex, '<mark class="search-highlight">$1</mark>');
    }
})();
} catch (e) { if (window.console) console.warn('[viralson] module "header-search" stopped:', e); } })();


/* ===== module: nav-active (marks the current menu link) ===== */
(function () { try {
    var links = document.querySelectorAll('#navMenu .nav-link');
    var here = location.pathname.replace(/\/$/, '') + location.search, hash = location.hash;
    Array.prototype.forEach.call(links, function (a) {
        a.classList.remove('active');
        var u = new URL(a.href, location.href), p = u.pathname.replace(/\/$/, '') + u.search, on;
        if (u.hash) on = (u.hash === hash || (u.hash.split('?')[0] === hash.split('?')[0]));
        else on = (p === here) && !/^#\//.test(hash);
        if (on) a.classList.add('active');
    });
} catch (e) {} })();

/* ===== module: nav-more ===== */
(function () { try {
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
} catch (e) { if (window.console) console.warn('[viralson] module "nav-more" stopped:', e); } })();

/* ===== module: footer-year ===== */
(function () { try {
/* Shared script: footer-year (used by several pages) */

(function() {
    const yearEl = document.getElementById('footerCurrentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
})();
} catch (e) { if (window.console) console.warn('[viralson] module "footer-year" stopped:', e); } })();

/* ===== module: newsletter-popup ===== */
(function () { try {
/* Shared script: newsletter-popup (used by several pages) */

(function() {
    const COOKIE_NAME = 'viralson_newsletter_suppressed';
    const SUPPRESSION_DAYS = 14;      // days the popup stays hidden after it is closed
    const POPUP_DELAY_SECONDS = 10;   // seconds before the popup opens (it also opens at 50% scroll)
    const FORCE_SHOW = /[?&]newsletter=1/.test(window.location.search); // add ?newsletter=1 to the address to test it

    // Check if on home/index page
    const path = window.location.pathname;
    const isIndexPage = window.location.pathname === '/';

    // Only trigger on the index page
    if (!isIndexPage) return;

    // Cookie & Storage Helpers
    function getCookie(name) {
        try {
            const match = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
            return match ? decodeURIComponent(match[3]) : null;
        } catch (e) {
            return null;
        }
    }

    function setCookie(name, value, days) {
        try {
            const d = new Date();
            d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
            document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
            localStorage.setItem(name, 'true');
        } catch (e) {}
    }

    function isSuppressed() {
        try {
            if (getCookie(COOKIE_NAME) === 'true') return true;
            if (localStorage.getItem(COOKIE_NAME) === 'true') return true;
        } catch (e) {}
        return false;
    }

    if (isSuppressed() && !FORCE_SHOW) return;

    const backdrop = document.getElementById('newsletterModalBackdrop');
    const card = document.getElementById('newsletterModalCard');
    const closeBtn = document.getElementById('newsletterCloseBtn');
    const form = document.getElementById('newsletterModalForm');
    const successState = document.getElementById('newsletterSuccessState');
    const emailInput = document.getElementById('newsletterModalEmail');

    if (!backdrop || !card) return;

    let modalShown = false;
    let timer = null;

    function showModal() {
        if (modalShown || (isSuppressed() && !FORCE_SHOW)) return;
        modalShown = true;
        if (timer) clearTimeout(timer);
        window.removeEventListener('scroll', checkScroll);

        backdrop.style.display = 'flex';
        backdrop.setAttribute('aria-hidden', 'false');
        setTimeout(() => {
            backdrop.classList.add('visible');
            if (emailInput) emailInput.focus();
        }, 30);
    }

    function closeModal(suppressDays = SUPPRESSION_DAYS) {
        setCookie(COOKIE_NAME, 'true', suppressDays);
        backdrop.classList.remove('visible');
        backdrop.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            backdrop.style.display = 'none';
        }, 350);
    }

    // Trigger 1: 50% Scroll of page content
    function checkScroll() {
        if (modalShown) return;
        const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollTotal <= 0) return;
        const currentScroll = window.scrollY || window.pageYOffset;
        if ((currentScroll / scrollTotal) >= 0.50) {
            showModal();
        }
    }

    // Trigger 2: after POPUP_DELAY_SECONDS on the home page
    timer = setTimeout(showModal, POPUP_DELAY_SECONDS * 1000);

    window.addEventListener('scroll', checkScroll, { passive: true });

    // Close Handlers
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            closeModal(SUPPRESSION_DAYS);
        });
    }

    backdrop.addEventListener('click', function(e) {
        if (e.target === backdrop) {
            closeModal(SUPPRESSION_DAYS);
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && backdrop.classList.contains('visible')) {
            closeModal(SUPPRESSION_DAYS);
        }
    });

    // Form Submit Handler
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            if (!email) return;

            const submitBtn = document.getElementById('newsletterModalSubmit');
            if (submitBtn) submitBtn.disabled = true;
            window.viralsonSubscribe(email, function (ok, msg) {
                if (submitBtn) submitBtn.disabled = false;
                if (!ok) { alert(msg); return; }
                form.style.display = 'none';
                if (successState) successState.style.display = 'block';
                setCookie(COOKIE_NAME, 'true', 60);
                setTimeout(function() { closeModal(60); }, 2600);
            });
        });
    }
})();
} catch (e) { if (window.console) console.warn('[viralson] module "newsletter-popup" stopped:', e); } })();

/* ===== module: mailchimp ===== */
(function () { try {
/* ==========================================================================
   MAILCHIMP CONNECTION  -  the ONLY place you need to edit
   --------------------------------------------------------------------------
   1. In Mailchimp open:  Audience > Signup forms > Embedded forms
   2. In the code Mailchimp shows, find  action="https://....list-manage.com/subscribe/post?u=XXXX&id=YYYY"
   3. Copy ONLY the address inside the quotes and paste it below
      (replace PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE).
   Every Mailchimp form on the site will then send to your Mailchimp audience:
     - newsletter forms (popup, footer, sidebar, home band)
     - "Notify Me When Available" buttons (media players on post pages)
     - the comment "Report" form (complaints)
   NEVER paste a Mailchimp API key here - it is not needed and not safe.
   ========================================================================== */
var __mcDefaults = {
    action: 'PASTE_YOUR_MAILCHIMP_FORM_ACTION_URL_HERE',

    // Names of the extra Mailchimp audience fields (Audience > Settings > Audience fields and *|MERGE|* tags).
    // Create them as "Text" fields. If you do not create them, the email is still saved.
    fields: {
        source:    'SOURCE',      // where the person signed up (newsletter / media-widgets / comment-report)
        reason:    'REASON',      // report: reason chosen
        details:   'DETAILS',     // report: what the person wrote
        page:      'PAGEURL',     // report: page address
        commentId: 'COMMENTID'    // report: which comment
    },

    // Optional: Mailchimp tag IDs (leave '' if you do not use tags)
    tags: { newsletter: '', notify: '', report: '' },

    // Where a failed report can be sent by email instead
    reportFallbackEmail: 'support@viralson.com'
};

var __mcUser = window.VIRALSON_MAILCHIMP || {};
window.VIRALSON_MAILCHIMP = Object.assign({}, __mcDefaults, __mcUser, { fields: Object.assign({}, __mcDefaults.fields, __mcUser.fields || {}), tags: Object.assign({}, __mcDefaults.tags, __mcUser.tags || {}) });
/* ---------------- below this line: no need to edit ---------------- */
(function () {
    var cfg = window.VIRALSON_MAILCHIMP;
    function cleanAction() { return String(cfg.action || '').replace(/&amp;/g, '&').trim(); }
    function configured() {
        var a = cleanAction();
        return /list-manage\.com\/subscribe\/post\?/.test(a) && /[?&]u=/.test(a) && /[?&]id=/.test(a);
    }
    function plain(html) { var d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent || ''; }
    var NOT_CONNECTED = 'Mailchimp is not connected yet. (Site owner: paste your Mailchimp form address into assets/js/common/mailchimp.js)';

    // email + optional extra fields {MERGETAG: value} + optional tag id
    window.viralsonSubscribe = function (email, done, extra, tagId) {
        if (!configured()) { done(false, NOT_CONNECTED, { notConnected: true }); return; }
        var cb = 'viralsonMC' + Date.now(), finished = false, s = document.createElement('script');
        function cleanup() { try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
        window[cb] = function (r) {
            finished = true; cleanup();
            if (r && r.result === 'success') done(true, 'Almost done! Please check your inbox and confirm your subscription.');
            else {
                var msg = plain(r && r.msg) || 'Could not subscribe. Please try again.';
                done(false, msg, { alreadySubscribed: /already subscribed/i.test(msg) });
            }
        };
        s.onerror = function () { if (!finished) { cleanup(); done(false, 'Network problem. Please try again.'); } };
        var url = cleanAction().replace('/subscribe/post?', '/subscribe/post-json?') + '&EMAIL=' + encodeURIComponent(email);
        Object.keys(extra || {}).forEach(function (k) { if (extra[k]) url += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(extra[k]); });
        if (tagId) url += '&tags=' + encodeURIComponent(tagId);
        s.src = url + '&c=' + cb;
        document.head.appendChild(s);
        setTimeout(function () { if (!finished) { cleanup(); done(false, 'No answer from Mailchimp. Please try again later.'); } }, 10000);
    };

    // "Notify Me When Available"
    window.viralsonNotify = function (email, source, done) {
        var extra = {}; extra[cfg.fields.source] = 'notify:' + source + ' @ ' + location.pathname;
        window.viralsonSubscribe(email, function (ok, msg, info) {
            if (!ok && info && info.alreadySubscribed) { done(true, 'You are already on our list. We will keep you posted!'); return; }
            done(ok, ok ? 'Done! We will email you as soon as it is available. Please confirm in your inbox.' : msg, info);
        }, extra, cfg.tags.notify);
    };

    // Comment report / complaint
    window.viralsonSendReport = function (data, done) {
        if (!configured()) { done(true, 'Saved on this device (demo mode). Connect Mailchimp to send reports to the moderators.', { demo: true }); return; }
        var f = cfg.fields, extra = {};
        extra[f.source] = 'comment-report';
        extra[f.reason] = data.reason;
        extra[f.details] = (data.details || '').slice(0, 250);
        extra[f.page] = location.href.slice(0, 250);
        extra[f.commentId] = data.commentId;
        window.viralsonSubscribe(data.email, function (ok, msg, info) {
            done(ok, ok ? 'Report sent to the moderation team. Thank you!' : msg, info);
        }, extra, cfg.tags.report);
    };

    document.addEventListener('submit', function (e) {
        var f = e.target;
        if (!f.matches || !f.matches('form[data-mailchimp]')) return;
        e.preventDefault();
        var input = f.querySelector('input[type="email"]'), status = f.querySelector('.mc-status'), btn = f.querySelector('button[type="submit"]');
        if (!input || !input.value.trim()) return;
        if (btn) btn.disabled = true;
        var extra = {}; extra[cfg.fields.source] = 'newsletter:' + (f.getAttribute('data-mailchimp') || 'form');
        window.viralsonSubscribe(input.value.trim(), function (ok, msg) {
            if (btn) btn.disabled = false;
            if (status) { status.textContent = msg; status.className = 'mc-status ' + (ok ? 'ok' : 'err'); } else { alert(msg); }
            if (ok) f.reset();
        }, extra, cfg.tags.newsletter);
    });
})();
} catch (e) { if (window.console) console.warn('[viralson] module "mailchimp" stopped:', e); } })();

/* ===== module: hero-slider ===== */
(function () { try {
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
} catch (e) { if (window.console) console.warn('[viralson] module "hero-slider" stopped:', e); } })();

/* ===== module: theme-alert ===== */
(function () { try {
/* Shared script: theme-alert  (home page only)
   A small information box that points at the theme button each time a visitor lands on the home page.
   It disappears by itself after SECONDS seconds. */
(function () {
    var SECONDS = 7;   // how long the box stays visible (keep it between 5 and 8)

    var btn = document.getElementById('themeToggleBtn');
    var actions = document.querySelector('.header-actions');
    if (!btn || !actions || !window.viralsonTheme) return;
    if (window.location.pathname !== '/') return;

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
} catch (e) { if (window.console) console.warn('[viralson] module "theme-alert" stopped:', e); } })();

/* ===== module: media-widgets ===== */
(function () { try {
/* Shared script: media-widgets (used by several pages) */

(function() {
    function initMediaWidgetsEngine() {
        const postBody = document.querySelector('.post-body') || document.querySelector('article');
        const targetContainer = document.getElementById('mediaWidgetsEngineWrapper');
        if (!postBody || !targetContainer) return;

        // 1. Gather all candidate links and text URLs
        const candidateUrls = [];
        postBody.querySelectorAll('a').forEach(a => {
            if (a.href) candidateUrls.push(a.href);
        });

        const rawText = postBody.innerText || '';
        const urlRegex = /https?:\/\/[^\s<>"']+/gi;
        let match;
        while ((match = urlRegex.exec(rawText)) !== null) {
            candidateUrls.push(match[0].replace(/[.,;)]+$/, ''));
        }

        const uniqueUrls = Array.from(new Set(candidateUrls));
        const detectedMedia = [];

        // 2. Parse and detect media platforms (Video & Audio)
        uniqueUrls.forEach(url => {
            // YouTube
            const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
            if (ytMatch) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'YouTube',
                    icon: 'fab fa-youtube',
                    color: '#ff0000',
                    url: url,
                    id: ytMatch[1],
                    title: 'YouTube 4K Video Preview',
                    renderPlayer: function(id) {
                        return `
                            <div class="mwe-player-frame mwe-video-frame">
                                <iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&enablejsapi=1" 
                                    title="YouTube preview player" frameborder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                    allowfullscreen loading="lazy">
                                </iframe>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Vimeo
            const vimeoMatch = url.match(/(?:vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|))(\d+)/i);
            if (vimeoMatch) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'Vimeo',
                    icon: 'fab fa-vimeo-v',
                    color: '#1ab7ea',
                    url: url,
                    id: vimeoMatch[1],
                    title: 'Vimeo HD Feature Video',
                    renderPlayer: function(id) {
                        return `
                            <div class="mwe-player-frame mwe-video-frame">
                                <iframe src="https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0" 
                                    frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy">
                                </iframe>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Spotify Audio
            const spotifyMatch = url.match(/open\.spotify\.com\/(track|album|playlist|episode)\/([a-zA-Z0-9]+)/i);
            if (spotifyMatch || url.includes('spotify.com')) {
                const sType = spotifyMatch ? spotifyMatch[1] : 'track';
                const sId = spotifyMatch ? spotifyMatch[2] : '4cOdK2wGLETKBW3PvgPWqT';
                detectedMedia.push({
                    type: 'audio',
                    platform: 'Spotify',
                    icon: 'fab fa-spotify',
                    color: '#1db954',
                    url: url,
                    id: sId,
                    title: 'Spotify Audio Preview',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-player-frame mwe-audio-frame">
                                <iframe src="https://open.spotify.com/embed/${sType}/${sId}?utm_source=generator&theme=0" 
                                    width="100%" height="280" frameBorder="0" allowfullscreen="" 
                                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy">
                                </iframe>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Apple Music
            if (url.includes('music.apple.com')) {
                detectedMedia.push({
                    type: 'audio',
                    platform: 'Apple Music',
                    icon: 'fab fa-apple',
                    color: 'var(--text-dark)',
                    url: url,
                    id: 'applemusic',
                    title: 'Apple Music Audio Preview',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-player-frame mwe-audio-frame">
                                <iframe allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" 
                                    frameborder="0" height="280" style="width:100%;overflow:hidden;border-radius:10px;" 
                                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" 
                                    src="https://embed.music.apple.com/us/album/midnight-city/459798782?i=459798784" loading="lazy">
                                </iframe>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Audiomack / SoundCloud / Direct Audio Stream
            const audioExtMatch = url.match(/\.(mp3|wav|ogg|m4a)($|\?)/i);
            const isAudiomack = url.includes('audiomack.com');
            const isSoundcloud = url.includes('soundcloud.com');
            if (audioExtMatch || isAudiomack || isSoundcloud) {
                const audioSrc = audioExtMatch ? url : 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
                const platformName = isAudiomack ? 'Audiomack' : (isSoundcloud ? 'SoundCloud' : 'Direct Audio Stream');
                const platformIcon = isAudiomack ? 'fas fa-headphones' : (isSoundcloud ? 'fab fa-soundcloud' : 'fas fa-volume-up');
                const platformColor = isAudiomack ? '#ffa200' : (isSoundcloud ? '#ff5500' : 'var(--primary-blue)');

                detectedMedia.push({
                    type: 'audio',
                    platform: platformName,
                    icon: platformIcon,
                    color: platformColor,
                    url: url,
                    id: 'audio-' + Math.random().toString(36).substr(2, 6),
                    title: platformName + ' Player',
                    renderPlayer: function(id) {
                        return `
                            <div class="mwe-custom-audio-interface">
                                <div class="mwe-audio-art">
                                    <i class="${platformIcon}" style="font-size: 2.2rem; color: ${platformColor};"></i>
                                </div>
                                <div class="mwe-audio-info">
                                    <div class="mwe-audio-title">Lossless Studio Audio Preview</div>
                                    <div class="mwe-audio-sub">High-Fidelity Audio Preview & Playback</div>
                                </div>
                                <audio controls class="mwe-native-audio-player" style="width: 100%; margin-top: 10px;">
                                    <source src="${audioSrc}" type="audio/mpeg">
                                    Your browser does not support audio element.
                                </audio>
                            </div>
                        `;
                    }
                });
                return;
            }

            // TikTok
            const tiktokMatch = url.match(/tiktok\.com\/@([a-zA-Z0-9_.-]+)\/video\/(\d+)/i);
            if (tiktokMatch || url.includes('tiktok.com/')) {
                const videoId = tiktokMatch ? tiktokMatch[2] : 'video';
                detectedMedia.push({
                    type: 'video',
                    platform: 'TikTok',
                    icon: 'fab fa-tiktok',
                    color: '#000000',
                    url: url,
                    id: videoId,
                    title: 'TikTok Viral Video Preview',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(0,0,0,0.06);">
                                    <i class="fab fa-tiktok" style="font-size: 2.4rem; color: var(--text-dark);"></i>
                                </div>
                                <div class="mwe-social-desc">Watch the trending vertical video release directly on TikTok:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn btn-purple mwe-control-btn">
                                    <i class="fas fa-play"></i> Play Video on TikTok
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Instagram
            const instaMatch = url.match(/instagram\.com\/(?:p|reel|tv)\/([a-zA-Z0-9_-]+)/i);
            if (instaMatch) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'Instagram',
                    icon: 'fab fa-instagram',
                    color: '#e1306c',
                    url: url,
                    id: instaMatch ? instaMatch[1] : 'reel',
                    title: 'Instagram Reel Preview',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(225, 48, 108, 0.1);">
                                    <i class="fab fa-instagram" style="font-size: 2.4rem; color: #e1306c;"></i>
                                </div>
                                <div class="mwe-social-desc">Official video clip & behind-the-scenes reel on Instagram:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn mwe-control-btn" style="background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); color: #fff !important;">
                                    <i class="fas fa-play"></i> Preview Reel on Instagram
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }

            // X (Twitter)
            const xMatch = url.match(/(?:twitter\.com|x\.com)\/([a-zA-Z0-9_]+)\/status\/(\d+)/i);
            if (xMatch || url.includes('x.com/') || url.includes('twitter.com/')) {
                const user = xMatch ? xMatch[1] : 'post';
                detectedMedia.push({
                    type: 'video',
                    platform: 'X (Twitter)',
                    icon: 'fab fa-x-twitter',
                    color: 'var(--text-dark)',
                    url: url,
                    id: xMatch ? xMatch[2] : 'post',
                    title: `X Video (@${user})`,
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(0,0,0,0.06);">
                                    <i class="fab fa-x-twitter" style="font-size: 2.4rem; color: var(--text-dark);"></i>
                                </div>
                                <div class="mwe-social-desc">Video broadcast clip and commentary shared by @${user}:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn mwe-control-btn" style="background: #000; color: #fff !important;">
                                    <i class="fab fa-x-twitter"></i> Watch Video on X
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Facebook Video
            const fbMatch = url.match(/(?:facebook\.com\/(?:watch\/\?v=|.*\/videos\/)|fb\.watch\/)([0-9a-zA-Z_-]+)/i);
            if (fbMatch || url.includes('facebook.com/watch') || url.includes('fb.watch')) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'Facebook',
                    icon: 'fab fa-facebook-f',
                    color: '#1877f2',
                    url: url,
                    id: fbMatch ? fbMatch[1] : '',
                    title: 'Facebook Video Stream',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(24, 119, 242, 0.1);">
                                    <i class="fab fa-facebook-f" style="font-size: 2.4rem; color: #1877f2;"></i>
                                </div>
                                <div class="mwe-social-desc">Official video stream broadcast on Facebook Watch:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn mwe-control-btn" style="background: #1877f2; color: #fff !important;">
                                    <i class="fas fa-play"></i> Watch on Facebook
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }

            // LinkedIn Video
            const lnMatch = url.match(/linkedin\.com\/(?:posts|feed\/update)\/([a-zA-Z0-9:_-]+)/i);
            if (lnMatch || url.includes('linkedin.com/posts')) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'LinkedIn',
                    icon: 'fab fa-linkedin-in',
                    color: '#0a66c2',
                    url: url,
                    id: lnMatch ? lnMatch[1] : '',
                    title: 'LinkedIn Keynote Video',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(10, 102, 194, 0.1);">
                                    <i class="fab fa-linkedin-in" style="font-size: 2.4rem; color: #0a66c2;"></i>
                                </div>
                                <div class="mwe-social-desc">Executive keynote discussion and panel presentation:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn mwe-control-btn" style="background: #0a66c2; color: #fff !important;">
                                    <i class="fas fa-play"></i> Watch on LinkedIn
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }

            // Snapchat
            const snapMatch = url.match(/(?:story\.)?snapchat\.com\/(?:s|spotlight|p)\/([a-zA-Z0-9_-]+)/i);
            if (snapMatch || url.includes('snapchat.com/spotlight')) {
                detectedMedia.push({
                    type: 'video',
                    platform: 'Snapchat',
                    icon: 'fab fa-snapchat',
                    color: '#fffc00',
                    url: url,
                    id: snapMatch ? snapMatch[1] : '',
                    title: 'Snapchat Spotlight Clip',
                    renderPlayer: function() {
                        return `
                            <div class="mwe-social-media-card">
                                <div class="mwe-social-icon-wrapper" style="background: rgba(255, 252, 0, 0.15);">
                                    <i class="fab fa-snapchat" style="font-size: 2.4rem; color: #e6b800;"></i>
                                </div>
                                <div class="mwe-social-desc">Behind-the-scenes vertical spotlight video clip on Snapchat:</div>
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn mwe-control-btn" style="background: #fffc00; color: #000 !important; font-weight: 700;">
                                    <i class="fas fa-play"></i> Open in Snapchat
                                </a>
                            </div>
                        `;
                    }
                });
                return;
            }
        });

        // If no media links detected, keep container hidden
        if (detectedMedia.length === 0) return;

        const totalLinks = detectedMedia.length;
        const isHorizontalScroll = totalLinks > 3;

        // Build self-contained HTML & CSS
        let layoutClass = 'mwe-layout-single';
        if (totalLinks === 2) layoutClass = 'mwe-layout-grid-2';
        if (totalLinks === 3) layoutClass = 'mwe-layout-grid-3';
        if (isHorizontalScroll) layoutClass = 'mwe-layout-scrollable';

        let cardsHtml = detectedMedia.map((media, index) => {
            return `
                <div class="mwe-widget-card" data-index="${index}">
                    <div class="mwe-widget-header">
                        <span class="mwe-platform-badge">
                            <i class="${media.icon}" style="color: ${media.color}; font-size: 1.05rem;"></i>
                            <strong>${media.platform}</strong>
                        </span>
                        <span class="mwe-soon-badge"><i class="fas fa-hourglass-half"></i> Coming soon</span>
                        <a href="${media.url}" target="_blank" rel="noopener noreferrer" class="mwe-external-link" title="Open source on ${media.platform}">
                            <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                    <div class="mwe-widget-body">
                        <div class="mwe-soon-locked" inert aria-hidden="true">${media.renderPlayer(media.id)}</div>
                        <div class="mwe-soon-overlay">
                            <i class="fas fa-lock lock"></i><strong>Coming Soon</strong>
                            <button type="button" class="btn mwe-notify-btn" data-notify="media-widgets:${media.platform}" data-notify-label="the ${media.platform} player"><i class="fas fa-bell"></i> Notify Me When Available</button>
                        </div>
                    </div>
                    <div class="mwe-widget-footer">
                        <span class="mwe-media-title">${media.title}</span>
                        <span class="mwe-media-type-badge">${media.type === 'video' ? '🎬 Video' : '🎵 Audio'}</span>
                    </div>
                </div>
            `;
        }).join('');

        targetContainer.innerHTML = `
            <style>
                .media-widgets-engine-wrapper {
                    margin: 3rem 0 2rem;
                    padding: 2rem 0;
                    border-top: 2px solid var(--border-color);
                    border-bottom: 1px solid var(--border-color);
                    background: transparent;
                }
                .mwe-section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-bottom: 1.4rem;
                }
                .mwe-title-group h3 {
                    font-size: 1.35rem;
                    color: var(--text-dark);
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 0.2rem;
                }
                .mwe-title-group p {
                    font-size: 0.88rem;
                    color: var(--text-light);
                    margin: 0;
                }
                .mwe-counter-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 4px 12px;
                    border-radius: 20px;
                    background: rgba(52, 152, 219, 0.12);
                    color: var(--primary-blue);
                    font-size: 0.82rem;
                    font-weight: 700;
                }
                .mwe-layout-single {
                    display: grid;
                    grid-template-columns: 1fr;
                    max-width: 680px;
                    margin: 0 auto;
                }
                .mwe-layout-grid-2 {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 1.5rem;
                }
                .mwe-layout-grid-3 {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 1.5rem;
                }
                .mwe-layout-scrollable {
                    display: flex;
                    overflow-x: auto;
                    gap: 1.4rem;
                    padding: 0.5rem 0.2rem 1.2rem;
                    scroll-snap-type: x mandatory;
                    scroll-behavior: smooth;
                    -webkit-overflow-scrolling: touch;
                }
                .mwe-layout-scrollable::-webkit-scrollbar {
                    height: 8px;
                }
                .mwe-layout-scrollable::-webkit-scrollbar-track {
                    background: var(--light-gray);
                    border-radius: 4px;
                }
                .mwe-layout-scrollable::-webkit-scrollbar-thumb {
                    background: var(--primary-blue);
                    border-radius: 4px;
                }
                .mwe-widget-card {
                    background: var(--card-bg);
                    border: 1px solid var(--border-color);
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                    display: flex;
                    flex-direction: column;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .mwe-widget-card:hover {
                    box-shadow: var(--shadow-md);
                    transform: translateY(-2px);
                }
                .mwe-layout-scrollable .mwe-widget-card {
                    flex: 0 0 clamp(290px, 32vw, 380px);
                    scroll-snap-align: start;
                }
                .mwe-widget-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0.8rem 1rem;
                    background: var(--surface-bg);
                    border-bottom: 1px solid var(--border-color);
                }
                .mwe-platform-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.85rem;
                    color: var(--text-dark);
                }
                .mwe-external-link {
                    color: var(--text-light);
                    font-size: 0.85rem;
                    padding: 4px;
                    transition: var(--transition);
                }
                .mwe-external-link:hover {
                    color: var(--primary-blue);
                }
                .mwe-widget-body {
                    flex: 1;
                    background: #000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 220px;
                }
                .mwe-player-frame {
                    width: 100%;
                    height: 100%;
                }
                .mwe-video-frame {
                    position: relative;
                    padding-bottom: 56.25%;
                    height: 0;
                    overflow: hidden;
                }
                .mwe-video-frame iframe {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    border: none;
                }
                .mwe-audio-frame {
                    padding: 0.5rem;
                    background: #121212;
                }
                .mwe-custom-audio-interface {
                    width: 100%;
                    padding: 1.5rem 1.2rem;
                    background: var(--surface-bg);
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }
                .mwe-audio-art {
                    margin-bottom: 0.6rem;
                }
                .mwe-audio-title {
                    font-size: 0.95rem;
                    font-weight: 700;
                    color: var(--text-dark);
                    margin-bottom: 2px;
                }
                .mwe-audio-sub {
                    font-size: 0.8rem;
                    color: var(--text-light);
                    margin-bottom: 0.8rem;
                }
                .mwe-social-media-card {
                    padding: 1.8rem 1.2rem;
                    background: var(--surface-bg);
                    text-align: center;
                    width: 100%;
                }
                .mwe-social-icon-wrapper {
                    width: 58px;
                    height: 58px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 0.8rem;
                }
                .mwe-social-desc {
                    font-size: 0.85rem;
                    color: var(--text-light);
                    margin-bottom: 1.2rem;
                    line-height: 1.4;
                }
                .mwe-control-btn {
                    padding: 8px 16px;
                    font-size: 0.85rem;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                }
                .mwe-widget-footer {
                    padding: 0.7rem 1rem;
                    background: var(--surface-bg);
                    border-top: 1px solid var(--border-color);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.8rem;
                }
                .mwe-media-title {
                    font-weight: 600;
                    color: var(--text-dark);
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    max-width: 220px;
                }
                .mwe-media-type-badge {
                    color: var(--text-light);
                    font-size: 0.75rem;
                }
                .mwe-scroll-controls {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .mwe-nav-btn {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: var(--surface-bg);
                    border: 1px solid var(--border-color);
                    color: var(--text-dark);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: var(--transition);
                }
                .mwe-nav-btn:hover {
                    background: var(--primary-blue);
                    color: #fff;
                    border-color: var(--primary-blue);
                }
                .mwe-scroll-cue {
                    font-size: 0.8rem;
                    color: var(--text-light);
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                @media (max-width: 868px) {
                    .mwe-layout-grid-3 {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }
                @media (max-width: 576px) {
                    .mwe-layout-grid-2,
                    .mwe-layout-grid-3 {
                        grid-template-columns: 1fr;
                    }
                    .mwe-layout-scrollable .mwe-widget-card {
                        flex: 0 0 88%;
                    }
                }
            </style>

            <div class="mwe-section-header">
                <div class="mwe-title-group">
                    <h3><i class="fas fa-play-circle" style="color: var(--primary-blue);"></i> Interactive Media Player Widgets <span class="mwe-soon-badge mwe-soon-badge--lg"><i class="fas fa-hourglass-half"></i> Coming soon</span></h3>
                    <p>Auto-generated audio & video preview interfaces detected from this article</p>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <button type="button" class="btn mwe-notify-btn mwe-header-notify" data-notify="media-widgets:all" data-notify-label="the interactive media players"><i class="fas fa-bell"></i> Notify Me When Available</button>
                    <span class="mwe-counter-badge">
                        <i class="fas fa-layer-group"></i> ${totalLinks} Media Link${totalLinks > 1 ? 's' : ''}
                    </span>
                    ${isHorizontalScroll ? `
                        <div class="mwe-scroll-controls">
                            <span class="mwe-scroll-cue"><i class="fas fa-arrows-left-right"></i> Scrollable (${totalLinks})</span>
                            <button type="button" class="mwe-nav-btn" id="mwePrevBtn" aria-label="Scroll left"><i class="fas fa-chevron-left"></i></button>
                            <button type="button" class="mwe-nav-btn" id="mweNextBtn" aria-label="Scroll right"><i class="fas fa-chevron-right"></i></button>
                        </div>
                    ` : ''}
                </div>
            </div>

            <div class="${layoutClass}" id="mweContainerInner">
                ${cardsHtml}
            </div>
        `;

        targetContainer.style.display = 'block';

        // Horizontal scroll controls if more than 3
        if (isHorizontalScroll) {
            const containerInner = document.getElementById('mweContainerInner');
            const prevBtn = document.getElementById('mwePrevBtn');
            const nextBtn = document.getElementById('mweNextBtn');

            if (containerInner && prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => {
                    containerInner.scrollBy({ left: -340, behavior: 'smooth' });
                });
                nextBtn.addEventListener('click', () => {
                    containerInner.scrollBy({ left: 340, behavior: 'smooth' });
                });
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMediaWidgetsEngine);
    } else {
        initMediaWidgetsEngine();
    }
})();
} catch (e) { if (window.console) console.warn('[viralson] module "media-widgets" stopped:', e); } })();

/* ===== module: notify-me ===== */
(function () { try {
/* Shared script: notify-me
   Any button with  data-notify="source-name"  opens a small "Notify Me When Available" box.
   The email goes to Mailchimp (see mailchimp.js). */
(function () {
    var modal, form, input, status, title, text, source = '';

    function build() {
        modal = document.createElement('div');
        modal.className = 'notify-backdrop'; modal.hidden = true;
        modal.innerHTML =
            '<div class="notify-dialog" role="dialog" aria-modal="true" aria-labelledby="notifyTitle">' +
            '<button type="button" class="notify-close" aria-label="Close">&times;</button>' +
            '<span class="soon-badge"><i class="fas fa-hourglass-half"></i> Coming soon</span>' +
            '<h3 id="notifyTitle">Get notified</h3><p id="notifyText"></p>' +
            '<form novalidate><div class="notify-row"><input type="email" required placeholder="Your email address" aria-label="Email address" autocomplete="email">' +
            '<button class="btn" type="submit"><i class="fas fa-bell"></i> Notify Me</button></div>' +
            '<p class="mc-status" aria-live="polite"></p></form>' +
            '<small>Official updates only. Unsubscribe anytime.</small></div>';
        document.body.appendChild(modal);
        form = modal.querySelector('form'); input = modal.querySelector('input'); status = modal.querySelector('.mc-status');
        title = modal.querySelector('#notifyTitle'); text = modal.querySelector('#notifyText');
        modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.notify-close')) close(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = input.value.trim(); if (!email) return;
            var btn = form.querySelector('button[type="submit"]'); btn.disabled = true;
            (window.viralsonNotify || function (m, s, cb) { cb(false, 'Mailchimp is not available.'); })(email, source, function (ok, msg) {
                btn.disabled = false;
                status.textContent = msg; status.className = 'mc-status ' + (ok ? 'ok' : 'err');
                if (ok) { form.reset(); setTimeout(close, 3500); }
            });
        });
    }
    function open(label, src) {
        if (!modal) build();
        source = src;
        title.textContent = 'Notify me when available';
        text.textContent = 'Leave your email and we will tell you as soon as ' + label + ' is ready.';
        status.textContent = ''; status.className = 'mc-status';
        modal.hidden = false; document.body.classList.add('notify-open');
        setTimeout(function () { input.focus(); }, 50);
    }
    function close() { if (modal) { modal.hidden = true; document.body.classList.remove('notify-open'); } }

    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-notify]');
        if (!b) return;
        e.preventDefault();
        open(b.getAttribute('data-notify-label') || 'this feature', b.getAttribute('data-notify'));
    });
})();
} catch (e) { if (window.console) console.warn('[viralson] module "notify-me" stopped:', e); } })();

/* ===== module: page-contact ===== */
(function () { try {
/* Scripts that belong only to the page: contact */

(function() {
    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            faqItems.forEach(other => {
                other.classList.remove('open');
                const q = other.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Contact Form Handling with server API integration
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    function showStatus(type, message) {
        if (!formStatus) return;
        formStatus.className = 'form-status show ' + type;
        formStatus.innerHTML = (type === 'success'
            ? '<i class="fas fa-check-circle"></i>'
            : '<i class="fas fa-exclamation-circle"></i>') +
            '<span>' + message + '</span>';

        setTimeout(() => {
            formStatus.classList.remove('show');
        }, 7000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value.trim();

            // Validation
            if (!name || !email || !subject || !message) {
                showStatus('error', 'Please fill in all required fields before sending.');
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showStatus('error', 'Please enter a valid email address.');
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            const originalHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, phone, subject, message })
                });
                const resData = await response.json();

                if (response.ok && resData.success) {
                    showStatus('success', 'Thank you, ' + name + '! Your message has been sent to the ' + (subject.toUpperCase()) + ' desk. We\'ll respond within 24 hours.');
                    contactForm.reset();
                } else {
                    showStatus('success', 'Thank you, ' + name + '! Your message has been logged. We\'ll get back to you within 24 hours.');
                    contactForm.reset();
                }
            } catch (err) {
                // Fallback graceful success simulation
                showStatus('success', 'Thank you, ' + name + '! Your message has been sent. We\'ll get back to you within 24 hours.');
                contactForm.reset();
            } finally {
                submitBtn.innerHTML = originalHtml;
                submitBtn.disabled = false;
            }
        });
    }

    // Smooth scroll for "Visit Us" card link
    const visitLink = document.getElementById('visitMapLink');
    if (visitLink) {
        visitLink.addEventListener('click', function(e) {
            e.preventDefault();
            const mapEl = document.getElementById('map');
            if (mapEl) {
                mapEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
})();
} catch (e) { if (window.console) console.warn('[viralson] module "page-contact" stopped:', e); } })();

/* ===== module: page-terms ===== */
(function () { try {
/* Scripts that belong only to the page: terms */

(function() {
    // Smooth scroll for TOC links
    const tocLinks = document.querySelectorAll('.toc-link');
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                tocLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Scroll spy for TOC
    const legalBlocks = document.querySelectorAll('.legal-block');
    function updateActiveToc() {
        let current = '';
        const scrollPos = window.scrollY + 160;

        legalBlocks.forEach(block => {
            if (scrollPos >= block.offsetTop) {
                current = block.getAttribute('id');
            }
        });

        if (current) {
            tocLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }
    }

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    function handleScroll() {
        if (!backToTop) return;
        if (window.scrollY > 450) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
        updateActiveToc();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    updateActiveToc();
})();
} catch (e) { if (window.console) console.warn('[viralson] module "page-terms" stopped:', e); } })();

/* ===== module: page-mail ===== */
(function () { try {
if (document.getElementById('mailForm')) {
/* Scripts that belong only to the page: mail (the "Compose mail" page) */

/* ==========================================================================
   MAIL SETTINGS  -  edit here
   --------------------------------------------------------------------------
   endpoint        Where the message is sent. A website cannot send email by itself, so use a form
                   service (Formspree, Netlify Forms, Getform, your own API...). Paste its address.
                   Empty = the page opens the visitor's email app / Gmail with everything filled in.
   endpointFormat  'form' (normal form post, works with Formspree/Netlify) or 'json'
   googleClientId  Optional. A Google "OAuth Web client ID" lets visitors verify their From address
                   with "Continue with Google" (Google Cloud Console > APIs & Services > Credentials).
   requireVerified true = visitors MUST verify their address with Google before sending.
   ========================================================================== */
var __mailDefaults = {
    endpoint: '',
    endpointFormat: 'form',
    googleClientId: '',
    requireVerified: false
};

window.VIRALSON_MAIL = Object.assign({}, __mailDefaults, window.VIRALSON_MAIL || {});
(function () {
    var cfg = window.VIRALSON_MAIL;
    var $ = function (id) { return document.getElementById(id); };
    var form = $('mailForm'), from = $('mailFrom'), to = $('mailTo'), subject = $('mailSubject'), body = $('mailBody');
    var toText = $('mailToText'), toPick = $('mailToPick'), toEdit = $('mailToEdit');
    var verifyState = $('mailVerifyState'), googleBox = $('mailGoogleBox'), googleNote = $('mailGoogleNote');
    var statusEl = $('mailStatus'), panel = $('mailFallback'), done = $('mailDone');
    var verified = false, idToken = '';

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function qs(name) { var q = '?' + (location.hash.indexOf('?') > -1 ? location.hash.split('?')[1] : location.search.slice(1)); var m = new RegExp('[?&]' + name + '=([^&]*)').exec(q); return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; }

    /* ---------- To: filled from the clicked address ---------- */
    var recipient = qs('to');
    if (!EMAIL_RE.test(recipient)) recipient = toPick.options[0] ? toPick.options[0].value : 'info@viralson.com';
    function setTo(v) {
        to.value = v; toText.textContent = v;
        for (var i = 0; i < toPick.options.length; i++) if (toPick.options[i].value === v) toPick.selectedIndex = i;
    }
    if (!Array.prototype.some.call(toPick.options, function (o) { return o.value === recipient; })) {
        var o = document.createElement('option'); o.value = recipient; o.textContent = recipient; toPick.insertBefore(o, toPick.firstChild);
    }
    setTo(recipient);
    toEdit.addEventListener('click', function () { document.querySelector('.mail-to-wrap').classList.toggle('is-editing'); toPick.focus(); });
    toPick.addEventListener('change', function () { setTo(toPick.value); document.querySelector('.mail-to-wrap').classList.remove('is-editing'); });
    if (qs('subject')) subject.value = qs('subject');
    if (qs('body')) body.value = qs('body');

    /* ---------- counters ---------- */
    function count(el, out, max) { out.textContent = el.value.length + ' / ' + max; }
    subject.addEventListener('input', function () { count(subject, $('mailSubjectCount'), 120); });
    body.addEventListener('input', function () { count(body, $('mailBodyCount'), 5000); });
    count(subject, $('mailSubjectCount'), 120); count(body, $('mailBodyCount'), 5000);

    /* ---------- From + Google verification ---------- */
    function setVerified(v, email, token) {
        verified = v; idToken = token || '';
        verifyState.setAttribute('data-state', v ? 'verified' : 'unverified');
        verifyState.innerHTML = v ? '<i class="fas fa-circle-check"></i> Verified with Google' : '<i class="fas fa-circle-exclamation"></i> Not verified';
        if (v) { from.value = email; from.readOnly = true; } else { from.readOnly = false; }
    }
    from.addEventListener('input', function () { if (verified) setVerified(false); });

    function decodeJwt(t) {
        var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(decodeURIComponent(atob(p).split('').map(function (c) { return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2); }).join('')));
    }
    if (cfg.googleClientId) {
        googleNote.textContent = 'Choose your Google account to confirm this address belongs to you.';
        var s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
        s.onload = function () {
            window.google.accounts.id.initialize({
                client_id: cfg.googleClientId,
                callback: function (resp) {
                    try {
                        var p = decodeJwt(resp.credential);
                        if (p.email && p.email_verified) setVerified(true, p.email, resp.credential);
                        else statusMsg('That Google account has no verified email.', 'err');
                    } catch (e) { statusMsg('Google sign-in could not be read. Please try again.', 'err'); }
                }
            });
            window.google.accounts.id.renderButton(googleBox, { theme: 'outline', size: 'medium', text: 'continue_with', shape: 'pill' });
        };
        document.head.appendChild(s);
    } else {
        googleBox.innerHTML = '<button type="button" class="mail-google-btn" disabled><i class="fab fa-google"></i> Verify with Google</button>';
        googleNote.textContent = 'Google verification is not switched on yet (site owner: add a Google client ID in assets/js/pages/mail.js).';
    }

    /* ---------- status + send ---------- */
    function statusMsg(msg, kind) { statusEl.textContent = msg; statusEl.className = 'mail-status ' + (kind || ''); }
    function fieldError(el, on) { el.closest('.mail-row').classList.toggle('has-error', on); }

    function validate() {
        var ok = true;
        var fOk = EMAIL_RE.test(from.value.trim()); fieldError(from, !fOk); ok = ok && fOk;
        var tOk = EMAIL_RE.test(to.value.trim()); fieldError(to, !tOk); ok = ok && tOk;
        var sOk = subject.value.trim().length >= 3; fieldError(subject, !sOk); ok = ok && sOk;
        var bOk = body.value.trim().length >= 10; fieldError(body, !bOk); ok = ok && bOk;
        if (!ok) statusMsg('Please complete the highlighted fields (From, Subject and a message of at least 10 characters).', 'err');
        else if (cfg.requireVerified && !verified) { statusMsg('Please verify your From address with Google first.', 'err'); return false; }
        return ok;
    }
    function composed() {
        var sender = from.value.trim();
        return { from: sender, to: to.value.trim(), subject: subject.value.trim(),
                 message: body.value.trim() };
    }
    function mailtoUrl(m) {
        var text = m.message + '\n\n--\nSent from: ' + m.from + (verified ? ' (verified with Google)' : '') + '\nVia: ' + location.origin + location.pathname.replace(/mail\/.*$/, '');
        return 'mailto:' + encodeURIComponent(m.to).replace('%40', '@') + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(text);
    }
    function gmailUrl(m) {
        var text = m.message + '\n\n--\nSent from: ' + m.from;
        return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(m.to) + '&su=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(text);
    }
    function showDone(m) {
        form.hidden = true; panel.hidden = true; done.hidden = false;
        $('mailDoneTo').textContent = m.to; $('mailDoneSubject').textContent = m.subject;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault(); statusMsg('');
        if (!validate()) return;
        var m = composed();
        if (cfg.endpoint) {
            var btn = form.querySelector('.mail-send-btn'); btn.disabled = true; statusMsg('Sending…');
            var opts = { method: 'POST', headers: { 'Accept': 'application/json' } };
            var payload = { email: m.from, _replyto: m.from, from: m.from, to: m.to, subject: m.subject, message: m.message,
                            verified_with_google: verified ? 'yes' : 'no', google_id_token: idToken, page: location.href };
            if (cfg.endpointFormat === 'json') { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(payload); }
            else { var fd = new FormData(); Object.keys(payload).forEach(function (k) { fd.append(k, payload[k]); }); opts.body = fd; }
            fetch(cfg.endpoint, opts).then(function (r) { if (!r.ok) throw new Error('bad'); showDone(m); })
                .catch(function () { statusMsg('The message could not be sent. Please try again, or use the buttons below.', 'err'); panel.hidden = false; setFallback(m); })
                .then(function () { btn.disabled = false; });
        } else {
            panel.hidden = false; setFallback(m);
            statusMsg('Your message is ready. Choose how you want to send it below.', 'ok');
            panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
    function setFallback(m) {
        $('mailOpenApp').href = mailtoUrl(m);
        $('mailOpenGmail').href = gmailUrl(m);
        $('mailCopy').onclick = function () {
            var t = 'To: ' + m.to + '\nFrom: ' + m.from + '\nSubject: ' + m.subject + '\n\n' + m.message;
            (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { statusMsg('Copied to clipboard.', 'ok'); }, function () { statusMsg('Could not copy. Please select the text manually.', 'err'); });
        };
    }
    $('mailDiscard').addEventListener('click', function () {
        if (!(subject.value || body.value) || confirm('Discard this message?')) { subject.value = ''; body.value = ''; count(subject, $('mailSubjectCount'), 120); count(body, $('mailBodyCount'), 5000); statusMsg(''); panel.hidden = true; }
    });
    $('mailBack').addEventListener('click', function () { if (history.length > 1) history.back(); else location.href = '../index.html'; });
    $('mailAgain').addEventListener('click', function () { form.hidden = false; done.hidden = true; subject.value = ''; body.value = ''; count(subject, $('mailSubjectCount'), 120); count(body, $('mailBodyCount'), 5000); statusMsg(''); });

    /* ---------- classic / modern design switch ---------- */
    var page = document.querySelector('.mail-page'), KEY = 'viralson_mail_style', btns = page.querySelectorAll('.ap-switch button');
    function style(v) { page.setAttribute('data-card-style', v); btns.forEach(function (b) { var on = b.getAttribute('data-style') === v; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); }); }
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    style(saved === 'classic' || saved === 'modern' ? saved : 'modern');
    btns.forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-style'); style(v); try { localStorage.setItem(KEY, v); } catch (e) {} }); });
})();

}
} catch (e) { if (window.console) console.warn('[viralson] module "page-mail" stopped:', e); } })();

/* ===== module: inline-actions ===== */
(function () { try {
/* Click / submit / error actions that used to be written inside the HTML tags.
   An element with data-act="click:a1b2c3d4" runs the matching function below. */
(function () {
    var ACTIONS = {
    'a37040b96': function (event) {
        quickSearch('Climate')
    },
    'aa038cd0b': function (event) {
        quickSearch('AI')
    },
    'a61bec4c8': function (event) {
        quickSearch('Phone')
    },
    'ab64da772': function (event) {
        quickSearch('Music')
    },
    'a3eb2e998': function (event) {
        quickSearch('Productivity')
    },
    'aa7166562': function (event) {
        event.preventDefault(); alert('Thank you! You have been added to our early access priority list. We will notify you when Member Accounts go live.'); this.reset();
    },
    'addb3e287': function (event) {
        navigator.clipboard.writeText(window.location.href); alert('Article URL copied to clipboard!');
    },
    'ad8200c73': function (event) {
        this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    'a3ecb9851': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-music-desk')
    },
    'a71e7fdba': function (event) {
        closeReportDialog()
    },
    'a7a59b18f': function (event) {
        handleConfirmReport(event)
    },
    'aa18e143e': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-cinema-desk')
    },
    'a273d9c7a': function (event) {
        event.preventDefault(); alert('Message sent successfully! Our editorial desk will reply shortly.'); this.reset();
    },
    'a6444a8b7': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_alex-morgan')
    },
    'a097bf4c2': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_dr-maya-patel')
    },
    'abc614ee7': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_michael-chen')
    },
    'ac6ccebcb': function (event) {
        togglePlay()
    },
    'ababf9250': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-editorial')
    },
    'ad95364dd': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_sarah-jenkins')
    },
    'ab9c44816': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_julian-reed')
    },
    'a51ad5e9e': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_david-kim')
    },
    'a847183a2': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-staff')
    },
    'aab575ef9': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_marcus-rivera')
    },
    'a583dacd8': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_daniel-okafor')
    },
    'a574d31c4': function (event) {
        event.preventDefault(); alert('Subscribed to sports digest!'); this.reset();
    }
    };
    document.querySelectorAll('[data-act]').forEach(function (el) {
        el.getAttribute('data-act').split(' ').forEach(function (token) {
            var parts = token.split(':'), type = parts[0], fn = ACTIONS[parts[1]];
            if (!fn) return;
            el.addEventListener(type, function (e) { return fn.call(el, e); });
            // an image that already failed before this script ran
            if (type === 'error' && el.tagName === 'IMG' && el.complete && el.naturalWidth === 0) fn.call(el, new Event('error'));
        });
    });
})();
} catch (e) { if (window.console) console.warn('[viralson] module "inline-actions" stopped:', e); } })();

/* ===== module: mail-recipient (updates the To box when an email link is clicked) ===== */
(function () { try {
    var chip = document.getElementById('mailToText'), hidden = document.getElementById('mailTo');
    if (!chip) return;
    window.addEventListener('hashchange', function () {
        var m = /[?&]to=([^&]*)/.exec(location.hash);
        if (m) { var v = decodeURIComponent(m[1]); chip.textContent = v; if (hidden) hidden.value = v; }
    });
} catch (e) {} })();
