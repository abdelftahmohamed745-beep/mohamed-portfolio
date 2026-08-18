import type { Metadata } from 'next';
import { Cairo, Space_Grotesk } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
  weight: ['400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
});

const metadataBase = new URL('https://mohameddev.com');

export const metadata: Metadata = {
  metadataBase,
  title: 'محمد — Web Developer & Digital Product Builder',
  description:
    'محمد، مطور ويب ومهتم ببناء منتجات رقمية حقيقية من الواجهة والتجربة إلى الأنظمة والـSEO والـdeployment.',
  keywords: ['web developer', 'product builder', 'react', 'next.js', 'محمد'],
  authors: [{ name: 'Mohamed' }],
  creator: 'Mohamed',
  publisher: 'Mohamed',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://mohameddev.com',
    siteName: 'Mohamed',
    title: 'محمد — Web Developer & Digital Product Builder',
    description:
      'محمد، مطور ويب ومهتم ببناء منتجات رقمية حقيقية من الواجهة والتجربة إلى الأنظمة والـSEO والـdeployment.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'محمد — Web Developer & Digital Product Builder',
    description:
      'محمد، مطور ويب ومهتم ببناء منتجات رقمية حقيقية من الواجهة والتجربة إلى الأنظمة والـSEO والـdeployment.',
  },
  alternates: {
    canonical: 'https://mohameddev.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${spaceGrotesk.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f9f9f9" />
      </head>
      <body>{children}</body>
    </html>
  );
}