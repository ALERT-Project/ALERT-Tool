/* =========================================
   ALERT Tool: runs first, in <head>
   Copyright © 2025-2026 Casey Bond
   Part of ALERT Nursing Risk Assessment Tool
   MIT License - https://opensource.org/licenses/MIT
   ========================================= */

// A file rather than an inline <script>, so the Content-Security-Policy in index.html can
// refuse every inline script - which is what stops injected markup from running.

// Never inside another site's frame. A page that framed the tool could lay its own controls
// over ours and have a clinician click or paste into something they cannot see. GitHub Pages
// cannot send the frame-ancestors header that would forbid it, so the page refuses itself:
// hidden at once, and handed the whole window if the browser allows.
if (window.top !== window.self) {
    document.documentElement.style.display = 'none';
    try { window.top.location = window.location.href; } catch (e) { /* stays hidden */ }
}

window.onerror = function (m, u, l, c, e) { console.error('GLOBAL ERROR: ' + m + ' line: ' + l, e); };
window.addEventListener('unhandledrejection', function (e) { console.error('PROMISE REJECTION: ' + e.reason); });
