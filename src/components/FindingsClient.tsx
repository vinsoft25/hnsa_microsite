'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import PathwayTabs from '@/components/PathwayTabs';
import { PATHWAY_STAGES } from '@/lib/constants';
import { Download, ChevronDown } from '@/components/Icons';

export interface StrapiFinding {
  id: number | string;
  title: string;
  pathway_stage: string;
  indicator_label?: string | null;
  percentage?: number | string | null;
  sample_note?: string | null;
  quote?: string | null;
  quote_location?: string | null;
  enabling_factors?: string | null;
  blocking_factors?: string | null;
  country?: string | null;
  location_data?: Record<string, any> | null;
}

interface FindingsClientProps {
  findings: StrapiFinding[];
  initialStage?: string;
}

const innerTabs = [
  { label: 'Findings', href: '/findings' },
  { label: 'What Works', href: '/findings/what-works' },
  { label: 'Key Recommendations', href: '/findings/recommendations' },
];

const locationRows = [
  { location: 'Delhi', partner: 'SEWA Bharat', country: 'India' },
  { location: 'Bihar', partner: 'SEWA Bharat', country: 'India' },
  { location: 'Tiruppur', partner: 'SAVE', country: 'India' },
  { location: 'Ahmedabad', partner: 'IASEW', country: 'India' },
  { location: 'Kathmandu Valley', partner: 'SABAH, SAATHI, WHR', country: 'Nepal' },
];

