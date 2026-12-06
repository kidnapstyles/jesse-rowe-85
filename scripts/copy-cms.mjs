// Self-host Sveltia CMS: copy the pinned npm build into public/admin (no CDN, no source maps).
import { cpSync, mkdirSync, readdirSync, copyFileSync, rmSync } from 'node:fs';

const src = 'node_modules/@sveltia/cms/dist';
const out = 'public/admin';
mkdirSync(`${out}/chunks`, { recursive: true });
rmSync(`${out}/chunks`, { recursive: true, force: true });
mkdirSync(`${out}/chunks`, { recursive: true });
copyFileSync(`${src}/sveltia-cms.js`, `${out}/sveltia-cms.js`);
for (const f of readdirSync(`${src}/chunks`)) if (f.endsWith('.js')) copyFileSync(`${src}/chunks/${f}`, `${out}/chunks/${f}`);
console.log('Copied Sveltia CMS into public/admin');
