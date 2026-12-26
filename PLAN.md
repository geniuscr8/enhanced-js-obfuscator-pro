# PLAN — Enhanced JS Obfuscator Pro (0 → 100)

This is a phased, agent-ready playbook. Each phase is self-contained, has clear
acceptance criteria, and includes a copy-paste prompt you can feed to a coding
agent (Claude Code, Cursor, Aider, Codex CLI, etc.).

## How to Use This Plan

1. One phase at a time. Feed the prompt, let the agent complete it, verify
   acceptance criteria, commit, then move to the next phase.
2. Keep a `PLAN.md` / `PROGRESS.md` in the repo. After each phase, ask the
   agent to update it. This is your context anchor across agent sessions.
3. Always review diffs. Never let an agent push without you running the
   verification commands.
4. Reference implementation is the existing `index.html` — the agent should
   treat it as the target behavior, not a mandate to copy verbatim.
5. Recommended default stack: single-file HTML/CSS/JS (v1), then optionally
   modularize in Phase 13 (tests refactor pulls pure functions into
   `src/obfuscator.js`).

## Master Kickoff Prompt (feed this first)

```text
You are helping me build "Enhanced JS Obfuscator Pro" — a browser-only, zero-dependency
JavaScript obfuscation web app. Read PLAN.md (attached) before starting.

Ground rules for ALL phases:
- Pure HTML/CSS/JS. No build step, no frameworks, no npm dependencies.
- Single-file delivery (index.html) until Phase 13.
- All processing client-side. No code is ever sent to a server.
- Every phase must be committed with a descriptive message and a progress note.
- Before finishing a phase: run all verification commands listed in its prompt,
  confirm the acceptance checklist, then update PROGRESS.md.
- If a requirement is ambiguous, ASK me before guessing. Do not silently invent features.
- Write clean, commented code. No TODO/FIXME left behind without my approval.

Start with Phase 0. Stop after each phase and wait for my "continue".
```

---

## Phase 0 — Repo Scaffolding & Conventions

**Goal:** Empty repo, commit history started, conventions documented, agent
context primed.

**Deliverables:** README.md, PLAN.md, PROGRESS.md, .gitignore, .editorconfig,
LICENSE (MIT), index.html (empty shell with a single heading).

Prompt:

```text
Initialize the project repository for "Enhanced JS Obfuscator Pro".

Create these files:

1. /README.md — one-paragraph description + "status: WIP" + tech stack (HTML/CSS/JS, no deps).
2. /PLAN.md — paste the full phase plan I gave you (Phases 0–13) verbatim.
3. /PROGRESS.md — a table: Phase | Status (not started / in progress / done) | Notes.
   Mark Phase 0 as done once you finish.
4. /.gitignore — ignore OS junk (.DS_Store, Thumbs.db), editor files (.vscode/, .idea/),
   and logs (*.log). Do NOT ignore index.html.
5. /.editorconfig — 2-space indent, LF line endings, UTF-8, trim trailing whitespace,
   insert final newline, for js/html/css/md.
6. /LICENSE — MIT, copyright "Codegod" (year 2026).
7. /index.html — valid HTML5 shell containing:
   - <meta charset="utf-8">
   - <meta name="viewport" content="width=device-width, initial-scale=1">
   - <title>Enhanced JS Obfuscator Pro</title>
   - <h1>Enhanced JS Obfuscator Pro</h1>
   - <p>Loading…</p>
   That's it — no styles yet, no JS yet.

Do NOT add any CSS or JavaScript yet.

After creating files, run:
  - `git init` if not already a repo
  - `git add -A && git commit -m "chore: phase 0 scaffold"`
  - Update PROGRESS.md: Phase 0 → "done (2026-12-26)"

Verification: `ls -la`, `cat PROGRESS.md`, `git log --oneline`.
Report which files you created and the commit hash.
```

Acceptance:

- ☐ All 7 files exist
- ☐ index.html renders in a browser with the h1
- ☐ git log shows one commit
- ☐ PROGRESS.md marks Phase 0 done

---

## Phase 1 — HTML Structure (All Tabs)

**Goal:** Full semantic DOM skeleton matching the reference app — no CSS, no JS yet.

**Deliverables:** Complete index.html markup for all 4 tabs, header, FAQ,
footer, modals/toasts placeholders.

Prompt:

```text
In index.html, build the full HTML structure for the app. Do NOT add styles or JS yet.
Add semantic classes/ids as listed. Follow this exact outline:

HEADER
  <header class="header">
    <h1>Enhanced JS Obfuscator Pro</h1>
    <p class="subtitle">…short one-liner…</p>
    <button id="themeToggle" class="theme-toggle" aria-label="Toggle dark mode">🌓</button>
  </header>

BANNER
  <div class="alert alert-info" id="banner">⚡ New: automatic CORS bypass, URL fetching, advanced obfuscation.</div>

TABS (ARIA-compliant tab pattern)
  <nav class="tabs" role="tablist">
    <button class="tab active" role="tab" data-tab="js"   aria-selected="true">JavaScript Obfuscation</button>
    <button class="tab"        role="tab" data-tab="fetch">URL Fetcher</button>
    <button class="tab"        role="tab" data-tab="html">HTML Processing</button>
    <button class="tab"        role="tab" data-tab="cors">CORS Bypass</button>
  </nav>

TAB 1 — JavaScript Obfuscation (#js-tab, active)
  - Drop zone #dropArea with <input type="file" id="fileInput" accept=".js" hidden>
  - #fileInfo (file name + size)
  - <textarea id="inputCode"> (min-height 200px)
  - Stats row: #charCount, #lineCount, #sizeCount
  - Options section with selects:
      #compact, #controlFlow, #deadCode, #stringArray, #renameVariables, #corsProtection
    each with <label> and options Enabled/Disabled (defaults per reference)
  - Presets: buttons with data-preset="low|medium|high|enterprise"
  - Buttons: #obfuscateBtn, #clearBtn, #copyBtn (disabled), #downloadBtn (disabled), #analyzeBtn
  - Progress: #progressContainer > #progressBar
  - Result: <textarea id="outputCode" readonly>, #resultStats
  - Spinner elements inside the main button: #obfuscateSpinner

TAB 2 — URL Fetcher (#fetch-tab, hidden)
  - <input type="url" id="fetchUrl">
  - <select id="corsProxy"> with options allorigins / corsproxy / thingproxy / corsanywhere
  - #fetchBtn with #fetchSpinner
  - #fetchResult
  - 3 feature cards (CORS Bypass / Multiple Proxies / Smart Detection)

TAB 3 — HTML Processing (#html-tab, hidden)
  - <input type="file" id="htmlFileInput" accept=".html,.htm">
  - #processHtmlBtn with #htmlSpinner
  - #htmlResult

TAB 4 — CORS Bypass (#cors-tab, hidden)
  - 4 feature cards (Proxy Services, Auto-Configuration, Fallback System, Real-time Status)
  - <input type="url" id="testUrl">, #testCorsBtn, #corsTestResult

FAQ SECTION
  - <section class="faq"> with 3 Q&As as <h3>/<p> pairs

FOOTER
  - "Made with 💜 by Codegod"

Add a hidden toast container <div id="toastRoot"></div> at the end of <body>.

Do NOT:
- Add any <style> blocks or inline styles
- Add any <script> blocks
- Add ARIA roles beyond the tab pattern
- Add duplicate IDs

Verification: open index.html in a browser. You should see all sections
stacked vertically (unstyled) and no console errors. Also run:
  `grep -c 'id="' index.html` — count expected IDs.
  `grep -E 'id="[^"]+"' -o index.html | sort | uniq -d` — must return empty (no dupes).

Commit: "feat: phase 1 full HTML structure". Update PROGRESS.md.
```

