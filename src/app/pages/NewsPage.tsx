import { useState } from "react";
import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import { NewsCard } from "../components/NewsCard";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, HeroEntrance } from "../components/animations";

// Ảnh riêng cho từng bài — chủ đề khớp với nội dung
// P1-1: tính lãi suất — máy tính tài chính
const A1 = "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400&q=80";
// P1-2: top sản phẩm vay — ký hợp đồng
const A2 = "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80";
// P1-3: thẻ tín dụng hoàn tiền — ví thẻ
const A3 = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80";
// P1-4: lãi suất ngân hàng — biểu đồ thị trường
const A4 = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80";
// P1-5: nợ xấu CIC — hồ sơ giấy tờ
const A5 = "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&q=80";
// P1-6: vay không thế chấp — bắt tay ký kết
const A6 = "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80";
// P2-1: điểm tín dụng CIC — màn hình điểm số
const A7 = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80";
// P2-2: FE Credit — người dùng app điện thoại
const A8 = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80";
// P2-3: MB Bank online — mở tài khoản laptop
const A9 = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&q=80";
// P2-4: thị trường Quảng Trị — phố thị
const A10 = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80";
// P2-5: tín chấp vs thế chấp — cân bằng
const A11 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80";
// P2-6: SHB Finance — người dùng nông thôn
const A12 = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80";
// P3-1: VPBank NEO — app ngân hàng số
const A13 = "https://images.unsplash.com/photo-1616077168712-fc6c788db4af?w=400&q=80";
// P3-2: quản lý tài chính cá nhân — lập kế hoạch
const A14 = "https://images.unsplash.com/photo-1554224155-1696413565d3?w=400&q=80";
// P3-3: F88 Sawad cầm cố xe — xe máy
const A15 = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80";
// P3-4: ngân hàng số — công nghệ fintech
const A16 = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80";
// P3-5: lãi suất thực tế — tờ hợp đồng đọc kỹ
const A17 = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80";
// P3-6: UOB thẻ tín dụng — thẻ thanh toán
const A18 = "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&q=80";

const categories = ["Tất cả", "Vay tiêu dùng", "Ngân hàng & Thẻ", "Kiến thức tài chính", "Tin tức thị trường"];

