import FindingsClient, { StrapiFinding } from '@/components/FindingsClient';
import { getFindings } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export default async function FindingsPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string }>;
}) {
  const [{ stage }, locale] = await Promise.all([
    searchParams,
    getServerLocale(),
  ]);

  const rawFindings = await getFindings(undefined, locale);

  const findings: StrapiFinding[] = rawFindings.map((f) => ({
    id: f.id,
    title: f.title,
    pathway_stage: f.pathway_stage,
    indicator_label: f.indicator_label,
    percentage: f.percentage,
    sample_note: f.sample_note,
    quote: f.quote,
    quote_location: f.quote_location,
    enabling_factors: f.enabling_factors,
    blocking_factors: f.blocking_factors,
    country: f.country,
    location_data: f.location_data,
  }));

  return <FindingsClient findings={findings} initialStage={stage} />;
}