Acceptance:

- ☐ All listed IDs present and unique
- ☐ Tabs use ARIA role="tab" / role="tablist"
- ☐ No `<style>`, no `<script>`
- ☐ htmlFileInput and fileInput both exist
- ☐ Browser console clean

---

## Phase 2 — CSS Design System & Theming

**Goal:** Full visual styling matching the reference — gradients, cards,
buttons, dark mode, responsive breakpoints.

**Deliverables:** Complete `<style>` block. No JS yet (dark mode toggle is
decorative until Phase 10... wired in Phase 3).

Prompt:

```text
Add a <style> block in <head> of index.html implementing the full design system.
Target: match the reference "Enhanced JS Obfuscator Pro" look — purple/blue gradient
theme, rounded cards, glassmorphism, smooth transitions, and a dark mode.

CSS VARIABLES (:root)
  --gradient-primary: linear-gradient(135deg, #667eea, #764ba2);
  --radius-lg: 20px; --radius-md: 15px; --radius-sm: 10px;
  --transition: all 0.3s ease;
  --shadow-card: 0 20px 40px rgba(0,0,0,0.1);

BASE
  * { margin:0; padding:0; box-sizing:border-box; }
  body: font-family Segoe UI/Tahoma/Verdana sans-serif;
        background: var(--gradient-primary); min-height:100vh; padding:20px;
        transition: var(--transition);
  body.dark: background #121418; color #e6e6e6;

LAYOUT
  .container: max-width 1200px, centered, background rgba(255,255,255,0.95),
              border-radius 20px, padding 30px, shadow, backdrop-filter blur(10px).
  body.dark .container: background rgba(40,44,52,0.95);

HEADER: centered h1 with gradient text (background-clip:text), subtitle, theme toggle
        absolutely positioned top-right with hover background.
TABS: pill container with gap:5px, background rgba(0,0,0,0.05), padding 5px,
      border-radius 15px. .tab flex:1, padding 15px 20px, cursor pointer,
      .tab.active uses gradient background + white text.

DROP AREA: 2px dashed border, radius 15px, padding 40px, text-center,
           hover/dragover border-color #667eea with tinted bg.

TEXTAREAS: full width, min-height 200px, padding 20px, 2px border #e0e0e0,
           radius 15px, monospace font stack, resize vertical,
           focus border #667eea + 3px glow. Dark variants.

OPTIONS: .option-row grid auto-fit minmax(250px,1fr) gap 20px.
SELECTS/INPUTS: padding 12px, 2px border, radius 8px, focus #667eea.
PRESETS: .preset-btn pill buttons, 2px border, radius 25px, hover lift,
         .preset-btn.active gradient background + white text.
BUTTONS: .btn-primary gradient + white text + hover lift + shadow,
         .btn-secondary subtle bg, .btn-secondary:disabled opacity .5.
         Include .pulse keyframe (box-shadow ring) for the main CTA.
SPINNER: 18px circular border spinner, display:none by default, .show toggles it.
PROGRESS: 6px track + gradient bar + shimmer pseudo-element.
RESULT: result-label flex space-between, .stats muted.
FEATURE CARDS: grid auto-fit minmax(280px,1fr) gap 20px,
               card padding 25px radius 15px hover lift.
FAQ: h2/h3/p spacing, muted colors, dark variants.

DARK MODE: use body.dark selectors for EVERY light-mode color override.
           Verify contrast on all text, buttons, and inputs.

ANIMATIONS
  @keyframes pulse        — ring pulse
  @keyframes spin         — 360deg spinner
  @keyframes shimmer      — progress bar shimmer (translateX -100% → 100%)
  @keyframes slideInRight — for toasts (translateX 100% → 0, opacity 0 → 1)
  @keyframes slideOutRight

RESPONSIVE (max-width: 768px)
  - container padding 20px
  - .btn-group flex-direction column; buttons width 100%, justify-content center
  - .tabs flex-direction column
  - .option-row grid-template-columns 1fr
  - .presets justify-content center

Do NOT add any <script> yet. Dark mode is applied only via a manual class for now.

Verification:
  - Open index.html. Visual check vs. the reference screenshot.
  - Toggle the .dark class in DevTools on <body> — every element should have
    readable contrast. Report any contrast issues.
  - Resize viewport to 375px wide — no horizontal scroll, buttons stack.
  - Run: `grep -c '@keyframes' index.html` — expect 5.

Commit: "feat: phase 2 design system + dark mode". Update PROGRESS.md.
```

