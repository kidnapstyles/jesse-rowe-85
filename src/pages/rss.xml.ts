import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { getSite, href } from '../lib/site';

export async function GET(context: APIContext) {
  const site = await getSite();
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${site.name} blog`,
    description: site.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: href(`/blog/${p.id}/`),
    })),
    customData: '<language>en-us</language>',
  });
}
