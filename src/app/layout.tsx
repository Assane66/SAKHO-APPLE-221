import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { WhatsAppFAB } from '@/components/whatsapp-fab';
import { BottomNav } from '@/components/shop';
import { CartDrawer } from '@/components/cart-drawer';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sakhoapple.com'),
  title: 'Sakho Apple — iPhone, Samsung et Pixel à Dakar',
  description: 'iPhone, Samsung et Pixel, scellés ou venant, vérifiés en boutique à la Médina, Dakar. Payez à la livraison, garantie 1 mois.',
  openGraph: {
    title: 'Sakho Apple — iPhone, Samsung et Pixel à Dakar',
    description: 'iPhone, Samsung et Pixel, scellés ou venant, vérifiés en boutique à la Médina, Dakar. Payez à la livraison, garantie 1 mois.',
    url: 'https://sakhoapple.com',
    siteName: 'Sakho Apple',
    type: 'website',
    locale: 'fr_SN',
    images: [{ url: '/og-sakho-apple.png', width: 1200, height: 630, alt: 'Logo Sakho Apple — iPhone, Samsung et Pixel à Dakar' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakho Apple — iPhone, Samsung et Pixel à Dakar',
    description: 'iPhone, Samsung et Pixel, scellés ou venant, vérifiés en boutique à la Médina, Dakar. Payez à la livraison, garantie 1 mois.',
    images: ['/og-sakho-apple.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="font-body antialiased">
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            forcedTheme="light"
            disableTransitionOnChange
        >
            <CartProvider>
              <div className="relative flex min-h-screen flex-col">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
                <WhatsAppFAB />
              <BottomNav />
              <CartDrawer />
              </div>
              <Toaster />
            </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