const allArticles = [
  // ── PAGE 1 ──
  {
    image: A1,
    category: "Kiến thức tài chính",
    title: "Cách tính lãi suất vay tiêu dùng — Bạn đang trả bao nhiêu thực sự?",
    excerpt: "Nhiều người vay tiêu dùng không biết cách tính lãi thực tế. Bài viết này hướng dẫn bạn cách tính APR và so sánh sản phẩm.",
    date: "05/06/2026",
    readTime: "5 phút đọc",
  },
  {
    image: A2,
    category: "Vay tiêu dùng",
    title: "Top 5 sản phẩm vay tiêu dùng lãi suất thấp nhất 2026 tại Quảng Trị",
    excerpt: "Chúng tôi tổng hợp và so sánh 5 sản phẩm vay tiêu dùng có lãi suất cạnh tranh nhất hiện nay tại Quảng Trị.",
    date: "03/06/2026",
    readTime: "7 phút đọc",
  },
  {
    image: A3,
    category: "Ngân hàng & Thẻ",
    title: "Thẻ tín dụng nào hoàn tiền nhiều nhất 2026? So sánh chi tiết",
    excerpt: "So sánh tỷ lệ hoàn tiền của 10 thẻ tín dụng phổ biến nhất tại Việt Nam để giúp bạn chọn đúng.",
    date: "01/06/2026",
    readTime: "8 phút đọc",
  },
  {
    image: A4,
    category: "Tin tức thị trường",
    title: "Lãi suất ngân hàng tháng 6/2026: Xu hướng và dự báo",
    excerpt: "Ngân hàng Nhà nước giữ nguyên lãi suất điều hành. Điều này ảnh hưởng thế nào đến người vay tiêu dùng?",
    date: "28/05/2026",
    readTime: "4 phút đọc",
  },
  {
    image: A5,
    category: "Kiến thức tài chính",
    title: "Nợ xấu là gì? Cách kiểm tra và xử lý nợ xấu hiệu quả",
    excerpt: "Hướng dẫn cách kiểm tra lịch sử tín dụng, phân loại nợ và các bước cải thiện điểm tín dụng.",
    date: "25/05/2026",
    readTime: "6 phút đọc",
  },
  {
    image: A6,
    category: "Vay tiêu dùng",
    title: "Vay tiêu dùng không thế chấp: Điều kiện, hồ sơ và những điều cần biết",
    excerpt: "Tổng hợp đầy đủ điều kiện, hồ sơ cần thiết và lưu ý quan trọng khi vay tiêu dùng không cần tài sản đảm bảo.",
    date: "20/05/2026",
    readTime: "10 phút đọc",
  },

  // ── PAGE 2 ──
  {
    image: A7,
    category: "Kiến thức tài chính",
    title: "Điểm tín dụng CIC là gì? Cách tra cứu và cải thiện điểm tín dụng cá nhân",
    excerpt: "CIC là trung tâm thông tin tín dụng quốc gia. Điểm tín dụng của bạn ảnh hưởng trực tiếp đến khả năng được duyệt vay.",
    date: "18/05/2026",
    readTime: "6 phút đọc",
  },
  {
    image: A8,
    category: "Vay tiêu dùng",
    title: "Vay tiêu dùng FE Credit 2026: Điều kiện, hạn mức và quy trình đăng ký",
    excerpt: "Hướng dẫn chi tiết cách đăng ký vay tiêu dùng FE Credit online, từ điều kiện đến giải ngân nhanh trong ngày.",
    date: "15/05/2026",
    readTime: "8 phút đọc",
  },
  {
    image: A9,
    category: "Ngân hàng & Thẻ",
    title: "Mở tài khoản MB Bank online 2026 — Nhận ngay ưu đãi",
    excerpt: "MB Bank cho phép mở tài khoản 100% online qua app MBBank chỉ trong 5 phút. Cùng tìm hiểu quy trình và ưu đãi.",
    date: "12/05/2026",
    readTime: "5 phút đọc",
  },
  {
    image: A10,
    category: "Tin tức thị trường",
    title: "Thị trường tài chính tiêu dùng Quảng Trị: Những điểm nổi bật đáng chú ý",
    excerpt: "Nhìn lại bức tranh tài chính tiêu dùng tỉnh Quảng Trị trong nửa đầu 2026 và những xu hướng đáng theo dõi.",
    date: "10/05/2026",
    readTime: "5 phút đọc",
  },
  {
    image: A11,
    category: "Kiến thức tài chính",
    title: "So sánh vay tín chấp và vay thế chấp: Nên chọn loại nào?",
    excerpt: "Phân tích ưu nhược điểm của hai hình thức vay phổ biến nhất để giúp bạn đưa ra quyết định phù hợp với hoàn cảnh.",
    date: "08/05/2026",
    readTime: "7 phút đọc",
  },
  {
    image: A12,
    category: "Vay tiêu dùng",
    title: "SHB Finance — Giải pháp vay linh hoạt cho người thu nhập thấp",
    excerpt: "SHB Finance có chính sách xét duyệt linh hoạt, phù hợp với người có thu nhập không ổn định hoặc làm việc tự do.",
    date: "05/05/2026",
    readTime: "6 phút đọc",
  },

  // ── PAGE 3 ──
  {
    image: A13,
    category: "Ngân hàng & Thẻ",
    title: "VPBank NEO 2026: Tài khoản số thế hệ mới với nhiều ưu đãi",
    excerpt: "VPBank NEO là tài khoản số dành cho giới trẻ với nhiều tính năng hiện đại, lãi suất tiết kiệm cao và cashback hấp dẫn.",
    date: "02/05/2026",
    readTime: "5 phút đọc",
  },
  {
    image: A14,
    category: "Kiến thức tài chính",
    title: "Bí quyết quản lý tài chính cá nhân hiệu quả với thu nhập dưới 10 triệu",
    excerpt: "Với thu nhập hạn chế, việc lập kế hoạch chi tiêu thông minh sẽ giúp bạn tiết kiệm và đạt mục tiêu tài chính dễ hơn.",
    date: "29/04/2026",
    readTime: "8 phút đọc",
  },
  {
    image: A15,
    category: "Vay tiêu dùng",
    title: "F88 và Sawad — Hai giải pháp cầm cố xe nhanh tại Quảng Trị",
    excerpt: "So sánh chi tiết F88 và Sawad về lãi suất, thủ tục và thời gian giải ngân khi vay cầm cố xe máy tại Quảng Trị.",
    date: "25/04/2026",
    readTime: "9 phút đọc",
  },
  {
    image: A16,
    category: "Tin tức thị trường",
    title: "Ngân hàng số tại Việt Nam 2026: Cuộc đua công nghệ và tiện ích",
    excerpt: "TNEX, MB, VPBank NEO đang cạnh tranh quyết liệt trong phân khúc ngân hàng số. Người dùng được hưởng lợi gì?",
    date: "22/04/2026",
    readTime: "6 phút đọc",
  },
  {
    image: A17,
    category: "Kiến thức tài chính",
    title: "Lãi suất thực tế vs lãi suất danh nghĩa: Đừng để bị nhầm lẫn khi vay",
    excerpt: "Lãi suất 1%/tháng nghe có vẻ thấp, nhưng APR thực sự là bao nhiêu? Cách đọc hợp đồng vay để không bị thiệt.",
    date: "18/04/2026",
    readTime: "7 phút đọc",
  },
  {
    image: A18,
    category: "Ngân hàng & Thẻ",
    title: "UOB ONE Card: Thẻ tín dụng hoàn tiền cao nhất cho chi tiêu ăn uống",
    excerpt: "UOB ONE Card đang có chương trình hoàn tiền lên đến 10% tại các nhà hàng và siêu thị. Chi tiết điều kiện áp dụng.",
    date: "15/04/2026",
    readTime: "5 phút đọc",
  },
];

const ITEMS_PER_PAGE = 6;
const TOTAL_PAGES = 3;

const featuredArticles = allArticles.slice(0, 3);

interface NewsPageProps {
  onOpenConsult: () => void;
}

export function NewsPage({ onOpenConsult }: NewsPageProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [currentPage, setCurrentPage] = useState(1);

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
              <FadeIn className="flex flex-wrap gap-2 mb-6">
                {categories.map((cat) => (
                  <button key={cat} onClick={() => handleCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeCategory === cat ? "text-white" : "bg-white text-gray-500 border border-gray-200 hover:border-green-300"}`}
                    style={activeCategory === cat ? { background: "#16A34A" } : {}}>
                    {cat}
                  </button>
                ))}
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
                        <NewsCard {...article} />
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
