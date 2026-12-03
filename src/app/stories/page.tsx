import StoriesClient, { StoryItem, CaseStudyItem, PolicyItem, ReportSectionData } from '@/components/StoriesClient';
import { getStories, getCaseStudies, getPolicies, getGlobalSettings, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

const audienceLabels: Record<string, string> = {
  government: 'For governments',
  brands_supply_chains: 'For brands & supply chains',
  donors_funders: 'For donors & funders',
};

export default async function StoriesPage() {
  const locale = await getServerLocale();
  const [strapiStories, strapiCases, strapiPolicies, globalSettings] = await Promise.all([
    getStories(undefined, locale),
    getCaseStudies(locale),
    getPolicies(locale),
    getGlobalSettings(locale),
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

  const reportData: ReportSectionData | null = globalSettings
    ? {
        title: globalSettings.report_title || 'Full report & data',
        description:
          globalSettings.report_description ||
          'The complete evaluation report, a descriptive summary and data tables.',
        coverUrl: getStrapiMediaUrl(globalSettings.report_cover),
        reportPdfLabel: globalSettings.report_pdf_label || 'Publication report – PDF',
        reportPdfUrl: getStrapiMediaUrl(globalSettings.report_pdf),
        execSummaryLabel: globalSettings.executive_summary_label || 'Executive summary',
        execSummaryUrl: getStrapiMediaUrl(globalSettings.executive_summary_file),
        dataTablesLabel: globalSettings.data_tables_label || 'Data tables – CSV',
        dataTablesUrl: getStrapiMediaUrl(globalSettings.data_tables_csv),
      }
    : null;

  return (
    <StoriesClient
      initialStories={stories}
      initialCaseStudies={caseStudies}
      initialPolicies={policies}
      reportData={reportData}
    />
  );
}
