import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Key Recommendations',
  description: 'Grouped by who needs to act — governments, brands & supply chains, donors & funders, network members & NGOs.',
};

const recommendations = [
  {
    audience: 'Governments',
    color: 'bg-[#C41E3A]',
    items: ['[Recommendation]', '[Recommendation]', '[Recommendation]'],
  },
  {
    audience: 'Brands & supply chains',
    color: 'bg-[#9E1830]',
    items: ['[Recommendation]', '[Recommendation]', '[Recommendation]'],
  },
  {
    audience: 'Donors & funders',
    color: 'bg-[#7B1225]',
    items: ['[Recommendation]', '[Recommendation]', '[Recommendation]'],
  },
  {
    audience: 'Network members & NGOs',
    color: 'bg-[#1A1A1A]',
    items: ['[Recommendation]', '[Recommendation]', '[Recommendation]'],
  },
];

const innerTabs = [
  { label: 'Findings', href: '/findings' },
  { label: 'What Works', href: '/findings/what-works' },
  { label: 'Key Recommendations', href: '/findings/recommendations', active: true },
];

export default function RecommendationsPage() {
  return (
    <div className="bg-[#F9F7F4]">

      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[
            { label: 'Pathways & Findings', href: '/findings' },
            { label: 'Key Recommendations' }
          ]} />
          <h1 className="text-4xl font-bold mb-3">Key Recommendations</h1>
          <p className="text-gray-600 max-w-2xl mb-6">Grouped by who needs to act.</p>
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommendations.map((group) => (
            <div key={group.audience} className="bg-white border border-[#E5E0D8] rounded overflow-hidden">
              <div className={`${group.color} text-white px-4 py-3`}>
                <h3 className="font-bold text-sm">{group.audience}</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-[#C41E3A] font-bold flex-shrink-0">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
