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
window.VIRALSON_MAILCHIMP = {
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
