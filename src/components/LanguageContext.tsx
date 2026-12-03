'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LocaleOption, DEFAULT_LOCALES, getTranslations, TranslationDict } from '@/lib/i18n';

export interface DynamicSubLink {
  label: string;
  href: string;
}

export interface DynamicMenuItem {
  label: string;
  href: string;
  children?: DynamicSubLink[];
}

export interface DynamicHeaderConfig {
  logoUrl?: string;
  menuItems?: DynamicMenuItem[];
  getHelpLabel?: string;
  getHelpUrl?: string;
  quickExitLabel?: string;
  quickExitUrl?: string;
}

export interface DynamicFooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface DynamicFooterColumn {
  title: string;
  links: DynamicFooterLink[];
}

export interface DynamicFooterConfig {
  logoUrl?: string;
  tagline?: string;
  columns?: DynamicFooterColumn[];
  copyrightText?: string;
  backLabel?: string;
  backUrl?: string;
}

interface LanguageContextValue {
  locale: string;
  locales: LocaleOption[];
  setLocale: (code: string) => void;
  t: TranslationDict;
  headerConfig?: DynamicHeaderConfig;
  footerConfig?: DynamicFooterConfig;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  locales: DEFAULT_LOCALES,
  setLocale: () => {},
  t: getTranslations('en'),
});

export function LanguageProvider({
  children,
  initialLocale = 'en',
  initialLocales = DEFAULT_LOCALES,
  initialTranslations,
  initialHeaderConfig,
  initialFooterConfig,
}: {
  children: React.ReactNode;
  initialLocale?: string;
  initialLocales?: LocaleOption[];
  initialTranslations?: TranslationDict;
  initialHeaderConfig?: DynamicHeaderConfig;
  initialFooterConfig?: DynamicFooterConfig;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState(initialLocale);

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  const setLocale = (code: string) => {
    setLocaleState(code);
    document.cookie = `locale=${code}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem('locale', code);
    } catch {
      // ignore storage errors
    }
    router.refresh();
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        locales: initialLocales,
        setLocale,
        t: initialTranslations || getTranslations(locale),
        headerConfig: initialHeaderConfig,
        footerConfig: initialFooterConfig,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
