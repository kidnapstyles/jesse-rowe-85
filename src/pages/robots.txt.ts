import type { APIContext } from 'astro';
import { base } from '../lib/site';

export function GET(context: APIContext) {
  const sitemap = new URL(`${base}/sitemap-index.xml`, context.site).href;
  return new Response(`User-agent: *\nAllow: /\nDisallow: ${base}/admin/\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
