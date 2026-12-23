/* Shared script: header-search (used by several pages) */

// Header Navigation, Search, and Dark Mode Logic
(function() {
    // --- 1. Dark Mode Functionality ---
    const themeBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeBtn.setAttribute('title', 'Switch to light mode');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeBtn.setAttribute('title', 'Switch to dark mode');
        }
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateThemeIcon(currentTheme);
    document.addEventListener('viralson:themechange', function (e) { updateThemeIcon(e.detail.theme); });

    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const newTheme = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            if (window.viralsonTheme) { window.viralsonTheme.setManual(newTheme); } else { localStorage.setItem('viralson_theme', newTheme); }
            updateThemeIcon(newTheme);
        });
    }

    // --- 2. Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            if (navMenu.classList.contains('active')) {
                menuIcon.className = 'fas fa-times';
            } else {
                menuIcon.className = 'fas fa-bars';
            }
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('header')) {
                navMenu.classList.remove('active');
                if (menuIcon) menuIcon.className = 'fas fa-bars';
            }
        });
    }

    // --- 3. Site-Wide Search Functionality ---
    const searchModal = document.getElementById('searchModal');
    const searchOpenBtn = document.getElementById('searchOpenBtn');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchInput = document.getElementById('searchInput');
    const searchClearBtn = document.getElementById('searchClearBtn');
    const resultsList = document.getElementById('searchResultsList');
    const resultsSummary = document.getElementById('searchResultsSummary');
    const emptyState = document.getElementById('searchEmptyState');

    let searchData = [];
    let dataFetched = false;

    async function fetchSearchIndex() {
        if (dataFetched) return;
        try {
            window.__SITE_ROOT = document.documentElement.getAttribute('data-root') || '';
            const res = await fetch(window.__SITE_ROOT + 'assets/data/search-index.json');
            if (res.ok) {
                searchData = await res.json();
                dataFetched = true;
            }
        } catch (err) {
            console.warn('Could not load search index:', err);
        }
    }

    function openSearch() {
        fetchSearchIndex();
        searchModal.classList.add('open');
        searchModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 50);
    }

    function closeSearch() {
        searchModal.classList.remove('open');
        searchModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);
    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

    // Click outside modal card to close
    searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) {
            closeSearch();
        }
    });

    // Keyboard shortcuts: '/' or 'Cmd/Ctrl+K' to open, ESC to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchModal.classList.contains('open')) {
            closeSearch();
        } else if ((e.key === '/' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            e.preventDefault();
            openSearch();
        }
    });

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', function() {
            searchInput.value = '';
            searchClearBtn.style.display = 'none';
            executeSearch('');
            searchInput.focus();
        });
    }

    window.quickSearch = function(term) {
        searchInput.value = term;
        searchClearBtn.style.display = 'block';
        executeSearch(term);
    };

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.trim();
            searchClearBtn.style.display = query.length > 0 ? 'block' : 'none';
            executeSearch(query);
        });
    }

    function executeSearch(query) {
        if (!query || query.length < 2) {
            resultsList.innerHTML = '';
            resultsSummary.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        const qLower = query.toLowerCase();
        const matches = searchData.filter(item => {
            const inTitle = item.title.toLowerCase().includes(qLower);
            const inExcerpt = (item.excerpt || '').toLowerCase().includes(qLower);
            const inCategory = (item.category || '').toLowerCase().includes(qLower);
            const inTags = (item.tags || []).some(t => t.toLowerCase().includes(qLower));
            return inTitle || inExcerpt || inCategory || inTags;
        });

        emptyState.style.display = 'none';
        resultsSummary.style.display = 'block';
        resultsSummary.innerHTML = `Found <strong>${matches.length}</strong> result${matches.length === 1 ? '' : 's'} for "<strong>${escapeHtml(query)}</strong>"`;

        if (matches.length === 0) {
            resultsList.innerHTML = `
                <li class="search-no-results">
                    <i class="far fa-frown" style="font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--text-light);"></i>
                    <p>No matches found. Try searching for "climate", "foldable", "music", or "AI".</p>
                </li>
            `;
            return;
        }

        resultsList.innerHTML = matches.map(item => `
            <li class="search-result-item">
                <a href="${window.__SITE_ROOT + item.url.replace(/^\//, '') + (item.url.endsWith('/') ? 'index.html' : '')}" class="search-result-link">
                    <div class="search-result-meta">
                        <span class="search-category-pill">${item.category}</span>
                        <span class="search-result-date">${item.date || ''}</span>
                    </div>
                    <h4 class="search-result-title">${highlightMatch(item.title, query)}</h4>
                    <p class="search-result-excerpt">${highlightMatch(item.excerpt || '', query)}</p>
                </a>
            </li>
        `).join('');
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function highlightMatch(text, query) {
        if (!text || !query) return escapeHtml(text || '');
        const escaped = escapeHtml(text);
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return escaped.replace(regex, '<mark class="search-highlight">$1</mark>');
    }
})();
