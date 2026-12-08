import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-outfit' });

const titulo = 'Andamio Web — Tu web por mes, sin inversión inicial';

export const metadata: Metadata = {
  metadataBase: new URL('https://andamioweb.com'),
  title: titulo,
  description: 'Páginas web y tiendas online para negocios de Uruguay por una cuota mensual desde $ 990, sin pago inicial. Hosting, cambios y soporte incluidos, y tiendas con herramientas de IA.',
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Andamio Web',
    url: '/',
    title: titulo,
    description: 'Páginas web y tiendas online por cuota mensual, sin pago inicial. Rápidas, pensadas para el celular y conectadas a tu WhatsApp.',
    locale: 'es_UY',
    // Es la vista previa cuando se pasa el link por WhatsApp o redes.
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Andamio Web — Tu web, sin pagar para empezar. Páginas y tiendas desde $ 990 por mes' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: '#0A0F18' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-UY" className={outfit.variable}>
      <body className="bg-ink-950 font-sans text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
