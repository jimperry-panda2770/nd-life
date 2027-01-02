'use strict';
// Finds mistakes in the code. Run with: npm run lint. Fitted to ND Life from the one in PWA-Template.
// ND Life is many scripts that share one set of names, so a name made in one file and used in another isn't a mistake.
// The names are read from the files themselves each time, and a new file needs nothing here.
const fs = require('node:fs'), path = require('node:path'), espree = require('espree');
const names = list => Object.fromEntries(list.split(/\s+/).map(name => [name, 'readonly']));
const PHASER = 'phaser.min.js', APART = new Set([PHASER, 'sw.js', 'eslint.config.js', 'playwright.config.js']);

const within = p => (!p ? [] : p.type === 'Identifier' ? [p.name] : p.type === 'ObjectPattern' ? p.properties.flatMap(x => within(x.value || x.argument)) : p.type === 'ArrayPattern' ? p.elements.flatMap(within) : within(p.left || p.argument));
const made = file => { try { return espree.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'), { ecmaVersion: 2024 }).body.flatMap(n => (n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => within(d.id)) : n.id ? [n.id.name] : [])); } catch { return []; } }; // check:syntax reports a file that can't be read
const game = Object.fromEntries(fs.readdirSync(__dirname).filter(f => f.endsWith('.js') && !APART.has(f)).flatMap(made).map(name => [name, 'writable']));
Object.assign(game, { APP: 'readonly', Kit: 'readonly', Beta: 'readonly', Phaser: 'readonly', onClose: 'writable' }); // made without a name of their own at the top of a file

const browser = names('self window document navigator location localStorage indexedDB caches crypto fetch console matchMedia getComputedStyle addEventListener removeEventListener dispatchEvent setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame structuredClone URL Blob FormData Event MessageChannel AbortSignal Request Response SpeechSynthesisUtterance Image Audio Storage DOMException MutationObserver ResizeObserver NodeFilter innerWidth innerHeight devicePixelRatio performance history HTMLDialogElement CanvasRenderingContext2D Path2D File FileReader TextEncoder TextDecoder DOMParser btoa atob CSS');
const node = names('require module process __dirname console setTimeout clearTimeout setInterval clearInterval Buffer URL structuredClone fetch AbortSignal');

const rules = {
  'no-undef': 'error', 'no-dupe-keys': 'error', 'no-dupe-args': 'error', 'no-dupe-else-if': 'error', 'no-duplicate-case': 'error',
  'no-unreachable': 'error', 'no-const-assign': 'error', 'no-func-assign': 'error', 'no-import-assign': 'error', 'no-self-assign': 'error', 'no-self-compare': 'error', 'no-cond-assign': 'error', 'no-constant-condition': 'error',
  'no-empty': 'error', 'no-fallthrough': 'error', 'no-sparse-arrays': 'error', 'no-unsafe-finally': 'error', 'no-unsafe-negation': 'error', 'no-unsafe-optional-chaining': 'error', 'no-invalid-regexp': 'error', 'no-prototype-builtins': 'error',
  'use-isnan': 'error', 'valid-typeof': 'error', 'getter-return': 'error', 'no-setter-return': 'error', 'no-loss-of-precision': 'error', 'no-async-promise-executor': 'error', 'no-promise-executor-return': 'off', 'no-shadow-restricted-names': 'error',
  eqeqeq: ['error', 'always', { null: 'ignore' }], 'no-var': 'error',
  // Only a reminder: something left over that nothing uses. It doesn't stop a merge.
  'no-unused-vars': ['warn', { vars: 'local', args: 'none', caughtErrors: 'all' }],
  // Safety: never run text as code, and never clear storage that our other apps share.
  'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', 'no-script-url': 'error', 'no-debugger': 'error',
  'no-restricted-properties': ['error',
    { object: 'document', property: 'write', message: 'Build page parts with textContent instead.' },
    { object: 'localStorage', property: 'clear', message: 'All our apps share this storage. Remove only this app’s own keys.' },
    { object: 'indexedDB', property: 'deleteDatabase', message: 'This would erase people’s information.' }],
  'no-restricted-globals': ['error', { name: 'alert', message: 'Use open or toast.' }, { name: 'confirm', message: 'Use the question in sure.js.' }, { name: 'prompt', message: 'Use a form in a screen.' }]
};

module.exports = [
  { ignores: ['node_modules/', 'test-results/', 'playwright-report/', 'blob-report/', PHASER] }, // Phaser is other people's code, kept exactly as it came
  { files: ['*.js'], ignores: ['eslint.config.js', 'playwright.config.js'], languageOptions: { ecmaVersion: 2024, sourceType: 'script', globals: { ...browser, ...game } }, rules: { ...rules, 'no-console': ['error', { allow: ['error'] }] } },
  { files: ['sw.js'], languageOptions: { globals: names('importScripts') } },
  { files: ['eslint.config.js', 'playwright.config.js', 'scripts/**/*.js', 'tests/**/*.js'], languageOptions: { ecmaVersion: 2024, sourceType: 'commonjs', globals: node }, rules },
  // Browser tests hand some code to the page, so they use the game's names too.
  { files: ['tests/browser/**/*.js'], languageOptions: { globals: { ...browser, ...game } } }
];
