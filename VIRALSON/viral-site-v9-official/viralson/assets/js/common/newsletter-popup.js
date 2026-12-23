/* Shared script: newsletter-popup (used by several pages) */

(function() {
    const COOKIE_NAME = 'viralson_newsletter_suppressed';
    const SUPPRESSION_DAYS = 14;      // days the popup stays hidden after it is closed
    const POPUP_DELAY_SECONDS = 10;   // seconds before the popup opens (it also opens at 50% scroll)
    const FORCE_SHOW = /[?&]newsletter=1/.test(window.location.search); // add ?newsletter=1 to the address to test it

    // Check if on home/index page
    const path = window.location.pathname;
    const isIndexPage = document.body.getAttribute('data-page') === 'home';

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
