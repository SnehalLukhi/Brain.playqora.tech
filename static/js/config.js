// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23396527670',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'playqora.tech_reward',
        interstitial: 'playqora.tech_inter',
        anchor: 'playqora.tech_anchor', // sticks to the bottom of the screen
        bfg_top: 'playqora.tech_d1',
        bfg_quiz_home: 'playqora.tech_d2',
        bfg_quiz_start: 'playqora.tech_d2',
        bfg_result: 'playqora.tech_d3',
        bfg_content: 'playqora.tech_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
