// Prints a score table from the Lighthouse CI reports and appends it to the GitHub job summary.
import { readFileSync, appendFileSync, existsSync } from 'node:fs';

const dir = '.lighthouseci';
if (!existsSync(`${dir}/manifest.json`)) { console.log('No Lighthouse manifest found.'); process.exit(0); }
const manifest = JSON.parse(readFileSync(`${dir}/manifest.json`, 'utf8')).filter((r) => r.isRepresentativeRun);
const pct = (n) => Math.round(n * 100);
const rows = manifest.map((r) => {
  const lhr = JSON.parse(readFileSync(r.jsonPath, 'utf8'));
  const a = lhr.audits;
  const scripts = a['resource-summary']?.details?.items?.find((i) => i.resourceType === 'script');
  return {
    path: new URL(r.url).pathname,
    perf: pct(r.summary.performance), a11y: pct(r.summary.accessibility), bp: pct(r.summary['best-practices']), seo: pct(r.summary.seo),
    lcp: `${(a['largest-contentful-paint'].numericValue / 1000).toFixed(2)}s`,
    cls: a['cumulative-layout-shift'].numericValue.toFixed(3),
    tbt: `${Math.round(a['total-blocking-time'].numericValue)}ms`,
    js: `${((scripts?.transferSize ?? 0) / 1024).toFixed(1)}KB`,
  };
});
const header = '| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT | JS |\n|---|---|---|---|---|---|---|---|---|';
const table = [header, ...rows.map((r) => `| ${r.path} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.lcp} | ${r.cls} | ${r.tbt} | ${r.js} |`)].join('\n');
console.log(`\nLighthouse (mobile, median run)\n${table}\n`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Lighthouse (mobile, median run)\n\n${table}\n`);
