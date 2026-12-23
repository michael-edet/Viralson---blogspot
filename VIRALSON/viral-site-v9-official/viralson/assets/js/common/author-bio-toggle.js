/* Shared script: author-bio-toggle (used by several pages) */

if (typeof window.toggleAuthorBio !== 'function') {
    window.toggleAuthorBio = function(btn, targetId) {
        const extendedEl = document.getElementById(targetId);
        if (!extendedEl) return;
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const labelEl = btn.querySelector('.bio-toggle-label');
        const iconEl = btn.querySelector('.bio-toggle-icon');

        if (isExpanded) {
            extendedEl.style.display = 'none';
            btn.setAttribute('aria-expanded', 'false');
            btn.classList.remove('expanded');
            if (labelEl) labelEl.textContent = 'Read Full Biography';
            if (iconEl) iconEl.className = 'fas fa-chevron-down bio-toggle-icon';
        } else {
            extendedEl.style.display = 'block';
            btn.setAttribute('aria-expanded', 'true');
            btn.classList.add('expanded');
            if (labelEl) labelEl.textContent = 'Collapse Biography';
            if (iconEl) iconEl.className = 'fas fa-chevron-up bio-toggle-icon';
        }
    };
}
