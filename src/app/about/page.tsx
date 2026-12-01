import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import StatCard from '@/components/StatCard';
import { STATS, PARTNERS } from '@/lib/constants';
import { Download } from '@/components/Icons';
import { getAboutPage, getPartners } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
  title: 'About the Study',
  description: "An evaluation of HomeNet South Asia's programme on violence against women home-based workers in India and Nepal.",
};

const tabs = [
  { label: 'Programme overview', href: '#programme-overview' },
  { label: 'Evaluation design & methods', href: '#evaluation-design' },
  { label: 'Study locations', href: '#study-locations' },
];

export default async function AboutPage() {
  const locale = await getServerLocale();
  const [aboutData, strapiPartners] = await Promise.all([
    getAboutPage(locale),
    getPartners(undefined, locale),
  ]);

  const title = aboutData?.title || 'About the Study';
  const subtitle =
    aboutData?.subtitle ||
    "An evaluation of HomeNet South Asia's programme on violence against women home-based workers in India and Nepal, now in its second year.";
  const overviewHeading = aboutData?.overview_heading || 'Programme overview';
  const overviewContent = aboutData?.overview_content;
  const evaluationHeading = aboutData?.evaluation_heading || 'Evaluation design & methods';
  const evaluationSubtitle =
    aboutData?.evaluation_subtitle ||
    'A mixed-methods design that combines a survey with conversations with women, their families, partners and local officials.';

  const partnersList =
    strapiPartners.length > 0
      ? strapiPartners.map((p) => ({
          name: p.name,
          location: p.location,
          country: p.country,
          slug: p.slug,
        }))
      : [
          ...PARTNERS.india.map((p) => ({ ...p, country: 'India' })),
          ...PARTNERS.nepal.map((p) => ({ ...p, country: 'Nepal' })),
        ];

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: title }]} />
          <h1 className="text-4xl font-bold mb-3">{title}</h1>
          <p className="text-gray-600 max-w-2xl mb-6">{subtitle}</p>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className="px-4 py-2 text-sm border border-[#E5E0D8] rounded bg-white hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors font-medium"
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {/* ── PROGRAMME OVERVIEW ──────────────────────────────── */}
        <section id="programme-overview">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-5">{overviewHeading}</h2>
              <div className="prose max-w-none text-gray-700 space-y-4">
                {overviewContent ? (
                  <div className="whitespace-pre-line">{overviewContent}</div>
                ) : (
                  <>
                    <p>
                      [Two or three paragraphs: who home-based workers are, the violence they face at
                      home and at work, and what the programme set out to do.]
                    </p>
                    <p>
                      [What the programme aims to improve: awareness of rights, access to support
                      services, reporting of violence, and women&apos;s agency and collective strength.]
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* At a glance card */}
            <aside>
              <div className="bg-white border border-[#E5E0D8] rounded p-5">
                <h3 className="font-bold text-base mb-4">At a glance</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex flex-col">
                    <dt className="font-semibold text-gray-900">Countries:</dt>
                    <dd className="text-gray-600">{aboutData?.glance_countries || 'India, Nepal'}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-semibold text-gray-900">Locations:</dt>
                    <dd className="text-gray-600">
                      {aboutData?.glance_locations || 'Ahmedabad, Delhi, Bihar, Tiruppur, Kathmandu Valley'}
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-semibold text-gray-900">Partners:</dt>
                    <dd className="text-gray-600">{aboutData?.glance_partners || STATS.partners}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-semibold text-gray-900">Programme year:</dt>
                    <dd className="text-gray-600">{aboutData?.glance_year || 'Year 2'}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-semibold text-gray-900">Evaluation by:</dt>
                    <dd className="text-gray-600">{aboutData?.glance_evaluation_by || 'BridgeBounds'}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        <div className="border-t border-[#E5E0D8]" />

        {/* ── EVALUATION DESIGN ───────────────────────────────── */}
        <section id="evaluation-design">
          <h2 className="text-2xl font-bold mb-3">{evaluationHeading}</h2>
          <p className="text-gray-600 mb-8 max-w-2xl">{evaluationSubtitle}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
            <StatCard value={aboutData?.women_surveyed ?? STATS.womenSurveyed} label="women surveyed" />
            <StatCard value={aboutData?.focus_groups ?? STATS.focusGroups} label="focus group discussions" />
            <StatCard
              value={aboutData?.in_depth_interviews || `~${STATS.inDepthInterviews}`}
              label="in-depth interviews, including male household members"
            />
            <StatCard
              value={aboutData?.key_informant_interviews || STATS.keyInformantInterviews}
              label="key informant interviews"
            />
          </div>

          <div className="bg-white border border-[#E5E0D8] rounded p-5 mb-5">
            <button className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#C41E3A] transition-colors w-full text-left">
              <span>▶</span> More on the approach: Pathways to Change analysis, partner questionnaire, comparing models
            </button>
          </div>

          <Link
            href="/stories#full-report"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C41E3A] hover:underline underline-offset-2"
          >
            <Download size={14} />
            Download the full methodology (in the evaluation report) →
          </Link>
        </section>

        <div className="border-t border-[#E5E0D8]" />

        {/* ── STUDY LOCATIONS ─────────────────────────────────── */}
        <section id="study-locations">
          <h2 className="text-2xl font-bold mb-8">Study locations</h2>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-72 flex items-center justify-center">
              <span className="text-sm text-gray-400 italic">Map of India &amp; Nepal · five locations</span>
            </div>

            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr className="text-left border-b border-[#E5E0D8]">
                    <th className="pb-3 pr-4 text-sm font-semibold text-gray-700">Partner</th>
                    <th className="pb-3 pr-4 text-sm font-semibold text-gray-700">Location</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700">Country</th>
                  </tr>
                </thead>
                <tbody>
                  {partnersList.map((partner) => (
                    <tr key={partner.slug} className="border-b border-[#E5E0D8] last:border-0 hover:bg-white transition-colors">
                      <td className="py-3 pr-4">
                        <Link href={`/approaches/${partner.slug}`} className="text-[#C41E3A] hover:underline font-medium text-sm">
                          {partner.name}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-sm text-gray-700">{partner.location}</td>
                      <td className="py-3 text-sm text-gray-700">{partner.country}</td>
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
