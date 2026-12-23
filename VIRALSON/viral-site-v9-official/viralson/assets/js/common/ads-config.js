/* ==========================================================================
   AD SLOTS  -  the ONLY file you edit to switch ads on
   --------------------------------------------------------------------------
   Slots are already placed on the pages (they stay invisible until configured):
     home-1, home-2        -> home page (2 slots)
     category-1, category-2 -> News, Entertainment, Technology, Sports, Lifestyle (2 slots each)
     post-1                -> every post / article page (1 slot, after the article)
     page-1                -> every other page (About, Community, Contact, Authors, ...)

   HOW TO TURN ON (Google AdSense)
     1. enabled: true
     2. adsenseClient: your publisher id, e.g. 'ca-pub-1234567890123456'
     3. For each slot paste the AdSense "ad unit" slot number (10 digits) in  adsenseSlot.
        (AdSense > Ads > By ad unit > Display ads > copy the data-ad-slot number)

   OTHER AD NETWORKS: paste the network's HTML/script code in  html  for that slot.

   PREVIEW WITHOUT ADS: open any page with  ?ads=preview  at the end of the address
   (example: index.html?ads=preview) to see where every slot is.
   ========================================================================== */
window.VIRALSON_ADS = {
    enabled: false,
    adsenseClient: '',          // 'ca-pub-XXXXXXXXXXXXXXXX'
    preview: false,             // true = always show empty placeholder boxes (for design checks)
    slots: {
        'home-1':     { adsenseSlot: '', format: 'auto', html: '' },
        'home-2':     { adsenseSlot: '', format: 'auto', html: '' },
        'category-1': { adsenseSlot: '', format: 'auto', html: '' },
        'category-2': { adsenseSlot: '', format: 'auto', html: '' },
        'post-1':     { adsenseSlot: '', format: 'auto', html: '' },
        'page-1':     { adsenseSlot: '', format: 'auto', html: '' }
    }
};
