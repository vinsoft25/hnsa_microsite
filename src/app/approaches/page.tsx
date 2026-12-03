import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import PartnerCard from '@/components/PartnerCard';
import { getPartners, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
  title: 'Partner Approaches',
  description: 'Seven partners in five locations, each with its own way of reaching women home-based workers.',
};

export default async function ApproachesPage() {
  const locale = await getServerLocale();
  const strapiPartners = await getPartners(undefined, locale);

  const indiaPartners = strapiPartners.filter((p) => p.country === 'India');
  const nepalPartners = strapiPartners.filter((p) => p.country === 'Nepal');

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: 'Partner Approaches' }]} />
          <h1 className="text-4xl font-bold mb-3">Partner Approaches</h1>
          <p className="text-gray-600 max-w-2xl mb-6">
            Seven partners in five locations, each with its own way of reaching women
            home-based workers. Learn from their approaches and use their tools in your own work.
          </p>
          <div className="flex gap-2">
            <a href="#india" className="px-4 py-2 text-sm border border-[#E5E0D8] rounded bg-white hover:border-[#C41E3A] hover:text-[#C41E3A] font-medium transition-colors">
              India · {indiaPartners.length} partners
            </a>
            <a href="#nepal" className="px-4 py-2 text-sm border border-[#E5E0D8] rounded bg-white hover:border-[#C41E3A] hover:text-[#C41E3A] font-medium transition-colors">
              Nepal · {nepalPartners.length} partners
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {strapiPartners.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded p-8 text-center">
            <h2 className="text-lg font-bold text-[#C41E3A] mb-1">No Partners Published Yet</h2>
            <p className="text-sm text-gray-600">
              Add and publish entries under <strong>Content Manager → Partner</strong> in Strapi Admin.
            </p>
          </div>
        ) : (
          <>
            {/* ── INDIA ─────────────────────────────────────────── */}
            <section id="india">
              <h2 className="text-2xl font-bold mb-1">India</h2>
              <p className="text-gray-500 text-sm mb-6">Partners in India</p>

              {indiaPartners.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {indiaPartners.map((partner) => (
                    <PartnerCard
                      key={partner.slug}
                      name={partner.name}
                      location={partner.location}
                      country="India"
                      slug={partner.slug}
                      summary={partner.summary || ''}
                      logoUrl={getStrapiMediaUrl(partner.logo)}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">No India partners published yet.</p>
              )}
            </section>

            <div className="border-t border-[#E5E0D8]" />

            {/* ── NEPAL ─────────────────────────────────────────── */}
            <section id="nepal">
              <h2 className="text-2xl font-bold mb-1">Nepal</h2>
              <p className="text-gray-500 text-sm mb-6">Partners in Nepal</p>

              {nepalPartners.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {nepalPartners.map((partner) => (
                    <PartnerCard
                      key={partner.slug}
                      name={partner.name}
                      location={partner.location}
                      country="Nepal"
                      slug={partner.slug}
                      summary={partner.summary || ''}
                      logoUrl={getStrapiMediaUrl(partner.logo)}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">No Nepal partners published yet.</p>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
