// JSON-LD builders. Absolute URLs only; pass them in from Astro.site.
type Json = Record<string, unknown>;

export const organization = (o: { name: string; url: string; logo?: string; email: string; sameAs: string[] }): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${o.url}#organization`,
  name: o.name,
  url: o.url,
  ...(o.logo ? { logo: o.logo } : {}),
  email: o.email,
  ...(o.sameAs.length ? { sameAs: o.sameAs } : {}),
});

export const website = (o: { name: string; url: string; description: string }): Json => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${o.url}#website`,
  name: o.name,
  url: o.url,
  description: o.description,
  publisher: { '@id': `${o.url}#organization` },
  inLanguage: 'en-US',
});

export const person = (o: { name: string; url: string; description: string; sameAs: string[] }): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: o.name,
  url: o.url,
  jobTitle: 'Video editor and social content specialist',
  description: o.description,
  ...(o.sameAs.length ? { sameAs: o.sameAs } : {}),
});

export const blogPosting = (o: {
  title: string; description: string; url: string; published: Date; modified?: Date | undefined;
  image?: string | undefined; authorName: string; authorUrl: string; siteUrl: string;
}): Json => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: o.title,
  description: o.description,
  mainEntityOfPage: { '@type': 'WebPage', '@id': o.url },
  url: o.url,
  datePublished: o.published.toISOString(),
  dateModified: (o.modified ?? o.published).toISOString(),
  ...(o.image ? { image: [o.image] } : {}),
  author: { '@type': 'Person', name: o.authorName, url: o.authorUrl },
  publisher: { '@id': `${o.siteUrl}#organization` },
  inLanguage: 'en-US',
});

export const breadcrumbs = (items: { name: string; url: string }[]): Json => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});
