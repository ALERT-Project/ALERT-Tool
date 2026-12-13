// Finds every place the tool writes markup - `x.innerHTML = ...`, `x.outerHTML = ...`,
// insertAdjacentHTML(...) and the `html:` of a notice - and returns each value interpolated
// into it with ${...}. The guard test in interface.test.js holds every one of those to a rule:
// escaped with escapeHtml(), or listed as the tool's own wording with a reason.
//
// A small hand-rolled scanner rather than a parser dependency: it only has to understand
// strings, template literals and bracket depth well enough to find where a value ends.

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function sourceFiles() {
    const dirs = ['src/js', 'plugins'];
    return dirs.flatMap(d => readdirSync(join(root, d))
        .filter(f => f.endsWith('.js'))
        .map(f => join(root, d, f)));
}

// Reads one expression starting at i. Stops at a top-level terminator. Returns the index it
// stopped at and every ${...} found inside template literals along the way, innermost and
// outermost alike.
function readExpression(src, i, terminators) {
    const found = [];
    let depth = 0;
    while (i < src.length) {
        const c = src[i];
        if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) return { end: src.length, found }; continue; }
        if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 2; continue; }
        if (c === '"' || c === "'") { i = skipString(src, i, c); continue; }
        if (c === '`') { const r = readTemplate(src, i); found.push(...r.found); i = r.end; continue; }
        if (c === '(' || c === '[' || c === '{') depth++;
        else if (c === ')' || c === ']' || c === '}') {
            if (depth === 0 && terminators.includes(c)) return { end: i, found };
            depth--;
        } else if (depth === 0 && terminators.includes(c)) return { end: i, found };
        i++;
    }
    return { end: i, found };
}

function skipString(src, i, q) {
    i++;
    while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; i++; }
    return i + 1;
}

function readTemplate(src, i) {
    const found = [];
    i++; // opening backtick
    while (i < src.length && src[i] !== '`') {
        if (src[i] === '\\') { i += 2; continue; }
        if (src[i] === '$' && src[i + 1] === '{') {
            const start = i + 2;
            const r = readExpression(src, start, ['}']);
            found.push(src.slice(start, r.end).trim());
            found.push(...r.found);
            i = r.end + 1;
            continue;
        }
        i++;
    }
    return { end: i + 1, found };
}

export function htmlInterpolations() {
    const out = [];
    for (const file of sourceFiles()) {
        const src = readFileSync(file, 'utf8');
        const rel = relative(root, file);
        const sinks = [
            { re: /\.(?:inner|outer)HTML\s*\+?=(?!=)/g, terms: [';'] },
            { re: /insertAdjacentHTML\s*\(/g, terms: [')'] },
            { re: /\bhtml\s*:/g, terms: [',', '}'] },
            // Markup assembled in a variable first and assigned afterwards - the device rows,
            // the plan box. Named for what it holds: html, planHtml, rowHtml...
            { re: /\b\w*(?:html|Html|HTML)\s*\+?=(?!=)/g, terms: [';'] }
        ];
        for (const { re, terms } of sinks) {
            let m;
            while ((m = re.exec(src))) {
                const line = src.slice(0, m.index).split('\n').length;
                const { found } = readExpression(src, m.index + m[0].length, terms);
                found.forEach(expr => out.push({ file: rel, line, expr }));
            }
        }
    }
    return out;
}
