import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import PartnerCard from '@/components/PartnerCard';
import { Download, ArrowRight } from '@/components/Icons';
import { getPartner, getPartners, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === 'india' || slug === 'nepal') {
    const label = slug === 'india' ? 'India' : 'Nepal';
    return {
      title: `${label} Partners — Partner Approaches`,
      description: `Implementing partners in ${label}.`,
    };
  }
  const locale = await getServerLocale();
  const strapiPartner = await getPartner(slug, locale);
  return {
    title: strapiPartner ? `${strapiPartner.name} · ${strapiPartner.location}` : 'Partner Approach',
    description: strapiPartner?.summary || 'Partner approach details.',
  };
}

export default async function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getServerLocale();

  // Support /approaches/india and /approaches/nepal country views
  if (slug === 'india' || slug === 'nepal') {
    const countryName = slug === 'india' ? 'India' : 'Nepal';
    const allPartners = await getPartners(undefined, locale);
    const filtered = allPartners.filter((p) => p.country === countryName);

    return (
      <div className="bg-[#F9F7F4]">
        <div className="bg-white border-b border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Breadcrumb
              items={[
                { label: 'Partner Approaches', href: '/approaches' },
                { label: countryName },
              ]}
            />
            <h1 className="text-4xl font-bold mb-3">{countryName} Partners</h1>
            <p className="text-gray-600 max-w-2xl">
              Implementing partners working with home-based women workers in {countryName}.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((partner) => (
                <PartnerCard
                  key={partner.slug}
                  name={partner.name}
                  location={partner.location}
                  country={countryName}
                  slug={partner.slug}
                  summary={partner.summary || ''}
                  logoUrl={getStrapiMediaUrl(partner.logo)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E5E0D8] rounded p-8 text-center">
              <p className="text-sm text-gray-600">
                No {countryName} partners published yet under <strong>Content Manager → Partner</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const partner = await getPartner(slug, locale);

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
    Array.isArray(partner.materials)
      ? partner.materials.map((m: Record<string, any>) => ({
          title: m.title || 'Material',
          type: m.type || 'PDF',
          language: m.language || 'English',
          fileUrl: getStrapiMediaUrl(m.file),
        }))
      : [];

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
            {partner.context && (
              <div className="bg-white border border-[#E5E0D8] rounded p-6">
                <h2 className="text-lg font-bold mb-3">Context</h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                  {partner.context}
                </p>
              </div>
            )}

            {partner.approach && (
              <div className="bg-white border border-[#E5E0D8] rounded p-6">
                <h2 className="text-lg font-bold mb-3">Approach</h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                  {partner.approach}
                </p>
              </div>
            )}

            {partner.what_changed && (
              <div className="bg-white border border-[#E5E0D8] rounded p-6">
                <h2 className="text-lg font-bold mb-3">What changed here</h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-4">
                  {partner.what_changed}
                </p>
                <Link href="/findings" className="text-sm font-semibold text-[#C41E3A] hover:underline">
                  See the findings →
                </Link>
              </div>
            )}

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
              {materials.length > 0 ? (
                <div className="space-y-3">
                  {materials.map((m, i) => (
                    <div key={i} className="border-b border-[#E5E0D8] pb-3 last:border-0 last:pb-0">
                      <div className="font-medium text-sm text-gray-900 mb-0.5">{m.title}</div>
                      <div className="text-xs text-gray-500">
                        {m.type} · {m.language}
                      </div>
                      {m.fileUrl && (
                        <a
                          href={m.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#C41E3A] hover:underline"
                        >
                          <Download size={11} /> Download
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic">
                  Add materials in Strapi Content Manager → Partner.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
