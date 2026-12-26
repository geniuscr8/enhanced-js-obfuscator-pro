# TESTING — Manual QA Checklist

Browser-only app. Open `index.html` directly (no build, no server required).
Automated engine tests: `node --test tests/` (13 assertions, zero dependencies).

## JS tab

- [ ] Drop a `.js` file onto the drop zone → file name + size appear in `#fileInfo`, code loads in `#inputCode`, stats update.
- [ ] Drop a `.txt` file → error toast "Please select a valid JavaScript file (.js)", editor unchanged.
- [ ] Use the file picker button → same result as drop.
- [ ] Paste JS code → char/line/size stats update live.
- [ ] Click **Obfuscate** → progress bar runs, `#outputCode` fills, result stats show original/obfuscated/change, "Obfuscation complete." toast.
- [ ] Press **Ctrl/Cmd + Enter** in `#inputCode` → same result as clicking Obfuscate.
- [ ] Click **Copy** → "Copied to clipboard.", clipboard contains `#outputCode`.
- [ ] Click **Download** → `obfuscated-<timestamp>.js` downloads and its contents match `#outputCode`.
- [ ] Click **Analyze** → multiline report with Structure, Components, Security Assessment.
- [ ] Click **Clear** → `#inputCode`, `#outputCode`, file info and result stats empty; Copy/Download disabled.
- [ ] Empty input + Obfuscate → warning toast, no output written.
- [ ] Paste a >2 MB string + Obfuscate → "Input is very large; obfuscation may be slow." toast, obfuscation still runs.
- [ ] Try each preset (`low`, `medium`, `high`, `enterprise`) → all six option selects update; active button highlight moves; manual select change clears active highlight.

## Fetch tab

- [ ] Fetch a valid JS URL (e.g. `https://code.jquery.com/jquery-3.7.1.min.js`) with `allorigins` → code loads into `#inputCode`, JS tab activates, success panel shows fetched size, toast confirms.
- [ ] Fetch a 404 URL → failure panel shows error, fallback chain tried N proxies, button and spinner restored.
- [ ] Empty URL + Fetch → warning toast "Please enter a URL to fetch.", button unchanged.
- [ ] Repeat with each of the 4 proxies (`allorigins`, `corsproxy`, `thingproxy`, `corsanywhere`) → success or clean error, no unhandled rejection, button restored.
- [ ] DevTools → Offline, then Fetch → clean error panel/toast, button restored, zero unhandled rejections in console.

## HTML tab

- [ ] Upload an HTML file with 2+ `<script>` blocks → "Extracted N script block(s)" success panel, blocks joined into `#inputCode`, JS tab activates.
- [ ] Upload HTML with no `<script>` blocks → "No JavaScript found in the HTML file" error panel/toast.
- [ ] Upload an oversized HTML file (multi-MB) → extraction completes or clean error, no freeze; spinner restored.
- [ ] Click **Process HTML** → file picker opens; cancel leaves state unchanged.

## CORS tab

- [ ] Enter a valid URL + Test CORS → success panel shows "CORS bypass working. Response time: Nms".
- [ ] Enter an invalid/unreachable URL + Test CORS → error panel + toast, button restored.
- [ ] Empty URL + Test CORS → warning toast "Please enter a URL to test."

## Theme

- [ ] Toggle dark mode on each of the 4 tabs → all panels, inputs, buttons, tables and FAQ stay readable with adequate contrast.
- [ ] Reload page → theme persists via `localStorage`.
- [ ] `#themeToggle` `aria-pressed` reflects state (`true` in dark, `false` in light).

## Keyboard & accessibility

- [ ] Walk all interactive elements with Tab → visible 2px `:focus-visible` outline on every stop, no focus trap.
- [ ] Switch tabs with Enter/Space → `aria-selected` and `hidden` update correctly.
- [ ] Trigger async actions → `aria-busy="true"` while busy, `"false"` afterwards.
- [ ] Verify result boxes and `#toastRoot` have `aria-live="polite"`.

## Mobile (375px viewport)

- [ ] Load page at 375px width → zero horizontal scroll on every tab.
- [ ] Open each tab → controls stack cleanly, buttons remain tappable.
- [ ] Toggle dark mode → no clipping or overflow.

## Console hygiene

- [ ] Complete a full session (all tabs, success + error paths) → zero uncaught exceptions or unhandled promise rejections; expected failures only produce `console.warn` notes.
