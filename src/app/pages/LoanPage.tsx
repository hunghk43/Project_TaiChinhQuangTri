import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, Filter, ArrowRight, AlertTriangle, Zap } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { LOAN_PRODUCTS, type LoanProduct } from "../../data/products";
import { FadeUp, FadeIn, ScaleIn, StaggerContainer, StaggerItem, HeroEntrance } from "../components/animations";

const HERO_BG = "https://images.unsplash.com/photo-1613243555988-441166d4d6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5rJTIwY3JlZGl0JTIwY2FyZCUyMGZpbmFuY2lhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzgwODE4MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080";

const filters = ["Tất cả", "Công ty tài chính", "Ngân hàng", "Hỗ trợ nhanh", "Cầm cố"];
const categoryMap: Record<string, string[]> = {
  "Công ty tài chính": ["FE001", "SHB001", "LOTTE001"],
  "Ngân hàng": ["TNEX001", "VIB001"],
  "Hỗ trợ nhanh": ["SWAD001"],
  "Cầm cố": ["F88001"],
};

const loanFaqs = [
  { q: "Điều kiện để vay tiêu dùng không thế chấp là gì?", a: "Thông thường cần: Từ 18–60 tuổi, có CCCD, có thu nhập ổn định (lương hoặc tự kinh doanh), không có nợ xấu nhóm 3–5 tại thời điểm vay." },
  { q: "Lãi suất vay tiêu dùng là bao nhiêu?", a: "Lãi suất dao động từ 0.58% – 1.2%/tháng tùy sản phẩm và hồ sơ. Chuyên viên sẽ giúp bạn tìm sản phẩm có lãi suất phù hợp nhất." },
  { q: "Tôi có thể vay nếu đang có nợ không?", a: "Một số sản phẩm vẫn chấp thuận nếu nợ còn trong nhóm 1–2. Nếu nợ xấu nhóm 3–5, có thể tham khảo vay cầm cố tài sản như F88 hoặc Sawad." },
];

/* ─── Tag chip ─── */
function Tag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold"
      style={{ background: "#FEF9C3", color: "#92400E" }}>
      <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
      {label}
    </span>
  );
}

/* ─── Featured Card (2 cột, nền màu) ─── */
function FeaturedCard({ p, onDetail, bg, btnColor, badgeText, badgeColor }: {
  p: LoanProduct; onDetail: () => void;
  bg: string; btnColor: string; badgeText: string; badgeColor: string;
}) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.99]"
      style={{ background: bg, border: "1.5px solid rgba(0,0,0,0.07)" }}
    >
      {/* Row 1: logo + name + badge */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="w-[72px] h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center p-2 flex-shrink-0">
            <img src={p.logo} alt={p.company} className="max-h-8 max-w-full object-contain" />
          </div>
          <div>
            <p className="font-bold text-[#1E293B] text-base leading-tight">{p.company}</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-snug">
              {p.highlight.split("·")[0].trim()}<br />
              {p.highlight.split("·")[1]?.trim()}
            </p>
          </div>
        </div>
        <span className="flex-shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-full text-white"
          style={{ background: badgeColor }}>
          {badgeText}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-black/5" />

      {/* Row 2: stats inline */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs text-gray-500">
        <span>Hạn mức vay&nbsp;
          <strong className="text-[#1E293B] text-sm font-bold">{p.min} – {p.max} triệu</strong>
        </span>
        <span>Giải ngân&nbsp;
          <strong className="text-[#1E293B] text-sm font-bold">{p.disbursement}</strong>
        </span>
      </div>

      {/* Row 3: tags */}
      <div className="flex flex-wrap gap-2">
        {p.features.map((t) => <Tag key={t} label={t} />)}
      </div>

      {/* Row 4: buttons */}
      <div className="flex items-center gap-3 mt-1">
        <a href={p.link} target="_blank" rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white text-center transition-all hover:opacity-90 active:scale-95"
          style={{ background: btnColor }}>
          Đăng ký ngay →
        </a>
        <button onClick={onDetail}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors hover:underline"
          style={{ color: btnColor }}>
          Xem chi tiết
        </button>
      </div>
    </div>
  );
}

