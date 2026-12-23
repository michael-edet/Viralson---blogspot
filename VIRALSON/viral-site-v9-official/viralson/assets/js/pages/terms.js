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
