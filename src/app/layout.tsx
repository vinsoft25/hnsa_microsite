import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageContext';
import { SITE_NAME, SITE_TAGLINE, ORG_NAME } from '@/lib/constants';
import { getServerLocale } from '@/lib/locale-server';
import { getLocales } from '@/lib/api';
import { getTranslationsAsync } from '@/lib/auto-translate';

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — ${ORG_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE}. An evaluation of HomeNet South Asia's programme on violence against women home-based workers in India and Nepal.`,
  keywords: ['home-based workers', 'violence against women', 'India', 'Nepal', 'HomeNet South Asia', 'VAW', 'evaluation'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getServerLocale();
  const [locales, translations] = await Promise.all([
    getLocales(),
    getTranslationsAsync(locale),
  ]);

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-[#F9F7F4] font-sans text-[#1A1A1A] flex flex-col">
        <LanguageProvider
          initialLocale={locale}
          initialLocales={locales}
          initialTranslations={translations}
        >
          {/* <DraftBanner /> */}
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
