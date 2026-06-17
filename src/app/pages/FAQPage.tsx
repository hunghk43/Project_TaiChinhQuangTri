import { useState } from "react";
import { Search, Phone, MessageCircle, Mail, ChevronDown, ChevronRight } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { FadeUp, FadeIn, ScaleIn, StaggerContainer, StaggerItem, HeroEntrance, HoverCard } from "../components/animations";

const faqGroups = [
  {
    id: "all",
    label: "Tất cả",
    questions: [],
  },
  {
    id: "service",
    label: "Về dịch vụ",
    questions: [
      {
        q: "Tài Chính Quảng Trị là gì?",
        a: "Tài Chính Quảng Trị là kênh thông tin và kết nối tài chính miễn phí tại tỉnh Quảng Trị. Chúng tôi không phải tổ chức tín dụng và không trực tiếp cho vay. Chúng tôi kết nối khách hàng với các đối tác tài chính uy tín.",
      },
      {
        q: "Dịch vụ có mất phí không?",
        a: "Hoàn toàn miễn phí cho khách hàng. Chúng tôi được các đối tác hỗ trợ chi phí hoạt động qua hoa hồng khi kết nối thành công.",
      },
      {
        q: "Làm thế nào để liên hệ chuyên viên?",
        a: "Bạn có thể: (1) Điền form đăng ký trực tuyến — chuyên viên gọi lại trong 30 phút, (2) Gọi trực tiếp hotline 0848 050 626, (3) Nhắn tin Zalo số 0848 050 626.",
      },
      {
        q: "Thời gian hỗ trợ là khi nào?",
        a: "Thứ 2 – Thứ 7: 8:00 – 17:30. Chủ nhật: 8:00 – 12:00. Ngoài giờ vui lòng để lại thông tin, chuyên viên phản hồi ngay khi mở cửa.",
      },
    ],
  },
  {
    id: "loan",
    label: "Vay tiêu dùng",
    questions: [
      {
        q: "Điều kiện vay tiêu dùng không thế chấp là gì?",
        a: "Thông thường cần: Từ 18-60 tuổi, có CCCD còn hiệu lực, có thu nhập ổn định (lương/kinh doanh), không có nợ xấu nhóm 3-5. Điều kiện cụ thể tùy từng sản phẩm.",
      },
      {
        q: "Lãi suất vay tiêu dùng là bao nhiêu?",
        a: "Lãi suất dao động từ 1.2% – 4%/tháng (tức 14.4% – 48%/năm) tùy sản phẩm, hồ sơ và tổ chức tín dụng. Chuyên viên sẽ giúp bạn tìm sản phẩm lãi suất thấp nhất phù hợp.",
      },
      {
        q: "Có thể vay nếu đang có nợ không?",
        a: "Một số sản phẩm vẫn chấp thuận nếu nợ trong nhóm 1-2. Nếu có nợ xấu nhóm 3-5, có thể tham khảo vay cầm cố (F88) hoặc chờ làm sạch lịch sử tín dụng.",
      },
      {
        q: "Cần giấy tờ gì khi vay tiêu dùng?",
        a: "Thông thường: CCCD/CMND còn hiệu lực. Một số sản phẩm yêu cầu thêm bằng chứng thu nhập (sao kê lương 3 tháng, hợp đồng lao động). Chuyên viên sẽ hướng dẫn cụ thể.",
      },
      {
        q: "Thời gian từ đăng ký đến giải ngân là bao lâu?",
        a: "Từ 15 phút (sản phẩm online hoàn toàn như TNEX) đến 3-5 ngày làm việc tùy sản phẩm và thời gian xét duyệt của đối tác.",
      },
    ],
  },
  {
    id: "card",
    label: "Thẻ ngân hàng",
    questions: [
      {
        q: "Mở thẻ tín dụng cần điều kiện gì?",
        a: "Cần: Từ 18 tuổi trở lên, có thu nhập từ 3-5 triệu/tháng, có hồ sơ chứng minh thu nhập, không có nợ xấu. Một số thẻ secured (ký quỹ) không yêu cầu chứng minh thu nhập.",
      },
      {
        q: "Thẻ tín dụng và thẻ ghi nợ khác nhau thế nào?",
        a: "Thẻ tín dụng (credit card) cho phép chi tiêu trước, trả sau theo kỳ sao kê với hạn mức được cấp. Thẻ ghi nợ (debit card) dùng trực tiếp số tiền có trong tài khoản.",
      },
      {
        q: "Phí thường niên thẻ tín dụng là bao nhiêu?",
        a: "Dao động từ 0 (miễn phí vĩnh viễn như VIB Online Plus, TNEX) đến vài triệu/năm cho thẻ cao cấp. Nhiều thẻ miễn phí năm đầu tiên khi mở qua chúng tôi.",
      },
    ],
  },
  {
    id: "security",
    label: "Bảo mật",
    questions: [
      {
        q: "Thông tin của tôi có được bảo mật không?",
        a: "Có. Thông tin của bạn được mã hóa và chỉ dùng để liên hệ tư vấn và gửi đến đối tác bạn đồng ý đăng ký. Chúng tôi không bán hay chia sẻ dữ liệu cho bên thứ ba không liên quan.",
      },
      {
        q: "Làm thế nào để tránh lừa đảo tài chính?",
        a: "Luôn: Xác minh danh tính tổ chức qua trang web chính thức. Không chuyển tiền trước. Không cung cấp OTP. Đọc kỹ hợp đồng trước khi ký. Lưu giữ đầy đủ giấy tờ.",
      },
    ],
  },
];

