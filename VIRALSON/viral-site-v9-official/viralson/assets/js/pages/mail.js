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
window.VIRALSON_MAIL = {
    endpoint: '',
    endpointFormat: 'form',
    googleClientId: '',
    requireVerified: false
};

(function () {
    var cfg = window.VIRALSON_MAIL;
    var $ = function (id) { return document.getElementById(id); };
    var form = $('mailForm'), from = $('mailFrom'), to = $('mailTo'), subject = $('mailSubject'), body = $('mailBody');
    var toText = $('mailToText'), toPick = $('mailToPick'), toEdit = $('mailToEdit');
    var verifyState = $('mailVerifyState'), googleBox = $('mailGoogleBox'), googleNote = $('mailGoogleNote');
    var statusEl = $('mailStatus'), panel = $('mailFallback'), done = $('mailDone');
    var verified = false, idToken = '';

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function qs(name) { var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; }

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
