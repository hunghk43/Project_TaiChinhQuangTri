import { Link } from "react-router";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { FadeUp, FadeIn, HeroEntrance } from "../components/animations";

export function NotFoundPage() {
  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto text-center">
          <HeroEntrance index={0}>
            <div className="flex items-center justify-center gap-2 text-green-300 text-xs mb-4">
              <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <AlertTriangle className="w-12 h-12 mx-auto text-red-400" />
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(30px, 6vw, 48px)", fontWeight: 700 }}>
              404 - Không tìm thấy trang
            </h1>
            <p className="text-green-200 text-sm max-w-2xl mx-auto">
              Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển. Vui lòng quay lại trang chủ hoặc khám phá các dịch vụ của chúng tôi.
            </p>
          </HeroEntrance>
        </div>
      </section>

      {/* ACTIONS */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeIn delay={0.2} className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
            <Link
              to="/"
              className="flex items-center justify-center py-3 px-5 rounded-xl bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors"
            >
              Quay về trang chủ
            </Link>
            <Link
              to="/vay-tieu-dung"
              className="flex items-center justify-center py-3 px-5 rounded-xl bg-[#0F4C2A] text-white hover:bg-[#0C3A21] transition-colors"
            >
              Xem sản phẩm vay
            </Link>
            <Link
              to="/lien-he"
              className="flex items-center justify-center py-3 px-5 rounded-xl bg-[#EA580C] text-white hover:bg-[#C2440A] transition-colors"
            >
              Liên hệ tư vấn
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
