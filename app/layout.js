import localFont from 'next/font/local';
import './globals.css';
import { AppProvider } from '../lib/context';

const display = localFont({ variable: '--font-display', src: [{ path: '../fonts/space-grotesk-latin-500-normal.woff2', weight: '500' }, { path: '../fonts/space-grotesk-latin-700-normal.woff2', weight: '700' }] });
const body = localFont({ variable: '--font-body', src: [{ path: '../fonts/inter-latin-400-normal.woff2', weight: '400' }, { path: '../fonts/inter-latin-500-normal.woff2', weight: '500' }, { path: '../fonts/inter-latin-600-normal.woff2', weight: '600' }] });

// Netlify e jep vetë adresën e faqes gjatë ndërtimit (variabla URL).
export const metadata = {
  metadataBase: new URL(process.env.URL || 'http://localhost:3000'),
  title: 'Taxi Luli | Taksi në Elbasan, Rinas, Tiranë, Durrës',
  description: 'Elektriken e karikon. Klasiken e shijon. Taksi nga Elbasani për në aeroportin e Rinasit, Tiranë, Durrës e kudo tjetër. Rezervo në WhatsApp.',
  openGraph: { type: 'website', locale: 'sq_AL', title: 'Taxi Luli, Elbasan', description: 'Elektriken e karikon. Klasiken e shijon.', images: [{ url: '/images/og.jpg', width: 1200, height: 630 }] },
  icons: { icon: '/icon.svg' },
};
export const viewport = { themeColor: '#0B1120' };

export default function RootLayout({ children }) {
  return (
    <html lang="sq" className="dark">
      <body className={`${display.variable} ${body.variable} font-body antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