/* ─── Small Card (3 cột, nền trắng) ─── */
function SmallCard({ p, onDetail }: { p: LoanProduct; onDetail: () => void }) {
  return (
    <div
      className="bg-white rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.99]"
      style={{ border: "1.5px solid #E2E8F0" }}
    >
      {/* Logo + name */}
      <div className="flex items-start gap-3">
        <div className="w-[56px] h-10 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center p-1.5 flex-shrink-0">
          <img src={p.logo} alt={p.company} className="max-h-7 max-w-full object-contain" />
        </div>
        <div>
          <p className="font-bold text-[#1E293B] text-sm leading-tight">{p.company}</p>
          <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">
            {p.highlight.split("·")[0].trim()}<br />
            {p.highlight.split("·")[1]?.trim()}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Stats inline */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-gray-500">
        <span>Hạn mức vay&nbsp;<strong className="text-[#1E293B] font-bold">{p.min} – {p.max} triệu</strong></span>
        <span>Giải ngân&nbsp;<strong className="text-[#1E293B] font-bold">{p.disbursement}</strong></span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {p.features.slice(0, 2).map((t) => <Tag key={t} label={t} />)}
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3 mt-1">
        <a href={p.link} target="_blank" rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white text-center transition-all hover:opacity-90 active:scale-95"
          style={{ background: "#16A34A" }}>
          Đăng ký ngay →
        </a>
        <button onClick={onDetail}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors hover:underline"
          style={{ color: "#16A34A" }}>
          Xem chi tiết
        </button>
      </div>
    </div>
  );
}

/* ─── Page ─── */
interface LoanPageProps { onOpenConsult: () => void; }

