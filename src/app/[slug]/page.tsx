import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import StatCard from '@/components/StatCard';
import { ArrowRight } from '@/components/Icons';
import { getCustomPage, getStrapiMediaUrl } from '@/lib/api';

export default async function CustomDynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getCustomPage(slug);

  if (!page) {
    notFound();
  }

  const sections: Record<string, any>[] = Array.isArray(page.sections) ? page.sections : [];

  return (
    <div className="bg-[#F9F7F4]">
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={[{ label: page.title }]} />
          <h1 className="text-4xl font-bold mb-3">{page.title}</h1>
          {page.subtitle && <p className="text-gray-600 max-w-2xl">{page.subtitle}</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {sections.map((section, idx) => {
          const type = section.__component;

          if (type === 'sections.hero') {
            const imgUrl = getStrapiMediaUrl(section.image);
            return (
              <section key={idx} className="bg-white border border-[#E5E0D8] rounded p-8 grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-3">{section.title}</h2>
                  {section.subtitle && <p className="text-gray-600 mb-4">{section.subtitle}</p>}
                  {section.quote && (
                    <blockquote className="border-l-4 border-[#C41E3A] pl-4 my-4 italic text-gray-600">
                      &ldquo;{section.quote}&rdquo;
                      {section.quote_author && (
                        <footer className="text-sm not-italic text-gray-500 mt-1">— {section.quote_author}</footer>
                      )}
                    </blockquote>
                  )}
                  {section.cta_label && section.cta_url && (
                    <Link
                      href={section.cta_url}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C41E3A] text-white font-semibold rounded hover:bg-[#9E1830] transition-colors mt-2"
                    >
                      {section.cta_label} <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
                {imgUrl && (
                  <div className="rounded overflow-hidden h-64 bg-[#F0EDE8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imgUrl} alt={section.title} className="w-full h-full object-cover" />
                  </div>
                )}
              </section>
            );
          }

          if (type === 'sections.rich-text') {
            return (
              <section key={idx} className="bg-white border border-[#E5E0D8] rounded p-8">
                {section.heading && <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>}
                {section.body && (
                  <div className="prose max-w-none text-gray-700 whitespace-pre-line">{section.body}</div>
                )}
              </section>
            );
          }

          if (type === 'sections.stats-row') {
            const stats = [
              { value: section.stat_1_value, label: section.stat_1_label },
              { value: section.stat_2_value, label: section.stat_2_label },
              { value: section.stat_3_value, label: section.stat_3_label },
              { value: section.stat_4_value, label: section.stat_4_label },
            ].filter((s) => s.value && s.label);

            return (
              <section key={idx} className="bg-white border border-[#E5E0D8] rounded p-8">
                {section.heading && <h2 className="text-2xl font-bold mb-6">{section.heading}</h2>}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  {stats.map((s, i) => (
                    <StatCard key={i} value={s.value} label={s.label} />
                  ))}
                </div>
              </section>
            );
          }

          if (type === 'sections.cta-banner') {
            return (
              <section key={idx} className="bg-[#C41E3A] text-white rounded p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{section.heading}</h2>
                  {section.description && <p className="text-white/90 text-sm">{section.description}</p>}
                </div>
                {section.button_label && section.button_url && (
                  <Link
                    href={section.button_url}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#C41E3A] font-semibold rounded hover:bg-gray-100 transition-colors flex-shrink-0"
                  >
                    {section.button_label} <ArrowRight size={16} />
                  </Link>
                )}
              </section>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
