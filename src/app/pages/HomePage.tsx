import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Shield, Clock, Users, TrendingUp, Star, HeadphonesIcon,
  ChevronDown, ArrowRight, AlertTriangle, CheckCircle,
  CreditCard, Banknote, UserCheck
} from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { vib, lotte, mb, pvcombank, vpbank, uob, fe, shb, tnex, f88, mira, swad } from "@/assets/images";
import { LOAN_PRODUCTS, type LoanProduct } from "../../data/products";
import {
  FadeUp, FadeIn, SlideLeft, SlideRight, ScaleIn,
  StaggerContainer, StaggerItem, HeroEntrance, HoverCard, AnimatedStat,
} from "../components/animations";

const HERO_BG = "https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWaWV0bmFtZXNlJTIwZmFtaWx5JTIwaG9tZSUyMGludGVyaW9yJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3ODA4MTgyMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080";

const stats = [
  { value: "10+", label: "Tổ chức tín dụng" },
  { value: "2 Tỷ", label: "Hạn mức tối đa" },
  { value: "1 Giờ", label: "Giải ngân nhanh" },
  { value: "5.000+", label: "Khách hàng" },
  { value: "34", label: "Tỉnh thành" },
];

const services = [
  {
    icon: <Banknote className="w-8 h-8" />,
    title: "Vay tiêu dùng",
    desc: "Vay không thế chấp, hỗ trợ 100% online, giải ngân trong ngày. Hạn mức lên đến 200 triệu.",
    link: "/vay-tieu-dung",
    color: "#16A34A",
    bg: "bg-green-50",
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: "Thẻ & Tài khoản",
    desc: "Mở thẻ tín dụng, tài khoản ngân hàng online. Nhận ngay khi mở thành công.",
    link: "/the-ngan-hang",
    color: "#7C3AED",
    bg: "bg-purple-50",
  },
  {
    icon: <UserCheck className="w-8 h-8" />,
    title: "Tư vấn cá nhân",
    desc: "Chuyên viên phân tích nhu cầu, gợi ý sản phẩm phù hợp nhất với thu nhập và mục tiêu của bạn.",
    link: "/lien-he",
    color: "#F59E0B",
    bg: "bg-amber-50",
  },
];

const whyChoose = [
  { icon: <Shield className="w-6 h-6" />, title: "Bảo mật thông tin", desc: "Dữ liệu được mã hóa, không chia sẻ cho bên thứ ba không liên quan." },
  { icon: <Star className="w-6 h-6" />, title: "Miễn phí hoàn toàn", desc: "Không thu phí tư vấn. Chúng tôi được hưởng hoa hồng từ đối tác." },
  { icon: <Clock className="w-6 h-6" />, title: "Phản hồi trong 30 phút", desc: "Chuyên viên liên hệ ngay sau khi nhận thông tin đăng ký." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "So sánh khách quan", desc: "Hiển thị đầy đủ thông tin, giúp bạn lựa chọn sản phẩm tốt nhất." },
  { icon: <Users className="w-6 h-6" />, title: "Hỗ trợ địa phương", desc: "Am hiểu thị trường Quảng Trị, hỗ trợ tận nơi khi cần thiết." },
  { icon: <HeadphonesIcon className="w-6 h-6" />, title: "Đồng hành đến cuối", desc: "Theo dõi quá trình xét duyệt và giải ngân đến khi hoàn tất." },
];

const featuredProducts = [
  {
    id: "FE001", logoImg: fe, name: "FE Credit",
    desc: "Vay nhanh chóng · Thủ tục đơn giản · Giải ngân trong 24h",
    badge: "Phê duyệt nhanh", badgeColor: "green" as const, featured: false,
    limit: "10 - 100", limitUnit: "triệu", disburse: "24h", term: "6 - 36", termUnit: "tháng",
    tags: ["Duyệt tự động", "Không thế chấp"],
  },
  {
    id: "SHB001", logoImg: shb, name: "SHB Finance",
    desc: "Hỗ trợ linh hoạt · Giải ngân nhanh 12-24h",
    badge: "Nổi bật", badgeColor: "orange" as const, featured: true,
    limit: "10 - 100", limitUnit: "triệu", disburse: "12 - 24h", term: "6 - 48", termUnit: "tháng",
    tags: ["Hỗ trợ 24/7", "Không thế chấp"],
  },
  {
    id: "TNEX001", logoImg: tnex, name: "TNEX",
    desc: "100% online · Không gặp mặt · Duyệt 30 phút",
    badge: "100% online", badgeColor: "blue" as const, featured: false,
    limit: "5 - 70", limitUnit: "triệu", disburse: "2 giờ", term: "3 - 24", termUnit: "tháng",
    tags: ["Vay online 100%", "Không cần gặp mặt"],
  },
];

