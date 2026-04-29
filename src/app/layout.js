import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  title: 'Best Homemade Brownies in Chennai | Whisk & Blend',
  description:
    'Whisk & Blend — handcrafted homemade brownies and brownie cakes in Chennai, India. Pre-orders only. Made with love, baked to perfection.',
  keywords: [
    'homemade brownies Chennai',
    'brownie cakes Chennai',
    'best brownies Chennai',
    'Whisk and Blend',
    'pre-order brownies Chennai',
    'fudgy brownies Chennai',
    'custom brownie cakes',
  ],
  authors: [{ name: 'Whisk & Blend' }],
  openGraph: {
    title: 'Best Homemade Brownies in Chennai | Whisk & Blend',
    description:
      'Handcrafted brownies & brownie cakes made with love. Pre-orders only. Chennai, India.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Whisk & Blend',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Homemade Brownies in Chennai | Whisk & Blend',
    description:
      'Handcrafted brownies & brownie cakes made with love. Pre-orders only. Chennai, India.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://whiskandblendbakes.com' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