Acceptance:

- ☐ Reference visual match (colors, spacing, radii)
- ☐ Dark mode readable (body.dark toggled manually in DevTools)
- ☐ Mobile 375px: no horizontal scroll
- ☐ 5 keyframes defined
- ☐ No JS yet

---

## Phase 3 — JS Foundation: State, Tabs, Theme

**Goal:** Wire the UI shell — tab switching, theme persistence, DOM helpers.

**Deliverables:** First `<script>` block with `$`, `$$`, `switchTab`,
`initTheme`, `toggleTheme`.

Prompt:

```text
Add the FIRST <script> block at the end of <body>. Implement only these concerns:

1. DOM helpers
   const $  = (id) => document.getElementById(id);
   const $$ = (sel) => document.querySelectorAll(sel);

2. Tab system
   - function switchTab(tabName):
       * remove .active from all .tab and .tab-content
       * add .active to [data-tab="<tabName>"] and #<tabName>-tab
       * set aria-selected="true" on the active tab, "false" on others
   - Attach click listeners to every .tab → switchTab(tab.dataset.tab)
   - Default: 'js' active (matches HTML)

3. Theme
   - function initTheme(): read localStorage 'theme'; if 'dark', add body.dark
   - function toggleTheme(): toggle body.dark, persist 'dark'|'light'
   - Attach #themeToggle click → toggleTheme

4. Initialization
   - Wrap all setup in: document.addEventListener('DOMContentLoaded', () => { … })
   - Call initTheme() on load

Constraints:
- No global state outside the IIFE / DOMContentLoaded callback.
- No obfuscation logic yet. No fetch logic yet.
- No toast system yet (Phase 9).

Verification:
  - Click each tab — content panels swap, aria-selected updates.
  - Reload page with dark mode on — dark mode persists.
  - Console: no errors. `document.querySelectorAll('.tab.active').length === 1`.

Commit: "feat: phase 3 tab + theme wiring". Update PROGRESS.md.
```

Acceptance:

- ☐ Tab switching works, no flash
- ☐ aria-selected correct on load and after click
- ☐ Dark mode persists across reload
- ☐ Only one .tab.active at any time
- ☐ Zero console errors

---

## Phase 4 — File Input, Drag & Drop, Code Stats

**Goal:** Users can load .js files via drop or picker; live stats track the
textarea.

**Deliverables:** handleFileSelect, handleDrop, handleDragOver, handleDragLeave,
updateCodeStats, formatFileSize.

Prompt:

```text
Extend the <script> block from Phase 3. Add:

1. formatFileSize(bytes) → "0 bytes", "1.23 KB", "4.56 MB", etc.
   - 1024 base, 2-decimal places for KB+.

2. handleFileSelect(file)
   - Validate: file.name ends with .js (case-insensitive) OR file.type includes javascript
   - Read via FileReader.readAsText
   - On load: set #inputCode.value = result, call updateCodeStats(),
     set #fileInfo.innerHTML = `<strong>📁 ${file.name}</strong> (${formatFileSize(file.size)})`
   - On invalid: showAlert('Please select a valid JavaScript file (.js)', 'error')

3. Drop zone events
   - #dropArea click → #fileInput.click()
   - #fileInput change → handleFileSelect(e.target.files[0])
   - #dropArea dragover  → preventDefault, stopPropagation, add .dragover
   - #dropArea dragleave → preventDefault, stopPropagation, remove .dragover
   - #dropArea drop      → preventDefault, stopPropagation, remove .dragover,
                           handleFileSelect(e.dataTransfer.files[0])

4. updateCodeStats()
   - Read #inputCode.value
   - Compute chars, lines (split '\n' length), bytes (Blob size)
   - Update #charCount, #lineCount, #sizeCount with toLocaleString()
   - Attach #inputCode 'input' event → updateCodeStats()
   - Call once on init

5. MINIMAL showAlert(message, type)
   - type ∈ {'success','error','warning','info'}; default 'info'
   - Append a div to #toastRoot with class `toast toast-<type>`
   - Inline style: position fixed, top 20px, right 20px, z-index 9999,
     max-width 400px, padding 15px, radius 10px, colored by type,
     animation slideInRight 0.3s
   - Auto-remove after 5s (setTimeout → add slideOutRight → remove after 300ms)
   - This will be extended in Phase 9 (full toast system) — keep it simple here.

Verification:
  - Drag a .js file onto the drop zone → textarea populates, stats update.
  - Drop a .txt file → red toast appears.
  - Type in textarea → stats update in real time.
  - Empty input → stats show 0 characters / 0 lines / 0 bytes.

Commit: "feat: phase 4 file IO + stats". Update PROGRESS.md.
```

Acceptance:

- ☐ .js drag/drop works
- ☐ Non-.js rejected with toast
- ☐ Stats update live
- ☐ File picker and drop behave identically
- ☐ formatFileSize(0) returns "0 bytes"

---

## Phase 5 — Obfuscator Core (Rename + Compact)

**Goal:** First working obfuscation pass — variable/function renaming and
compaction. Testable in isolation.

**Deliverables:** obfuscateCode(code, options) returning transformed code; wire
#obfuscateBtn for the two simplest options.

Prompt:

