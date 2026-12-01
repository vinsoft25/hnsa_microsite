import Link from 'next/link';
import { ArrowRight, Download } from '@/components/Icons';
import StatCard from '@/components/StatCard';
import StoryCard from '@/components/StoryCard';
import { STATS, PATHWAY_STAGES } from '@/lib/constants';
import { getHomePage, getStories, getFindings, getStrapiMediaUrl } from '@/lib/api';

const fallbackStories = [
  {
    id: 1,
    title: 'Story headline',
    quote: 'Pull quote from the story.',
    slug: 'story-1',
    location: 'Ahmedabad',
    pathwayStage: 'awareness',
    partner: 'IASEW',
  },
  {
    id: 2,
    title: 'Story headline',
    quote: 'Short quote.',
    slug: 'story-2',
    location: 'Delhi',
    pathwayStage: 'confidence',
    partner: 'SEWA Bharat',
  },
  {
    id: 3,
    title: 'Story headline',
    quote: 'Short quote.',
    slug: 'story-3',
    location: 'Bihar',
    pathwayStage: 'reporting',
    partner: 'SEWA Bharat',
  },
];

const whoIsThisFor = [
  {
    label: 'Donors & funders',
    description: 'Find out what works and the return on investment.',
    link: '/findings',
    linkLabel: 'Pathways & Findings →',
  },
  {
    label: 'Network members',
    description: 'See how partners used collective approaches.',
    link: '/approaches',
    linkLabel: 'Partner Approaches →',
  },
  {
    label: 'Researchers',
    description: 'Get the full methodology, data tables and report.',
    link: '/about',
    linkLabel: 'About the Study →',
  },
  {
    label: 'Master trainers',
    description: 'Download training guides and partner materials.',
    link: '/approaches',
    linkLabel: 'Partner materials →',
  },
];

