/* Enhanced JS Obfuscator Pro - pure obfuscation engine (Phase 12).
 * Browser: globalThis.JSObfuscator. Node: module.exports.
 */
(function (root) {
  'use strict';

function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 bytes';
  const k = 1024;
  if (bytes < k) return bytes + ' bytes';
  if (bytes < k * k) {
    const kb = bytes / k;
    return (kb % 1 === 0 ? kb.toFixed(0) : kb.toFixed(2).replace(/\.?0+$/, '')) + ' KB';
  }
  const mb = bytes / (k * k);
  return (mb % 1 === 0 ? mb.toFixed(0) : mb.toFixed(2).replace(/\.?0+$/, '')) + ' MB';
}

const RESERVED_NAMES = new Set([
  'this', 'arguments', 'console', 'window', 'document', 'Math', 'Date', 'JSON',
  'Object', 'Array', 'String', 'Number', 'Boolean', 'Function', 'Promise', 'Error',
  'parseInt', 'parseFloat', 'isNaN', 'undefined', 'null', 'true', 'false', 'eval',
  'return', 'function', 'if', 'else', 'for', 'while', 'switch', 'case', 'break',
  'continue', 'var', 'let', 'const', 'new', 'typeof', 'instanceof', 'in', 'of',
  'delete', 'void', 'try', 'catch', 'finally', 'throw', 'class', 'extends',
  'super', 'import', 'export', 'default', 'async', 'await', 'yield', 'static',
  'get', 'set', 'from', 'as', 'length', 'prototype', 'constructor', 'name'
]);

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function generateName(index) {
  // base-52: a-z, A-Z
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let n = index;
  let name = '';
  do {
    name = chars[n % chars.length] + name;
    n = Math.floor(n / chars.length) - 1;
  } while (n >= 0);
  return '_' + name;
}

function splitCodeStrings(code) {
  // Splits code into segments: { type: 'code'|'string'|'comment', value }
  // Handles single/double/template strings and // /* */ comments.
  const parts = [];
  let i = 0;
  let current = '';
  let mode = 'code'; // code | single | double | template | lineComment | blockComment
  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];

    if (mode === 'code') {
      if (ch === '/' && next === '/') {
        if (current) { parts.push({ type: 'code', value: current }); current = ''; }
        mode = 'lineComment';
        current = ch + next;
        i += 2;
        continue;
      }
      if (ch === '/' && next === '*') {
        if (current) { parts.push({ type: 'code', value: current }); current = ''; }
        mode = 'blockComment';
        current = ch + next;
        i += 2;
        continue;
      }
      if (ch === "'") {
        if (current) { parts.push({ type: 'code', value: current }); current = ''; }
        mode = 'single';
        current = ch;
        i += 1;
        continue;
      }
      if (ch === '"') {
        if (current) { parts.push({ type: 'code', value: current }); current = ''; }
        mode = 'double';
        current = ch;
        i += 1;
        continue;
      }
      if (ch === '`') {
        if (current) { parts.push({ type: 'code', value: current }); current = ''; }
        mode = 'template';
        current = ch;
        i += 1;
        continue;
      }
      current += ch;
      i += 1;
      continue;
    }

    if (mode === 'lineComment') {
      current += ch;
      i += 1;
      if (ch === '\n') {
        parts.push({ type: 'comment', value: current });
        current = '';
        mode = 'code';
      }
      continue;
    }

    if (mode === 'blockComment') {
      current += ch;
      i += 1;
      if (ch === '*' && next === '/') {
        current += next;
        i += 1;
        parts.push({ type: 'comment', value: current });
        current = '';
        mode = 'code';
      }
      continue;
    }

    // string modes
    current += ch;
    i += 1;
    if (ch === '\\') {
      if (i < code.length) {
        current += code[i];
        i += 1;
      }
      continue;
    }
    if ((mode === 'single' && ch === "'") ||
        (mode === 'double' && ch === '"') ||
        (mode === 'template' && ch === '`')) {
      parts.push({ type: 'string', value: current });
      current = '';
      mode = 'code';
    }
  }

  if (current) {
    if (mode === 'code') parts.push({ type: 'code', value: current });
    else if (mode === 'lineComment' || mode === 'blockComment') parts.push({ type: 'comment', value: current });
    else parts.push({ type: 'string', value: current });
  }
  return parts;
}

function collectDeclaredNames(code) {
  const parts = splitCodeStrings(code);
  const codeOnly = parts.filter((p) => p.type === 'code').map((p) => p.value).join('\n');
  const names = [];
  const seen = new Set();

  function addName(name) {
    if (!name || RESERVED_NAMES.has(name) || name.charAt(0) === '_' || seen.has(name)) return;
    seen.add(name);
    names.push(name);
  }

  const declRe = /\b(?:var|let|const)\s+([^;=]+)/g;
  let m;
  while ((m = declRe.exec(codeOnly)) !== null) {
    const chunk = m[1];
    chunk.split(',').forEach((part) => {
      const nameMatch = part.trim().match(/^([A-Za-z_$][A-Za-z0-9_$]*)/);
      if (nameMatch) addName(nameMatch[1]);
    });
  }

  const fnRe = /\bfunction\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/g;
  while ((m = fnRe.exec(codeOnly)) !== null) {
    addName(m[1]);
  }

  return names;
}

