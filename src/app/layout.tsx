import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic'], weight: ['300', '400', '600', '700', '800'], variable: '--font-cairo' });

export const metadata: Metadata = {
  title: 'عبدالله عبدالنور - Media Buyer Portfolio',
  description: 'خبير الإعلانات الممولّة، أساعدك في مضاعفة أرباحك وتكبير حجم أعمالك',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} scroll-smooth`}>
      <body className="antialiased bg-deep-navy text-white min-h-screen overflow-x-hidden selection:bg-neon-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