```text
Add the obfuscation core. Keep it modular — obfuscateCode(code, options) must
return a string, and options is an object: { compact, controlFlow, deadCode,
stringArray, renameVariables, corsProtection }, all values are 'true'|'false' strings.

Implement ONLY these two transforms in this phase:

A) renameVariables (when options.renameVariables === 'true')
   - Generate short names: `_a`, `_b`, ..., `_z`, `_aa`, `_ab`, ... (base-52).
   - Rename `var|let|const <name>` declarations and `function <name>` declarations.
   - Build a Map<oldName, newName>. Skip names already starting with `_`.
   - After collecting, replace all word-boundary references:
     `new RegExp('\\b' + old + '\\b', 'g')`
   - Do NOT rename reserved words (this, arguments, console, window, document,
     Math, Date, JSON, Object, Array, String, Number, Boolean, Function, Promise,
     Error, parseInt, parseFloat, isNaN, undefined, null, true, false, eval,
     return, function, if, else, for, while, switch, case, break, continue,
     var, let, const, new, typeof, instanceof, in, of, delete, void, try,
     catch, finally, throw).
   - Guard against renaming inside string literals — split by string tokens
     first, or use a simple state machine.

B) compact (when options.compact === 'true')
   - Collapse runs of whitespace to a single space.
   - Remove spaces around `{`, `}`, `;`, `,`, `(`, `)`.
   - Preserve a trailing newline.
   - Do NOT remove newlines inside strings or template literals.
   - (Simple regex approach is acceptable for v1; document limitations.)

Wire the UI:
  - Add function performObfuscation() that:
      * reads #inputCode.value (trim), early-returns with a warning toast if empty
      * collects options from the 6 selects
      * disables #obfuscateBtn, shows #obfuscateSpinner (add class .show)
      * calls obfuscateCode(code, options) synchronously
      * writes result to #outputCode.value
      * computes size reduction % and writes #resultStats HTML
      * enables #copyBtn and #downloadBtn
      * re-enables #obfuscateBtn, hides spinner
      * shows success toast
      * on thrown error: show error toast, re-enable button
  - Attach #obfuscateBtn click → performObfuscation
  - #clearBtn: clear #inputCode, #outputCode, #fileInfo, #resultStats;
    disable copy/download; reset stats; show info toast
  - #copyBtn: navigator.clipboard.writeText(#outputCode.value) with a
    textarea+execCommand fallback; show success toast
  - #downloadBtn: Blob → object URL → anchor click →
    `obfuscated-<YYYY-MM-DDTHH-MM-SS>.js`; revoke URL; show success toast

Constraints:
- Perform obfuscation synchronously. No progress bar animation yet (Phase 6).
- Do NOT implement stringArray / controlFlow / deadCode / corsProtection yet —
  if their option is enabled, leave the code untouched and console.info a
  "not yet implemented" note (you'll add them in Phase 6).

Verification (run in browser console on the page):
  const src = `function add(a, b){ var result = a + b; return result; } console.log(add(2,3));`
  const out = obfuscateCode(src, {compact:'true', renameVariables:'true',
                                  controlFlow:'false', deadCode:'false',
                                  stringArray:'false', corsProtection:'false'});
  console.log(out);
  eval(out); // should log 5

  Then test with an empty input → warning toast.
  Test with a syntax error → error toast, button re-enabled, no hang.

Commit: "feat: phase 5 core obfuscator (rename + compact)". Update PROGRESS.md.
```

Acceptance:

- ☐ Renaming preserves runtime behavior (eval(out) → same output)
- ☐ Reserved words not touched
- ☐ Compaction removes safe whitespace
- ☐ Button disables during run, spinner shows
- ☐ Copy + download work, filenames timestamped
- ☐ Errors are caught and surfaced as toasts

---

## Phase 6 — Advanced Obfuscator (String Array, Control Flow, Dead Code, CORS Guard)

**Goal:** Complete all 6 obfuscation transforms. Add the simulated progress
bar for UX.

**Deliverables:** stringArray, controlFlow, deadCode, corsProtection
transforms; simulateProgress.

Prompt:

