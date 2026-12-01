import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { getWhatWorks } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
  title: 'What Works',
  description: 'Strategies that made home and work safer across all 7 partners.',
};

const fallbackItems = [
  { number: 1, title: '[Strategy name]', what: '[What it is and why it worked]', partners: '[Seen in partners · Stage, stage]' },
  { number: 2, title: '[Strategy name]', what: '[What it is and why it worked]', partners: '[Seen in partners · Stage, stage]' },
  { number: 3, title: '[Strategy name]', what: '[What it is and why it worked]', partners: '[Seen in partners · Stage, stage]' },
  { number: 4, title: '[Strategy name]', what: '[What it is and why it worked]', partners: '[Seen in partners · Stage, stage]' },
];

const innerTabs = [
  { label: 'Findings', href: '/findings' },
  { label: 'What Works', href: '/findings/what-works', active: true },
  { label: 'Key Recommendations', href: '/findings/recommendations' },
];

export default async function WhatWorksPage() {
  const locale = await getServerLocale();
  const strapiItems = await getWhatWorks(locale);

  const items =
    strapiItems.length > 0
      ? strapiItems.map((item, idx) => ({
          number: idx + 1,
          title: item.strategy_name,
          what: item.what_it_is || item.description || '',
          partners: item.seen_in_partners || '',
        }))
      : fallbackItems;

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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <div key={item.number} className="bg-white border border-[#E5E0D8] rounded p-5 hover:shadow-sm transition-shadow">
                <div className="text-[#C41E3A] text-3xl font-bold mb-3">{item.number}</div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{item.what}</p>
                <p className="text-xs text-gray-400 italic">{item.partners}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E5E0D8] rounded p-6">
          <h2 className="text-xl font-bold mb-4">What held change back</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex gap-2"><span className="text-gray-400 mt-0.5">•</span> [Barrier from the evaluation]</li>
            <li className="flex gap-2"><span className="text-gray-400 mt-0.5">•</span> [Barrier from the evaluation]</li>
            <li className="flex gap-2"><span className="text-gray-400 mt-0.5">•</span> [Discover from the evaluation]</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
