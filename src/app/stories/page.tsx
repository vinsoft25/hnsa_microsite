import StoriesClient, { StoryItem, CaseStudyItem, PolicyItem } from '@/components/StoriesClient';
import { getStories, getCaseStudies, getPolicies, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

const fallbackStories: StoryItem[] = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: 'Story headline',
  quote: 'Short quote from the story.',
  slug: `story-${i + 1}`,
  location: ['Ahmedabad', 'Delhi', 'Bihar', 'Tiruppur', 'Kathmandu Valley', 'Delhi'][i],
  pathwayStage: ['awareness', 'confidence', 'reporting', 'access_to_services', 'safety_agency', 'awareness'][i],
  partner: ['IASEW', 'SEWA Bharat', 'SEWA Bharat', 'SAVE', 'SAATHI Nepal', 'SEWA Bharat'][i],
  isFeatured: i === 0,
}));

const fallbackCaseStudies: CaseStudyItem[] = [
  { title: '[Case study title]', summary: '[One line summary]', slug: 'case-1' },
  { title: '[Case study title]', summary: '[One line summary]', slug: 'case-2' },
  { title: '[Case study title]', summary: '[One line summary]', slug: 'case-3' },
];

const fallbackPolicies: PolicyItem[] = [
  { audience: 'For governments', title: '[Policy brief title]', summary: '[One line summary of the brief]' },
  { audience: 'For brands & supply chains', title: '[Policy brief title]', summary: '[One line summary of the brief]' },
  { audience: 'For donors & funders', title: '[Policy brief title]', summary: '[One line summary of the brief]' },
];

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

  const stories: StoryItem[] =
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
          isFeatured: Boolean(s.is_featured),
        }))
      : fallbackStories;

  const caseStudies: CaseStudyItem[] =
    strapiCases.length > 0
      ? strapiCases.map((c) => ({
          title: c.title,
          summary: c.summary || '',
          slug: c.slug,
          pdfUrl: getStrapiMediaUrl(c.pdf_file),
        }))
      : fallbackCaseStudies;

  const policies: PolicyItem[] =
    strapiPolicies.length > 0
      ? strapiPolicies.map((p) => ({
          audience: audienceLabels[p.audience] || p.audience,
          title: p.title,
          summary: p.summary || '',
          pdfUrl: getStrapiMediaUrl(p.pdf_file),
        }))
      : fallbackPolicies;

  return (
    <StoriesClient
      initialStories={stories}
      initialCaseStudies={caseStudies}
      initialPolicies={policies}
    />
  );
}
