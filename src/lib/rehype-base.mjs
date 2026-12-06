// Prefix root-relative Markdown links (e.g. [Contact](/contact/)) with the deploy base,
// so CMS-authored links work on both the temporary GitHub Pages URL and a custom domain.
export default function rehypeBase({ base = '' } = {}) {
  const prefix = base.replace(/\/$/, '');
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const h = node.properties?.href;
      if (prefix && typeof h === 'string' && h.startsWith('/') && !h.startsWith('//') && !h.startsWith(prefix + '/')) {
        node.properties.href = prefix + h;
      }
    }
    if (node.children) node.children.forEach(walk);
  };
  return (tree) => walk(tree);
}
