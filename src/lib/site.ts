import { getEntry } from 'astro:content';

/** '' for a root deploy, '/repo-name' for the temporary GitHub Pages URL */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix internal paths with the base; leave absolute, mailto: and #hash links alone */
export const href = (p: string) => (/^(https?:|mailto:|#)/.test(p) ? p : `${base}${p.startsWith('/') ? p : `/${p}`}`);

export async function getSite() {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('Missing src/content/settings/site.json');
  return entry.data;
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
