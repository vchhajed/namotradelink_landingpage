import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Certifications from '@/components/Certifications';
import ServiceExcellence from '@/components/ServiceExcellence';
import Products from '@/components/Products';
import Brands from '@/components/Brands';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import QuoteForm from '@/components/QuoteForm';
import { HOME_FAQS } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="enquiry" className="section" style={{ background: '#f4f7fb' }}>
          <div className="container" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: 8 }}>Need steel? Send an enquiry.</h2>
              <p>Tell us the product, size and quantity. Namo Steel calls you back with today&apos;s rate.</p>
            </div>
            <QuoteForm />
          </div>
        </section>
        <Categories />
        <About />
        <WhyChooseUs />
        <Certifications />
        <ServiceExcellence />
        <Products />
        <Brands />
        <Contact />
        <Faq faqs={HOME_FAQS} />
      </main>
      <Footer />
    </>
  );
}