```text
Extend obfuscateCode() in the <script> block. Implement the remaining 4 transforms,
each gated by its option flag, in this order: stringArray → deadCode →
controlFlow → compact → corsProtection.

1) stringArray (options.stringArray === 'true')
   - Extract every string literal (single, double, and template — but skip
     template literals that contain ${ } interpolation).
   - Replace each literal with `_s[<index>]`.
   - Prepend: `var _s = [ "hex1", "hex2", … ];`
   - The hex-encoded strings must decode back to the original characters:
     escape each character as `\xNN` inside a string literal written into the
     JS source. Do NOT write a decode function — the JS engine decodes at runtime.
   - Skip strings inside RegExp literals — if the matched literal is preceded
     by a `/` in the source, skip it.

2) deadCode (options.deadCode === 'true')
   - Append 3–5 decoy statements at random positions in the source:
     * `var _d0 = Math.random() > 2 ? console.log("x") : null;`
     * `if (false) { var _u0 = 1; }`
     * `var _f0 = function(){ return Math.PI * 2; };`
     * `var _t0 = Date.now() < 0 ? alert("no") : undefined;`
   - Number them `_d0`, `_d1`, … so they don't collide.
   - Insert at safe points: after a `;` or `}` — NOT inside strings,
     NOT in the middle of an expression.

3) controlFlow (options.controlFlow === 'true')
   - Match `if\s*\(([^)]+)\)\s*\{([^}]+)\}` (non-greedy).
   - Replace with `(function(){ if($1){ $2 } })();`
   - Limit to 20 replacements to avoid runaway nesting.
   - Document the limitation: nested braces aren't handled in v1.

4) corsProtection (options.corsProtection === 'true')
   - Prepend this IIFE exactly:
     (function(){var _o=location.origin,_a=['localhost','127.0.0.1','file://'];
      if(!_a.some(function(s){return _o.indexOf(s)>-1;})){if(Math.random()>0.5){debugger;}}})();

5) Simulated progress (UI)
   - Add function simulateProgress(callback):
       * show #progressContainer, set #progressBar width to 0
       * interval every 100ms, increment by random 0–15, cap at 100
       * at 100: clearInterval, hide container after 500ms, call callback()
   - Change performObfuscation() to wrap the obfuscation call in
     simulateProgress(() => { … the actual work … }).

Constraints:
- The output must ALWAYS remain valid JavaScript. If a transform would produce
  invalid JS, log a warning and skip it (fail-open per transform, not global).
- Do NOT add async/await. Keep the pipeline synchronous inside the callback.

Verification:
  For each of the 4 new flags, run obfuscateCode() on this input in the console:
    const src = `function greet(name){ if(name){ return "Hello, " + name; } return "Hi"; } console.log(greet("World"));`
  Confirm:
    - stringArray: strings appear as `\x..` escapes in the output; eval still logs "Hello, World"
    - deadCode: decoy vars present; eval still logs "Hello, World"
    - controlFlow: at least one `(function(){ if(` appears
    - corsProtection: leading IIFE present
  Then test all flags on at once and `eval` the result — must still print "Hello, World".
  Click the Obfuscate button end-to-end: progress bar animates and completes.

Commit: "feat: phase 6 all obfuscation transforms + progress". Update PROGRESS.md.
```

Acceptance:

- ☐ Each flag works in isolation
- ☐ All flags together still produce runnable code
- ☐ Progress bar animates then hides
- ☐ Fail-open per transform (warn, don't crash)
- ☐ Output is valid JS (node --check output.js)

---

## Phase 7 — Presets & Option Wiring

**Goal:** Preset buttons apply multi-option configurations in one click.

**Deliverables:** applyPreset(name) and button wiring; active state styling.

Prompt:

```text
Add preset support to the <script> block.

1) const PRESETS = {
     low:        { compact:'true', controlFlow:'false', deadCode:'false', stringArray:'false', renameVariables:'true',  corsProtection:'false' },
     medium:     { compact:'true', controlFlow:'false', deadCode:'false', stringArray:'true',  renameVariables:'true',  corsProtection:'true'  },
     high:       { compact:'true', controlFlow:'true',  deadCode:'true',  stringArray:'true',  renameVariables:'true',  corsProtection:'true'  },
     enterprise: { compact:'true', controlFlow:'true',  deadCode:'true',  stringArray:'true',  renameVariables:'true',  corsProtection:'true'  },
   }

2) function applyPreset(name):
   - Look up PRESETS[name]. If missing, log a warning and return.
   - For each key, set $(key).value = PRESETS[name][key]
   - Update preset buttons: for each .preset-btn, toggle .active based on
     `btn.dataset.preset === name`
   - (Do NOT change the currently-loaded code or re-run obfuscation.)

3) Wire all .preset-btn click → applyPreset(btn.dataset.preset)

4) On DOMContentLoaded, call applyPreset('medium') after everything else is set up.

5) Also react to manual option changes: if a user changes any option select,
   remove .active from all preset buttons. Do NOT auto-apply a preset.

Verification:
  - Click each preset → 6 selects update, that button gets .active, others don't.
  - Manually change #compact to Disabled → all preset buttons lose .active.
  - Reload → 'medium' preset is applied by default.
  - Obfuscate with 'low' vs 'enterprise' → outputs differ in size and structure.

Commit: "feat: phase 7 presets". Update PROGRESS.md.
```

Acceptance:

- ☐ All 4 presets set all 6 options
- ☐ Active button reflects current preset
- ☐ Manual edit clears active state
- ☐ Default = medium on load
- ☐ Each preset produces measurably different output

---

## Phase 8 — URL Fetcher & CORS Proxy Layer

**Goal:** Fetch remote JS through multiple CORS proxies with graceful fallback.

**Deliverables:** fetchWithCors(url, proxy), fetchFromUrl(), UI wiring,
#fetchResult messaging.

Prompt:

```text
Add the URL fetcher. Extend the <script> block.

1) const CORS_PROXIES = {
     allorigins:  (u) => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`,
     corsproxy:   (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
     thingproxy:  (u) => `https://thingproxy.freeboard.io/fetch/${u}`,
     corsanywhere:(u) => `https://cors-anywhere.herokuapp.com/${u}`,
   }

2) async function fetchWithCors(url, proxyName):
   - validate proxyName in CORS_PROXIES
   - fetch(proxyUrl); if !res.ok throw Error(`HTTP ${res.status}`)
   - If proxyName === 'allorigins': parse JSON, return json.contents
   - Else: return await res.text()
   - Wrap errors as Error(`CORS proxy failed: ${err.message}`)

3) async function fetchFromUrl():
   - read #fetchUrl.value.trim(), #corsProxy.value
   - if empty url → showAlert warning, return
   - disable #fetchBtn, show #fetchSpinner (.show)
   - try:
       * code = await fetchWithCors(url, proxy)
       * if code.trim() is empty → throw Error('Empty response')
       * #inputCode.value = code
       * updateCodeStats()
       * switchTab('js')
       * render #fetchResult with success message (file size + url)
       * showAlert success
     catch (err):
       * render #fetchResult with error panel (red background, ❌, err.message)
       * showAlert error
     finally:
       * re-enable #fetchBtn, hide spinner

4) Wire #fetchBtn click → fetchFromUrl.

5) Response panel styling: success = green-tinted `.alert-success`; error =
   red background (#e74c3c), white text.

6) Add a small note under #fetchResult: "CORS proxies are third-party services.
   Host your own in production."

Constraints:
- Do NOT add a proxy-switching retry loop in this phase (Phase 11 tests it).
- Do NOT cache fetched responses.

Verification:
  - Fetch a real public JS file (e.g., https://cdn.jsdelivr.net/npm/lodash/lodash.min.js)
    through allorigins → succeeds, code loads into #inputCode, tab switches.
  - Fetch a 404 URL → red error panel, error toast, button re-enabled.
  - Fetch with empty input → warning toast, no network call.
  - Check the Network tab: only ONE request per click.

Commit: "feat: phase 8 URL fetcher". Update PROGRESS.md.
```

Acceptance:

- ☐ All 4 proxies configurable
- ☐ Success path: fetches, loads, switches tab, shows size
- ☐ Error path: friendly message, no hang
- ☐ Button state always restored
- ☐ No double-fetch on rapid clicks

---

## Phase 9 — HTML Processing, Analysis & Toasts

**Goal:** Extract `<script>` blocks from HTML; implement full code analysis;
upgrade toast system.

**Deliverables:** processHtmlFile, analyzeCode, full showAlert with icon map +
color map + duplicate-prevention.

Prompt:

```text
Extend the <script> block. Three deliverables:

A) processHtmlFile(file)
   - disable #processHtmlBtn, show #htmlSpinner
   - FileReader.readAsText(file)
   - On load:
       * htmlContent = e.target.result
       * scripts = extract via /<script[^>]*>([\s\S]*?)<\/script>/gi,
         keeping only non-empty captures
       * if scripts.length === 0 → throw Error('No JavaScript found in the HTML file')
       * combined = scripts.join('\n\n')
       * #inputCode.value = combined; updateCodeStats(); switchTab('js')
       * #htmlResult → success panel: "Extracted N script block(s) from <filename>"
       * showAlert success
     catch (err): #htmlResult → error panel (red, ❌, message); showAlert error
     finally: re-enable #processHtmlBtn, hide #htmlSpinner
   - Wire:
       * #htmlFileInput change → processHtmlFile(e.target.files[0])
       * #processHtmlBtn click → #htmlFileInput.click()

