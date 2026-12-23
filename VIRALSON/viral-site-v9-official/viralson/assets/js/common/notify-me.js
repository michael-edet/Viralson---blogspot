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
