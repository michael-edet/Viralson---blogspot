/* Shared script: ad-slots  (no need to edit - settings are in ads-config.js) */
(function () {
    var cfg = window.VIRALSON_ADS || {};
    var preview = !!cfg.preview || /[?&]ads=preview/.test(window.location.search);
    var slots = document.querySelectorAll('.ad-slot[data-ad-slot]');
    if (!slots.length) return;
    var adsenseLoaded = false;

    function loadAdsense() {
        if (adsenseLoaded) return; adsenseLoaded = true;
        var s = document.createElement('script');
        s.async = true; s.crossOrigin = 'anonymous';
        s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(cfg.adsenseClient);
        document.head.appendChild(s);
    }
    function runHtml(target, html) {            // inserts HTML and makes its <script> tags run
        var frag = document.createRange().createContextualFragment(html);
        target.appendChild(frag);
    }

    slots.forEach(function (box) {
        var id = box.getAttribute('data-ad-slot');
        var s = (cfg.slots || {})[id] || {};
        var body = box.querySelector('.ad-slot-body');
        var hasAdsense = cfg.adsenseClient && s.adsenseSlot;
        var live = cfg.enabled && (s.html || hasAdsense);

        if (live) {
            box.setAttribute('data-ad-state', 'live');
            if (s.html) { runHtml(body, s.html); }
            else {
                loadAdsense();
                var ins = document.createElement('ins');
                ins.className = 'adsbygoogle'; ins.style.display = 'block';
                ins.setAttribute('data-ad-client', cfg.adsenseClient);
                ins.setAttribute('data-ad-slot', s.adsenseSlot);
                ins.setAttribute('data-ad-format', s.format || 'auto');
                ins.setAttribute('data-full-width-responsive', 'true');
                body.appendChild(ins);
                try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
            }
        } else if (preview) {
            box.setAttribute('data-ad-state', 'preview');
            body.innerHTML = '<span class="ad-slot-demo"><i class="fas fa-rectangle-ad"></i> Ad slot <b>' + id + '</b><small>Set it up in assets/js/common/ads-config.js</small></span>';
        } else {
            box.hidden = true;           // nothing to show: the slot takes no space
        }
    });
})();
