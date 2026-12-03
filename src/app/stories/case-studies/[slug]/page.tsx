import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { Download } from '@/components/Icons';
import { getCaseStudy, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const cs = await getCaseStudy(slug, locale);
  return {
    title: cs?.title || 'Case Study',
    description: cs?.summary || 'Community case study.',
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const cs = await getCaseStudy(slug, locale);

  if (!cs) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Case study not found</h1>
        <Link href="/stories#case-studies" className="text-[#C41E3A] hover:underline">
          ← Back to Case studies
        </Link>
      </div>
    );
  }

  const coverUrl = getStrapiMediaUrl(cs.cover_image);
  const pdfUrl = getStrapiMediaUrl(cs.pdf_file);

  return (
    <div className="bg-[#F9F7F4]">
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb
            items={[
              { label: 'Stories', href: '/stories' },
              { label: 'Case studies', href: '/stories#case-studies' },
              { label: cs.title },
            ]}
          />
          {(cs.location || cs.country) && (
            <span className="text-xs font-bold text-[#C41E3A] uppercase tracking-wider">
              {[cs.location, cs.country].filter(Boolean).join(' · ')}
            </span>
          )}
          <h1 className="text-4xl font-bold mt-2 mb-3">{cs.title}</h1>
          {cs.summary && <p className="text-gray-600 text-lg">{cs.summary}</p>}
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded hover:bg-[#9E1830] transition-colors"
            >
              <Download size={14} /> Download PDF
            </a>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {coverUrl && (
          <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-72 mb-8 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverUrl} alt={cs.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="bg-white border border-[#E5E0D8] rounded p-8 prose max-w-none text-gray-700 whitespace-pre-line">
          {cs.content || cs.summary}
        </div>
      </div>
    </div>
  );
}
