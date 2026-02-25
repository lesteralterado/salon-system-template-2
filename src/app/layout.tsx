import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Luxe Beauty Salon | Where Beauty Meets Elegance',
  description: 'Welcome to Luxe Beauty Salon, where we believe everyone deserves to feel beautiful. Our team of expert stylists and beauty professionals is dedicated to providing you with an exceptional salon experience.',
  keywords: 'salon, beauty, hair, makeup, nails, spa, styling',
  openGraph: {
    title: 'Luxe Beauty Salon | Where Beauty Meets Elegance',
    description: 'Experience luxury beauty services at Luxe Beauty Salon. Professional stylists, relaxing atmosphere, and exceptional results.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Luxe Beauty Salon',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
