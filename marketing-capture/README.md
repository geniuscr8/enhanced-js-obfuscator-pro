# Marketing capture

Playwright screenshots (desktop + mobile) and a short walkthrough video for
Enhanced JS Obfuscator Pro, plus a browsable gallery and manifest.

## Run

```bash
# one-time, in this folder
npm install
npx playwright-core install chromium-headless-shell ffmpeg
npx playwright-core install-deps chromium-headless-shell   # Linux only

# from the repo root
node marketing-capture/capture.mjs
```

The script serves the repo root with Python's static server on
`http://127.0.0.1:8000` if nothing is already listening there. Pass
`--no-mobile`, `--no-video`, `--port 8001`, or `--out <dir>` as needed.
Output lands in `marketing-capture/output/` (ignored by git); open
`output/index.html` for the gallery.
