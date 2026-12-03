import Link from 'next/link';
import { ArrowRight, Download } from '@/components/Icons';
import StatCard from '@/components/StatCard';
import StoryCard from '@/components/StoryCard';
import { STATS, PATHWAY_STAGES } from '@/lib/constants';
import { getHomePage, getStories, getFindings, getPartners, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';
import { getTranslationsAsync } from '@/lib/auto-translate';

export default async function HomePage() {
  const locale = await getServerLocale();
  const t = await getTranslationsAsync(locale);

  const [homeData, strapiStories, strapiFindings, strapiPartners] = await Promise.all([
    getHomePage(locale),
    getStories({ 'pagination[limit]': '3' }, locale),
    getFindings(undefined, locale),
    getPartners(undefined, locale),
  ]);

  if (!homeData) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-[#E5E0D8] rounded-lg p-8">
          <h1 className="text-2xl font-bold text-[#C41E3A] mb-2">CMS Content Unavailable</h1>
          <p className="text-gray-600 text-sm">
            Strapi API is offline or <strong>Home Page</strong> is not published yet in Strapi Admin.
          </p>
        </div>
      </section>
    );
  }

  // Use Strapi content if it matches the active locale (or if locale is 'en'); otherwise use localized dictionary
  const useStrapiText = homeData && (homeData.locale === locale || locale === 'en');

  const heroTitle = (useStrapiText && homeData?.hero_title) || t.home.heroTitle;
  const heroSubtitle = (useStrapiText && homeData?.hero_subtitle) || t.home.heroSubtitle;
  const heroQuote = (useStrapiText && homeData?.hero_quote) || t.home.heroQuote;
  const heroQuoteAuthor = (useStrapiText && homeData?.hero_quote_author) || t.home.heroQuoteAuthor;
  const heroImageUrl = getStrapiMediaUrl(homeData?.hero_image);
  const ctaPrimaryLabel = (useStrapiText && homeData?.hero_cta_primary_label) || t.home.ctaPrimary;
  const ctaPrimaryUrl = homeData?.hero_cta_primary_url || '/findings';
  const ctaSecondaryLabel = (useStrapiText && homeData?.hero_cta_secondary_label) || t.home.ctaSecondary;
  const ctaSecondaryUrl = homeData?.hero_cta_secondary_url || '/stories#full-report';

  const statLocations = homeData?.stat_locations ?? STATS.locations;
  const statPartners = homeData?.stat_partners ?? STATS.partners;
  const statCountries = homeData?.stat_countries ?? STATS.countries;
  const statWomenSurveyed = homeData?.stat_women_surveyed ?? STATS.womenSurveyed;

  const pathwaysHeading = (useStrapiText && homeData?.pathways_heading) || t.home.pathwaysHeading;
  const pathwaysSubheading = (useStrapiText && homeData?.pathways_subheading) || t.home.pathwaysSubheading;
  const evidenceHeading = (useStrapiText && homeData?.evidence_heading) || t.home.evidenceHeading;
  const partnerHeading = (useStrapiText && homeData?.partner_heading) || t.home.partnerHeading;
  const partnerSubheading = (useStrapiText && homeData?.partner_subheading) || t.home.partnerSubheading;
  const partnerMapUrl = getStrapiMediaUrl(homeData?.partner_map_image);

  // Group Strapi partners by location
  const locationMap = new Map<string, { label: string; partners: string[]; slug: string }>();
  for (const p of strapiPartners) {
    const key = String(p.location || p.country || 'Unknown');
    const existing = locationMap.get(key);
    if (existing) {
      existing.partners.push(String(p.name));
    } else {
      locationMap.set(key, {
        label: p.country ? `${key}, ${p.country}` : key,
        partners: [String(p.name)],
        slug: String(p.slug),
      });
    }
  }
  const groupedLocations = Array.from(locationMap.values());
  const voicesHeading = (useStrapiText && homeData?.voices_heading) || t.home.voicesHeading;
  const voicesSubheading = (useStrapiText && homeData?.voices_subheading) || t.home.voicesSubheading;
  const whoHeading = (useStrapiText && homeData?.who_heading) || t.home.whoHeading;

  const stories = strapiStories.map((s) => ({
    id: s.id,
    title: s.title,
    quote: s.quote || s.summary || '',
    slug: s.slug,
    location: s.location,
    pathwayStage: s.pathway_stage,
    partner: s.partner?.name,
    imageUrl: getStrapiMediaUrl(s.photo),
  }));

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
                <span className="text-sm text-gray-400 italic">{t.home.photoPlaceholder}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10">
            <StatCard value={statLocations} label={t.home.stats.locations} />
            <StatCard value={statPartners} label={t.home.stats.partners} />
            <StatCard value={statCountries} label={t.home.stats.countries} />
            <StatCard value={statWomenSurveyed} label={t.home.stats.womenSurveyed} />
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
            const stageT = t.home.stages[stage.id as keyof typeof t.home.stages];
            const useFindingDesc = match && (match.locale === locale || locale === 'en');
            const displayDesc = (useFindingDesc && match?.indicator_label) || stageT.desc;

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
                  {stageT.label}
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
          {t.home.pathwaysLink}
        </Link>
      </section>

      {/* ── FROM EVIDENCE TO ACTION ───────────────────────────── */}
      <section className="bg-white border-t border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-bold mb-8">{evidenceHeading}</h2>
          {Array.isArray(homeData?.evidence_cards) && homeData.evidence_cards.length > 0 ? (
            <div className="grid sm:grid-cols-3 gap-6">
              {homeData.evidence_cards.map((card: Record<string, any>, idx: number) => {
                const localizedFallback = t.home.evidenceCards[idx];
                const title = useStrapiText ? card.title : localizedFallback?.title || card.title;
                const desc = useStrapiText ? card.description : localizedFallback?.desc || card.description;
                const linkLabel = useStrapiText ? card.link_label : localizedFallback?.linkLabel || card.link_label;
                const linkUrl = card.link_url || '/';

                return (
                  <div key={card.id || idx} className="bg-[#F9F7F4] border border-[#E5E0D8] rounded p-5">
                    <h3 className="font-bold text-lg mb-2">{title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{desc}</p>
                    {linkLabel && (
                      <Link href={linkUrl} className="text-sm font-semibold text-[#C41E3A] hover:underline">
                        {linkLabel}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#F9F7F4] border border-[#E5E0D8] rounded p-6 text-sm text-gray-500">
              Add cards under <strong>Home Page → evidence_cards</strong> in Strapi Admin.
            </div>
          )}
        </div>
      </section>

      {/* ── PARTNER APPROACHES ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-2">{partnerHeading}</h2>
        <p className="text-gray-600 mb-8 text-sm">{partnerSubheading}</p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-64 flex items-center justify-center overflow-hidden relative">
            {partnerMapUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={partnerMapUrl} alt={partnerHeading} className="w-full h-full object-cover" />
            ) : (
              <span className="text-sm text-gray-400 italic">{t.home.mapPlaceholder}</span>
            )}
          </div>

          <div className="space-y-3">
            {groupedLocations.length > 0 ? (
              groupedLocations.map((loc) => (
                <div key={loc.label} className="flex items-center justify-between p-3 bg-white border border-[#E5E0D8] rounded hover:border-[#C41E3A] transition-colors">
                  <div>
                    <div className="font-semibold text-sm">{loc.label}</div>
                    <div className="text-xs text-gray-500">{loc.partners.join(', ')}</div>
                  </div>
                  <Link href={`/approaches/${loc.slug}`} className="text-xs font-semibold text-[#C41E3A] hover:underline">
                    {t.home.readLink}
                  </Link>
                </div>
              ))
            ) : (
              <div className="p-6 bg-white border border-[#E5E0D8] rounded text-sm text-gray-500">
                Add and publish entries under <strong>Content Manager → Partner</strong> in Strapi Admin.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── VOICES FROM THE FIELD ─────────────────────────────── */}
      <section className="bg-white border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-bold mb-2">{voicesHeading}</h2>
          <p className="text-gray-600 mb-8 text-sm">{voicesSubheading}</p>

          {stories.length > 0 ? (
            <div className="grid sm:grid-cols-3 gap-5 mb-6">
              {stories.map((story) => (
                <StoryCard key={story.id} {...story} />
              ))}
            </div>
          ) : (
            <div className="bg-[#F9F7F4] border border-[#E5E0D8] rounded p-6 mb-6 text-sm text-gray-500">
              Add and publish entries under <strong>Content Manager → Story</strong> in Strapi Admin.
            </div>
          )}

          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C41E3A] hover:underline"
          >
            {t.home.allStories} <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold mb-8">{whoHeading}</h2>
        {Array.isArray(homeData?.who_cards) && homeData.who_cards.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {homeData.who_cards.map((card: Record<string, any>, idx: number) => {
              const localizedFallback = t.home.whoCards[idx];
              const title = useStrapiText ? card.title : localizedFallback?.label || card.title;
              const desc = useStrapiText ? card.description : localizedFallback?.description || card.description;
              const linkLabel = useStrapiText ? card.link_label : localizedFallback?.linkLabel || card.link_label;
              const linkUrl = card.link_url || '/';

              return (
                <div key={card.id || idx} className="bg-white border border-[#E5E0D8] rounded p-5 hover:shadow-sm transition-shadow">
                  <h3 className="font-bold text-base mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{desc}</p>
                  {linkLabel && (
                    <Link href={linkUrl} className="text-sm font-semibold text-[#C41E3A] hover:underline">
                      {linkLabel}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#E5E0D8] rounded p-6 text-sm text-gray-500">
            Add cards under <strong>Home Page → who_cards</strong> in Strapi Admin.
          </div>
        )}
      </section>
    </>
  );
}