function parseLines(text?: string | null): string[] {
  if (!text) return [];
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export default function FindingsClient({ findings, initialStage }: FindingsClientProps) {
  const validInitial = PATHWAY_STAGES.some((s) => s.id === initialStage)
    ? (initialStage as string)
    : 'awareness';

  const [activeStage, setActiveStage] = useState(validInitial);
  const [selectedCountry, setSelectedCountry] = useState('All countries');
  const [selectedLocation, setSelectedLocation] = useState('All locations');

  const currentStage = PATHWAY_STAGES.find((s) => s.id === activeStage);

  const filteredFindings = useMemo(() => {
    return findings.filter((f) => {
      if (selectedCountry !== 'All countries' && f.country && f.country !== 'Both' && f.country !== selectedCountry) {
        return false;
      }
      if (selectedLocation !== 'All locations' && f.quote_location && !f.quote_location.toLowerCase().includes(selectedLocation.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [findings, selectedCountry, selectedLocation]);

  const stageFindings = useMemo(
    () => filteredFindings.filter((f) => f.pathway_stage === activeStage),
    [filteredFindings, activeStage]
  );

  const primaryFinding = stageFindings[0];
  const enablingList = parseLines(primaryFinding?.enabling_factors);
  const blockingList = parseLines(primaryFinding?.blocking_factors);

  const visibleLocations = useMemo(() => {
    return locationRows.filter((row) => {
      if (selectedCountry !== 'All countries' && row.country !== selectedCountry) return false;
      if (selectedLocation !== 'All locations' && row.location !== selectedLocation) return false;
      return true;
    });
  }, [selectedCountry, selectedLocation]);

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
                What changed at each step from awareness to safety, what made it work,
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
        {findings.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded p-8 text-center">
            <h2 className="text-xl font-bold text-[#C41E3A] mb-2">No Findings Published Yet</h2>
            <p className="text-sm text-gray-600">
              Add and publish entries under <strong>Content Manager → Finding</strong> in Strapi Admin.
            </p>
          </div>
        ) : (
          <section>
            <h2 className="text-2xl font-bold mb-5">Findings</h2>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="relative">
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer"
                >
                  <option>All countries</option>
                  <option>India</option>
                  <option>Nepal</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-3 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer"
                >
                  <option>All locations</option>
                  {locationRows.map((loc) => (
                    <option key={loc.location}>{loc.location}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-3 text-gray-400 pointer-events-none" />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedCountry('All countries');
                  setSelectedLocation('All locations');
                }}
                className="text-sm font-semibold text-[#C41E3A] hover:underline self-center cursor-pointer"
              >
                Reset filters
              </button>
            </div>

            {/* Pathway stage tabs */}
            <PathwayTabs activeStage={activeStage} onStageChange={setActiveStage} />

            {/* Stage heading */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-1">
                {currentStage?.number}. {primaryFinding?.title || currentStage?.label}
              </h3>
              {primaryFinding?.sample_note && (
                <p className="text-gray-600 text-sm">{primaryFinding.sample_note}</p>
              )}
            </div>

            {/* Indicator cards from Strapi */}
            {stageFindings.length > 0 ? (
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {stageFindings.map((item) => {
                  const pct =
                    item.percentage !== undefined && item.percentage !== null
                      ? activeStage === 'safety_agency' && Number(item.percentage) <= 5
                        ? `${item.percentage} / 5`
                        : `${item.percentage}%`
                      : '—';
                  return (
                    <div key={item.id} className="bg-white border border-[#E5E0D8] rounded p-5">
                      <div className="text-[#C41E3A] text-4xl font-bold mb-2">{pct}</div>
                      <p className="text-sm text-gray-600">
                        {item.indicator_label || item.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-[#E5E0D8] rounded p-5 mb-6 text-sm text-gray-500">
                No published Finding entry for <strong>{currentStage?.label}</strong> matching current filters.
              </div>
            )}

            {/* Quote + Why it changed */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white border border-[#E5E0D8] rounded p-5">
                {primaryFinding?.quote ? (
                  <>
                    <blockquote className="border-l-4 border-[#C41E3A] pl-4 italic text-gray-700 mb-2">
                      &ldquo;{primaryFinding.quote}&rdquo;
                    </blockquote>
                    {primaryFinding.quote_location && (
                      <div className="text-xs text-gray-500">{primaryFinding.quote_location}</div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-gray-400 italic">
                    Add a quote in Strapi Content Manager → Finding ({currentStage?.label})
                  </p>
                )}

                {/* Dynamic Bar Chart from Strapi location_data */}
                <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Indicator by location · {selectedCountry === 'All countries' ? 'India & Nepal' : selectedCountry}
                  </div>
                  {primaryFinding?.location_data && typeof primaryFinding.location_data === 'object' ? (
                    <div className="space-y-2.5">
                      {visibleLocations.map((loc) => {
                        const rawVal = primaryFinding.location_data?.[loc.location];
                        const numVal = rawVal !== undefined && rawVal !== null ? Number(rawVal) : null;
                        const barWidth = numVal !== null && !Number.isNaN(numVal) ? Math.min(Math.max(numVal, 0), 100) : 0;

                        return (
                          <div key={loc.location} className="flex items-center gap-3 text-xs">
                            <div className="w-28 flex-shrink-0 font-medium text-gray-700 truncate" title={loc.location}>
                              {loc.location}
                            </div>
                            <div className="flex-1 bg-[#F0EDE8] rounded-full h-3 overflow-hidden">
                              <div
                                className="bg-[#C41E3A] h-full rounded-full transition-all duration-300"
                                style={{ width: `${barWidth}%` }}
                              />
                            </div>
                            <div className="w-10 text-right font-bold text-[#C41E3A]">
                              {numVal !== null ? `${numVal}%` : '—'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="bg-[#F9F7F4] rounded p-4 text-center text-xs text-gray-400 italic">
                      Add <code>location_data</code> JSON in Strapi Finding to display chart
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white border border-[#E5E0D8] rounded p-5">
                <h4 className="font-bold mb-3">Why it changed</h4>
                {enablingList.length > 0 || blockingList.length > 0 ? (
                  <ul className="space-y-2 text-sm text-gray-700">
                    {enablingList.map((factor, i) => (
                      <li key={`en-${i}`} className="flex gap-2">
                        <span className="text-[#C41E3A]">↑</span> {factor}
                      </li>
                    ))}
                    {blockingList.map((factor, i) => (
                      <li key={`bl-${i}`} className="flex gap-2">
                        <span className="text-gray-400">↓</span> {factor}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-400 italic">
                    Add enabling_factors / blocking_factors in Strapi Finding ({currentStage?.label})
                  </p>
                )}
              </div>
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
                        <th
                          key={s.id}
                          className={`text-center px-3 py-3 text-sm font-semibold ${
                            activeStage === s.id ? 'text-[#C41E3A]' : 'text-gray-500'
                          }`}
                        >
                          {s.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleLocations.map((row) => (
                      <tr key={row.location} className="border-b border-[#E5E0D8] last:border-0 hover:bg-[#F9F7F4] transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.location}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{row.partner}</td>
                        {PATHWAY_STAGES.map((s) => {
                          const stageItem = findings.find((f) => f.pathway_stage === s.id);
                          const locOverride =
                            stageItem?.location_data && typeof stageItem.location_data === 'object'
                              ? stageItem.location_data[row.location]
                              : undefined;
                          const cellVal =
                            locOverride !== undefined
                              ? `${locOverride}%`
                              : stageItem?.percentage !== undefined && stageItem?.percentage !== null
                              ? `${stageItem.percentage}%`
                              : '—';
                          return (
                            <td key={s.id} className="px-3 py-3 text-sm text-center text-gray-700">
                              {cellVal}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
