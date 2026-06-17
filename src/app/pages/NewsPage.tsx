import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import { NewsCard } from "../components/NewsCard";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, HeroEntrance } from "../components/animations";
import { allArticles } from "../../data/articles";



const categories = ["Tất cả", "Vay tiêu dùng", "Ngân hàng & Thẻ", "Kiến thức tài chính", "Tin tức thị trường"];

const ITEMS_PER_PAGE = 6;

interface NewsPageProps {
  onOpenConsult: () => void;
}

export function NewsPage({ onOpenConsult }: NewsPageProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [currentPage, setCurrentPage] = useState(1);
  const featuredArticles = allArticles.slice(0, 3);

  // Khi search hoặc filter thay đổi, reset về page 1
  const handleSearch = (val: string) => { setSearch(val); setCurrentPage(1); };
  const handleCategory = (cat: string) => { setActiveCategory(cat); setCurrentPage(1); };

  const filtered = allArticles.filter((a) => {
    const matchCat = activeCategory === "Tất cả" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Phân trang
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const goPage = (p: number) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <HeroEntrance index={0}>
            <div className="flex items-center gap-2 text-green-300 text-xs mb-4">
              <span>Trang chủ</span><ChevronRight className="w-3 h-3" /><span className="text-white">Tin tức</span>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>
              Tin tức & Kiến thức Tài Chính
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-green-200 text-sm mb-6">Cập nhật thông tin tài chính, kiến thức vay vốn và tin tức thị trường mới nhất</p>
          </HeroEntrance>
          <HeroEntrance index={3}>
            <div className="relative max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Tìm kiếm bài viết..." value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-white text-[#1E293B] outline-none focus:ring-2 focus:ring-green-300" />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-10 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Articles */}
            <div className="flex-1 min-w-0">
              <FadeIn className="mb-6">
                {/* Category tabs — horizontal scroll on mobile */}
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 sm:mx-0 px-4 sm:px-0 flex-nowrap sm:flex-wrap">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => handleCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap flex-shrink-0 ${activeCategory === cat ? "text-white" : "bg-white text-gray-500 border border-gray-200 hover:border-green-300"}`}
                      style={activeCategory === cat ? { background: "#16A34A" } : {}}>
                      {cat}
                    </button>
                  ))}
                </div>
              </FadeIn>

              {paginated.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p>Không tìm thấy bài viết phù hợp</p>
                </div>
              ) : (
                <>
                  <StaggerContainer key={currentPage} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {paginated.map((article, i) => (
                      <StaggerItem key={`${currentPage}-${i}`}>
                        <NewsCard {...article} onClick={() => navigate(`/tin-tuc/${article.slug}`)} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  {totalPages > 1 && (
                    <FadeIn delay={0.2} className="flex items-center justify-center gap-2 mt-10">
                      <button onClick={() => goPage(currentPage - 1)} disabled={currentPage === 1}
                        className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-green-300 disabled:opacity-30 transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <button key={p} onClick={() => goPage(p)} className="w-9 h-9 rounded-lg text-sm font-semibold transition-all"
                          style={p === currentPage ? { background: "#16A34A", color: "#fff" } : { background: "#fff", color: "#64748B", border: "1px solid #E2E8F0" }}>
                          {p}
                        </button>
                      ))}
                      <button onClick={() => goPage(currentPage + 1)} disabled={currentPage === totalPages}
                        className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-green-300 disabled:opacity-30 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </FadeIn>
                  )}
                  {totalPages > 1 && (
                    <p className="text-center text-xs text-gray-400 mt-3">Trang {currentPage} / {totalPages} — {filtered.length} bài viết</p>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <FadeIn delay={0.15} className="w-full lg:w-72 flex-shrink-0 space-y-6">
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="font-semibold text-[#1E293B] mb-4 text-sm">Danh mục</h3>
                <ul className="space-y-1">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button onClick={() => handleCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat ? "bg-green-50 text-[#16A34A] font-medium" : "text-gray-500 hover:bg-gray-50"}`}>
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="font-semibold text-[#1E293B] mb-4 text-sm">Bài viết nổi bật</h3>
                <div className="space-y-4">
                  {featuredArticles.map((a, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#1E293B] leading-snug line-clamp-2">{a.title}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{a.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
                <h3 className="font-semibold mb-2 text-sm">Cần tư vấn tài chính?</h3>
                <p className="text-green-200 text-xs mb-4 leading-relaxed">Chuyên viên sẵn sàng hỗ trợ bạn miễn phí, phản hồi trong thời gian phù hợp.</p>
                <button onClick={onOpenConsult} className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#1E293B]" style={{ background: "#F59E0B" }}>
                  Đăng ký tư vấn miễn phí
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
