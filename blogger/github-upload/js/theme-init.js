/* Shared script: theme-init
   Automatic day / night theme (runs first, inside <head>, so there is no flash).
   Light theme = daytime, dark theme = night time, using the visitor's own clock and time zone.
   6:30 PM (18:30 in 24-hour format) -> dark theme   |   6:30 AM (06:30) -> light theme
   If the visitor taps the theme button, their choice is kept until the next sunrise / sunset. */
(function () {
    var DAY_START = { h: 6, m: 30 };     // light theme starts: 06:30  (6:30 AM)
    var NIGHT_START = { h: 18, m: 30 };  // dark theme starts:  18:30  (6:30 PM)
    var KEY = 'viralson_theme_choice';

    function minutes(d) { return d.getHours() * 60 + d.getMinutes(); }
    function isNight(d) {
        var t = minutes(d);
        return t >= NIGHT_START.h * 60 + NIGHT_START.m || t < DAY_START.h * 60 + DAY_START.m;
    }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    // a "period" is one day-time or one night-time, e.g. "night-2026-12-13"
    function periodId(d) {
        var night = isNight(d), ref = new Date(d.getTime());
        if (night && minutes(d) < DAY_START.h * 60 + DAY_START.m) ref.setDate(ref.getDate() - 1);
        return (night ? 'night-' : 'day-') + ref.getFullYear() + '-' + pad(ref.getMonth() + 1) + '-' + pad(ref.getDate());
    }
    function autoTheme(d) { return isNight(d || new Date()) ? 'dark' : 'light'; }
    function read() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
    function currentTheme(d) {
        d = d || new Date();
        var c = read();
        if (c && c.period === periodId(d) && (c.theme === 'dark' || c.theme === 'light')) return c.theme;
        return autoTheme(d);
    }
    function apply(theme, announce) {
        document.documentElement.setAttribute('data-theme', theme);
        if (announce) document.dispatchEvent(new CustomEvent('viralson:themechange', { detail: { theme: theme } }));
    }

    apply(currentTheme(), false);

    window.viralsonTheme = {
        isNight: isNight,
        autoTheme: autoTheme,
        periodId: periodId,
        current: currentTheme,
        isManual: function () { var c = read(); return !!(c && c.period === periodId(new Date())); },
        setManual: function (theme) {
            try { localStorage.setItem(KEY, JSON.stringify({ theme: theme, period: periodId(new Date()) })); } catch (e) {}
            apply(theme, true);
        }
    };

    // When sunrise / sunset passes while the page is open, switch automatically.
    var last = periodId(new Date());
    setInterval(function () {
        var now = new Date(), p = periodId(now);
        if (p !== last) { last = p; apply(currentTheme(now), true); }
    }, 30000);
})();
