// Lighthouse CI: mobile profile (Lighthouse default), median of 3 runs, hard-fail assertions.
const base = (process.env.BASE || '/').replace(/\/?$/, '/');
const origin = 'http://localhost:4321';
// Every public page except the 404 (Lighthouse treats a 404 status as an error)
const paths = ['', 'work/', 'blog/', 'blog/welcome-to-the-new-site/', 'about/', 'contact/'];

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run preview -- --port 4321 --host 127.0.0.1',
      startServerReadyPattern: 'Local',
      url: paths.map((p) => `${origin}${base}${p}`),
      numberOfRuns: 3,
      settings: {
        chromeFlags: '--no-sandbox --headless=new',
        // preset defaults to mobile emulation + simulated Slow 4G / 4x CPU
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 1, aggregationMethod: 'median' }],
        'categories:seo': ['error', { minScore: 1, aggregationMethod: 'median' }],
        'categories:best-practices': ['error', { minScore: 1, aggregationMethod: 'median' }],
        'categories:accessibility': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
        'largest-contentful-paint': ['error', { maxNumericValue: 1500, aggregationMethod: 'median' }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05, aggregationMethod: 'median' }],
        'resource-summary:script:size': ['error', { maxNumericValue: 51200, aggregationMethod: 'median' }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci' },
  },
};
