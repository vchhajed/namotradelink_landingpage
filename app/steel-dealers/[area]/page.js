import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuoteForm from '@/components/QuoteForm';
import Faq from '@/components/Faq';
import { SITE_URL, BUSINESS, AREAS, getArea, getProducts } from '@/lib/seo';

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }) {
  const { area } = await params;
  const a = getArea(area);
  if (!a) return {};
  const title = `Steel Dealer in ${a.name} – TMT, Plates, Pipes, Beams | Namo Steel`;
  const description = `Namo Steel supplies TMT bars, HRC/CRC plates, pipes, beams, channels and roofing sheets in ${a.name}. Iron & steel merchants since ${BUSINESS.since}. Get today's rate.`;
  return {
    title,
    description,
    alternates: { canonical: `/steel-dealers/${a.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/steel-dealers/${a.slug}` },
  };
}

export default async function AreaPage({ params }) {
  const { area } = await params;
  const a = getArea(area);
  if (!a) notFound();
  const products = getProducts();
  const faqs = [
    {
      q: `Who is a trusted steel dealer in ${a.name}?`,
      a: `Namo Steel is an iron and steel merchant in Pune, trading since ${BUSINESS.since}. We deliver steel to sites in ${a.name}. Call ${BUSINESS.phone} for a quotation.`,
    },
    {
      q: `Which steel products can I buy for ${a.name} sites?`,
      a: 'TMT bars, HRC and CRC plates, MS and GP pipes, angles, channels, beams, flats, GI and colour-coated roofing sheets, deck sheets and more.',
    },
    {
      q: `How fast can steel be delivered to ${a.name}?`,
      a: 'Delivery time depends on the product and quantity. Share your requirement and location and we confirm the date with the rate.',
    },
  ];

  return (
    <>
      <Navbar />
      <main className="container" style={{ paddingTop: 110, paddingBottom: 40 }}>
        <h1 style={{ marginBottom: 8 }}>Steel Dealer in {a.name}</h1>
        <p style={{ fontSize: 17, maxWidth: 760 }}>
          Namo Steel supplies construction and industrial steel to contractors, fabricators and builders in {a.name}.
          One call or WhatsApp gets you today&apos;s rate on TMT bars, plates, pipes, beams, channels and roofing sheets.
        </p>
        <div style={{ margin: '24px 0' }}>
          <h2 style={{ fontSize: 22 }}>Ask for a rate in {a.name}</h2>
          <QuoteForm area={a.name} />
        </div>
        <h2>Steel products available in {a.name}</h2>
        <ul style={{ columns: 2, paddingLeft: 18 }}>
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`}>{p.title}</Link>
            </li>
          ))}
        </ul>
        <h2>Other areas we serve</h2>
        <p>
          {AREAS.filter((x) => x.slug !== a.slug).map((x, i, arr) => (
            <span key={x.slug}>
              <Link href={`/steel-dealers/${x.slug}`}>{x.name}</Link>
              {i < arr.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </p>
      </main>
      <Faq faqs={faqs} />
      <Footer />
    </>
  );
}
