// ==UserScript==
// @name         Facebook Following-Only & No Reels (User 1)
// @namespace    https://github.com/Mugzy18
// @version      1.0
// @updateURL    https://github.com/Mugzy18/fb-clean/main/user1/fb-clean.user.js
// @downloadURL  https://github.com/Mugzy18/fb-clean/main/user1/fb-clean.user.js
// @match        *://*about:sanitized*
// @run-at       document-start
// ==/UserScript==

(function() {
    // 1. Force main home feed to chronological "Friends & Following" feed
    const url = new URL(window.location.href);
    if ((url.pathname === '/' || url.pathname === '/home.php') && url.searchParams.get('sk') !== 'h_chr') {
        url.searchParams.set('sk', 'h_chr');
        window.location.replace(url.toString());
        return;
    }

    // 2. Hide Reels, Stories, and Video tabs
    const style = document.createElement('style');
    style.textContent = `
        [aria-label*="Reels" i],
        [href*="/reel/"],
        [href*="/reels/"],
        [href*="/watch"],
        [data-pagelet*="Reels"],
        [aria-label*="Stories" i] {
            display: none !important;
        }
    `;
    document.documentElement.appendChild(style);
})();
