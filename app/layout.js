import { Work_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CartProvider } from '../components/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const sans = Work_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' });
const serif = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], weight: ['500', '600', '700'], variable: '--font-serif' });

export const metadata = {
  title: { default: 'veles – Above the ordinary.', template: '%s | veles' },
  description: 'Kšiltovky, čepice a bucket haty z malých sérií.',
  icons: {
    icon: '/brand/veles_favicon_512.png',
    apple: '/brand/veles_favicon_512.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <CartProvider>
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
