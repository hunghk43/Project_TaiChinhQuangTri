import { Clock, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface NewsCardProps {
  image: string;
  category: string;
  categoryColor?: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  onClick?: () => void;
}

const categoryColors: Record<string, string> = {
  "Vay tiêu dùng": "bg-blue-100 text-blue-700",
  "Ngân hàng & Thẻ": "bg-purple-100 text-purple-700",
  "Kiến thức tài chính": "bg-green-100 text-[#16A34A]",
  "Tin tức thị trường": "bg-orange-100 text-orange-700",
};

export function NewsCard({ image, category, title, excerpt, date, readTime, onClick }: NewsCardProps) {
  const colorClass = categoryColors[category] || "bg-gray-100 text-gray-700";

  return (
    <div
      onClick={onClick}
      role="button"
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col cursor-pointer"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start mb-3 ${colorClass}`}>
          {category}
        </span>
        <h3 className="font-semibold text-[#1E293B] text-sm leading-snug mb-2 line-clamp-2">{title}</h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2 flex-1">{excerpt}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mt-auto pt-3 border-t border-gray-100">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {readTime}
          </span>
        </div>
      </div>
    </div>
  );
}
