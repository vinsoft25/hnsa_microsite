import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { getWhatWorks } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
  title: 'What Works',
  description: 'Strategies that made home and work safer across all 7 partners.',
};

const innerTabs = [
  { label: 'Findings', href: '/findings' },
  { label: 'What Works', href: '/findings/what-works', active: true },
  { label: 'Key Recommendations', href: '/findings/recommendations' },
];

export default async function WhatWorksPage() {
  const locale = await getServerLocale();
  const strapiItems = await getWhatWorks(locale);

  const strategies = strapiItems.filter((item) => item.item_type !== 'barrier');
  const barriers = strapiItems.filter((item) => item.item_type === 'barrier');

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb
            items={[
              { label: 'Pathways & Findings', href: '/findings' },
              { label: 'What Works' },
            ]}
          />
          <h1 className="text-4xl font-bold mb-3">What Works</h1>
          <p className="text-gray-600 max-w-2xl mb-6">
            Strategies that made home-based workers safer, drawn from all seven partners.
          </p>
          <div className="flex gap-1">
            {innerTabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                  tab.active
                    ? 'bg-[#C41E3A] text-white'
                    : 'text-gray-600 hover:text-[#C41E3A] hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="mb-12">
          {strategies.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {strategies.map((item, idx) => (
                <div key={item.id || idx} className="bg-white border border-[#E5E0D8] rounded p-5 hover:shadow-sm transition-shadow">
                  <div className="text-[#C41E3A] text-3xl font-bold mb-3">{idx + 1}</div>
                  <h3 className="font-bold mb-2">{item.strategy_name}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {item.what_it_is || item.description}
                  </p>
                  {item.why_it_worked && (
                    <p className="text-xs text-gray-500 mb-2">{item.why_it_worked}</p>
                  )}
                  {item.seen_in_partners && (
                    <p className="text-xs text-gray-400 italic">{item.seen_in_partners}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E5E0D8] rounded p-8 text-center">
              <h2 className="text-lg font-bold text-[#C41E3A] mb-1">No Strategies Published Yet</h2>
              <p className="text-sm text-gray-600">
                Add and publish entries under <strong>Content Manager → What Works</strong> in Strapi Admin.
              </p>
            </div>
          )}
        </section>

        <section className="bg-white border border-[#E5E0D8] rounded p-6">
          <h2 className="text-xl font-bold mb-4">What held change back</h2>
          {barriers.length > 0 ? (
            <ul className="space-y-2 text-sm text-gray-700">
              {barriers.map((b, idx) => (
                <li key={b.id || idx} className="flex gap-2">
                  <span className="text-[#C41E3A] mt-0.5">•</span>
                  <span>
                    <strong>{b.strategy_name}</strong>
                    {b.description ? ` — ${b.description}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400 italic">
              Add entries with <code>item_type = barrier</code> under <strong>Content Manager → What Works</strong> in Strapi Admin.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
