import StoriesClient, { StoryItem, CaseStudyItem, PolicyItem } from '@/components/StoriesClient';
import { getStories, getCaseStudies, getPolicies, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

const audienceLabels: Record<string, string> = {
  government: 'For governments',
  brands_supply_chains: 'For brands & supply chains',
  donors_funders: 'For donors & funders',
};

export default async function StoriesPage() {
  const locale = await getServerLocale();
  const [strapiStories, strapiCases, strapiPolicies] = await Promise.all([
    getStories(undefined, locale),
    getCaseStudies(locale),
    getPolicies(locale),
  ]);

  const stories: StoryItem[] = strapiStories.map((s) => ({
    id: s.id,
    title: s.title,
    quote: s.quote || s.summary || '',
    slug: s.slug,
    location: s.location,
    pathwayStage: s.pathway_stage,
    partner: s.partner?.name,
    imageUrl: getStrapiMediaUrl(s.photo),
    isFeatured: Boolean(s.is_featured),
  }));

  const caseStudies: CaseStudyItem[] = strapiCases.map((c) => ({
    title: c.title,
    summary: c.summary || '',
    slug: c.slug,
    pdfUrl: getStrapiMediaUrl(c.pdf_file),
  }));

  const policies: PolicyItem[] = strapiPolicies.map((p) => ({
    audience: audienceLabels[p.audience] || p.audience,
    title: p.title,
    summary: p.summary || '',
    pdfUrl: getStrapiMediaUrl(p.pdf_file),
  }));

  return (
    <StoriesClient
      initialStories={stories}
      initialCaseStudies={caseStudies}
      initialPolicies={policies}
    />
  );
}
