# Enhanced JS Obfuscator Pro

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/status-Active-brightgreen.svg)

Advanced, browser-based JavaScript obfuscation tool with CORS proxy fetching, HTML script extraction, and a live code analyzer — **runs entirely in your browser**. No server, no build step, no dependencies, no upload: your source code stays on your device from input to output.

## Features

### Obfuscation
- Base-52 identifier renaming with reserved-word and string awareness
- Whitespace/syntax-aware compaction
- Hex-escaped string literal array (`\xNN`) with object-key and template guards
- Dead-code injection at syntax-safe boundaries
- Control-flow IIFE wrapping (semantics-preserving: skips `return`/`break`/`continue`/`throw` bodies)
- Optional origin guard IIFE (`corsProtection`)
- Four presets plus six individual toggles

### Fetching
- Fetch remote scripts through four CORS proxy options
- Proxy fallback chain on failure: selected → `allorigins` → `corsproxy` → `thingproxy`
- Standalone CORS tester with response-time measurement

### Processing
- Drag & drop or file-picker `.js` input with live char/line/byte stats
- HTML file processing: extracts and joins all non-empty `<script>` blocks
- Code analysis report: lines, chars, bytes, functions, variables, strings, comments, complexity and protection assessment

### Utilities
- Copy to clipboard, timestamped `.js` download, clear-all
- Light/dark theme persisted in `localStorage`
- Accessible ARIA tabs, keyboard shortcut, `aria-live` result panels
- Zero-dependency `node --test` engine test suite

## Presets

| Preset | Compact | Rename | String Array | Control Flow | Dead Code | CORS Guard |
|--------|---------|--------|--------------|--------------|-----------|------------|
| Low | on | on | off | off | off | off |
| Medium *(default)* | on | on | on | off | off | on |
| High | on | on | on | on | on | on |
| Enterprise | on | on | on | on | on | on |

## Options

| Option | Description |
|--------|-------------|
| `compact` | Strips redundant whitespace and comments while keeping JS syntax intact. |
| `renameVariables` | Renames declared local identifiers to short base-52 names; preserves reserved and global names. |
| `stringArray` | Rewrites string literals into `\xNN`-encoded entries in a leading `_s` array. |
| `controlFlow` | Wraps safe non-nested `if` blocks in IIFEs to break linear control flow. |
| `deadCode` | Injects inert decoy statements at syntax-safe boundaries. |
| `corsProtection` | Prepends an origin-check IIFE that traps in `debugger` on non-local origins. |

## Installation

No npm, no bundler, no server required:

```bash
git clone https://github.com/geniuscr8/enhanced-js-obfuscator-pro.git
cd enhanced-js-obfuscator-pro
```

