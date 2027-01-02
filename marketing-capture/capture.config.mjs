// Per-site configuration for capture.mjs.
// Run: node marketing-capture/capture.mjs

export default {
  title: 'Enhanced JS Obfuscator Pro',

  base: 'http://127.0.0.1:8011',

  // Static single-page app — serve the repo root, no build step.
  server: 'python3 -m http.server 8011 --bind 127.0.0.1',
  serverCwd: '..',

  defaultSets: ['guest'],

  personas: {
    guest: {
      routes: ['/'],
      videoRoutes: ['/'],
    },
  },
};
