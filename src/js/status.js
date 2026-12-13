/* =========================================
   ALERT Tool: status indicator and update check
   Copyright © 2025-2026 Casey Bond
   Part of ALERT Nursing Risk Assessment Tool
   MIT License - https://opensource.org/licenses/MIT
   ========================================= */

// The pill in the top right says which copy of the tool this is and whether it is current.
//
// It is deliberately not a "Secure" badge. A page cannot vouch for itself: anyone able to
// tamper with the tool could tamper with its tick as well. What it can report truthfully is
// what it can see - where it was loaded from, whether something has wrapped it in a frame,
// whether the browser is enforcing its content policy, and whether a newer version has been
// published. Those catch the things that actually happen: a tab left open across a release
// (the tool is used around the clock), an old mirror, a saved copy opened from disk.
//
// Everything here is built with textContent. Nothing it shows comes from outside the tool,
// but the rule for this codebase is that nothing reaches innerHTML unescaped - see the guard
// test in test/interface.test.js.

import { $ } from './utils.js';
import { saveState } from './state.js';
import { setNotice, clearNotice, NOTICE_PRIORITY } from './notices.js';

// The addresses the tool is published at. Anything else - a Cloudflare preview deployment,
// which never updates, a file opened from disk, a lookalike - is not the official copy.
const OFFICIAL = [
    { origin: 'https://alert-project.github.io', path: '/alert-tool/' },
    { origin: 'https://alert-project.github.io', path: '/alert-tool-testing/' },
    { origin: 'https://alert-tool.pages.dev', path: '/' }
];

const CHECK_EVERY_MS = 10 * 60 * 1000;   // GitHub Pages caches files for 10 minutes
const MIN_GAP_MS = 60 * 1000;             // focus and visibility can fire in bursts

const meta = (name) => document.querySelector(`meta[name="${name}"]`)?.content || '';

export function isOfficialAddress(loc = window.location) {
    const path = (loc.pathname || '').toLowerCase();
    return OFFICIAL.some(o => loc.origin === o.origin && path.startsWith(o.path));
}

// Whether the browser is actually enforcing the policy, not merely whether the tag is there.
// The policy forbids eval, so building a function from a string must fail; if it succeeds,
// the policy is missing or not being applied. The browser logs one refusal to the console
// each load: that line is this check working.
export function policyEnforced() {
    const tag = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
    if (!tag || !/script-src 'self'(;|$)/.test(tag.content)) return false;
    try { new Function('return 1'); return false; } catch (e) { return true; }
}

const state = {
    official: true,
    framed: false,
    policy: true,
    update: 'checking',   // 'checking' | 'current' | 'available' | 'unknown'
    lastCheck: 0
};

function checks() {
    return [
        {
            ok: state.official,
            yes: 'Official address',
            no: 'Not the official address - this may be an old or copied version. Open the tool from its usual link.'
        },
        {
            ok: !state.framed,
            yes: 'Not inside another website',
            no: 'Running inside another website. Open the tool directly from its usual link.'
        },
        {
            ok: state.policy,
            yes: 'Content protection on',
            no: 'Content protection is not active in this browser.'
        },
        {
            ok: state.update === 'current',
            pending: state.update === 'checking',
            yes: 'Up to date',
            no: state.update === 'available'
                ? 'A newer version has been published. Reload when you are between patients.'
                : state.update === 'checking'
                    ? 'Checking for updates...'
                    : 'Could not check for updates (offline, or not the official address).'
        }
    ];
}

