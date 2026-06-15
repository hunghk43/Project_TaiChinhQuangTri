import { X, Check, ExternalLink } from "lucide-react";
import { Article } from "../data/articles";
import { Fragment } from "react";

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onOpenConsult: () => void;
}

export default function ArticleModal({ article, onClose, onOpenConsult }: ArticleModalProps) {
  if (!article) return null;

  const handleCtaClick = () => {
    if (article.content.ctaLink === "#consult") {
      onOpenConsult();
    } else {
      window.open(article.content.ctaLink, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl animate-scale-up">
        {/* Header */}
        <div className="relative">
          <img src={article.image} alt={article.title} className="w-full h-48 object-cover rounded-t-2xl" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: "rgba(0,0,0,0.4)", color: "white" }}>
            {article.category}
          </span>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        <div className="p-6" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          <h2 className="text-2xl font-bold text-[#1E293B] mb-4">{article.title}</h2>
          <p className="text-gray-700 mb-6 whitespace-pre-line">{article.content.intro}</p>

          {article.content.sections.map((sec, idx) => (
            <Fragment key={idx}>
              <h3 className="text-lg font-semibold text-[#1E293B] mt-6 mb-2">{sec.heading}</h3>
              <p className="text-gray-600 mb-3 whitespace-pre-line">{sec.body}</p>
              {sec.table && (
                <table className="w-full border-collapse text-sm mt-3">
                  <thead style={{ background: "#0b6e4f", color: "white" }}>
                    <tr>
                      {sec.table.headers.map((h, i) => (
                        <th key={i} className="px-3 py-2 border border-gray-200 text-left">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? "#f0fdf4" : "white" }}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-2 border border-gray-200">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Fragment>
          ))}

          {/* Key points */}
          {article.content.keyPoints.length > 0 && (
            <ul className="mt-6 list-none space-y-2">
              {article.content.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  <Check className="w-4 h-4 text-[#16A34A] mr-2" />
                  {pt}
                </li>
              ))}
            </ul>
          )}

          {/* CTA block */}
          <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#0b6e4f] to-[#16A34A] text-white text-center">
            <p className="mb-4">{article.content.ctaText}</p>
            <button
              onClick={handleCtaClick}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#F59E0B] hover:bg-[#d68900] transition-colors"
            >
              {article.content.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
