import { useState } from "react";
import { CreditCard, Wallet, Zap, Shield, Gift, Globe, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProductDetailModal, BANK_PRODUCTS, type BankProduct } from "../components/ProductDetailModal";
import { FadeUp, ScaleIn, StaggerContainer, StaggerItem, HeroEntrance, HoverCard } from "../components/animations";

const HERO_BG = "https://images.unsplash.com/photo-1589758438368-0ad531db3366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxiYW5rJTIwY3JlZGl0JTIwY2FyZCUyMGZpbmFuY2lhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzgwODE4MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080";

const benefits = [
  { icon: <Zap className="w-6 h-6" />, title: "Mở nhanh 100% online", desc: "Không cần ra chi nhánh, mở tài khoản và thẻ chỉ từ điện thoại." },
  { icon: <Shield className="w-6 h-6" />, title: "An toàn bảo mật", desc: "Công nghệ xác thực sinh trắc học, bảo vệ thông tin 24/7." },
  { icon: <Gift className="w-6 h-6" />, title: "Quà tặng hấp dẫn", desc: "Nhận ngay quà tặng, hoàn tiền hoặc điểm thưởng khi mở tài khoản." },
  { icon: <Globe className="w-6 h-6" />, title: "Dùng toàn cầu", desc: "Thanh toán tại hàng triệu điểm bán trên toàn thế giới." },
  { icon: <Wallet className="w-6 h-6" />, title: "Miễn phí duy trì", desc: "Nhiều sản phẩm miễn phí năm đầu hoặc hoàn toàn miễn phí." },
  { icon: <CreditCard className="w-6 h-6" />, title: "Hạn mức linh hoạt", desc: "Phù hợp với nhiều mức thu nhập và nhu cầu chi tiêu khác nhau." },
];

interface BankCardPageProps { onOpenConsult: () => void; }

export function BankCardPage({ onOpenConsult }: BankCardPageProps) {
  const [selected, setSelected] = useState<BankProduct | null>(null);

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <ImageWithFallback src={HERO_BG} alt="Thẻ ngân hàng" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(15,76,42,0.85)" }} />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-6 py-20 text-center">
          <HeroEntrance index={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium mb-5">
              <CreditCard className="w-3.5 h-3.5" /> {BANK_PRODUCTS.length}+ ngân hàng đối tác
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <h1 className="text-white mb-4 leading-tight" style={{ fontSize: "clamp(26px, 5vw, 44px)", fontWeight: 700 }}>
              Mở tài khoản & thẻ ngân hàng online
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-white/80 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
              So sánh và lựa chọn thẻ tín dụng, tài khoản ngân hàng phù hợp nhất. Mở online trong 15 phút, nhận quà ngay.
            </p>
          </HeroEntrance>
          <HeroEntrance index={3}>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={onOpenConsult} className="px-6 py-3 rounded-xl font-semibold text-white text-sm" style={{ background: "#16A34A" }}>
                Tư vấn miễn phí
              </button>
              <button onClick={() => document.getElementById("card-products")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 rounded-xl font-semibold border-2 border-white text-white text-sm hover:bg-white/10 transition-colors">
                Xem sản phẩm ↓
              </button>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Lợi ích khi mở thẻ qua chúng tôi</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <StaggerItem key={b.title}>
                <HoverCard className="bg-white rounded-2xl p-5 border border-gray-100 h-full">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-[#16A34A] bg-green-50">{b.icon}</div>
                  <h4 className="font-semibold text-[#1E293B] mb-1.5 text-sm">{b.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="card-products" className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <h2 className="font-bold text-[#1E293B] mb-2" style={{ fontSize: "clamp(22px, 4vw, 32px)" }}>Sản phẩm thẻ & tài khoản</h2>
            <p className="text-gray-500 text-sm">So sánh các sản phẩm từ ngân hàng uy tín</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BANK_PRODUCTS.map((p) => (
              <StaggerItem key={p.id}>
                <HoverCard className="bg-white rounded-2xl p-5 border border-gray-100 flex flex-col h-full" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.07)" }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 flex items-center">
                      <img src={p.logo} alt={p.company} className="max-h-9 max-w-[110px] object-contain" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{p.badge}</span>
                  </div>
                  <h3 className="font-semibold text-[#1E293B] text-base mb-1">{p.company}</h3>
                  <p className="text-xs text-gray-400 mb-4 leading-relaxed">{p.highlight}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
                    {p.features.map((tag) => (
                      <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-gray-50 text-gray-600 border border-gray-100">✓ {tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <a href={p.link} target="_blank" rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white text-center transition-all hover:opacity-90"
                      style={{ background: "#16A34A" }}>
                      Đăng ký ngay
                    </a>
                    <button onClick={() => setSelected(p)}
                      className="flex-1 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all hover:bg-green-50 flex items-center justify-center gap-1"
                      style={{ borderColor: "#16A34A", color: "#16A34A" }}>
                      Xem chi tiết <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="bg-gradient-to-br from-purple-600 to-purple-900 rounded-2xl p-6 text-white flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Chưa biết chọn thẻ nào?</h3>
                  <p className="text-purple-200 text-sm leading-relaxed mb-6">Mỗi thẻ có ưu đãi khác nhau. Để chuyên viên gợi ý thẻ phù hợp với thói quen chi tiêu của bạn.</p>
                </div>
                <button onClick={onOpenConsult} className="py-3 px-5 rounded-xl font-semibold text-[#1E293B] text-sm w-fit" style={{ background: "#F59E0B" }}>
                  Tư vấn chọn thẻ
                </button>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp className="text-center mb-8">
            <h2 className="font-bold text-[#1E293B]" style={{ fontSize: "clamp(20px, 3vw, 28px)" }}>Mở thẻ chỉ trong 4 bước</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Chọn sản phẩm", desc: "Lựa chọn thẻ phù hợp hoặc nhờ tư vấn" },
              { step: "02", title: "Điền thông tin", desc: "Form online đơn giản, không cần ra chi nhánh" },
              { step: "03", title: "Xét duyệt nhanh", desc: "Ngân hàng xét duyệt trong 15 phút – 3 ngày" },
              { step: "04", title: "Nhận thẻ", desc: "Thẻ giao tận nhà hoặc dùng ngay virtual card" },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-3 font-bold text-xl bg-green-50 text-[#16A34A]">{s.step}</div>
                  <h4 className="font-semibold text-[#1E293B] mb-1 text-sm">{s.title}</h4>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <ScaleIn>
            <h2 className="font-bold text-white mb-3 text-2xl">Mở thẻ ngay hôm nay</h2>
            <p className="text-white/80 text-sm mb-6">Nhận quà hấp dẫn, tư vấn miễn phí từ chuyên viên</p>
            <button onClick={onOpenConsult} className="px-8 py-4 rounded-xl font-semibold text-[#1E293B]" style={{ background: "#F59E0B" }}>
              Đăng ký tư vấn miễn phí
            </button>
          </ScaleIn>
        </div>
      </section>

      {/* Modal */}
      <ProductDetailModal product={selected} onClose={() => setSelected(null)} onConsult={onOpenConsult} />
    </div>
  );
}
