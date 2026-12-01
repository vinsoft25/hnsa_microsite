interface StatCardProps {
  value: string | number;
  label: string;
  className?: string;
}

export default function StatCard({ value, label, className = '' }: StatCardProps) {
  return (
    <div className={`${className}`}>
      <div className="text-[#C41E3A] text-4xl font-bold leading-none mb-1">{value}</div>
      <div className="text-sm text-gray-600 leading-tight">{label}</div>
    </div>
  );
}
