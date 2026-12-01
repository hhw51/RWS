import type { Metadata } from 'next';
import { Syne, Libre_Caslon_Text, Plus_Jakarta_Sans } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { ProgressBarProvider } from '@/components/providers/progress-bar-provider';
import { Toaster } from 'sonner';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const caslon = Libre_Caslon_Text({
  subsets: ['latin'],
  variable: '--font-caslon',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rwscraftivity.com'),
  title: {
    default: 'RWS Craftivity | Authentic Pakistani Artisanal Heritage & Decor',
    template: '%s | RWS Craftivity',
  },
  description:
    'Curated authentic Pakistani artisanal crafts and handcrafted heritage decor. Hand-carved Swati walnut woodwork, hand-thrown Multani blue pottery, Taxila marble clocks, and Pakistani truck art. Nationwide Cash on Delivery with fragile crating guarantee.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://www.rwscraftivity.com',
  },
  openGraph: {
    title: 'RWS Craftivity — Authentic Artisanal Heritage of Pakistan',
    description:
      'Hand-chiseled Swati woodwork, Multani pottery, and authentic truck art. Delivered nationwide across Pakistan via Cash on Delivery.',
    url: 'https://www.rwscraftivity.com',
    siteName: 'RWS Craftivity',
    locale: 'en_PK',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RWS Craftivity Artisanal Heritage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RWS Craftivity | Authentic Pakistani Crafts',
    description: 'Authentic handcrafted Pakistani heritage decor. Nationwide COD with fragile crating guarantee.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const rootGraphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Store',
        '@id': 'https://www.rwscraftivity.com/#store',
        name: 'RWS Craftivity',
        description:
          'Authentic Pakistani artisanal studio and digital storefront specializing in Swati relief walnut woodwork, Multani blue glazed ceramics (Kashigari), Taxila marble & onyx, and genuine hand-painted truck art.',
        url: 'https://www.rwscraftivity.com',
        telephone: '+92-321-9981625',
        priceRange: 'PKR 800 - PKR 50,000',
        paymentAccepted: 'Cash on Delivery, Bank Transfer',
        currenciesAccepted: 'PKR',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lahore',
          addressRegion: 'Punjab',
          postalCode: '54000',
          addressCountry: 'PK',
        },
        sameAs: [],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.rwscraftivity.com/#website',
        url: 'https://www.rwscraftivity.com',
        name: 'RWS Craftivity',
        publisher: { '@id': 'https://www.rwscraftivity.com/#store' },
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.rwscraftivity.com/#navigation',
        itemListElement: [
          {
            '@type': 'SiteNavigationElement',
            position: 1,
            name: 'Catalog',
            url: 'https://www.rwscraftivity.com/products',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 2,
            name: 'Blue Pottery',
            url: 'https://www.rwscraftivity.com/products?category=blue-pottery',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 3,
            name: 'Swati Carvings',
            url: 'https://www.rwscraftivity.com/products?category=swati-woodwork',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 4,
            name: 'Marble & Onyx',
            url: 'https://www.rwscraftivity.com/products?category=marble-onyx',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 5,
            name: 'Truck Art',
            url: 'https://www.rwscraftivity.com/products?category=truck-art',
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${syne.variable} ${caslon.variable} ${jakarta.variable}`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-brass/30 flex flex-col min-h-screen">
        <ProgressBarProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraphJsonLd) }}
          />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster
            position="bottom-left"
            toastOptions={{
              unstyled: true,
              className: '!p-0 !m-0 !bg-transparent !border-0 !shadow-none',
              style: {
                background: 'transparent',
                border: 'none',
                boxShadow: 'none',
                zIndex: 99999,
              },
            }}
          />
          {gaId && <GoogleAnalytics gaId={gaId} />}
        </ProgressBarProvider>
      </body>
    </html>
  );
}
