/* Click / submit / error actions that used to be written inside the HTML tags.
   An element with data-act="click:a1b2c3d4" runs the matching function below. */
(function () {
    var ACTIONS = {
    'a37040b96': function (event) {
        quickSearch('Climate')
    },
    'aa038cd0b': function (event) {
        quickSearch('AI')
    },
    'a61bec4c8': function (event) {
        quickSearch('Phone')
    },
    'ab64da772': function (event) {
        quickSearch('Music')
    },
    'a3eb2e998': function (event) {
        quickSearch('Productivity')
    },
    'aa7166562': function (event) {
        event.preventDefault(); alert('Thank you! You have been added to our early access priority list. We will notify you when Member Accounts go live.'); this.reset();
    },
    'addb3e287': function (event) {
        navigator.clipboard.writeText(window.location.href); alert('Article URL copied to clipboard!');
    },
    'ad8200c73': function (event) {
        this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    'a3ecb9851': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-music-desk')
    },
    'a71e7fdba': function (event) {
        closeReportDialog()
    },
    'a7a59b18f': function (event) {
        handleConfirmReport(event)
    },
    'aa18e143e': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-cinema-desk')
    },
    'a273d9c7a': function (event) {
        event.preventDefault(); alert('Message sent successfully! Our editorial desk will reply shortly.'); this.reset();
    },
    'a6444a8b7': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_alex-morgan')
    },
    'a097bf4c2': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_dr-maya-patel')
    },
    'abc614ee7': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_michael-chen')
    },
    'ac6ccebcb': function (event) {
        togglePlay()
    },
    'ababf9250': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-editorial')
    },
    'ad95364dd': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_sarah-jenkins')
    },
    'ab9c44816': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_julian-reed')
    },
    'a51ad5e9e': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_david-kim')
    },
    'a847183a2': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_viral-son-staff')
    },
    'aab575ef9': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_marcus-rivera')
    },
    'a583dacd8': function (event) {
        toggleAuthorBio(this, 'authorBioExtended_daniel-okafor')
    },
    'a574d31c4': function (event) {
        event.preventDefault(); alert('Subscribed to sports digest!'); this.reset();
    }
    };
    document.querySelectorAll('[data-act]').forEach(function (el) {
        el.getAttribute('data-act').split(' ').forEach(function (token) {
            var parts = token.split(':'), type = parts[0], fn = ACTIONS[parts[1]];
            if (!fn) return;
            el.addEventListener(type, function (e) { return fn.call(el, e); });
            // an image that already failed before this script ran
            if (type === 'error' && el.tagName === 'IMG' && el.complete && el.naturalWidth === 0) fn.call(el, new Event('error'));
        });
    });
})();