B) analyzeCode()
   - read #inputCode.value.trim(); if empty → warning toast, return
   - compute:
       * lines = split('\n').length
       * chars = length
       * bytes = new Blob([code]).size
       * functions = (code.match(/function\s+\w+/g) || []).length
       * variables = (code.match(/(?:var|let|const)\s+\w+/g) || []).length
       * strings   = (code.match(/(['"`])(?:(?!\1)[^\\]|\\.)*\1/g) || []).length
       * comments  = (code.match(/\/\*[\s\S]*?\*\/|\/\/.*$/gm) || []).length
   - build a multi-line report string exactly like the reference:
       "📊 Code Analysis Results:" + sections for Structure, Components, Security
       Assessment. Complexity: High if lines > 100, Medium if > 50, else Low.
       Obfuscation needed: Recommended if functions > 5 || variables > 10, else Optional.
       Protection level: High if strings > 10, else Standard.
   - show as a success toast (multi-line, pre-wrap).
   - Attach #analyzeBtn click → analyzeCode.

C) Upgrade showAlert(message, type = 'info') — replace the Phase-4 stub
   - type ∈ {'success','error','warning','info'}; default 'info'
   - ICONS = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' }
   - COLORS = {
       success: 'background:#27ae60;color:white;',
       error:   'background:#e74c3c;color:white;',
       warning: 'background:#f39c12;color:white;',
       info:    'background:#3498db;color:white;'
     }
   - Build a <div class="alert toast"> with icon + message, positioned
     top-right, fixed, z-index 9999, max-width 400px, padding 15px, radius 10px.
   - If the message contains '\n', render with `white-space: pre-wrap`.
   - Prevent duplicate stacking of identical messages: if an existing toast has
     the same text, remove the old one before adding a new one.
   - Auto-remove after 5s.
   - Animations: slideInRight on mount, slideOutRight on dismissal.

Constraints:
- Do NOT touch the obfuscator core from Phases 5–6.
- Do NOT add a modal system in this phase.

Verification:
  - Save an HTML file with 2 inline <script> blocks → extract button loads both,
    joins with blank lines, switches to obfuscation tab.
  - Save an HTML file with no <script> → red error panel.
  - Paste JS into textarea → click Analyze → toast shows all metrics.
  - Trigger all 4 toast types → each renders with correct icon/color.
  - Trigger the same error toast twice → only one visible.

Commit: "feat: phase 9 HTML processing, analysis, toasts". Update PROGRESS.md.
```

Acceptance:

- ☐ Multiple `<script>` blocks extracted and joined
- ☐ No-scripts HTML → friendly error
- ☐ Analysis includes all metrics
- ☐ 4 toast variants render with correct icon + color
- ☐ Duplicate messages collapsed
- ☐ Multi-line analysis readable (pre-wrap)

---

## Phase 10 — CORS Tester + Theme Polish

**Goal:** Complete CORS test tab; ensure dark mode covers every new element;
keyboard accessibility pass.

**Deliverables:** testCors, final theme audit, focus states, aria-*
completeness.

Prompt:

```text
Finish the CORS tab and do a theme + accessibility audit.

A) async function testCors()
   - read #testUrl.value.trim(); if empty → warning toast, return
   - #corsTestResult.innerHTML = info panel "🔄 Testing CORS bypass…"
   - try:
       * start = Date.now()
       * await fetchWithCors(url, 'allorigins')   // hardcoded fallback proxy for test
       * elapsed = Date.now() - start
       * #corsTestResult.innerHTML = success panel:
           "✅ Success! CORS bypass working. Response time: {elapsed}ms"
     catch (err):
       * #corsTestResult.innerHTML = error panel with err.message
   - Wire #testCorsBtn click → testCors

B) Theme audit
   - In DevTools, toggle body.dark. For EVERY element on every tab, ensure
     a `body.dark` override exists for any hardcoded light color:
       * .option-group label, select, input[type=url], textarea,
       * .feature-card, .feature-card h4, .faq, .faq h2/h3/p,
       * .code-stats, .stats, .preset-btn, .btn-secondary,
       * .tab:hover background, .tabs background
   - Add any missing body.dark rules to the <style> block.
   - Report the contrast ratio (manually measured) for primary text on
     the dark container — should be ≥ 7:1 (AAA for body text).

C) Accessibility pass
   - Give #obfuscateBtn, #fetchBtn, #testCorsBtn, #processHtmlBtn an
     aria-live="polite" region adjacent to them (or on their result containers).
   - Ensure every interactive element is keyboard-focusable and has a visible
     `:focus-visible` outline (2px solid #667eea, offset 2px).
   - Add `aria-busy="true"` to buttons while their spinner is showing;
     remove it on completion.
   - Verify the theme toggle has `aria-pressed` reflecting dark mode state.

D) Add a keyboard shortcut: Ctrl/Cmd + Enter inside #inputCode triggers
   performObfuscation(). Document it in the FAQ as a new Q&A.