const steps = [
  { step: "01", title: "Điền thông tin", desc: "Cung cấp họ tên, SĐT và nhu cầu tài chính của bạn." },
  { step: "02", title: "Nhận tư vấn", desc: "Chuyên viên gọi điện phân tích và gợi ý sản phẩm phù hợp." },
  { step: "03", title: "Nộp hồ sơ", desc: "Hỗ trợ chuẩn bị giấy tờ và nộp hồ sơ đến đối tác." },
  { step: "04", title: "Nhận tiền", desc: "Giải ngân vào tài khoản sau khi hồ sơ được duyệt." },
];

const safetyNotes = [
  "Chỉ đăng ký qua kênh chính thức của tổ chức tín dụng",
  "Không chuyển tiền trước khi ký hợp đồng chính thức",
  "Đọc kỹ lãi suất, phí và điều khoản trước khi ký",
  "Không cung cấp OTP ngân hàng cho bất kỳ ai",
  "Cảnh giác với lời mời vay lãi suất 0% bất thường",
  "Lưu giữ đầy đủ hợp đồng và chứng từ vay vốn",
];

const faqs = [
  { q: "Tài Chính Quảng Trị có phải công ty tài chính không?", a: "Không. Chúng tôi là kênh thông tin và kết nối miễn phí, giúp bạn tiếp cận sản phẩm tài chính từ các tổ chức tín dụng uy tín. Chúng tôi không cho vay và không thu phí tư vấn." },
  { q: "Tôi có cần phải trả phí tư vấn không?", a: "Hoàn toàn miễn phí. Chúng tôi được các đối tác hỗ trợ chi phí hoạt động thông qua hoa hồng khi khách hàng đăng ký thành công." },
  { q: "Thông tin của tôi có được bảo mật không?", a: "Có. Thông tin của bạn chỉ được sử dụng để liên hệ tư vấn và gửi đến đối tác bạn đồng ý đăng ký. Chúng tôi không bán dữ liệu cho bên thứ ba." },
  { q: "Quy trình đăng ký mất bao lâu?", a: "Từ lúc đăng ký đến khi có kết quả xét duyệt thường mất 1-3 ngày làm việc, tùy sản phẩm. Một số sản phẩm online có thể duyệt trong 15-60 phút." },
  { q: "Tôi cần những giấy tờ gì để vay tiêu dùng?", a: "Thông thường chỉ cần CCCD/CMND còn hiệu lực. Một số sản phẩm yêu cầu thêm bằng chứng thu nhập (sao kê lương, hợp đồng lao động). Chuyên viên sẽ hướng dẫn chi tiết." },
];

const partners = [
  { name: "VIB", logo: vib }, { name: "Lotte Finance", logo: lotte },
  { name: "MB", logo: mb }, { name: "PVcomBank", logo: pvcombank },
  { name: "VPBank", logo: vpbank }, { name: "UOB", logo: uob },
  { name: "FE Credit", logo: fe }, { name: "SHB Finance", logo: shb },
  { name: "TNEX", logo: tnex }, { name: "F88", logo: f88 },
  { name: "Mirae Asset", logo: mira }, { name: "Sawad", logo: swad },
];

interface HomePageProps { onOpenConsult: () => void; }

