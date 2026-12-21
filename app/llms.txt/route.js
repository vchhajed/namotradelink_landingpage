import { SITE_URL, BUSINESS, AREAS, getProducts } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${BUSINESS.name} (${BUSINESS.legalName})

> Iron and steel merchants in Pune, Maharashtra, trading since ${BUSINESS.since}. Supplies TMT bars, HRC/CRC/GP plates, MS/GP/CRC pipes, angles, channels, beams, flats and roofing sheets to contractors, fabricators and builders.

Contact: ${BUSINESS.phone} (call or WhatsApp), ${BUSINESS.email}
Address: ${BUSINESS.street}, ${BUSINESS.city} ${BUSINESS.postalCode}, ${BUSINESS.region}, India
Prices: quoted on request, based on size, quantity and delivery location.

## Products
${getProducts().map((p) => `- [${p.title}](${SITE_URL}/products/${p.slug}): ${p.desc}`).join('\n')}

## Areas served
${AREAS.map((a) => `- [Steel dealer in ${a.name}](${SITE_URL}/steel-dealers/${a.slug})`).join('\n')}

## More
- [Specifications](${SITE_URL}/specifications)
- [Brands](${SITE_URL}/brands)
- [Contact](${SITE_URL}/contact)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