export default async function HomePage() {
  const [homeData, strapiStories, strapiFindings] = await Promise.all([
    getHomePage(),
    getStories({ 'pagination[limit]': '3' }),
    getFindings(),
  ]);

  const heroTitle = homeData?.hero_title || 'Understanding Safety & Agency among Home-Based Women Workers';
  const heroSubtitle =
    homeData?.hero_subtitle ||
    'What changed for women home-based workers in five locations, how it happened, and what works to make home and work safer.';
  const heroQuote = homeData?.hero_quote || '[Direct quote from a home-based worker]';
  const heroQuoteAuthor = homeData?.hero_quote_author || 'Home-based worker, [location]';
  const heroImageUrl = getStrapiMediaUrl(homeData?.hero_image);
  const ctaPrimaryLabel = homeData?.hero_cta_primary_label || 'Explore the findings';
  const ctaPrimaryUrl = homeData?.hero_cta_primary_url || '/findings';
  const ctaSecondaryLabel = homeData?.hero_cta_secondary_label || 'Download the report';
  const ctaSecondaryUrl = homeData?.hero_cta_secondary_url || '/stories#full-report';

  const statLocations = homeData?.stat_locations ?? STATS.locations;
  const statPartners = homeData?.stat_partners ?? STATS.partners;
  const statCountries = homeData?.stat_countries ?? STATS.countries;
  const statWomenSurveyed = homeData?.stat_women_surveyed ?? STATS.womenSurveyed;

  const pathwaysHeading = homeData?.pathways_heading || 'How change happens: Pathways to Change';
  const pathwaysSubheading =
    homeData?.pathways_subheading ||
    'The data, listen to our digital stories or three-pager, measured against all five outcomes.';
  const evidenceHeading = homeData?.evidence_heading || 'From evidence to action';
  const partnerHeading = homeData?.partner_heading || 'Partner approaches';
  const partnerSubheading =
    homeData?.partner_subheading ||
    'Seven partners, five locations. A different way of reaching women at home and at work.';
  const voicesHeading = homeData?.voices_heading || 'Voices from the field';
  const voicesSubheading =
    homeData?.voices_subheading ||
    'In their own words: women home-based workers on what changed for them, at home and at work.';
  const whoHeading = homeData?.who_heading || 'Who is this for?';

  const stories =
    strapiStories.length > 0
      ? strapiStories.map((s) => ({
          id: s.id,
          title: s.title,
          quote: s.quote || s.summary || '',
          slug: s.slug,
          location: s.location,
          pathwayStage: s.pathway_stage,
          partner: s.partner?.name,
          imageUrl: getStrapiMediaUrl(s.photo),
        }))
      : fallbackStories;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-tight mb-4">
                {heroTitle}
              </h1>
              <p className="text-gray-600 text-lg mb-2">{heroSubtitle}</p>
              <blockquote className="border-l-4 border-[#C41E3A] pl-4 my-6 italic text-gray-600">
                &ldquo;{heroQuote}&rdquo;
                <footer className="text-sm not-italic text-gray-500 mt-1">— {heroQuoteAuthor}</footer>
              </blockquote>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={ctaPrimaryUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C41E3A] text-white font-semibold rounded hover:bg-[#9E1830] transition-colors"
                >
                  {ctaPrimaryLabel} <ArrowRight size={16} />
                </Link>
                <Link
                  href={ctaSecondaryUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[#1A1A1A] font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
                >
                  <Download size={16} /> {ctaSecondaryLabel}
                </Link>
              </div>
            </div>

            {/* Hero image / placeholder */}
            <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-72 flex items-center justify-center overflow-hidden relative">
              {heroImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={heroImageUrl} alt={heroTitle} className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm text-gray-400 italic">Photo: an annotated interview here</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10">
            <StatCard value={statLocations} label="locations" />
            <StatCard value={statPartners} label="partner organisations" />
            <StatCard value={statCountries} label="countries" />
            <StatCard value={statWomenSurveyed} label="women surveyed" />
          </div>
        </div>
      </section>

      {/* ── HOW CHANGE HAPPENS ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-2">{pathwaysHeading}</h2>
        <p className="text-gray-600 mb-8 text-sm">{pathwaysSubheading}</p>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-6">
          {PATHWAY_STAGES.map((stage) => {
            const match = strapiFindings.find((f) => f.pathway_stage === stage.id);
            const displayValue =
              match?.percentage !== undefined && match?.percentage !== null
                ? stage.id === 'safety_agency' && Number(match.percentage) <= 5
                  ? `${match.percentage} / 5`
                  : `${match.percentage}%`
                : '[X%]';
            const defaultDesc =
              stage.id === 'awareness'
                ? 'know their rights and where to get help'
                : stage.id === 'confidence'
                ? 'feel able to speak out about violence'
                : stage.id === 'reporting'
                ? 'disclosed or reported violence'
                : stage.id === 'access_to_services'
                ? 'accessed support services'
                : 'safer at home and work';
            const displayDesc = match?.indicator_label || defaultDesc;

            return (
              <Link
                key={stage.id}
                href={`/findings?stage=${stage.id}`}
                className="bg-white border border-[#E5E0D8] rounded p-4 text-center hover:border-[#C41E3A] hover:shadow-sm transition-all group"
              >
                <div className="text-[#C41E3A] text-xs font-bold uppercase tracking-wider mb-1">
                  {stage.number}
                </div>
                <div className="font-bold text-sm text-gray-900 group-hover:text-[#C41E3A] transition-colors">
                  {stage.label}
                </div>
                <div className="text-[#C41E3A] text-2xl font-bold mt-2">{displayValue}</div>
                <div className="text-xs text-gray-500 mt-1">{displayDesc}</div>
              </Link>
            );
          })}
        </div>

        <Link
          href="/findings"
          className="text-sm font-semibold text-[#C41E3A] hover:underline underline-offset-2"
        >
          See the findings for India and Nepal →
        </Link>
      </section>

      {/* ── FROM EVIDENCE TO ACTION ───────────────────────────── */}
      <section className="bg-white border-t border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-bold mb-8">{evidenceHeading}</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                title: 'What Works',
                desc: 'Strategies that made home and work safer across seven partners.',
                link: '/findings/what-works',
                linkLabel: 'Read what works →',
              },
              {
                title: 'Policies',
                desc: 'Policy briefs for governments, brands and supply chains, and donors.',
                link: '/stories#policies',
                linkLabel: 'Download the briefs →',
              },
              {
                title: 'Key Recommendations',
                desc: 'What key groups need to do, grouped by who needs to act.',
                link: '/findings/recommendations',
                linkLabel: 'See the recommendations →',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F9F7F4] border border-[#E5E0D8] rounded p-5">
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                <Link href={item.link} className="text-sm font-semibold text-[#C41E3A] hover:underline">
                  {item.linkLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER APPROACHES ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-2">{partnerHeading}</h2>
        <p className="text-gray-600 mb-8 text-sm">{partnerSubheading}</p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-64 flex items-center justify-center">
            <span className="text-sm text-gray-400 italic">Map of India &amp; Nepal · five locations</span>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Ahmedabad, Gujarat', partner: 'IASEW', slug: 'iasew' },
              { label: 'Delhi', partner: 'SEWA Bharat', slug: 'sewa-bharat-delhi' },
              { label: 'Bihar', partner: 'SEWA Bharat', slug: 'sewa-bharat-bihar' },
              { label: 'Tiruppur, Tamil Nadu', partner: 'SAVE', slug: 'save' },
              { label: 'Kathmandu Valley, Nepal', partner: 'SABAH, SAATHI, WHR', slug: 'sabah-nepal' },
            ].map((loc) => (
              <div key={loc.label} className="flex items-center justify-between p-3 bg-white border border-[#E5E0D8] rounded hover:border-[#C41E3A] transition-colors">
                <div>
                  <div className="font-semibold text-sm">{loc.label}</div>
                  <div className="text-xs text-gray-500">{loc.partner}</div>
                </div>
                <Link href={`/approaches/${loc.slug}`} className="text-xs font-semibold text-[#C41E3A] hover:underline">
                  Read →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VOICES FROM THE FIELD ─────────────────────────────── */}
      <section className="bg-white border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-bold mb-2">{voicesHeading}</h2>
          <p className="text-gray-600 mb-8 text-sm">{voicesSubheading}</p>

          <div className="grid sm:grid-cols-3 gap-5 mb-6">
            {stories.map((story) => (
              <StoryCard key={story.id} {...story} />
            ))}
          </div>

          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C41E3A] hover:underline"
          >
            All stories <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-8">{whoHeading}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whoIsThisFor.map((item) => (
            <div key={item.label} className="bg-white border border-[#E5E0D8] rounded p-5 hover:shadow-sm transition-shadow">
              <h3 className="font-bold text-base mb-2">{item.label}</h3>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              <Link href={item.link} className="text-sm font-semibold text-[#C41E3A] hover:underline">
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
