import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import PartnerCard from '@/components/PartnerCard';
import { PARTNERS } from '@/lib/constants';
import { getPartners, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export const metadata: Metadata = {
  title: 'Partner Approaches',
  description: 'Seven partners in five locations, each with its own way of reaching women home-based workers.',
};

export default async function ApproachesPage() {
  const locale = await getServerLocale();
  const strapiPartners = await getPartners(undefined, locale);

  const indiaPartners =
    strapiPartners.length > 0
      ? strapiPartners.filter((p) => p.country === 'India')
      : PARTNERS.india.map((p) => ({ ...p, country: 'India', summary: '[One-line summary of the approach]', logo: null }));

  const nepalPartners =
    strapiPartners.length > 0
      ? strapiPartners.filter((p) => p.country === 'Nepal')
      : PARTNERS.nepal.map((p) => ({ ...p, country: 'Nepal', summary: '[One-line summary of the approach]', logo: null }));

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
        {/* ── INDIA ─────────────────────────────────────────── */}
        <section id="india">
          <h2 className="text-2xl font-bold mb-1">India</h2>
          <p className="text-gray-500 text-sm mb-6">Four partners in Ahmedabad, Delhi, Bihar and Tiruppur</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {indiaPartners.map((partner) => (
              <PartnerCard
                key={partner.slug}
                name={partner.name}
                location={partner.location}
                country="India"
                slug={partner.slug}
                summary={partner.summary || '[One-line summary of the approach]'}
                logoUrl={getStrapiMediaUrl(partner.logo)}
              />
            ))}
          </div>
        </section>

        <div className="border-t border-[#E5E0D8]" />

        {/* ── NEPAL ─────────────────────────────────────────── */}
        <section id="nepal">
          <h2 className="text-2xl font-bold mb-1">Nepal</h2>
          <p className="text-gray-500 text-sm mb-6">Three partners in the Kathmandu Valley</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {nepalPartners.map((partner) => (
              <PartnerCard
                key={partner.slug}
                name={partner.name}
                location={partner.location}
                country="Nepal"
                slug={partner.slug}
                summary={partner.summary || '[One-line summary of the approach]'}
                logoUrl={getStrapiMediaUrl(partner.logo)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
