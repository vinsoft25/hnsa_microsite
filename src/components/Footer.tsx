'use client';

import Link from 'next/link';
import { ExternalLink } from '@/components/Icons';
import { useLanguage } from '@/components/LanguageContext';

export default function Footer() {
  const year = new Date().getFullYear();
  const { footerConfig } = useLanguage();

  const logoSrc = footerConfig?.logoUrl || '/images/homenet-logo.webp';
  const columns = footerConfig?.columns || [];

  return (
    <footer className="bg-[#1A1A1A] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="flex items-start gap-4 mb-8 pb-8 border-b border-gray-700">
          <div className="flex-shrink-0 bg-white rounded px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="HomeNet South Asia"
              className="h-10 w-auto object-contain"
            />
          </div>
          <div>
            {footerConfig?.tagline ? (
              <p className="text-white text-sm font-medium leading-relaxed max-w-md">
                {footerConfig.tagline}
              </p>
            ) : (
              <p className="text-gray-400 text-xs italic">
                Publish Global Settings in Strapi Admin to display footer tagline.
              </p>
            )}
          </div>
        </div>

        {columns.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {columns.map((col, idx) => (
              <div key={`${col.title}-${idx}`}>
                <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-3">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link, lIdx) => (
                    <li key={`${link.label}-${lIdx}`}>
                      {link.external ? (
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
                        <Link
                          href={link.href}
                          className="text-sm text-gray-400 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            {footerConfig?.copyrightText || `© ${year} HomeNet South Asia`}
          </p>
          {footerConfig?.backLabel && footerConfig?.backUrl && (
            <a
              href={footerConfig.backUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              {footerConfig.backLabel}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
