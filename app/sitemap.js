import { SITE_URL, AREAS, getProducts } from '@/lib/seo';

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...['products', 'about', 'brands', 'clients', 'case-studies', 'contact', 'specifications'].map((p) => ({
      url: `${SITE_URL}/${p}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6,
    })),
    ...getProducts().map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 })),
    ...AREAS.map((a) => ({ url: `${SITE_URL}/steel-dealers/${a.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
  ];
}
