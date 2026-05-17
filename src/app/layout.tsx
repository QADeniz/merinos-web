import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Tepih Centar Merinos | Sarajevo',
  description:
    'Tepih Centar Merinos d.o.o. — Najveći izbor tepiha u Sarajevu. Klasični, moderni, vuneni tepisi, asude, stazači i dječiji tepisi.',
  keywords: 'tepih, tepisi, Sarajevo, Merinos, asude, vuneni tepih, stazač',
  openGraph: {
    title: 'Tepih Centar Merinos | Sarajevo',
    description: 'Najveći izbor tepiha u Sarajevu',
    url: 'https://tepihcentarmerinos.ba',
    siteName: 'Tepih Centar Merinos',
    locale: 'bs_BA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bs">
      <body className={`${dmSans.variable} font-sans`}>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
