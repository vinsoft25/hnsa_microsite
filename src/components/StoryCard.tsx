import Link from 'next/link';
import { ArrowRight } from '@/components/Icons';

interface StoryCardProps {
  title: string;
  quote: string;
  slug: string;
  location?: string;
  pathwayStage?: string;
  partner?: string;
  imageUrl?: string;
}

const stageLabels: Record<string, string> = {
  awareness: 'Awareness',
  confidence: 'Confidence',
  reporting: 'Reporting',
  access_to_services: 'Access to services',
  safety_agency: 'Safety & agency',
};

export default function StoryCard({
  title,
  quote,
  slug,
  location,
  pathwayStage,
  partner,
  imageUrl,
}: StoryCardProps) {
  return (
    <article className="bg-white border border-[#E5E0D8] rounded overflow-hidden hover:shadow-md transition-shadow group">
      {/* Image placeholder */}
      <div className="bg-[#F0EDE8] h-40 flex items-center justify-center relative overflow-hidden">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={title} className="w-full h-full object-cover absolute inset-0" />
        ) : (
          <span className="text-xs text-gray-400 italic">Photo or illustration</span>
        )}
      </div>

      <div className="p-4">
        {/* Stage badge */}
        {pathwayStage && (
          <span className="inline-block text-xs font-medium text-[#C41E3A] mb-1">
            {stageLabels[pathwayStage] || pathwayStage}
          </span>
        )}

        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[#C41E3A] transition-colors line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 italic mb-2 line-clamp-2">
          &ldquo;{quote}&rdquo;
        </p>

        {/* Meta */}
        <div className="text-xs text-gray-500 mb-3">
          {location && <span>{location}</span>}
          {location && partner && <span className="mx-1">·</span>}
          {partner && <span>{partner}</span>}
        </div>

        <Link
          href={`/stories/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#C41E3A] hover:gap-2 transition-all"
        >
          Read story <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
