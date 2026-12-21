import content from '../data/content.json';

// Set NEXT_PUBLIC_SITE_URL on the host to the real domain. Used for canonical URLs, sitemap and schema.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://namotradelink.com').replace(/\/$/, '');

export const BUSINESS = {
  name: 'Namo Steel',
  legalName: 'Namo Tradelink',
  phone: '+91 98604 89490',
  waPhone: '919860489490',
  email: 'namotradelink@gmail.com',
  street: 'Office No. 801, Apex Business Court, Near Gangadham',
  city: 'Pune',
  region: 'Maharashtra',
  postalCode: '411037',
  country: 'IN',
  since: 1995,
};

const CATEGORY_LABELS = {
  flat: 'Flat Products',
  tubular: 'Tubular Products',
  structural: 'Structural Steel',
  roofing: 'Roofing & Sheets',
  accessories: 'Accessories & Others',
};

export function slugify(s) {
  return s
    .toLowerCase()
    .replace(/\./g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProducts() {
  return Object.entries(CATEGORY_LABELS).flatMap(([key, label]) =>
    (content.products[key] || []).map((p) => ({
      ...p,
      slug: slugify(p.title),
      category: label,
      categoryKey: key,
    })),
  );
}

export function getProduct(slug) {
  return getProducts().find((p) => p.slug === slug);
}

export function getBrands() {
  return content.brands || [];
}

// Places buyers search for. Keep this list to areas Namo Steel really delivers to.
export const AREAS = [
  { slug: 'pune', name: 'Pune' },
  { slug: 'pimpri-chinchwad', name: 'Pimpri-Chinchwad' },
  { slug: 'hadapsar', name: 'Hadapsar' },
  { slug: 'chakan', name: 'Chakan' },
  { slug: 'bhosari', name: 'Bhosari' },
  { slug: 'talegaon', name: 'Talegaon' },
  { slug: 'hinjewadi', name: 'Hinjewadi' },
  { slug: 'wagholi', name: 'Wagholi' },
  { slug: 'kharadi', name: 'Kharadi' },
  { slug: 'ranjangaon', name: 'Ranjangaon' },
];

export function getArea(slug) {
  return AREAS.find((a) => a.slug === slug);
}

export function productFaqs(p) {
  return [
    {
      q: `Where can I buy ${p.title} in Pune?`,
      a: `Namo Steel, an iron and steel merchant in Pune since ${BUSINESS.since}, supplies ${p.title} to contractors, fabricators and builders. Call ${BUSINESS.phone} or send an enquiry on this page for stock and delivery.`,
    },
    {
      q: `What is the price of ${p.title} today?`,
      a: `Steel rates change with the mill price and the quantity ordered. Share your size, quantity and delivery location and Namo Steel will send today's rate on WhatsApp.`,
    },
    {
      q: `Does Namo Steel deliver ${p.title} to my site?`,
      a: `Yes. We deliver across Pune, Pimpri-Chinchwad and the nearby MIDC areas. Tell us your site location in the enquiry.`,
    },
    {
      q: `Which brands do you supply?`,
      a: `We deal in ${getBrands().slice(0, 8).join(', ')} and more. Ask for the brand you prefer.`,
    },
  ];
}

export const HOME_FAQS = [
  {
    q: 'Are Namo Steel, Namosteel and Namo Tradelink the same company?',
    a: `Yes. Namo Steel, also written Namosteel and Namo Tradelink, is one iron and steel merchant based in ${BUSINESS.city}. Send an enquiry on this site or WhatsApp ${BUSINESS.phone}.`,
  },
  {
    q: 'Who is Namo Steel?',
    a: `Namo Steel (Namo Tradelink) is an iron and steel merchant in Pune, trading in construction and industrial steel since ${BUSINESS.since}. We supply plates, pipes, beams, channels, angles, TMT bars and roofing sheets.`,
  },
  {
    q: 'Where is Namo Steel located?',
    a: `${BUSINESS.street}, ${BUSINESS.city} ${BUSINESS.postalCode}, ${BUSINESS.region}.`,
  },
  {
    q: 'How do I get a steel quotation in Pune?',
    a: `Fill the quote form on this site, WhatsApp ${BUSINESS.phone}, or call us. Send the product, size and quantity and we reply with the rate.`,
  },
  {
    q: 'Which steel products does Namo Steel supply?',
    a: 'HRC and CRC plates, GP plates, MS and GP pipes, angles, flats, beams, channels, TMT bars, GI and colour-coated roofing sheets, deck sheets, weld mesh, binding wire and foundation bolts.',
  },
  {
    q: 'Do you deliver outside Pune?',
    a: 'We deliver in Pune and nearby industrial areas. For other locations, ask us on WhatsApp and we will confirm.',
  },
];

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.legalName, 'Namosteel', 'Namo Steel Pune'],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    foundingDate: String(BUSINESS.since),
    description:
      'Iron and steel merchants in Pune since 1995. HRC/CRC plates, pipes, beams, channels, angles, TMT bars and roofing sheets.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    areaServed: AREAS.map((a) => ({ '@type': 'City', name: a.name })),
    sameAs: [content.contact?.linkedinUrl].filter(Boolean),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS.name,
    alternateName: ['Namo Tradelink', 'Namosteel', 'Namo Steel Pune', 'Namo Steel The Steel Hub'],
    inLanguage: 'en-IN',
  };
}
