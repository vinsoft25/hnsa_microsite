import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DraftBanner from '@/components/DraftBanner';
import {
  LanguageProvider,
  DynamicHeaderConfig,
  DynamicMenuItem,
  DynamicFooterConfig,
  DynamicFooterColumn,
} from '@/components/LanguageContext';
import { SITE_NAME, SITE_TAGLINE, ORG_NAME } from '@/lib/constants';
import { getServerLocale } from '@/lib/locale-server';
import { getLocales, getGlobalSettings, getStrapiMediaUrl } from '@/lib/api';
import { getTranslationsAsync, translateText } from '@/lib/auto-translate';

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
  const [locales, translations, globalSettings] = await Promise.all([
    getLocales(),
    getTranslationsAsync(locale),
    getGlobalSettings(locale),
  ]);

  let headerConfig: DynamicHeaderConfig | undefined;
  let footerConfig: DynamicFooterConfig | undefined;

  if (globalSettings) {
    const needsAutoTranslate = locale !== 'en' && globalSettings.locale !== locale;

    const translateLabel = async (text: string) => {
      if (!needsAutoTranslate) return text;
      // Check fast dictionary matches first
      const quickMap: Record<string, string> = {
        'About the Study': translations.nav.about,
        'Pathways & Findings': translations.nav.findings,
        Findings: translations.nav.findingsSub.findings,
        'What Works': translations.nav.findingsSub.whatWorks,
        'Key Recommendations': translations.nav.findingsSub.recommendations,
        'Partner Approaches': translations.nav.approaches,
        'India — 4 partners': translations.nav.approachesSub.india,
        'Nepal — 3 partners': translations.nav.approachesSub.nepal,
        Stories: translations.nav.stories,
        'Get help': translations.getHelp,
        'Quick exit ×': translations.quickExit,
      };
      return quickMap[text] || translateText(text, locale);
    };

    const rawMenu: Array<Record<string, any>> = Array.isArray(globalSettings.menu_items)
      ? globalSettings.menu_items
      : [];

    const menuItems: DynamicMenuItem[] =
      rawMenu.length > 0
        ? await Promise.all(
            rawMenu.map(async (item) => ({
              label: await translateLabel(item.label),
              href: item.href || '/',
              children: Array.isArray(item.children) && item.children.length > 0
                ? await Promise.all(
                    item.children.map(async (child: Record<string, any>) => ({
                      label: await translateLabel(child.label),
                      href: child.href || '/',
                    }))
                  )
                : undefined,
            }))
          )
        : [];

    headerConfig = {
      logoUrl: getStrapiMediaUrl(globalSettings.logo),
      menuItems: menuItems.length > 0 ? menuItems : undefined,
      getHelpLabel: globalSettings.get_help_label
        ? await translateLabel(globalSettings.get_help_label)
        : undefined,
      getHelpUrl: globalSettings.get_help_url || '#get-help',
      quickExitLabel: globalSettings.quick_exit_label
        ? await translateLabel(globalSettings.quick_exit_label)
        : undefined,
      quickExitUrl: globalSettings.quick_exit_url || 'https://www.google.com',
    };

    const rawFooterCols: Array<Record<string, any>> = Array.isArray(globalSettings.footer_columns)
      ? globalSettings.footer_columns
      : [];

    const footerColumns: DynamicFooterColumn[] = await Promise.all(
      rawFooterCols.map(async (col) => ({
        title: await translateLabel(col.title),
        links: Array.isArray(col.links)
          ? await Promise.all(
              col.links.map(async (lnk: Record<string, any>) => ({
                label: await translateLabel(lnk.label),
                href: lnk.href || '/',
                external: Boolean(lnk.external),
              }))
            )
          : [],
      }))
    );

    footerConfig = {
      logoUrl: getStrapiMediaUrl(globalSettings.logo),
      tagline: globalSettings.footer_tagline
        ? await translateLabel(globalSettings.footer_tagline)
        : undefined,
      columns: footerColumns,
      copyrightText: globalSettings.copyright_text || undefined,
      backLabel: globalSettings.footer_back_label
        ? await translateLabel(globalSettings.footer_back_label)
        : undefined,
      backUrl: globalSettings.footer_back_url || 'https://hnsatrust.org',
    };
  }

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-[#F9F7F4] font-sans text-[#1A1A1A] flex flex-col">
        <LanguageProvider
          initialLocale={locale}
          initialLocales={locales}
          initialTranslations={translations}
          initialHeaderConfig={headerConfig}
          initialFooterConfig={footerConfig}
        >
          <DraftBanner />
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
