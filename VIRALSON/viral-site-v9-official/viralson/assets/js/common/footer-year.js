/* Shared script: footer-year (used by several pages) */

(function() {
    const yearEl = document.getElementById('footerCurrentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
})();
