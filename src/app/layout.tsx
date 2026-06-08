import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

export const metadata: Metadata = {
  title: {
    default: 'Táchira Noticias — Tu fuente de noticias regionales',
    template: '%s | Táchira Noticias',
  },
  description:
    'Plataforma digital de noticias regionales del Táchira. Información verificada, actualizada y relevante. Noticias de comunidad, deportes, política, cultura y más.',
  keywords: [
    'Táchira',
    'noticias',
    'San Cristóbal',
    'Venezuela',
    'noticias regionales',
    'deportes Táchira',
    'política Táchira',
    'comunidad',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    siteName: 'Táchira Noticias',
    title: 'Táchira Noticias — Tu fuente de noticias regionales',
    description:
      'Plataforma digital de noticias regionales del Táchira. Información verificada, actualizada y relevante.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Táchira Noticias',
    description:
      'Tu fuente de noticias regionales del Táchira. Información verificada y actualizada.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <div className="flex-1 pb-20 lg:pb-0">{children}</div>
        <MobileNav />
      </body>
    </html>
  );
}
