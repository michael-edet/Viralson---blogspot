/* Shared script: author-card-switch (used by several pages) */

(function () {
    var root = document.querySelector('.author-page'); if (!root) return;
    var KEY = 'viralson_author_card_style', btns = root.querySelectorAll('.ap-switch button');
    function apply(v) {
        root.setAttribute('data-card-style', v);
        btns.forEach(function (b) { var on = b.getAttribute('data-style') === v; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
    }
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    apply(saved === 'classic' || saved === 'modern' ? saved : 'modern');
    btns.forEach(function (b) { b.addEventListener('click', function () {
        var v = b.getAttribute('data-style'); apply(v); try { localStorage.setItem(KEY, v); } catch (e) {}
    }); });
})();
