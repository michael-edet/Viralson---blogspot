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
