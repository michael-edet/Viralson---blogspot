/* Shared script: follow-button (used by several pages) */

(function () {
    function fmt(n) { if (n < 1000) return String(n); if (n >= 10000) return Math.round(n / 1000) + 'k'; return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'; }
    var btns = document.querySelectorAll('.follow-btn');
    function get(slug) { try { return localStorage.getItem('viralson_follow_' + slug) === '1'; } catch (e) { return false; } }
    function set(slug, on) { try { if (on) localStorage.setItem('viralson_follow_' + slug, '1'); else localStorage.removeItem('viralson_follow_' + slug); } catch (e) {} }
    function paint(b) {
        var slug = b.getAttribute('data-author'), base = parseInt(b.getAttribute('data-base'), 10), on = get(slug);
        b.classList.toggle('following', on); b.setAttribute('aria-pressed', on);
        b.innerHTML = '<i class="fas ' + (on ? 'fa-user-check' : 'fa-user-plus') + '"></i><span>' + (on ? 'Following' : 'Follow') + '</span>';
        document.querySelectorAll('[data-followers-for="' + slug + '"]').forEach(function (el) {
            el.textContent = el.hasAttribute('data-suffix') ? fmt(base + (on ? 1 : 0)) + el.getAttribute('data-suffix') : fmt(base + (on ? 1 : 0));
        });
    }
    btns.forEach(function (b) { paint(b); b.addEventListener('click', function () { set(b.getAttribute('data-author'), !get(b.getAttribute('data-author'))); btns.forEach(paint); }); });
})();
