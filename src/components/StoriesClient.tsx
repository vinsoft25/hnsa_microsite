'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import StoryCard from '@/components/StoryCard';
import { Download, ArrowRight } from '@/components/Icons';

export interface StoryItem {
  id: number | string;
  title: string;
  quote: string;
  slug: string;
  location?: string;
  pathwayStage?: string;
  partner?: string;
  imageUrl?: string;
  isFeatured?: boolean;
}

export interface CaseStudyItem {
  title: string;
  summary: string;
  slug: string;
  pdfUrl?: string;
}

export interface PolicyItem {
  audience: string;
  title: string;
  summary: string;
  pdfUrl?: string;
}

export interface ReportSectionData {
  title: string;
  description: string;
  coverUrl?: string;
  reportPdfLabel: string;
  reportPdfUrl?: string;
  execSummaryLabel: string;
  execSummaryUrl?: string;
  dataTablesLabel: string;
  dataTablesUrl?: string;
}

interface StoriesClientProps {
  initialStories: StoryItem[];
  initialCaseStudies: CaseStudyItem[];
  initialPolicies: PolicyItem[];
  reportData?: ReportSectionData | null;
}

const innerTabs = [
  { label: 'Stories', href: '#stories', active: true },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'Policies', href: '#policies' },
  { label: 'Full report', href: '#full-report' },
];

const stageLabels: Record<string, string> = {
  awareness: 'Awareness',
  confidence: 'Confidence',
  reporting: 'Reporting',
  access_to_services: 'Access to services',
  safety_agency: 'Safety & agency',
};

