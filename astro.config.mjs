import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeBase from './src/lib/rehype-base.mjs';

// SITE and BASE are injected by the GitHub Actions workflow.
// Temporary: https://<owner>.github.io/<repo>   Custom domain later: SITE=https://yourdomain.com, BASE=/
const site = process.env.SITE || 'http://localhost:4321';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  markdown: { rehypePlugins: [[rehypeBase, { base }]] },
  prefetch: false,
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
});
