import Link from 'next/link';
import { ArrowRight } from '@/components/Icons';

interface PartnerCardProps {
  name: string;
  location: string;
  country: string;
  slug: string;
  summary?: string;
  logoUrl?: string;
}

export default function PartnerCard({ name, location, country, slug, summary, logoUrl }: PartnerCardProps) {
  return (
    <div className="bg-white border border-[#E5E0D8] rounded p-4 hover:shadow-md transition-shadow group">
      {/* Logo */}
      <div className="bg-[#F9F7F4] border border-[#E5E0D8] rounded h-16 flex items-center justify-center mb-3 overflow-hidden">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt={`${name} logo`} className="max-w-[80px] max-h-[48px] object-contain" />
        ) : (
          <span className="text-xs text-gray-400 italic">Partner logo</span>
        )}
      </div>

      <h3 className="font-bold text-gray-900 group-hover:text-[#C41E3A] transition-colors">{name}</h3>
      <p className="text-sm text-gray-500 mb-2">{location}, {country}</p>

      {summary && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{summary}</p>
      )}

      <Link
        href={`/approaches/${slug}`}
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#C41E3A] hover:gap-2 transition-all"
      >
        Read approach <ArrowRight size={14} />
      </Link>
    </div>
  );
}