export default function StoriesClient({
  initialStories,
  initialCaseStudies,
  initialPolicies,
  reportData,
}: StoriesClientProps) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedLocation, setSelectedLocation] = useState('All locations');
  const [selectedPartner, setSelectedPartner] = useState('All partners');
  const [selectedStage, setSelectedStage] = useState('All stages');

  const featuredStory = initialStories.find((s) => s.isFeatured) || initialStories[0];

  const filteredStories = useMemo(() => {
    return initialStories.filter((s) => {
      if (selectedLocation !== 'All locations' && s.location !== selectedLocation) return false;
      if (selectedPartner !== 'All partners' && s.partner !== selectedPartner) return false;
      if (
        selectedStage !== 'All stages' &&
        (stageLabels[s.pathwayStage || ''] || s.pathwayStage) !== selectedStage
      ) {
        return false;
      }
      return true;
    });
  }, [initialStories, selectedLocation, selectedPartner, selectedStage]);

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: 'Stories' }]} />
          <h1 className="text-4xl font-bold mb-3">Stories</h1>
          <p className="text-gray-600 max-w-2xl mb-6">
            In their own words: women home-based workers on what changed for them, at home and at
            work. Plus case studies, policy briefs and the full report.
          </p>
          <div className="flex flex-wrap gap-1">
            {innerTabs.map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
                  tab.active
                    ? 'bg-[#C41E3A] text-white'
                    : 'text-gray-600 hover:text-[#C41E3A] hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {/* ── FEATURED STORY ────────────────────────────────── */}
        <section id="stories">
          {featuredStory && (
            <div className="bg-white border border-[#E5E0D8] rounded overflow-hidden mb-8">
              <div className="grid lg:grid-cols-2">
                <div className="bg-[#F0EDE8] h-56 lg:h-auto flex items-center justify-center relative overflow-hidden">
                  {featuredStory.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featuredStory.imageUrl}
                      alt={featuredStory.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm text-gray-400 italic">
                      Photo, illustration or short video — if stories lead
                    </span>
                  )}
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-xs font-bold text-[#C41E3A] uppercase tracking-wider mb-2">
                    Featured story
                  </span>
                  <h2 className="text-2xl font-bold mb-3">{featuredStory.title}</h2>
                  <blockquote className="border-l-4 border-[#C41E3A] pl-4 italic text-gray-600 mb-4">
                    &ldquo;{featuredStory.quote}&rdquo;
                  </blockquote>
                  <div className="text-sm text-gray-500 mb-5">
                    {featuredStory.partner || '[Partner name]'} · {featuredStory.location || '[Location name]'} ·{' '}
                    {stageLabels[featuredStory.pathwayStage || ''] || featuredStory.pathwayStage || '[Pathway stage]'}
                  </div>
                  <Link
                    href={`/stories/${featuredStory.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C41E3A] text-white font-semibold rounded hover:bg-[#9E1830] transition-colors self-start"
                  >
                    Read the story <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Story filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer"
            >
              {['All locations', 'Ahmedabad', 'Delhi', 'Bihar', 'Tiruppur', 'Kathmandu Valley'].map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>

            <select
              value={selectedPartner}
              onChange={(e) => setSelectedPartner(e.target.value)}
              className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer"
            >
              {['All partners', 'IASEW', 'SEWA Bharat', 'SAVE', 'SABAH Nepal', 'SAATHI Nepal', 'WHR Nepal'].map(
                (opt) => (
                  <option key={opt}>{opt}</option>
                )
              )}
            </select>

            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="appearance-none bg-white border border-[#E5E0D8] rounded px-3 py-2 pr-8 text-sm text-gray-700 hover:border-[#C41E3A] focus:outline-none focus:border-[#C41E3A] cursor-pointer"
            >
              {['All stages', 'Awareness', 'Confidence', 'Reporting', 'Access to services', 'Safety & agency'].map(
                (opt) => (
                  <option key={opt}>{opt}</option>
                )
              )}
            </select>
          </div>

          {/* Stories grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {filteredStories.slice(0, visibleCount).map((story) => (
              <StoryCard key={story.id} {...story} />
            ))}
          </div>

          {visibleCount < filteredStories.length && (
            <div className="text-center">
              <button
                onClick={() => setVisibleCount((c) => c + 3)}
                className="px-6 py-2.5 border-2 border-[#1A1A1A] text-sm font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                Load more stories
              </button>
            </div>
          )}
        </section>

        {/* ── CASE STUDIES ─────────────────────────────────── */}
        <section id="case-studies">
          <h2 className="text-2xl font-bold mb-2">Case studies</h2>
          <p className="text-gray-600 text-sm mb-6">
            Longer analyses of how change happened in a community. Read or download.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {initialCaseStudies.map((cs) => (
              <div key={cs.slug} className="bg-white border border-[#E5E0D8] rounded p-5 hover:shadow-sm transition-shadow">
                <h3 className="font-bold mb-1">{cs.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{cs.summary}</p>
                <div className="flex gap-3 flex-wrap">
                  <Link href={`/stories/case-studies/${cs.slug}`} className="text-xs font-semibold text-[#C41E3A] hover:underline">
                    Read online
                  </Link>
                  {cs.pdfUrl ? (
                    <a
                      href={cs.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#C41E3A] hover:underline inline-flex items-center gap-1"
                    >
                      <Download size={11} /> Download PDF
                    </a>
                  ) : (
                    <button className="text-xs font-semibold text-[#C41E3A] hover:underline inline-flex items-center gap-1">
                      <Download size={11} /> Download PDF
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── POLICIES ─────────────────────────────────────── */}
        <section id="policies">
          <h2 className="text-2xl font-bold mb-2">Policies</h2>
          <p className="text-gray-600 text-sm mb-6">
            Short briefs that set out the evidence in key policy areas.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {initialPolicies.map((p, idx) => (
              <div key={idx} className="bg-white border border-[#E5E0D8] rounded overflow-hidden">
                <div className="bg-[#C41E3A] text-white px-4 py-2">
                  <div className="text-xs font-semibold uppercase tracking-wider">{p.audience}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-1">{p.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{p.summary}</p>
                  <div className="flex gap-3 flex-wrap">
                    {p.pdfUrl ? (
                      <a
                        href={p.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#C41E3A] hover:underline inline-flex items-center gap-1"
                      >
                        <Download size={11} /> Download PDF
                      </a>
                    ) : (
                      <button className="text-xs font-semibold text-[#C41E3A] hover:underline inline-flex items-center gap-1">
                        <Download size={11} /> Download PDF
                      </button>
                    )}
                    <button className="text-xs font-semibold text-[#C41E3A] hover:underline">
                      Read summary
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FULL REPORT ──────────────────────────────────── */}
        <section id="full-report" className="bg-white border border-[#E5E0D8] rounded p-8">
          {reportData ? (
            <div className="grid sm:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-[#F0EDE8] rounded h-40 flex items-center justify-center mb-4 sm:mb-0 overflow-hidden">
                  {reportData.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={reportData.coverUrl} alt={reportData.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm text-gray-400 italic">Upload report_cover in Global Settings</span>
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">{reportData.title}</h2>
                <p className="text-gray-600 text-sm mb-5">{reportData.description}</p>
                <div className="flex flex-wrap gap-3">
                  {reportData.reportPdfUrl ? (
                    <a
                      href={reportData.reportPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded hover:bg-[#9E1830] transition-colors"
                    >
                      <Download size={14} /> {reportData.reportPdfLabel}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 text-sm font-semibold rounded cursor-not-allowed">
                      <Download size={14} /> {reportData.reportPdfLabel}
                    </span>
                  )}

                  {reportData.execSummaryUrl ? (
                    <a
                      href={reportData.execSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5E0D8] text-sm font-semibold rounded hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
                    >
                      {reportData.execSummaryLabel}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5E0D8] text-gray-400 text-sm font-semibold rounded cursor-not-allowed">
                      {reportData.execSummaryLabel}
                    </span>
                  )}

                  {reportData.dataTablesUrl ? (
                    <a
                      href={reportData.dataTablesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5E0D8] text-sm font-semibold rounded hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
                    >
                      {reportData.dataTablesLabel}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5E0D8] text-gray-400 text-sm font-semibold rounded cursor-not-allowed">
                      {reportData.dataTablesLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-sm text-gray-500">
              Publish <strong>Global Settings</strong> in Strapi Admin to display Full report &amp; data.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
