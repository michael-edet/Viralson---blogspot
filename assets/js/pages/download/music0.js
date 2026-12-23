/* Scripts that belong only to the page: download/music0 */

(function() {
    const platforms = {
        youtube: {
            title: 'YouTube 4K Movie Preview',
            html: '<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;"><iframe src="https://www.youtube-nocookie.com/embed/L_LUpnjgPso?autoplay=0&rel=0&modestbranding=1" title="Movie Teaser Preview" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"></iframe></div>'
        },
        spotify: {
            title: 'Spotify Film Score Widget',
            html: '<div style="padding: 1rem; background: #121212; display: flex; justify-content: center; align-items: center; min-height: 352px;"><iframe style="border-radius:12px" src="https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>'
        },
        apple: {
            title: 'Apple Music Score Widget',
            html: '<div style="padding: 1rem; background: #1a1a1a; min-height: 350px; display: flex; align-items: center;"><iframe allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" frameborder="0" height="350" style="width:100%;max-width:660px;margin: 0 auto;overflow:hidden;border-radius:10px;" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" src="https://embed.music.apple.com/us/album/interstellar-original-motion-picture-soundtrack/939818817"></iframe></div>'
        },
        audiomack: {
            title: 'Audiomack Cinematic Theme Widget',
            html: '<div style="padding: 1.5rem; background: #1a1a1a; min-height: 320px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: #fff; text-align: center;"><i class="fas fa-headphones" style="font-size: 3rem; color: #ffa200; margin-bottom: 1rem;"></i><h3 style="margin-bottom: 0.5rem; color: #ffffff;">Stream "Echoes of Tomorrow" Theme</h3><p style="color: #aaa; margin-bottom: 1.5rem; max-width: 480px;">Listen to the orchestral main title score streamed in uncompressed fidelity.</p><audio controls style="width: 100%; max-width: 500px; margin-bottom: 1.5rem;"><source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" type="audio/mpeg">Your browser does not support audio element.</audio><a href="https://audiomack.com" target="_blank" rel="noopener noreferrer" class="btn" style="background: #ffa200; color: #000 !important; font-weight: 700;"><i class="fas fa-external-link-alt"></i> Stream on Audiomack</a></div>'
        }
    };

    const container = document.getElementById('cinemaPlayerAutomationContainer');
    const tabBtns = document.querySelectorAll('.media-tab-btn');

    function loadCinemaWidget(platformKey) {
        const platform = platforms[platformKey] || platforms.youtube;
        if (!container) return;

        tabBtns.forEach(btn => {
            if (btn.getAttribute('data-platform') === platformKey) {
                btn.classList.add('active');
                btn.style.background = 'var(--purple)';
                btn.style.color = '#ffffff';
                btn.style.borderColor = 'var(--purple)';
            } else {
                btn.classList.remove('active');
                btn.style.background = 'var(--surface-bg)';
                btn.style.color = 'var(--text-dark)';
                btn.style.borderColor = 'var(--border-color)';
            }
        });

        container.style.opacity = '0.5';
        setTimeout(() => {
            container.innerHTML = platform.html;
            container.style.opacity = '1';
        }, 120);
    }

    loadCinemaWidget('youtube');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            loadCinemaWidget(platform);
        });
    });
})();
