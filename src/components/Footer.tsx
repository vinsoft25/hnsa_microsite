'use client';

import Link from 'next/link';
import { FOOTER_LINKS, ORG_NAME } from '@/lib/constants';
import { ExternalLink } from '@/components/Icons';
import { useLanguage } from '@/components/LanguageContext';

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1A1A1A] text-gray-300">
      {/* Logo + tagline row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="flex items-start gap-4 mb-8 pb-8 border-b border-gray-700">
          {/* Logo */}
          <div className="flex-shrink-0 bg-white rounded px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/homenet-logo.webp"
              alt="HomeNet South Asia"
              className="h-10 w-auto object-contain"
            />
          </div>
          <div>
            <p className="text-white text-sm font-medium leading-relaxed max-w-md">
              <span className="font-bold">{ORG_NAME}</span> {t.footer.tagline}
            </p>
          </div>
        </div>

        {/* 5-column link grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Explore */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">{t.footer.columns.explore}</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Downloads */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">{t.footer.columns.downloads}</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.downloads.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">{t.footer.columns.about}</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.about.map((link) => (
                <li key={link.label}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                      <ExternalLink size={10} />
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">{t.footer.columns.trust}</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.trust.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get help */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">{t.footer.columns.help}</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.help.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">© {year} {ORG_NAME}</p>
          <a
            href="https://hnsatrust.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            {t.footer.backLink}
          </a>
        </div>
      </div>
    </footer>
  );
}