function renameVariablesInCode(code) {
  const names = collectDeclaredNames(code);
  if (names.length === 0) return code;

  const map = new Map();
  names.forEach((name, idx) => {
    map.set(name, generateName(idx));
  });

  const parts = splitCodeStrings(code);
  return parts.map((part) => {
    if (part.type !== 'code') return part.value;
    let out = part.value;
    map.forEach((newName, oldName) => {
      const re = new RegExp('(^|[^\\w$.])(' + escapeRegExp(oldName) + ')(?![\\w$])', 'g');
      out = out.replace(re, function (_m, prefix) {
        return prefix + newName;
      });
    });
    return out;
  }).join('');
}

function compactCode(code) {
  // Simple v1 compaction: preserve strings/comments by tokenizing.
  const parts = splitCodeStrings(code);
  let out = parts.map((part) => {
    if (part.type === 'comment') {
      // Drop comments during compaction for smaller/cleaner output.
      return '';
    }
    if (part.type !== 'code') return part.value;
    let s = part.value;
    s = s.replace(/[ \t]+/g, ' ');
    s = s.replace(/\s*\n\s*/g, '\n');
    s = s.replace(/\s*([{};,()=:+\-*/<>!&|?[\]])\s*/g, '$1');
    // Restore required spaces around keywords/operators where compaction breaks syntax.
    s = s.replace(/\b(return|throw|new|delete|typeof|void|case|in|of|instanceof|yield|await)\b(?=[A-Za-z0-9_$({\["'`!+\-])/g, '$1 ');
    s = s.replace(/\belse\b(?=[A-Za-z0-9_$({\["'`!+\-])/g, 'else ');
    s = s.replace(/\}(catch|finally|else)\b/g, '}$1 ');
    s = s.replace(/\)(catch)\b/g, ')$1 ');
    s = s.replace(/\n{2,}/g, '\n');
    return s;
  }).join('');

  return out.trim();
}

function encodeStringToHexLiteral(str) {
  // str includes quotes/backticks; return a double-quoted JS string literal with \xNN escapes.
  let inner = str.slice(1, -1);
  // Unescape common escapes minimally for re-encoding (best-effort v1).
  // If this looks too risky, fallback to original.
  try {
    // Only re-encode simple single/double quoted literals without template interpolation.
    if (str.charAt(0) === '`') return str;
    const raw = (new Function('return ' + str))();
    if (typeof raw !== 'string') return str;
    let hex = '';
    for (let i = 0; i < raw.length; i++) {
      const code = raw.charCodeAt(i);
      if (code < 256) {
        const h = code.toString(16).padStart(2, '0');
        hex += '\\x' + h;
      } else {
        // keep unicode as escaped unicode
        const h = code.toString(16).padStart(4, '0');
        hex += '\\u' + h;
      }
    }
    return '"' + hex + '"';
  } catch (_e) {
    return str;
  }
}

function applyStringArray(code) {
  try {
    const parts = splitCodeStrings(code);
    const strings = [];
    const rebuilt = parts.map((part, idx) => {
      if (part.type !== 'string') return part.value;
      const val = part.value;

      // Skip template literals with interpolation.
      if (val.charAt(0) === '`' && val.indexOf('${') !== -1) {
        return val;
      }

      // Skip object keys: if next non-space code char is ':'
      let j = idx + 1;
      let nextNonSpace = '';
      while (j < parts.length) {
        if (parts[j].type !== 'code') { j++; continue; }
        const m = parts[j].value.match(/^\s*(.)/);
        if (m) { nextNonSpace = m[1]; break; }
        j++;
      }
      if (nextNonSpace === ':') {
        return val;
      }

      // Skip likely regex-adjacent cases (best-effort v1).
      let p = idx - 1;
      let prevNonSpace = '';
      while (p >= 0) {
        if (parts[p].type !== 'code') { p--; continue; }
        const trimmed = parts[p].value.replace(/\s+$/g, '');
        if (trimmed.length > 0) { prevNonSpace = trimmed.charAt(trimmed.length - 1); break; }
        p--;
      }
      // Heuristic: after these chars a string literal is unlikely in valid code,
      // but a regex could appear after '(' ',' '=' ':' '[' '!' '&' '|' '?' ';' '{' '}' '\n'
      // We do NOT skip based on prev; keep only the ':' key guard above.

      const encoded = encodeStringToHexLiteral(val);
      if (encoded === val) return val;
      const idxOut = strings.length;
      strings.push(encoded);
      return '_s[' + idxOut + ']';
    }).join('');

    if (strings.length === 0) return code;
    return 'var _s=[' + strings.join(',') + '];\n' + rebuilt;
  } catch (err) {
    console.warn('stringArray transform skipped:', err);
    return code;
  }
}

function injectDeadCode(code) {
  try {
    const decoys = [
      'var _d{n}=Math.random()>2?console.log("x"):null;',
      'if(false){var _u{n}=1;}',
      'var _f{n}=function(){return Math.PI*2;};',
      'var _t{n}=Date.now()<0?void 0:undefined;'
    ];
    const count = 3 + Math.floor(Math.random() * 3); // 3-5
    const parts = splitCodeStrings(code);

    // Collect safe insertion offsets within code segments only.
    const safeOffsets = [];
    let offset = 0;
    for (let p = 0; p < parts.length; p++) {
      const part = parts[p];
      if (part.type === 'code') {
        const re = /[;}]\s*/g;
        let m;
        while ((m = re.exec(part.value)) !== null) {
          safeOffsets.push(offset + m.index + m[0].length);
        }
      }
      offset += part.value.length;
    }

    if (safeOffsets.length === 0) {
      let suffix = '\n';
      for (let i = 0; i < count; i++) {
        suffix += decoys[i % decoys.length].replace(/\{n\}/g, String(i)) + '\n';
      }
      return code + suffix;
    }

    // Insert from right to left so offsets stay valid.
    const insertions = [];
    for (let i = 0; i < count; i++) {
      const pos = safeOffsets[Math.floor(Math.random() * safeOffsets.length)];
      const decoy = decoys[i % decoys.length].replace(/\{n\}/g, String(i));
      insertions.push({ pos: pos, text: decoy });
    }
    insertions.sort((a, b) => b.pos - a.pos);

    let out = code;
    insertions.forEach((ins) => {
      out = out.slice(0, ins.pos) + ins.text + out.slice(ins.pos);
    });
    return out;
  } catch (err) {
    console.warn('deadCode transform skipped:', err);
    return code;
  }
}

function applyControlFlow(code) {
  try {
    // v1: non-nested if (...) { ... } only; limited replacements.
    // Skip bodies containing return/break/continue/throw to preserve semantics.
    let count = 0;
    const max = 20;
    const re = /\bif\s*\(([^()]+|\([^()]*\))\)\s*\{([^{}]*)\}/g;
    return code.replace(re, function (match, cond, body) {
      if (count >= max) return match;
      if (/\b(return|break|continue|throw)\b/.test(body)) return match;
      // Also skip if it looks like an else-if chain start/end in a tricky way.
      count += 1;
      return '(function(){if(' + cond.trim() + '){' + body + '}})();';
    });
  } catch (err) {
    console.warn('controlFlow transform skipped:', err);
    return code;
  }
}

function applyCorsProtection(code) {
  const guard = "(function(){var _o=(typeof location!=='undefined'&&location&&location.origin)?location.origin:'';var _a=['localhost','127.0.0.1','file://'];if(_o&&!_a.some(function(s){return _o.indexOf(s)>-1;})){if(Math.random()>0.5){debugger;}}})();";
  return guard + '\n' + code;
}

const OPTION_DEFAULTS = {
  compact: 'true',
  controlFlow: 'false',
  deadCode: 'false',
  stringArray: 'true',
  renameVariables: 'true',
  corsProtection: 'true'
};

function normalizeOptions(options) {
  // Phase 11: fill missing keys from defaults, coerce any present non-'true' value to 'false'.
  const src = options && typeof options === 'object' ? options : {};
  const out = {};
  Object.keys(OPTION_DEFAULTS).forEach((k) => {
    if (!Object.prototype.hasOwnProperty.call(src, k)) {
      out[k] = OPTION_DEFAULTS[k];
    } else {
      const v = src[k];
      out[k] = (v === 'true' || v === true) ? 'true' : 'false';
    }
  });
  return out;
}

function obfuscateCode(code, options) {
  if (typeof code !== 'string') {
    throw new Error('Input code must be a string.');
  }
  const opts = normalizeOptions(options || {});
  let result = code;

  if (opts.renameVariables === 'true') {
    try { result = renameVariablesInCode(result); }
    catch (e) { console.warn('renameVariables transform skipped:', e); }
  }

  if (opts.stringArray === 'true') {
    result = applyStringArray(result);
  }

  if (opts.deadCode === 'true') {
    result = injectDeadCode(result);
  }

  if (opts.controlFlow === 'true') {
    result = applyControlFlow(result);
  }

  if (opts.compact === 'true') {
    try { result = compactCode(result); }
    catch (e) { console.warn('compact transform skipped:', e); }
  }

  if (opts.corsProtection === 'true') {
    result = applyCorsProtection(result);
  }

  return result;
}

  const api = {
    obfuscateCode,
    formatFileSize,
    normalizeOptions,
    renameVariablesInCode,
    compactCode,
    applyStringArray,
    injectDeadCode,
    applyControlFlow,
    applyCorsProtection,
    splitCodeStrings
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.JSObfuscator = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
