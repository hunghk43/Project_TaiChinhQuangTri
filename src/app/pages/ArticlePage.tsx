import { useParams, useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, Clock, Calendar, CheckCircle } from "lucide-react";
import { allArticles, type Article } from "../../data/articles";

interface ArticlePageProps {
  onOpenConsult: () => void;
}

function renderBody(body: string) {
  return body.split("\n").filter(Boolean).map((line, i) => (
    <p key={i} className="text-[#374151] leading-relaxed mb-3 text-sm">{line}</p>
  ));
}

export function ArticlePage({ onOpenConsult }: ArticlePageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const article: Article | undefined = allArticles.find((a) => a.slug === slug);
  const related = allArticles.filter((a) => a.slug !== slug && a.category === article?.category).slice(0, 3);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        <p className="text-5xl">🔍</p>
        <h1 className="text-xl font-bold text-[#1E293B]">Không tìm thấy bài viết</h1>
        <p className="text-gray-500 text-sm">Bài viết này không tồn tại hoặc đã bị xóa.</p>
        <button onClick={() => navigate("/tin-tuc")} className="mt-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "#16A34A" }}>
          ← Quay lại Tin tức
        </button>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    "Vay tiêu dùng": "bg-blue-100 text-blue-700",
    "Ngân hàng & Thẻ": "bg-purple-100 text-purple-700",
    "Kiến thức tài chính": "bg-green-100 text-[#16A34A]",
    "Tin tức thị trường": "bg-orange-100 text-orange-700",
  };
  const colorClass = categoryColors[article.category] || "bg-gray-100 text-gray-700";

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }} className="bg-[#F8FAFC] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 pt-20 pb-4 px-6">
        <div className="max-w-[1200px] mx-auto flex items-center gap-1.5 text-xs text-gray-500">
          <button onClick={() => navigate("/")} className="hover:text-[#16A34A] transition-colors">Trang chủ</button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => navigate("/tin-tuc")} className="hover:text-[#16A34A] transition-colors">Tin tức</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#1E293B] font-medium line-clamp-1">{article.title}</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        {/* Main */}
        <article className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            {/* Hero image */}
            <div className="aspect-[16/7] overflow-hidden bg-gray-100">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
            </div>

            <div className="p-6 md:p-8">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`text-[11px] font-semibold px-3 py-1 rounded-full ${colorClass}`}>{article.category}</span>
                <span className="flex items-center gap-1 text-xs text-gray-400"><Calendar className="w-3 h-3" />{article.date}</span>
                <span className="flex items-center gap-1 text-xs text-gray-400"><Clock className="w-3 h-3" />{article.readTime}</span>
              </div>

              <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] leading-snug mb-4">{article.title}</h1>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 pb-6 border-b border-gray-100">{article.excerpt}</p>

              {/* Intro */}
              <div className="prose-sm mb-6">
                <p className="text-[#374151] leading-relaxed text-sm">{article.content.intro}</p>
              </div>

              {/* Sections */}
              {article.content.sections.map((section, i) => (
                <div key={i} className="mb-8">
                  <h2 className="text-base font-bold text-[#1E293B] mb-3 pb-2 border-b-2 border-green-100">{section.heading}</h2>
                  {renderBody(section.body)}

                  {section.table && (
                    <div className="overflow-x-auto mt-3 rounded-xl border border-gray-200">
                      <table className="w-full text-xs">
                        <thead>
                          <tr style={{ background: "#16A34A" }}>
                            {section.table.headers.map((h, j) => (
                              <th key={j} className="px-4 py-2.5 text-left text-white font-semibold whitespace-nowrap">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, j) => (
                            <tr key={j} className={j % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              {row.map((cell, k) => (
                                <td key={k} className="px-4 py-2.5 text-[#374151] whitespace-nowrap">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}

              {/* Key Points */}
              {article.content.keyPoints.length > 0 && (
                <div className="rounded-2xl p-5 mb-6" style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)" }}>
                  <h3 className="font-bold text-[#15803d] text-sm mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Điểm quan trọng cần nhớ
                  </h3>
                  <ul className="space-y-2">
                    {article.content.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[#166534]">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA */}
              <div className="rounded-2xl p-6 text-center" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
                <p className="text-white text-sm mb-1 font-medium">{article.content.ctaText}</p>
                <p className="text-green-200 text-xs mb-4">Tư vấn miễn phí · Phản hồi trong ngày</p>
                <button
                  onClick={article.content.ctaLink === "#consult" ? onOpenConsult : () => window.open(article.content.ctaLink, "_blank")}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-[#1E293B] hover:opacity-90 transition-opacity"
                  style={{ background: "#F59E0B" }}
                >
                  {article.content.ctaLabel}
                </button>
              </div>

              {/* Back button */}
              <button onClick={() => navigate("/tin-tuc")} className="mt-6 flex items-center gap-2 text-sm text-gray-500 hover:text-[#16A34A] transition-colors">
                <ChevronLeft className="w-4 h-4" /> Quay lại danh sách tin tức
              </button>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
          {/* CTA sidebar */}
          <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
            <h3 className="font-semibold mb-2 text-sm">Cần tư vấn tài chính?</h3>
            <p className="text-green-200 text-xs mb-4 leading-relaxed">Chuyên viên sẵn sàng hỗ trợ bạn miễn phí, phản hồi trong thời gian phù hợp.</p>
            <button onClick={onOpenConsult} className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#1E293B]" style={{ background: "#F59E0B" }}>
              Đăng ký tư vấn miễn phí
            </button>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-[#1E293B] mb-4 text-sm">Bài viết liên quan</h3>
              <div className="space-y-4">
                {related.map((a) => (
                  <button key={a.id} onClick={() => navigate(`/tin-tuc/${a.slug}`)} className="flex gap-3 w-full text-left hover:opacity-80 transition-opacity">
                    <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1E293B] leading-snug line-clamp-2">{a.title}</p>
                      <p className="text-[11px] text-gray-400 mt-1">{a.date}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
