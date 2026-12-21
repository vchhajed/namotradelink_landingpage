import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuoteForm from '@/components/QuoteForm';
import Faq from '@/components/Faq';
import { SITE_URL, BUSINESS, AREAS, getProducts, getProduct, getBrands, productFaqs } from '@/lib/seo';

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.title} in Pune – Price & Supplier | Namo Steel`;
  const description = `Buy ${p.title} in Pune from Namo Steel, iron & steel merchants since ${BUSINESS.since}. ${p.desc} Get today's rate on WhatsApp.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/products/${p.slug}`, images: [p.img] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const faqs = productFaqs(p);
  const related = getProducts().filter((x) => x.categoryKey === p.categoryKey && x.slug !== p.slug);
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.title,
      description: p.desc,
      image: `${SITE_URL}${p.img}`,
      category: p.category,
      brand: { '@type': 'Brand', name: BUSINESS.name },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: BUSINESS.name },
        areaServed: 'Pune',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
        { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/products/${p.slug}` },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <main className="container" style={{ paddingTop: 110, paddingBottom: 40 }}>
        <nav style={{ fontSize: 13, marginBottom: 12 }}>
          <Link href="/">Home</Link> / <Link href="/products">Products</Link> / {p.title}
        </nav>
        <h1 style={{ marginBottom: 8 }}>{p.title} in Pune</h1>
        <p style={{ fontSize: 17, maxWidth: 760 }}>
          {p.desc} Namo Steel has supplied {p.category.toLowerCase()} to contractors, fabricators and builders in Pune and
          nearby industrial areas since {BUSINESS.since}. Send your size and quantity to get today&apos;s rate.
        </p>
        <div style={{ display: 'grid', gap: 28, gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', margin: '24px 0' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={`${p.title} supplied by Namo Steel, Pune`} style={{ width: '100%', borderRadius: 12, objectFit: 'cover', maxHeight: 360 }} />
          <div>
            <h2 style={{ fontSize: 22 }}>Get today&apos;s rate for {p.title}</h2>
            <QuoteForm product={p.title} />
          </div>
        </div>
        <h2>Brands we supply</h2>
        <p>{getBrands().join(', ')}.</p>
        <h2>Delivery areas</h2>
        <p>
          {AREAS.map((a, i) => (
            <span key={a.slug}>
              <Link href={`/steel-dealers/${a.slug}`}>Steel dealer in {a.name}</Link>
              {i < AREAS.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </p>
        {related.length > 0 && (
          <>
            <h2>Related products</h2>
            <p>
              {related.map((r, i) => (
                <span key={r.slug}>
                  <Link href={`/products/${r.slug}`}>{r.title}</Link>
                  {i < related.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </>
        )}
      </main>
      <Faq faqs={faqs} />
      <Footer />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  );
}