export function LoanPage({ onOpenConsult }: LoanPageProps) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("Tất cả");
  const [openFaq, setOpenFaq] = useState("");

  const allFiltered = activeFilter === "Tất cả"
    ? LOAN_PRODUCTS
    : LOAN_PRODUCTS.filter((p) => categoryMap[activeFilter]?.includes(p.id));

  const featured = allFiltered.slice(0, 2);
  const rest = allFiltered.slice(2);

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <ImageWithFallback src={HERO_BG} alt="Vay tiêu dùng" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(15,76,42,0.82)" }} />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-6 py-20 text-center">
          <HeroEntrance index={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium mb-5">
              <Filter className="w-3.5 h-3.5" /> {LOAN_PRODUCTS.length}+ sản phẩm vay
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <h1 className="text-white mb-4 leading-tight" style={{ fontSize: "clamp(26px, 5vw, 44px)", fontWeight: 700 }}>
              Sản phẩm vay tiêu dùng tại Quảng Trị
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-white/80 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
              So sánh và lựa chọn sản phẩm vay phù hợp nhất. Chuyên viên tư vấn miễn phí, hỗ trợ hồ sơ từ A–Z.
            </p>
          </HeroEntrance>
          <HeroEntrance index={3}>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={onOpenConsult} className="px-6 py-3 rounded-xl font-semibold text-white text-sm" style={{ background: "#16A34A" }}>
                Đăng ký tư vấn miễn phí
              </button>
              <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 rounded-xl font-semibold border-2 border-white text-white text-sm hover:bg-white/10 transition-colors">
                Xem sản phẩm ↓
              </button>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-16 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Filter tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-4 sm:mx-0 px-4 sm:px-0 flex-nowrap sm:flex-wrap">
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${activeFilter === f ? "text-white shadow-sm" : "bg-white text-gray-500 border border-gray-200 hover:border-green-300"}`}
                style={activeFilter === f ? { background: "#16A34A" } : {}}>
                {f}
              </button>
            ))}
          </div>

          {/* Featured — 2 cột */}
          {featured.length > 0 && (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <StaggerItem>
                <FeaturedCard p={featured[0]} onDetail={() => navigate(`/vay-tieu-dung/${featured[0].slug}`)}
                  bg="#ECFDF5" btnColor="#16A34A" badgeText="PHÊ DUYỆT NHANH" badgeColor="#16A34A" />
              </StaggerItem>
              {featured[1] && (
                <StaggerItem>
                  <FeaturedCard p={featured[1]} onDetail={() => navigate(`/vay-tieu-dung/${featured[1].slug}`)}
                    bg="#FFFBEB" btnColor="#D97706" badgeText="NỔI BẬT" badgeColor="#F59E0B" />
                </StaggerItem>
              )}
            </StaggerContainer>
          )}

          {/* Rest — 3 cột */}
          {rest.length > 0 && (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((p) => (
                <StaggerItem key={p.id}>
                  <SmallCard p={p} onDetail={() => navigate(`/vay-tieu-dung/${p.slug}`)} />
                </StaggerItem>
              ))}
              <StaggerItem>
                <div className="bg-gradient-to-br from-[#0F4C2A] to-[#16A34A] rounded-2xl p-6 text-white flex flex-col justify-between h-full"
                  style={{ border: "1.5px solid rgba(255,255,255,0.1)" }}>
                  <div>
                    <p className="font-bold text-lg mb-2">Không biết chọn sản phẩm nào?</p>
                    <p className="text-green-100 text-sm leading-relaxed mb-6">
                      Để chuyên viên phân tích hồ sơ và gợi ý sản phẩm phù hợp nhất — miễn phí hoàn toàn.
                    </p>
                  </div>
                  <button onClick={onOpenConsult}
                    className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-[#0F4C2A] text-sm w-full transition-all hover:opacity-90 active:scale-95"
                    style={{ background: "#F59E0B" }}>
                    Nhận tư vấn ngay <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </StaggerItem>
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Quy trình vay đơn giản</h2>
            <p className="text-gray-500 text-sm">Chỉ 4 bước để nhận khoản vay phù hợp</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Đăng ký thông tin", desc: "Điền form online hoặc gọi hotline 0848 050 626" },
              { step: "02", title: "Nhận tư vấn", desc: "Chuyên viên liên hệ trong vòng 30 phút" },
              { step: "03", title: "Chuẩn bị hồ sơ", desc: "Được hỗ trợ chuẩn bị đầy đủ giấy tờ cần thiết" },
              { step: "04", title: "Nhận giải ngân", desc: "Tiền chuyển vào tài khoản sau khi hồ sơ được duyệt" },
            ].map((s, i) => (
              <StaggerItem key={s.step}>
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 font-bold text-xl bg-green-50 text-[#16A34A]">{s.step}</div>
                  {i < 3 && <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-[-50%] h-0.5 bg-green-100" />}
                  <h4 className="font-semibold text-[#1E293B] mb-1.5">{s.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SAFETY */}
      <section className="py-12 bg-[#FFF7ED]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
            </div>
            <h2 className="font-bold text-[#1E293B]" style={{ fontSize: "clamp(18px, 3vw, 24px)" }}>Lưu ý quan trọng khi vay tiêu dùng</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Đọc kỹ hợp đồng, đặc biệt phần lãi suất và phí phạt trả nợ trước hạn",
              "Chỉ vay số tiền thực sự cần thiết, đảm bảo khả năng chi trả hàng tháng",
              "Không chuyển tiền trước để 'giải phóng khoản vay' — đây là hành vi lừa đảo",
              "Giữ lại tất cả giấy tờ gốc, không giao tài sản thế chấp cho cá nhân không rõ danh tính",
            ].map((note) => (
              <StaggerItem key={note}>
                <div className="flex items-start gap-3 bg-white rounded-xl p-4 border border-amber-100">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#1E293B] leading-relaxed">{note}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-[800px] mx-auto px-6">
          <FadeUp className="text-center mb-8">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Câu hỏi thường gặp</h2>
            <p className="text-gray-500 text-sm">Giải đáp những thắc mắc phổ biến về vay tiêu dùng</p>
          </FadeUp>
          <FadeIn delay={0.1}>
            <Accordion.Root type="single" collapsible value={openFaq} onValueChange={setOpenFaq}>
              {loanFaqs.map((faq, i) => (
                <Accordion.Item key={i} value={`faq-${i}`} className="border-b border-gray-100">
                  <Accordion.Trigger className="w-full flex items-center justify-between py-4 text-left gap-4">
                    <span className="font-semibold text-[#1E293B] text-sm">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === `faq-${i}` ? "rotate-180 text-[#16A34A]" : ""}`} />
                  </Accordion.Trigger>
                  <Accordion.Content>
                    <p className="text-sm text-gray-500 leading-relaxed pb-4">{faq.a}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-14" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
          <ScaleIn>
            <h2 className="font-bold text-white mb-3" style={{ fontSize: "clamp(20px, 4vw, 28px)" }}>Bắt đầu hành trình tài chính của bạn</h2>
            <p className="text-white/80 text-sm mb-6">Tư vấn miễn phí — không ràng buộc — phản hồi trong 30 phút</p>
            <button onClick={onOpenConsult} className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-[#1E293B] transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#F59E0B" }}>
              Đăng ký tư vấn miễn phí
            </button>
          </ScaleIn>
        </div>
      </section>
    </div>
  );
}