// ── Partner marquee ──────────────────────────────────────────────────────────
function PartnerSlider() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <FadeUp>
        <p className="text-center text-base font-bold uppercase tracking-widest mb-8" style={{ color: "#16A34A", letterSpacing: "0.15em" }}>
          Đối tác tài chính
        </p>
      </FadeUp>
      <div className="overflow-hidden">
        <div className="flex gap-6 partner-marquee">
          {[...partners, ...partners].map((p, i) => (
            <div key={i} className="flex-shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-center hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default" style={{ width: 120, height: 64 }}>
              <img src={p.logo} alt={p.name} className="max-h-9 max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function HomePage({ onOpenConsult }: HomePageProps) {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<string>("");

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>

      {/* ── HERO — entrance animation ── */}

      {/* ── HERO — modern minimalist fintech design ── */}
      <section className="relative min-h-[85vh] sm:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={HERO_BG} alt="Hero background" className="w-full h-full object-cover scale-105" style={{ filter: "blur(2px)" }} />
          <div className="absolute inset-0" style={{ background: "rgba(10,42,22,0.78)" }} />
        </div>
        <div className="relative w-full max-w-[1000px] mx-auto px-5 sm:px-6 text-center flex flex-col gap-4 sm:gap-5 py-20 items-center">

          {/* Badge */}
          <HeroEntrance index={0}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/50 bg-green-900/40 backdrop-blur text-xs font-medium text-white/90 mb-2">
              <Shield className="w-3.5 h-3.5 text-green-400" /> Tư vấn miễn phí · Bảo mật thông tin
            </div>
          </HeroEntrance>

          {/* Title */}
          <HeroEntrance index={1}>
            <h1 className="text-white leading-tight" style={{ fontSize: "clamp(32px, 6vw, 56px)", fontWeight: 800, lineHeight: 1.15 }}>
              Tư vấn giải pháp tài chính<br />phù hợp tại{" "}
              <span style={{ color: "#4ADE80" }}>Quảng Trị</span>
            </h1>
          </HeroEntrance>

          {/* Subtitle */}
          <HeroEntrance index={2}>
            <p className="text-white/75 text-sm sm:text-base max-w-lg leading-relaxed mx-auto">
              So sánh vay tiêu dùng, mở tài khoản ngân hàng – miễn phí tư vấn, không phát sinh chi phí ẩn.
            </p>
          </HeroEntrance>

          {/* Buttons */}
          <HeroEntrance index={3}>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              <button onClick={onOpenConsult} className="px-7 py-3.5 rounded-xl font-semibold text-white text-sm transition-all hover:brightness-110 active:scale-95 shadow-lg" style={{ background: "#16A34A" }}>
                Đăng ký tư vấn miễn phí
              </button>
              <Link to="/vay-tieu-dung" className="px-7 py-3.5 rounded-xl font-semibold border-2 border-white/70 text-white text-sm transition-all hover:bg-white/10 active:scale-95">
                Xem sản phẩm →
              </Link>
            </div>
          </HeroEntrance>

          {/* Trust Features */}
          <HeroEntrance index={4}>
            <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-10 text-white mt-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full border border-green-400/50 flex items-center justify-center bg-green-900/40 flex-shrink-0">
                  <Shield className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Miễn phí tư vấn</p>
                  <p className="text-xs text-white/60">100% không thu phí</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full border border-green-400/50 flex items-center justify-center bg-green-900/40 flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Bảo mật tuyệt đối</p>
                  <p className="text-xs text-white/60">Thông tin được bảo vệ</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full border border-green-400/50 flex items-center justify-center bg-green-900/40 flex-shrink-0">
                  <Clock className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Hỗ trợ nhanh chóng</p>
                  <p className="text-xs text-white/60">Tư vấn trong 15 phút</p>
                </div>
              </div>
            </div>
          </HeroEntrance>

          {/* Financial Partners */}
          <HeroEntrance index={5}>
            <div className="mt-6 text-center w-full">
              <div className="flex items-center justify-center gap-3 mb-5">
                <div className="flex-1 h-px bg-white/20 max-w-[80px]" />
                <p className="text-white text-sm font-semibold uppercase tracking-[0.2em]">
                  <span className="text-green-400">✦</span> Đối tác tài chính uy tín <span className="text-green-400">✦</span>
                </p>
                <div className="flex-1 h-px bg-white/20 max-w-[80px]" />
              </div>
              {/* Scrollable on mobile, centered on desktop */}
              <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
                <div className="flex items-center justify-start sm:justify-center divide-x divide-white/20 min-w-max sm:min-w-0 mx-auto">
                  {[
                    { src: mb, alt: "MB Financial" },
                    { src: fe, alt: "FE Credit" },
                    { src: tnex, alt: "TNEX" },
                    { src: shb, alt: "SHB Finance" },
                    { src: vib, alt: "VIB Finance" },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="flex items-center justify-center px-4 sm:px-5 first:pl-0 last:pr-0 opacity-80 hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
                      style={{ height: 56 }}
                    >
                      <img src={logo.src} alt={logo.alt} className="max-h-9 sm:max-h-10 max-w-[90px] sm:max-w-[110px] object-contain" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </HeroEntrance>

        </div>
      </section>



      {/* ── STATS BAR — stagger counter ── */}
      <section style={{ background: "#0F4C2A" }} className="py-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-0 divide-x divide-green-700">
            {stats.map((stat, i) => (
              <AnimatedStat key={stat.value} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES — slide from sides ── */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Bạn đang cần hỗ trợ gì?</h2>
            <p className="text-gray-500 text-sm">Chúng tôi có đầy đủ giải pháp tài chính phù hợp với bạn</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc) => (
              <StaggerItem key={svc.title}>
                <HoverCard className={`${svc.bg} rounded-2xl p-6 border border-transparent hover:border-current group h-full`}>
                  <div className="mb-4" style={{ color: svc.color }}>{svc.icon}</div>
                  <h3 className="font-semibold text-[#1E293B] text-lg mb-2">{svc.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{svc.desc}</p>
                  <Link to={svc.link} className="inline-flex items-center gap-1 text-sm font-semibold transition-colors" style={{ color: svc.color }}>
                    Xem sản phẩm <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── WHY CHOOSE — stagger cards ── */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>
              Vì sao nên tham khảo tại Tài Chính Quảng Trị?
            </h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <StaggerItem key={item.title}>
                <HoverCard className="p-5 rounded-2xl border border-gray-100 h-full bg-white">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-[#16A34A] bg-green-50">
                    {item.icon}
                  </div>
                  <h4 className="font-semibold text-[#1E293B] mb-1.5">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS — scale in cards ── */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold mb-4" style={{ borderColor: "#16A34A", color: "#16A34A" }}>
              <Star className="w-3.5 h-3.5" /> SẢN PHẨM NỔI BẬT
            </div>
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(26px, 4vw, 40px)" }}>Sản Phẩm Nổi Bật</h2>
            <p className="text-gray-500 text-sm">Được nhiều khách hàng tin chọn</p>
            <div className="w-10 h-1 rounded-full mx-auto mt-3" style={{ background: "#16A34A" }} />
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredProducts.map((p) => {
              const badgeStyle =
                p.badgeColor === "orange" ? { bg: "bg-orange-500", text: "text-white" } :
                  p.badgeColor === "blue" ? { bg: "bg-blue-500", text: "text-white" } :
                    { bg: "bg-green-500", text: "text-white" };
              const accentColor =
                p.badgeColor === "orange" ? "#F59E0B" :
                  p.badgeColor === "blue" ? "#3B82F6" : "#16A34A";

              return (
                <StaggerItem key={p.name}>
                  <HoverCard className="relative bg-white rounded-2xl flex flex-col overflow-hidden shadow-md h-full">
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="h-10 flex items-center">
                          <img src={p.logoImg} alt={p.name} className="max-h-9 max-w-[100px] object-contain" />
                        </div>
                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${badgeStyle.bg} ${badgeStyle.text}`}>{p.badge}</span>
                      </div>
                      <h3 className="font-bold text-[#1E293B] text-lg mb-1">{p.name}</h3>
                      <p className="text-xs text-gray-400 mb-4 leading-relaxed">{p.desc}</p>
                      <div className="grid grid-cols-3 gap-3 mb-4 p-3 rounded-xl" style={{ background: "#F8FAFC" }}>
                        {[
                          { label: "HẠN MỨC VAY", value: p.limit, unit: p.limitUnit },
                          { label: "GIẢI NGÂN", value: p.disburse, unit: "" },
                          { label: "THỜI GIAN VAY", value: p.term, unit: p.termUnit },
                        ].map((s) => (
                          <div key={s.label} className="text-center">
                            <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{s.label}</div>
                            <div className="font-bold text-base leading-none" style={{ color: accentColor }}>{s.value}</div>
                            {s.unit && <div className="text-[10px] text-gray-400 mt-0.5">{s.unit}</div>}
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-5 flex-1">
                        {p.tags.map((tag) => (
                          <span key={tag} className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                            <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: accentColor }} />{tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-auto">
                        <button onClick={onOpenConsult} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95" style={{ background: accentColor }}>
                          Đăng ký ngay →
                        </button>
                        <button onClick={() => { const product = LOAN_PRODUCTS.find((lp) => lp.id === p.id); if (product) navigate(`/vay-tieu-dung/${product.slug}`); }}
                          className="flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-gray-50 active:scale-95"
                          style={{ borderColor: accentColor, color: accentColor }}>
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <FadeUp delay={0.2} className="text-center mt-8">
            <Link to="/vay-tieu-dung" className="inline-flex items-center gap-1 text-sm font-semibold text-[#16A34A] hover:underline">
              Xem tất cả sản phẩm <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── STEPS — slide left then right alternate ── */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Quy trình tư vấn đơn giản</h2>
            <p className="text-gray-500 text-sm">Chỉ 4 bước để nhận được giải pháp tài chính phù hợp</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <StaggerItem key={step.step}>
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 font-bold text-xl bg-green-50 text-[#16A34A]">{step.step}</div>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-[-50%] h-0.5 bg-green-100" />
                  )}
                  <h4 className="font-semibold text-[#1E293B] mb-1.5">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── SAFETY — fade up grid ── */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-full text-sm font-medium mb-3">
              <AlertTriangle className="w-4 h-4" /> Lưu ý quan trọng
            </div>
            <h2 className="font-bold text-[#1E293B]" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Lưu ý an toàn trước khi đăng ký</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {safetyNotes.map((note) => (
              <StaggerItem key={note}>
                <div className="flex items-start gap-3 bg-white rounded-xl p-4 border border-amber-100 h-full">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500" />
                  <span className="text-sm text-[#1E293B] leading-relaxed">{note}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── FAQ — slide left ── */}
      <section className="py-16 bg-white">
        <div className="max-w-[800px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Câu hỏi thường gặp</h2>
          </FadeUp>
          <FadeIn delay={0.1}>
            <Accordion.Root type="single" collapsible value={openFaq} onValueChange={setOpenFaq}>
              {faqs.map((faq, i) => (
                <Accordion.Item key={i} value={`faq-${i}`} className="border-b border-gray-100 last:border-0">
                  <Accordion.Trigger className="w-full flex items-center justify-between py-4 text-left gap-4 group">
                    <span className="font-medium text-[#1E293B] text-sm pr-2">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === `faq-${i}` ? "rotate-180 text-[#16A34A]" : ""}`} />
                  </Accordion.Trigger>
                  <Accordion.Content className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-up data-[state=open]:slide-down">
                    <p className="text-sm text-gray-500 leading-relaxed pb-4">{faq.a}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA — scale in ── */}
      <section className="py-12 sm:py-16" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <ScaleIn>
            <h2 className="font-bold text-white mb-3" style={{ fontSize: "clamp(20px, 4vw, 36px)" }}>
              Sẵn sàng tìm giải pháp tài chính cho bạn?
            </h2>
            <p className="text-white/80 text-sm mb-6 sm:mb-8 leading-relaxed">
              Đăng ký ngay hôm nay — miễn phí tư vấn, không ràng buộc. Chuyên viên sẽ liên hệ trong 30 phút.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button onClick={onOpenConsult} className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-[#1E293B] transition-all hover:opacity-90 active:scale-95" style={{ background: "#F59E0B" }}>
                Đăng ký tư vấn miễn phí
              </button>
              <a href="tel:0848050626" className="flex items-center gap-2 text-white font-semibold text-base hover:text-[#F59E0B] transition-colors">
                📞 0848 050 626
              </a>
            </div>
          </ScaleIn>
        </div>
      </section>

      <PartnerSlider />
    </div>
  );
}