Verification:
  - Test CORS with a known-good URL (e.g., https://jsonplaceholder.typicode.com/todos/1)
    → green success with response time.
  - Test with a bogus URL → red error.
  - Tab through the ENTIRE app with keyboard only → every control reachable,
    visible focus ring, logical order.
  - Toggle dark mode — walk each tab, no unreadable text.
  - Ctrl+Enter in the code textarea → obfuscation fires.

Commit: "feat: phase 10 CORS tester + a11y + theme audit". Update PROGRESS.md.
```

Acceptance:

- ☐ CORS test shows success + ms, or error
- ☐ Dark mode: no low-contrast text on any tab
- ☐ Keyboard-only navigation works end-to-end
- ☐ Focus rings visible
- ☐ Ctrl/Cmd+Enter in textarea triggers obfuscation
- ☐ aria-busy toggles during async ops

---

## Phase 11 — Robustness: Fallbacks, Edge Cases, Error Surfaces

**Goal:** Harden every failure path. No silent failures, no unhandled promise
rejections.

**Deliverables:** Proxy fallback chain, global error handlers,
empty/oversized-input guards.

Prompt:

```text
Harden the app. Do NOT change visual design.

1) Proxy fallback chain
   - Change fetchFromUrl() so that if the selected proxy fails, it retries with
     the next proxy in this order: [selected, 'allorigins', 'corsproxy', 'thingproxy'].
   - Stop on first success.
   - If all fail, surface the LAST error in #fetchResult.
   - Show a subtle note in #fetchResult: "Tried N proxies; last error: …"

2) Global error handlers
   - window.addEventListener('error', e => showAlert('Unexpected error: ' + e.message, 'error'))
   - window.addEventListener('unhandledrejection', e => showAlert('Async error: ' +
     (e.reason?.message || e.reason), 'error'))
   - Do NOT swallow errors during development — log to console.warn as well.

3) Input guards
   - If #inputCode.value.length > 2_000_000 (2 MB) → warning toast:
     "Input is very large; obfuscation may be slow." and proceed (don't block).
   - If obfuscation takes > 5 seconds → (in a real async design) show a
     "still working…" toast. For v1 synchronous design: log a console note
     and keep going. Add a comment documenting the limitation.
   - If output is empty after obfuscation (shouldn't happen) → error toast,
     do NOT enable copy/download.

4) Option validation
   - In obfuscateCode: at the top, normalize options — coerce any non-'true'
     value to 'false'. Then assert all 6 keys present; fill defaults if missing.

5) Idempotent button state
   - Every async/sync handler must ensure the button + spinner are restored in a
     finally block, even if an exception escapes.

6) Textarea guard
   - #outputCode and #inputCode: add spellcheck="false" and autocomplete="off".

Verification:
  - Break the network (DevTools → Offline) → fetch error path is clean,
    no unhandled rejection, button restored.
  - Paste a 1.5 MB JS string → warning toast, obfuscation still runs.
  - Introduce a bug intentionally (e.g., call obfuscateCode(undefined)) in
    console → global error handler shows toast, no freeze.
  - Check DevTools console after a full session — zero unhandled rejections.

Commit: "feat: phase 11 robustness + fallbacks". Update PROGRESS.md.
```

Acceptance:

- ☐ Proxy fallback tries all 4, reports last error
- ☐ Global error + unhandledrejection caught
- ☐ 2 MB warning fires
- ☐ Options normalized even if malformed
- ☐ No stuck buttons under any failure
- ☐ Console clean after end-to-end run

---

## Phase 12 — Testing Suite

**Goal:** Automated tests for the obfuscation engine. Manual test checklist
for UI.

**Deliverables:** tests/obfuscator.test.js (Node-compatible, no deps — plain
assert), TESTING.md (manual checklist), optional CI workflow.

Prompt:

```text
Add a testing layer. No npm. No framework.

A) tests/obfuscator.test.js
   - Use ONLY `node:assert` and `node:test` (built-in Node test runner).
   - The obfuscation functions currently live in index.html's inline <script>.
     To make them testable without a bundler, do this:
       1. Move ONLY the pure obfuscation functions (formatFileSize,
          obfuscateCode + its internal helpers, and a `normalizeOptions`
          helper) into a new file `src/obfuscator.js`.
       2. Export them via `globalThis.JSObfuscator = { obfuscateCode, formatFileSize }`
          if `typeof module === 'undefined'`, or `module.exports = { … }` if
          CommonJS is available.
       3. In index.html, replace the inline definitions with
          `<script src="src/obfuscator.js"></script>` (before the main script).
          Confirm the app still works identically.
       4. tests/obfuscator.test.js can then `require('../src/obfuscator.js')`.
   - Test cases (minimum):
       * formatFileSize(0) === '0 bytes'
       * formatFileSize(1024) === '1 KB'
       * formatFileSize(1536) === '1.5 KB'
       * renameVariables: 'var x = 1;' → var name no longer 'x'; eval still 1
       * reserved words untouched: 'var console = 1;' → 'console' preserved
       * compact: 'a   =    1 ;' → 'a=1;'
       * stringArray: 'var s = "hi";' → contains "\\x68" escapes; eval → "hi"
       * deadCode: output still eval-able and returns original value
       * controlFlow: output contains '(function(){ if('
       * corsProtection: output starts with the guard IIFE
       * all-options-together round-trip: eval(output) === eval(input)
         for a representative function.
       * idempotency: obfuscating twice doesn't corrupt output (soft check)
   - Run with: `node --test tests/`

B) TESTING.md
   - A manual QA checklist, grouped by tab:
       [ ] JS tab: drop file, paste code, obfuscate, copy, download, analyze, clear
       [ ] Fetch tab: fetch valid, fetch 404, empty URL, all 4 proxies
       [ ] HTML tab: valid HTML, HTML with no scripts, oversized HTML
       [ ] CORS tab: test valid, test invalid
       [ ] Theme: toggle on each tab, verify contrast
       [ ] Keyboard: full tab walk
       [ ] Mobile: 375px — no horizontal scroll
   - Include expected outcomes for each step.

C) (Optional) .github/workflows/test.yml
   - on: push + pull_request
   - Node 20, run `node --test tests/`
   - Only create if the user wants CI — ask before adding.

Verification:
  - `node --test tests/` — all pass.
  - Open index.html — app works identically to before the refactor
    (the src/ script loads correctly).
  - Work through TESTING.md manually — tick every box.

