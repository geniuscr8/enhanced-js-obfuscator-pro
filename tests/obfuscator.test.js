'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  obfuscateCode,
  formatFileSize,
  normalizeOptions,
  renameVariablesInCode,
  compactCode
} = require('../src/obfuscator.js');

const ALL_OFF = {
  compact: 'false',
  controlFlow: 'false',
  deadCode: 'false',
  stringArray: 'false',
  renameVariables: 'false',
  corsProtection: 'false'
};

function options(overrides) {
  return Object.assign({}, ALL_OFF, overrides || {});
}

function runWithCapturedConsole(code) {
  const captured = [];
  const original = console.log;
  console.log = (...args) => captured.push(args.join(' '));
  try {
    eval(code);
  } finally {
    console.log = original;
  }
  return captured.join('|');
}

test('formatFileSize: zero and byte scale', () => {
  assert.equal(formatFileSize(0), '0 bytes');
  assert.equal(formatFileSize(512), '512 bytes');
});

test('formatFileSize: KB and MB scales', () => {
  assert.equal(formatFileSize(1024), '1 KB');
  assert.equal(formatFileSize(1536), '1.5 KB');
  assert.equal(formatFileSize(1048576), '1 MB');
});

test('normalizeOptions: defaults, coercion, explicit false', () => {
  const defaults = normalizeOptions({});
  assert.equal(defaults.compact, 'true');
  assert.equal(defaults.corsProtection, 'true');
  const coerced = normalizeOptions({ compact: 'false', deadCode: true, controlFlow: 'weird' });
  assert.equal(coerced.compact, 'false');
  assert.equal(coerced.deadCode, 'true');
  assert.equal(coerced.controlFlow, 'false');
});

test('renameVariables: replaces declared local name and preserves behavior', () => {
  const out = renameVariablesInCode('var x = 1; console.log(x);');
  assert.doesNotMatch(out, /\bvar x\b/);
  assert.equal(runWithCapturedConsole(out), '1');
});

test('renameVariables: reserved words untouched', () => {
  const out = renameVariablesInCode('var console = 1; console;');
  assert.match(out, /\bvar console\b/);
  assert.equal(eval('var console = 1; console;'), 1);
});

test('compact: removes redundant whitespace', () => {
  assert.equal(compactCode('a   =    1 ;'), 'a=1;');
});

test('stringArray: hex-encoded literals and eval round-trip', () => {
  const out = obfuscateCode('var s = "hi"; console.log(s);', options({ stringArray: 'true' }));
  assert.ok(out.includes('\\x68'));
  assert.equal(runWithCapturedConsole(out), 'hi');
});

test('deadCode: output stays eval-able with original result', () => {
  const out = obfuscateCode('var s = "ok"; console.log(s);', options({ deadCode: 'true' }));
  assert.equal(runWithCapturedConsole(out), 'ok');
});

test('controlFlow: wraps non-nested if block in IIFE', () => {
  const out = obfuscateCode('if (true) { console.log("cf"); }', options({ controlFlow: 'true' }));
  assert.ok(out.includes('(function(){if('));
  assert.equal(runWithCapturedConsole(out), 'cf');
});

test('corsProtection: guard IIFE prepended', () => {
  const out = obfuscateCode('console.log("guard");', options({ corsProtection: 'true' }));
  assert.ok(out.startsWith('(function(){'));
  assert.ok(out.includes('typeof location'));
  assert.equal(runWithCapturedConsole(out), 'guard');
});

test('all options together: representative function round-trip', () => {
  const src = 'function greet(name){ if(name){ return "Hello, " + name; } return "Hi"; } console.log(greet("World"));';
  const out = obfuscateCode(src, {
    compact: 'true',
    controlFlow: 'true',
    deadCode: 'true',
    stringArray: 'true',
    renameVariables: 'true',
    corsProtection: 'true'
  });
  assert.equal(runWithCapturedConsole(out), runWithCapturedConsole(src));
  assert.equal(runWithCapturedConsole(out), 'Hello, World');
});

test('idempotency: obfuscating twice does not corrupt output', () => {
  const src = 'function add(a, b){ var r = a + b; return r; } console.log(add(2, 3));';
  const first = obfuscateCode(src, options({ compact: 'true', renameVariables: 'true', stringArray: 'true' }));
  const second = obfuscateCode(first, options({ compact: 'true', renameVariables: 'true', stringArray: 'true' }));
  assert.equal(runWithCapturedConsole(first), '5');
  assert.equal(runWithCapturedConsole(second), '5');
});

test('input validation: non-string input throws', () => {
  assert.throws(() => obfuscateCode(undefined), /Input code must be a string/);
});
