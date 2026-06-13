import { ArrowRight, CheckCircle } from "lucide-react";

interface ProductCardProps {
  logo: string;
  name: string;
  badge?: string;
  badgeColor?: "green" | "purple" | "orange";
  limit: string;
  term: string;
  disburse: string;
  tags: string[];
  onApply?: () => void;
  onDetail?: () => void;
}

const badgeStyles = {
  green: "bg-green-100 text-[#16A34A]",
  purple: "bg-purple-100 text-purple-700",
  orange: "bg-orange-100 text-orange-700",
};

const tagColors = [
  "bg-blue-50 text-blue-700",
  "bg-green-50 text-[#16A34A]",
  "bg-amber-50 text-amber-700",
  "bg-purple-50 text-purple-700",
];

export function ProductCard({
  logo,
  name,
  badge,
  badgeColor = "green",
  limit,
  term,
  disburse,
  tags,
  onApply,
  onDetail,
}: ProductCardProps) {
  return (
    <div
      className="bg-white rounded-2xl p-5 border border-gray-100 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col"
      style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)", fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-16 h-10 flex items-center">
          <div className="w-full h-full rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
            <span className="text-xs font-bold text-gray-500">{logo}</span>
          </div>
        </div>
        {badge && (
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${badgeStyles[badgeColor]}`}>
            {badge}
          </span>
        )}
      </div>

      <h3 className="font-semibold text-[#1E293B] text-base mb-3">{name}</h3>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: "Hạn mức", value: limit },
          { label: "Kỳ hạn", value: term },
          { label: "Giải ngân", value: disburse },
        ].map((stat) => (
          <div key={stat.label} className="text-center p-2 rounded-xl bg-gray-50">
            <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
            <div className="text-sm font-semibold text-[#0F4C2A]">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
        {tags.map((tag, i) => (
          <span key={tag} className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${tagColors[i % tagColors.length]}`}>
            <CheckCircle className="w-3 h-3 inline mr-1 -mt-0.5" />
            {tag}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={onApply}
          className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
          style={{ background: "#16A34A" }}
        >
          Đăng ký ngay
        </button>
        <button
          onClick={onDetail}
          className="flex-1 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all hover:bg-green-50 active:scale-95 flex items-center justify-center gap-1"
          style={{ borderColor: "#16A34A", color: "#16A34A" }}
        >
          Xem chi tiết <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