const allQuestions = faqGroups
  .filter((g) => g.id !== "all")
  .flatMap((g) => g.questions);

interface FAQPageProps {
  onOpenConsult: () => void;
}

export function FAQPage({ onOpenConsult }: FAQPageProps) {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");
  const [openItem, setOpenItem] = useState("");

  const currentQuestions =
    activeGroup === "all"
      ? allQuestions.filter((q) => q.q.toLowerCase().includes(search.toLowerCase()))
      : faqGroups.find((g) => g.id === activeGroup)?.questions.filter((q) =>
          q.q.toLowerCase().includes(search.toLowerCase())
        ) ?? [];

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto text-center">
          <HeroEntrance index={0}>
            <div className="flex items-center justify-center gap-2 text-green-300 text-xs mb-4">
              <span>Trang chủ</span><ChevronRight className="w-3 h-3" /><span className="text-white">Hỗ trợ</span>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>Trung tâm hỗ trợ</h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-green-200 text-sm mb-6">Tìm câu trả lời nhanh cho mọi thắc mắc của bạn</p>
          </HeroEntrance>
          <HeroEntrance index={3}>
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Tìm câu hỏi..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-white text-[#1E293B] outline-none" />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Category — horizontal tabs on mobile, sticky sidebar on desktop */}
            <div className="w-full lg:w-56 flex-shrink-0">
              {/* Mobile: horizontal scroll tabs */}
              <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 -mx-4 px-4 flex-nowrap">
                {faqGroups.map((g) => (
                  <button key={g.id} onClick={() => setActiveGroup(g.id)}
                    className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${
                      activeGroup === g.id ? "text-white" : "bg-white text-gray-500 border border-gray-200"
                    }`}
                    style={activeGroup === g.id ? { background: "#16A34A" } : {}}>
                    {g.label}
                  </button>
                ))}
              </div>
              {/* Desktop: sticky sidebar */}
              <FadeIn className="hidden lg:block">
                <div className="bg-white rounded-2xl p-4 border border-gray-100 sticky top-24">
                  <h3 className="font-semibold text-[#1E293B] mb-3 text-sm">Danh mục</h3>
                  <ul className="space-y-1">
                    {faqGroups.map((g) => (
                      <li key={g.id}>
                        <button onClick={() => setActiveGroup(g.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeGroup === g.id ? "bg-green-50 text-[#16A34A] font-medium" : "text-gray-500 hover:bg-gray-50"}`}>
                          {g.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>

            {/* FAQ List */}
            <div className="flex-1">
              {currentQuestions.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p>Không tìm thấy câu hỏi phù hợp</p>
                </div>
              ) : (
                <FadeIn delay={0.1}>
                  <Accordion.Root type="single" collapsible value={openItem} onValueChange={setOpenItem}>
                    {currentQuestions.map((faq, i) => (
                      <Accordion.Item key={i} value={`q-${i}`} className="bg-white rounded-2xl mb-3 border border-gray-100 overflow-hidden">
                        <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left gap-4">
                          <span className="font-medium text-[#1E293B] text-sm">{faq.q}</span>
                          <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openItem === `q-${i}` ? "rotate-180 text-[#16A34A]" : ""}`} />
                        </Accordion.Trigger>
                        <Accordion.Content>
                          <div className="px-5 pb-5 border-t border-gray-50 pt-3">
                            <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                          </div>
                        </Accordion.Content>
                      </Accordion.Item>
                    ))}
                  </Accordion.Root>
                </FadeIn>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT QUICK */}
      <section className="py-14 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-8">
            <h2 className="font-bold text-[#1E293B]" style={{ fontSize: "clamp(20px, 3vw, 28px)" }}>Vẫn cần hỗ trợ thêm?</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Phone className="w-7 h-7" />, title: "Gọi điện", desc: "Phản hồi trong 2 phút", action: "0848 050 626", href: "tel:0848050626", color: "#16A34A", bg: "bg-green-50" },
              { icon: <MessageCircle className="w-7 h-7" />, title: "Chat Zalo", desc: "Phản hồi trong 15 phút", action: "Nhắn tin Zalo", href: "https://zalo.me/0848050626", color: "#0068FF", bg: "bg-blue-50" },
              { icon: <Mail className="w-7 h-7" />, title: "Gửi form", desc: "Phản hồi trong 30 phút", action: "Điền form tư vấn", href: "#", color: "#F59E0B", bg: "bg-amber-50" },
            ].map((c) => (
              <StaggerItem key={c.title}>
                <HoverCard className={`${c.bg} rounded-2xl p-6 text-center h-full`}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-white" style={{ color: c.color }}>{c.icon}</div>
                  <h3 className="font-semibold text-[#1E293B] mb-1">{c.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{c.desc}</p>
                  {c.href === "tel:0848050626" ? (
                    <span className="inline-block px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: c.color }}>{c.action}</span>
                  ) : (
                    <a href={c.href} onClick={c.href === "#" ? (e) => { e.preventDefault(); onOpenConsult(); } : undefined}
                      className="inline-block px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                      style={{ background: c.color }}>{c.action}</a>
                  )}
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
