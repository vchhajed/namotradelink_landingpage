import { faqSchema } from '@/lib/seo';

// Plain question-and-answer blocks. Search and AI answer engines quote these.
export default function Faq({ faqs, title = 'Frequently asked questions' }) {
  return (
    <section className="section" id="faq">
      <div className="container" style={{ maxWidth: 820 }}>
        <h2 style={{ marginBottom: 16 }}>{title}</h2>
        {faqs.map((f) => (
          <details key={f.q} style={{ borderBottom: '1px solid #dde4ee', padding: '12px 0' }}>
            <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{f.q}</summary>
            <p style={{ margin: '8px 0 0' }}>{f.a}</p>
          </details>
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      </div>
    </section>
  );
}