function render() {
    const pill = $('statusPill');
    const panel = $('statusPanel');
    if (!pill || !panel) return;

    const list = checks();
    const problem = list.some(c => !c.ok && !c.pending);
    const version = meta('alert-version') || 'ALERT';
    const pilot = /alert-tool-testing/i.test(window.location.pathname) ? ' pilot' : '';

    // One symbol in a small box - the header is no place for a version number. The words go
    // to the tooltip and to screen readers, and the version to the top of the panel.
    let mark, words;
    // The one state that asks something of the user says so in words, in the header itself:
    // an icon alone is easy to miss on a tool that stays open all shift.
    if (state.update === 'available') { mark = null; words = 'A newer version is available - tap for details'; }
    else if (problem) { mark = '!'; words = 'A check needs attention - tap for details'; }
    else if (list.every(c => c.ok)) { mark = '✓'; words = 'Official copy, up to date - tap for details'; }
    else { mark = '…'; words = 'Checking - tap for details'; }

    if (mark) {
        pill.textContent = mark;
    } else {
        // Full sentence on a wide screen; on a phone the header has no room for it, so just
        // "Update" - the notice below the header carries the rest.
        const long = document.createElement('span');
        long.className = 'status-words-long';
        long.textContent = 'Update available, reload between patients';
        const short = document.createElement('span');
        short.className = 'status-words-short';
        short.textContent = 'Update';
        pill.replaceChildren('↻', long, short);   // the gap is CSS: flex drops a bare space
    }
    pill.title = words;
    pill.setAttribute('aria-label', `ALERT tool status: ${words}`);
    pill.classList.toggle('status-ok', !problem && list.every(c => c.ok));
    pill.classList.toggle('status-warn', problem);
    pill.classList.toggle('status-update', state.update === 'available');

    panel.replaceChildren();
    const head = document.createElement('div');
    head.className = 'status-head';
    head.textContent = `ALERT Tool ${version}${pilot}`;
    panel.appendChild(head);
    const ul = document.createElement('ul');
    ul.className = 'status-checks';
    list.forEach(c => {
        const li = document.createElement('li');
        li.className = c.ok ? 'ok' : (c.pending ? 'pending' : 'warn');
        const mark = document.createElement('span');
        mark.className = 'status-mark';
        mark.textContent = c.ok ? '✓' : (c.pending ? '…' : '⚠');
        const text = document.createElement('span');
        text.textContent = c.ok ? c.yes : c.no;
        li.append(mark, text);
        ul.appendChild(li);
    });
    panel.appendChild(ul);

    if (state.update === 'available') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn small';
        btn.id = 'statusReloadBtn';
        btn.textContent = 'Reload now';
        btn.addEventListener('click', reloadNow);
        panel.appendChild(btn);
    }

    const foot = document.createElement('p');
    foot.className = 'status-foot';
    // Says exactly what the checks cover and no more. The build id is for troubleshooting,
    // so it sits in the tooltip rather than in front of every clinician.
    foot.textContent = 'These checks confirm this is the official, current copy of the tool.';
    panel.title = `Build ${meta('alert-build') || 'unknown'}`;
    panel.appendChild(foot);
}

function reloadNow() {
    // What the form holds goes into this tab's session first, so the reload brings it back -
    // most of it. Some of what an import brings in (the previous bloods it compares against)
    // is not part of that, which is why the wording says "between patients".
    try { saveState(true); } catch (e) { /* reload regardless */ }
    window.location.reload();
}

// Reads version.json from the tool's own address. It sends nothing: a plain GET, with a
// timestamp only so that no cache answers in the server's place. The content policy allows
// connections to the tool's own address and nowhere else.
export async function checkForUpdate({ force = false } = {}) {
    const now = Date.now();
    if (!force && now - state.lastCheck < MIN_GAP_MS) return state.update;

    const mine = meta('alert-build');
    if (!state.official || !mine || typeof window.fetch !== 'function') {
        // No request was made, so this does not start the cooldown.
        state.update = 'unknown';
        render();
        return state.update;
    }
    state.lastCheck = now;
    try {
        const res = await window.fetch(`version.json?nc=${now}`, { cache: 'no-store', credentials: 'omit' });
        if (!res.ok) throw new Error(String(res.status));
        const published = await res.json();
        state.update = (published && published.build && published.build !== mine) ? 'available' : 'current';
    } catch (e) {
        // Offline, or the site unreachable. Says so rather than claiming to be current.
        state.update = 'unknown';
    }
    if (state.update === 'available') {
        setNotice('update-available', {
            priority: NOTICE_PRIORITY.UPDATE_AVAILABLE,
            tone: 'info',
            html: '<div class="notice-title">A new version of the ALERT tool is available</div>' +
                '<div class="notice-foot">Reload when you are between patients.</div>',
            actions: [
                { id: 'reload-update', label: 'Reload now', onClick: reloadNow },
                { id: 'dismiss-update', label: 'Later', onClick: () => clearNotice('update-available') }
            ]
        });
    }
    render();
    return state.update;
}

export function initStatus() {
    state.official = isOfficialAddress();
    state.framed = window.top !== window.self;
    state.policy = policyEnforced();
    state.update = 'checking';

    const pill = $('statusPill');
    const panel = $('statusPanel');
    if (pill && panel) {
        pill.addEventListener('click', () => {
            const open = panel.hidden;
            panel.hidden = !open;
            pill.setAttribute('aria-expanded', String(open));
            if (open) checkForUpdate();
        });
        document.addEventListener('click', (e) => {
            if (!panel.hidden && !panel.contains(e.target) && e.target !== pill) {
                panel.hidden = true;
                pill.setAttribute('aria-expanded', 'false');
            }
        });
    }
    render();

    checkForUpdate({ force: true });
    setInterval(() => checkForUpdate({ force: true }), CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
    });
    window.addEventListener('focus', () => checkForUpdate());
}

// For tests.
export function _statusState() { return state; }