Open `index.html` in any modern browser (or visit the [GitHub Pages deployment](https://geniuscr8.github.io/enhanced-js-obfuscator-pro/)).

## Usage

### 1. Obfuscate
1. Open the **JS Obfuscator** tab.
2. Paste JavaScript, drop a `.js` file, or load code via the Fetch/HTML tabs.
3. Pick a preset or set the six options individually.
4. Click **Obfuscate** (or press `Ctrl/Cmd + Enter`).
5. **Copy** or **Download** the result; **Analyze** for metrics; **Clear** to reset.

### 2. Fetch from URL
1. Open the **Fetch from URL** tab.
2. Enter a script URL and choose a CORS proxy.
3. Click **Fetch Script**. On failure the app retries the fallback chain and reports the last error.
4. Successful fetches load straight into the JS editor.

### 3. Process HTML
1. Open the **Process HTML** tab.
2. Select or drop an HTML file.
3. All non-empty `<script>` blocks are extracted, joined with blank lines, and loaded into the JS editor.

### 4. Test CORS
1. Open the **CORS Tester** tab.
2. Enter any URL and click **Test CORS**.
3. The result panel reports success and response time, or the error from the proxy.

## Keyboard shortcuts

| Shortcut | Context | Action |
|----------|---------|--------|
| `Ctrl + Enter` / `Cmd + Enter` | `#inputCode` focused | Run obfuscation |
| `Tab` / `Shift + Tab` | anywhere | Walk interactive controls |
| `Enter` / `Space` | tab button, preset button | Activate control |

## How it works

```text
                    ┌──────────────────────────────┐
   .js file ───────▶│                              │
   paste ──────────▶│  inputCode (client-side)     │
   URL fetch ──────▶│                              │
   HTML scripts ───▶└──────────────┬───────────────┘
                                   │
                          normalizeOptions()
                                   │
                                   ▼
                ┌──────────────────────────────────────┐
                │ 1. renameVariablesInCode()           │
                │ 2. applyStringArray()                │
                │ 3. injectDeadCode()                  │
                │ 4. applyControlFlow()                │
                │ 5. compactCode()                     │
                │ 6. applyCorsProtection()             │
                └──────────────────┬───────────────────┘
                                   │
                                   ▼
                     ┌─────────────────────────┐
                     │ outputCode → copy/download │
                     └─────────────────────────┘
```

## Project structure

```text
.
├── index.html             # Single-page app: HTML, CSS design system, UI wiring
├── src/
│   └── obfuscator.js      # Pure engine (globalThis.JSObfuscator + CommonJS)
├── tests/
│   └── obfuscator.test.js # node:test / node:assert engine suite
├── TESTING.md             # Manual QA checklist by tab
├── PLAN.md                # 13-phase build plan
├── PROGRESS.md            # Phase tracker + ship checklist
├── docs/                  # Deployed-app screenshots (light + dark)
├── LICENSE                # MIT
└── README.md
```

## Testing

```bash
node --test tests/
```

13 assertions covering size formatting, option normalization, renaming, reserved words, compaction, string-array encoding, dead code, control flow, CORS guard, all-options round-trip, idempotency, and input validation. For browser-side checks, follow [TESTING.md](TESTING.md).

## Screenshots

| Light | Dark |
|-------|------|
| ![Light mode](docs/screenshot-light.png) | ![Dark mode](docs/screenshot-dark.png) |

## FAQ

**Does my code leave my device?**
No. Obfuscation, analysis, and HTML extraction run locally in the browser. Only URL fetching contacts external CORS proxy services.

**Why are third-party CORS proxies used?**
Browsers block cross-origin reads by default. Proxies fetch the target URL and return it with permissive headers. For production workloads, host your own proxy.

**Is the obfuscation cryptographically secure?**
No. It is source transformation for readability reduction and casual tamper deterrence, not encryption. Never embed secrets in client-side JavaScript.

**Why does `controlFlow` skip `return`/`break`/`continue`/`throw` bodies?**
Wrapping those bodies in an IIFE changes control transfer semantics. The transform conservatively skips them so behavior is preserved.

**Why does renaming leave `console`, `window`, and `document` untouched?**
Those are reserved/global names. Renaming them would break the output. Declarations shadowing globals are also guarded.

**What happens when a CORS proxy fails?**
`fetchFromUrl()` walks the fallback chain `[selected, allorigins, corsproxy, thingproxy]`, stops on first success, and reports `Tried N proxies; last error: ...` if all fail.

**Can I open `index.html` directly from disk (`file://`)?**
Yes. `src/obfuscator.js` is loaded via a relative `<script src>`, which works under `file://` and on GitHub Pages.

**How do I run obfuscation without the mouse?**
Focus the input editor and press `Ctrl + Enter` (`Cmd + Enter` on macOS).

## Disclaimer

Obfuscation is not a security boundary. Client-side code is always readable by anyone who can run it. Do not place credentials, private keys, or secret business logic in browser JavaScript. Third-party CORS proxies are best-effort public services; use your own proxy for anything production-critical.

## License

MIT — see [LICENSE](LICENSE).

---

Author: **Codegod** · Made with 💜
