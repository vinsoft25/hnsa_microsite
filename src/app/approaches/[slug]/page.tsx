import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { Download, ArrowRight } from '@/components/Icons';
import { PARTNERS } from '@/lib/constants';
import { getPartner, getStrapiMediaUrl } from '@/lib/api';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const strapiPartner = await getPartner(slug);
  const allPartners = [...PARTNERS.india, ...PARTNERS.nepal];
  const fallback = allPartners.find((p) => p.slug === slug);
  const partner = strapiPartner || fallback;

  return {
    title: partner ? `${partner.name} · ${partner.location}` : 'Partner Approach',
    description: `Learn about the approach of ${partner?.name || 'this partner'} in ${partner?.location || 'their location'}.`,
  };
}

export default async function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const strapiPartner = await getPartner(slug);

  const allPartners = [
    ...PARTNERS.india.map((p) => ({ ...p, country: 'India' })),
    ...PARTNERS.nepal.map((p) => ({ ...p, country: 'Nepal' })),
  ];
  const fallback = allPartners.find((p) => p.slug === slug);
  const partner = strapiPartner || fallback;

  if (!partner) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Partner not found</h1>
        <Link href="/approaches" className="text-[#C41E3A] hover:underline">
          ← Back to Partner Approaches
        </Link>
      </div>
    );
  }

  const materials: Array<{ title: string; type: string; language: string; fileUrl?: string }> =
    Array.isArray(strapiPartner?.materials) && strapiPartner.materials.length > 0
      ? strapiPartner.materials.map((m: Record<string, any>) => ({
          title: m.title || 'Material',
          type: m.type || 'PDF',
          language: m.language || 'English',
          fileUrl: getStrapiMediaUrl(m.file),
        }))
      : [
          { title: '[Training manual]', type: 'PDF', language: '[Language]' },
          { title: '[Awareness poster or leaflet]', type: 'PDF', language: '[Language]' },
          { title: '[Case study]', type: 'PDF', language: 'English' },
        ];

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb
            items={[
              { label: 'Partner Approaches', href: '/approaches' },
              { label: `${partner.name} · ${partner.location}` },
            ]}
          />
          <div className="text-sm text-gray-500 mb-1 uppercase tracking-wider font-medium">Partner approach</div>
          <h1 className="text-4xl font-bold mb-2">
            {partner.name} · {partner.location}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-[#E5E0D8] rounded p-6">
              <h2 className="text-lg font-bold mb-3">Context</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {strapiPartner?.context || '[Who the women are, the work they do and the risks they face here.]'}
              </p>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded p-6">
              <h2 className="text-lg font-bold mb-3">Approach</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {strapiPartner?.approach || '[What the partner does: collectives, training, referrals, work with employers or local officials.]'}
              </p>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded p-6">
              <h2 className="text-lg font-bold mb-3">What changed here</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-4">
                {strapiPartner?.what_changed || '[Two or three results for this location.]'}
              </p>
              <Link href="/findings" className="text-sm font-semibold text-[#C41E3A] hover:underline">
                See the findings →
              </Link>
            </div>

            <Link
              href={`/stories?partner=${partner.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C41E3A] hover:underline"
            >
              Stories from this location <ArrowRight size={14} />
            </Link>
          </div>

          <aside>
            <div className="bg-white border border-[#E5E0D8] rounded p-5 sticky top-24">
              <h3 className="font-bold mb-4">Materials to download</h3>
              <div className="space-y-3">
                {materials.map((m, i) => (
                  <div key={i} className="border-b border-[#E5E0D8] pb-3 last:border-0 last:pb-0">
                    <div className="font-medium text-sm text-gray-900 mb-0.5">{m.title}</div>
                    <div className="text-xs text-gray-500">
                      {m.type} · {m.language}
                    </div>
                    {m.fileUrl ? (
                      <a
                        href={m.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#C41E3A] hover:underline"
                      >
                        <Download size={11} /> Download
                      </a>
                    ) : (
                      <button className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#C41E3A] hover:underline">
                        <Download size={11} /> Download
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
