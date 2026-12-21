import { Inter } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import LeadBar from '@/components/LeadBar';
import Script from 'next/script';
import { SITE_URL, businessSchema } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Steel Dealer in Pune – TMT, Plates, Pipes, Beams | Namo Steel',
    template: '%s',
  },
  description: 'Namo Steel: iron & steel merchants in Pune since 1995. TMT bars, HRC/CRC plates, pipes, beams, channels and roofing sheets. Get today\'s rate on WhatsApp.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Namo Steel',
    locale: 'en_IN',
    title: 'Steel Dealer in Pune | Namo Steel',
    description: 'Iron & steel merchants in Pune since 1995. TMT, plates, pipes, beams, roofing sheets.',
    images: ['/logo.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <ThemeProvider />
        {children}
        <LeadBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema()) }} />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