Commit: "test: phase 12 test suite + refactor to src/obfuscator.js". Update PROGRESS.md.
```

Acceptance:

- ☐ node --test tests/ passes with ≥ 12 assertions
- ☐ App behavior unchanged after extracting src/obfuscator.js
- ☐ TESTING.md checklist complete and marked done
- ☐ No npm dependency added

---

## Phase 13 — Docs, Final Polish & Deployment

**Goal:** Ship-quality README, deployment, and a final end-to-end demo.

**Deliverables:** Final README.md, GitHub Pages deploy, release tag v1.0.0,
final PROGRESS.md snapshot.

Prompt:

```text
Finalize and deploy.

A) README.md — final version. Must contain:
   - Badges (HTML5, CSS3, JS, MIT, Active)
   - One-paragraph overview + "runs entirely in your browser"
   - Feature list grouped by: Obfuscation | Fetching | Processing | Utilities
   - Presets table
   - Options table (6 options with descriptions)
   - Installation (clone + open, no build)
   - Usage section with 4 subsections (obfuscate, fetch, process, CORS test)
   - Keyboard shortcuts section (Ctrl/Cmd+Enter)
   - How it works (pipeline diagram in ASCII)
   - Project structure (index.html + src/obfuscator.js + tests/ + TESTING.md)
   - Testing section (`node --test tests/`)
   - FAQ (≥ 6 Q&As)
   - Disclaimer
   - MIT License
   - Author: Codegod
   - "Made with 💜" footer line

B) index.html final cleanup
   - Remove any console.log debug lines that aren't intentionally kept.
   - Ensure `<script src="src/obfuscator.js"></script>` is present and
     loaded before the main inline script.
   - Add `<meta name="description" content="…">` for SEO.
   - Add `<link rel="icon" href="data:image/svg+xml,…">` inline SVG favicon.

C) PROGRESS.md final snapshot
   - All phases marked done.
   - Add a "Ship checklist" section: all boxes ticked.

D) Deploy
   - Enable GitHub Pages on the `main` branch, root folder.
   - Verify the deployed URL loads index.html and `src/obfuscator.js`
     (path is relative — must resolve).
   - Tag the release: `git tag v1.0.0 && git push --tags`.
   - Create a GitHub Release with the README as the body.

E) Final end-to-end verification (do this yourself, then report)
   - Deployed URL: open it, run one obfuscation, one fetch, one analyze.
   - Run `node --test tests/` locally — green.
   - Confirm no console errors on deployed version.
   - Screenshot the deployed app (light + dark) — save to `docs/` and link
     them in README.

Commit: "chore: phase 13 docs + deploy v1.0.0". Update PROGRESS.md.
Report: deployed URL, release tag, test results.
```

Acceptance:

- ☐ Deployed app works at GitHub Pages URL
- ☐ src/obfuscator.js resolves on the deployed site
- ☐ README renders cleanly on GitHub
- ☐ Release v1.0.0 tagged and published
- ☐ All tests green
- ☐ No console errors on deployed site

---

## Quick Reference: Phase Dependency Graph

```
0 (scaffold)
 └─ 1 (HTML) ─ 2 (CSS) ─ 3 (tabs/theme)
                        └─ 4 (file IO + stats)
                             └─ 5 (obfuscator v1)
                                  └─ 6 (advanced transforms + progress)
                                       └─ 7 (presets)
                                            └─ 8 (URL fetcher)
                                                 └─ 9 (HTML process + analysis + toasts)
                                                      └─ 10 (CORS test + a11y)
                                                           └─ 11 (robustness)
                                                                └─ 12 (tests + src/ refactor)
                                                                     └─ 13 (docs + deploy)
```

Phase 4 is the only one that can be parallelized with 8 (they touch different
code). Everything else is strictly linear.

---

## Prompt Engineering Tips for Your Agent

| Technique | Why | Example |
|-----------|-----|---------|
| Lock scope | Prevent scope creep | "Do NOT add X in this phase — that's Phase N." |
| Give exact selectors | Avoid guessy DOM lookups | "Use #fetchResult exactly as spelled." |
| Provide test code | Forces the agent to verify | "Run this console snippet and report the output." |
| Ask for a checkpoint | Force pause for review | "Stop after committing and report the hash." |
| Fail-open instructions | Graceful degradation | "If transform X produces invalid JS, skip it and warn." |
| Commit message discipline | Clean history | "Commit message must be exactly: feat: phase N …" |
| Ask for a diff summary | Catch stray changes | "List every file you touched and why." |

Anti-patterns to avoid when prompting:

- ❌ "Build the whole app" — too broad, agent hallucinates scope
- ❌ Multiple phases in one prompt — loses the checkpoint rhythm
- ❌ Letting the agent choose file structure — decide it explicitly
- ❌ Skipping the verification step — you'll never know if it actually works

---

## Definition of Done (v1.0)

All of these must be true before tagging v1.0.0:

- ☐ All 14 phases marked done in PROGRESS.md
- ☐ node --test tests/ — 100% pass
- ☐ Full manual pass of TESTING.md
- ☐ Deployed on GitHub Pages, verified in a clean browser
- ☐ README renders with badges, screenshots, and all sections
- ☐ No console errors on load, tab switch, or full obfuscation flow
- ☐ Dark mode contrast ≥ 7:1 for body text
- ☐ Keyboard-only navigation succeeds end-to-end
- ☐ Mobile 375px: no horizontal scroll, buttons stack
- ☐ All 4 CORS proxies tested at least once
- ☐ Ctrl/Cmd+Enter shortcut works in code textarea
- ☐ Release tagged v1.0.0 on GitHub with notes

---

## Roadmap Ideas for v2

- Web Worker offload — run obfuscation off the main thread (kills UI freeze on large inputs)
- AST-based obfuscator — swap regex transforms for an AST pipeline (much safer)
- Bundler integration — webpack / vite plugin entry point
- Self-hosted CORS proxy — drop the third-party dependencies (Cloudflare Worker)
- Obfuscation preview / diff — side-by-side before/after with line-level diff
- Sample fixtures gallery — built-in demo codebases to test against
- CLI mode — npx js-obfuscator-pro file.js

Each of those slots cleanly into the same prompt template:
Goal → Deliverables → Acceptance → Prompt → Verification.
