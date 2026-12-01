'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import PathwayTabs from '@/components/PathwayTabs';
import { PATHWAY_STAGES, PARTNERS } from '@/lib/constants';
import { Download, ChevronDown } from '@/components/Icons';

const innerTabs = [
  { label: 'Findings', href: '/findings' },
  { label: 'What Works', href: '/findings/what-works' },
  { label: 'Key Recommendations', href: '/findings/recommendations' },
];

const locationRows = [
  { location: 'All locations', partner: 'All', slug: null },
  { location: 'Delhi', partner: 'SEWA Bharat', slug: 'sewa-bharat-delhi' },
  { location: 'Bihar', partner: 'SEWA Bharat', slug: 'sewa-bharat-bihar' },
  { location: 'Tiruppur', partner: 'SAVE', slug: 'save' },
  { location: 'Ahmedabad', partner: 'IASEW', slug: 'iasew' },
  { location: 'Kathmandu Valley', partner: 'SABAH, SAATHI, WHR', slug: null },
];

export default function FindingsPage() {
  const [activeStage, setActiveStage] = useState('awareness');
  const [activeTab, setActiveTab] = useState('findings');

  const currentStage = PATHWAY_STAGES.find(s => s.id === activeStage);

  return (
    <div className="bg-[#F9F7F4]">

      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: 'Pathways & Findings' }]} />
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-3">Pathways &amp; Findings</h1>
              <p className="text-gray-600 max-w-2xl">
                What changed of each step from awareness to safety, what made it work,
                and what should happen next.
              </p>
            </div>
            <Link
              href="/stories#full-report"
              className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 border-2 border-[#1A1A1A] text-sm font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
            >
              <Download size={14} /> Download the full report
            </Link>
          </div>

          {/* Inner tab nav */}
          <div className="flex gap-1 mt-6">
            {innerTabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                  tab.label === 'Findings'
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

        {/* ── FINDINGS SECTION ─────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold mb-5">Findings</h2>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {['Country', 'Location'].map((filter) => (
              <div key={filter} className="relative">
                <select className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer">
                  <option>All {filter.toLowerCase()}s</option>
                  {filter === 'Country' && (
                    <>
                      <option>India</option>
                      <option>Nepal</option>
                    </>
                  )}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-3 text-gray-400 pointer-events-none" />
              </div>
            ))}
            <button className="text-sm font-semibold text-[#C41E3A] hover:underline self-center">
              Reset filters
            </button>
          </div>

          {/* Pathway stage tabs */}
          <PathwayTabs activeStage={activeStage} onStageChange={setActiveStage} />

          {/* Stage heading */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-1">
              {currentStage?.number}. {currentStage?.label}
            </h3>
            {activeStage === 'awareness' && (
              <p className="text-gray-600 text-sm">Survey of [X] women, compared with baseline, all locations</p>
            )}
          </div>

          {/* Indicator cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { pct: '[X%]', desc: 'aware of rights and entitlements (indicator), by location' },
              { pct: '[X%]', desc: 'can name at least one support service (indicator), by location' },
              { pct: '[X%]', desc: 'recognise economic and emotional violence (indicator), by location' },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-[#E5E0D8] rounded p-5">
                <div className="text-[#C41E3A] text-4xl font-bold mb-2">{card.pct}</div>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Quote + Why it changed */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-[#E5E0D8] rounded p-5">
              <blockquote className="border-l-4 border-[#C41E3A] pl-4 italic text-gray-700 mb-2">
                &ldquo;[What a women said about this change]&rdquo;
              </blockquote>
              <div className="text-xs text-gray-500">Home-based worker, [location]</div>

              <div className="mt-4 bg-[#F9F7F4] rounded p-4 h-24 flex items-center justify-center text-xs text-gray-400 italic">
                Chart: indicator by location · Baselines: now, India and Nepal
              </div>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded p-5">
              <h4 className="font-bold mb-3">Why it changed</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-[#C41E3A]">↑</span> [Enabling factor from interviews]</li>
                <li className="flex gap-2"><span className="text-[#C41E3A]">↑</span> [Enabling factor from interviews]</li>
                <li className="flex gap-2"><span className="text-gray-400">↓</span> [Blocking factor from interviews]</li>
                <li className="flex gap-2"><span className="text-gray-400">↓</span> [Blocking factor from interviews]</li>
              </ul>
            </div>
          </div>

          {/* Definition accordion */}
          <div className="bg-white border border-[#E5E0D8] rounded p-4 mb-8">
            <button className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#C41E3A] w-full text-left">
              <span>▶</span> About this indicator: definition, sample and limitations
            </button>
          </div>

          {/* Compare locations table */}
          <div>
            <h3 className="text-xl font-bold mb-5">Compare locations</h3>
            <div className="bg-white border border-[#E5E0D8] rounded overflow-x-auto">
              <table className="min-w-full">
                <thead className="border-b border-[#E5E0D8] bg-[#F9F7F4]">
                  <tr>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Location</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Partner</th>
                    {PATHWAY_STAGES.map((s) => (
                      <th key={s.id} className={`text-center px-3 py-3 text-sm font-semibold ${activeStage === s.id ? 'text-[#C41E3A]' : 'text-gray-500'}`}>
                        {s.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {locationRows.slice(1).map((row) => (
                    <tr key={row.location} className="border-b border-[#E5E0D8] last:border-0 hover:bg-[#F9F7F4] transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.location}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{row.partner}</td>
                      {PATHWAY_STAGES.map((s) => (
                        <td key={s.id} className="px-3 py-3 text-sm text-center text-gray-500">[0%]</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
