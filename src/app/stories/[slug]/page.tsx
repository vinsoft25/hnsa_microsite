import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { ArrowRight } from '@/components/Icons';
import { getStory, getStrapiMediaUrl } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';

const stageLabels: Record<string, string> = {
  awareness: 'Awareness',
  confidence: 'Confidence',
  reporting: 'Reporting',
  access_to_services: 'Access to services',
  safety_agency: 'Safety & agency',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const story = await getStory(slug, locale);
  return {
    title: story?.title || 'Story',
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const story = await getStory(slug, locale);

  if (!story) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Story not found</h1>
        <Link href="/stories" className="text-[#C41E3A] hover:underline">
          ← Back to Stories
        </Link>
      </div>
    );
  }

  const title = story.title;
  const quote = story.quote || story.summary;
  const stage = story.pathway_stage ? stageLabels[story.pathway_stage] || story.pathway_stage : '';
  const partnerName = story.partner?.name;
  const partnerSlug = story.partner?.slug;
  const location = story.location;
  const imageUrl = getStrapiMediaUrl(story.photo);

  return (
    <div className="bg-[#F9F7F4]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb
            items={[
              { label: 'Stories', href: '/stories' },
              { label: title },
            ]}
          />
          <span className="text-xs font-bold text-[#C41E3A] uppercase tracking-wider">
            {[stage, partnerName, location].filter(Boolean).join(' · ')}
          </span>
          <h1 className="text-4xl font-bold mt-2 mb-4">{title}</h1>
          {quote && (
            <blockquote className="border-l-4 border-[#C41E3A] pl-5 italic text-xl text-gray-700">
              &ldquo;{quote}&rdquo;
            </blockquote>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {imageUrl && (
          <div className="bg-[#F0EDE8] border border-[#E5E0D8] rounded-lg h-72 flex items-center justify-center mb-8 overflow-hidden relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="prose max-w-none text-gray-700 space-y-4 mb-10 whitespace-pre-line">
          <p>{story.content || story.summary}</p>
        </div>

        {partnerName && partnerSlug && (
          <div className="bg-white border border-[#E5E0D8] rounded p-5 flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500 mb-0.5">This story is from</div>
              <div className="font-bold">
                {partnerName} {location ? `· ${location}` : ''}
              </div>
            </div>
            <Link
              href={`/approaches/${partnerSlug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#C41E3A] hover:underline"
            >
              Read the approach <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
