import { X, CheckCircle, ExternalLink, Zap, Shield, Globe, Headphones } from "lucide-react";
import { fe, shb, tnex, vib, f88, swad, lotte, mb, vpbank, uob } from "@/assets/images";

// ─── DATA ────────────────────────────────────────────────────────────────────

export const LOAN_PRODUCTS = [
  {
    id: "FE001", type: "loan" as const,
    company: "FE Credit", logo: fe,
    highlight: "Vay nhanh chóng · Thủ tục đơn giản · Giải ngân trong 24h",
    badge: "Phê duyệt nhanh", badgeColor: "#16A34A",
    min: 10, max: 100, duration: "6 - 36", disbursement: "24h", interest: "1.16%",
    features: ["Duyệt tự động", "Không thế chấp", "Online 100%", "Hỗ trợ 24/7"],
    pros: ["Thủ tục đơn giản, chỉ cần CCCD", "Không cần chứng minh thu nhập", "Giải ngân nhanh 1h", "Hỗ trợ khách hàng 24/7", "Duyệt tự động qua app"],
    details: { "Hạn mức vay": "10 - 100 triệu đồng", "Thời gian vay": "6 - 36 tháng", "Lãi suất": "Từ 1.16% / tháng", "Độ tuổi": "Công dân Việt Nam từ 20 - 60 tuổi" },
    conditions: ["Công dân Việt Nam", "Từ 20 - 60 tuổi", "Có CCCD còn hiệu lực", "Có tài khoản ngân hàng chính chủ"],
    link: "https://fin.mfast.vn/?pageID=6719013&platform=mfast",
  },
  {
    id: "SHB001", type: "loan" as const,
    company: "SHB Finance", logo: shb,
    highlight: "Hồ sơ linh hoạt · Hỗ trợ 24/7 · Giải ngân nhanh 12-24h",
    badge: "Hỗ trợ 24/7", badgeColor: "#F59E0B",
    min: 10, max: 100, duration: "6 - 48", disbursement: "12-24h", interest: "0.9%",
    features: ["Hỗ trợ 24/7", "Không thế chấp", "Hồ sơ linh hoạt"],
    pros: ["Hồ sơ linh hoạt, dễ duyệt", "Hỗ trợ tư vấn 24/7", "Giải ngân trong 12-24h", "Không cần thế chấp tài sản"],
    details: { "Hạn mức vay": "10 - 100 triệu đồng", "Thời gian vay": "6 - 48 tháng", "Lãi suất": "Từ 0.9% / tháng", "Độ tuổi": "Từ 18 - 65 tuổi" },
    conditions: ["Công dân Việt Nam", "Từ 18 - 65 tuổi", "Có CCCD/CMND còn hiệu lực", "Có nguồn thu nhập"],
    link: "https://appay.cloudcms.vn/finance/shb_leadgen_direct/onboarding?code=6719013",
  },
  {
    id: "TNEX001", type: "loan" as const,
    company: "TNEX", logo: tnex,
    highlight: "100% online · Không gặp mặt · Duyệt 30 phút",
    badge: "100% Online", badgeColor: "#3B82F6",
    min: 5, max: 70, duration: "3 - 24", disbursement: "2 giờ", interest: "1.05%",
    features: ["Vay online 100%", "Không cần gặp mặt", "Ngân hàng số"],
    pros: ["100% online, không cần ra chi nhánh", "Duyệt hồ sơ trong 30 phút", "Giải ngân trong 2 giờ", "Không cần gặp mặt cán bộ"],
    details: { "Hạn mức vay": "5 - 70 triệu đồng", "Thời gian vay": "3 - 24 tháng", "Lãi suất": "Từ 1.05% / tháng", "Hình thức": "100% online" },
    conditions: ["Công dân Việt Nam", "Từ 18 tuổi trở lên", "Có CCCD còn hiệu lực", "Có điện thoại smartphone"],
    link: "https://sc.mfast.vn/tnex_lending?code=6719013",
  },
  {
    id: "VIB001", type: "loan" as const,
    company: "VIB Finance", logo: vib,
    highlight: "Vay nhanh dễ dàng · Thủ tục đơn giản · Lãi ưu đãi",
    badge: "Lãi ưu đãi", badgeColor: "#16A34A",
    min: 30, max: 300, duration: "12 - 36", disbursement: "24h", interest: "0.58%",
    features: ["Lãi ưu đãi", "Hồ sơ linh hoạt", "Ngân hàng uy tín"],
    pros: ["Lãi suất cạnh tranh từ 0.58%/tháng", "Hạn mức lên đến 300 triệu", "Ngân hàng uy tín quốc tế", "Thủ tục đơn giản"],
    details: { "Hạn mức vay": "30 - 300 triệu đồng", "Thời gian vay": "12 - 36 tháng", "Lãi suất": "Từ 0.58% / tháng", "Độ tuổi": "Từ 22 - 60 tuổi" },
    conditions: ["Công dân Việt Nam", "Từ 22 - 60 tuổi", "Có HĐLĐ hoặc chứng minh thu nhập", "Có CCCD còn hiệu lực"],
    link: "https://sc.mfast.vn/vib_quick_cash?code=6719013",
  },
  {
    id: "F88001", type: "loan" as const,
    company: "F88", logo: f88,
    highlight: "Vay cầm cố xe · Giải ngân nhanh · Lãi thấp",
    badge: "Cầm cố xe", badgeColor: "#7C3AED",
    min: 5, max: 100, duration: "3 - 18", disbursement: "2-4 giờ", interest: "1.1%",
    features: ["Cầm cố xe/tài sản", "Lãi thấp nhất", "Giải ngân nhanh"],
    pros: ["Hạn mức cao theo giá trị tài sản", "Giải ngân 2-4 giờ", "Lãi suất thấp khi có tài sản đảm bảo", "Hỗ trợ nợ xấu"],
    details: { "Hạn mức vay": "5 - 100 triệu đồng", "Thời gian vay": "3 - 18 tháng", "Lãi suất": "Từ 1.1% / tháng", "Hình thức": "Cầm cố xe máy/ô tô" },
    conditions: ["Có xe máy hoặc ô tô chính chủ", "Từ 18 tuổi trở lên", "Có CCCD còn hiệu lực", "Xe còn trong thời hạn đăng kiểm"],
    link: "https://sc.mfast.vn/f88_lending?code=6719013",
  },
  {
    id: "SWAD001", type: "loan" as const,
    company: "Sawad", logo: swad,
    highlight: "Vay theo đăng ký xe · Duyệt linh hoạt · Hỗ trợ nợ xấu",
    badge: "Nợ xấu OK", badgeColor: "#F59E0B",
    min: 3, max: 100, duration: "3 - 36", disbursement: "Trong ngày", interest: "1.2%",
    features: ["Nợ xấu OK", "Duyệt linh hoạt", "Thủ tục đơn giản"],
    pros: ["Chấp nhận hồ sơ nợ xấu", "Duyệt linh hoạt, nhanh chóng", "Thủ tục đơn giản", "Hỗ trợ tận nơi"],
    details: { "Hạn mức vay": "3 - 100 triệu đồng", "Thời gian vay": "3 - 36 tháng", "Lãi suất": "Từ 1.2% / tháng", "Hình thức": "Đăng ký xe máy" },
    conditions: ["Có xe máy đăng ký chính chủ", "Từ 18 tuổi trở lên", "Có CCCD còn hiệu lực"],
    link: "https://sc.mfast.vn/sawad?sale_code=6719013",
  },
  {
    id: "LOTTE001", type: "loan" as const,
    company: "Lotte Finance", logo: lotte,
    highlight: "Hỗ trợ tài chính linh hoạt · Không thẩm định · Dành cho mọi đối tượng",
    badge: "Không thẩm định", badgeColor: "#DC2626",
    min: 10, max: 200, duration: "6 - 36", disbursement: "Trong ngày", interest: "1.15%",
    features: ["Dành cho mọi đối tượng", "Không thẩm định", "Hạn mức cao"],
    pros: ["Không cần thẩm định tài sản", "Dành cho mọi đối tượng", "Hạn mức lên đến 200 triệu", "Giải ngân trong ngày"],
    details: { "Hạn mức vay": "10 - 200 triệu đồng", "Thời gian vay": "6 - 36 tháng", "Lãi suất": "Từ 1.15% / tháng", "Độ tuổi": "Từ 18 - 60 tuổi" },
    conditions: ["Công dân Việt Nam", "Từ 18 - 60 tuổi", "Có CCCD còn hiệu lực", "Có tài khoản ngân hàng"],
    link: "https://vay.lottefinance.vn/",
  },
];

export const BANK_PRODUCTS = [
  {
    id: "MB001", type: "bank" as const,
    company: "MB Bank", logo: mb,
    highlight: "Ngân hàng số hiện đại · Giao dịch tiện lợi · Mở online 100%",
    badge: "🔥 Phổ biến nhất", badgeColor: "#DC2626",
    features: ["Mở online 100%", "Không phí thường niên", "Ưu đãi hấp dẫn", "Hỗ trợ 24/7"],
    pros: ["Mở tài khoản 100% online chỉ 5 phút", "Miễn phí chuyển khoản 24/7", "Ứng dụng MBBank hiện đại", "Hỗ trợ khách hàng 24/7"],
    details: { "Phí mở thẻ": "Miễn phí", "Phí thường niên": "Theo chính sách MB Bank", "Hạn mức": "Theo sản phẩm", "Thời gian xử lý": "5 - 15 phút" },
    conditions: ["Công dân Việt Nam từ 18 tuổi", "Có CCCD/CMND còn hiệu lực", "Có số điện thoại chính chủ", "Không yêu cầu thu nhập tối thiểu"],
    link: "https://sc.mfast.vn/mbbank_nhn?code=6719013",
  },
  {
    id: "VP001", type: "bank" as const,
    company: "VPBank", logo: vpbank,
    highlight: "Mở tài khoản dễ dàng · Giao dịch tức thì · Ưu đãi hấp dẫn",
    badge: "⏱️ Mở nhanh 5 phút", badgeColor: "#16A34A",
    features: ["Mở nhanh 5 phút", "Hoàn tiền cashback", "Lãi suất cao", "App hiện đại"],
    pros: ["Mở tài khoản chỉ 5 phút online", "Lãi suất tiết kiệm cạnh tranh", "Hoàn tiền khi chi tiêu", "Ứng dụng VPBank NEO thân thiện"],
    details: { "Phí mở thẻ": "Miễn phí", "Phí thường niên": "Theo chính sách VPBank", "Hạn mức": "Theo sản phẩm", "Thời gian xử lý": "5 phút" },
    conditions: ["Công dân Việt Nam từ 18 tuổi", "Có CCCD còn hiệu lực", "Có số điện thoại đăng ký chính chủ"],
    link: "https://sc.mfast.vn/vpbank_neo?code=6719013",
  },
  {
    id: "UOB001", type: "bank" as const,
    company: "UOB Bank", logo: uob,
    highlight: "Ngân hàng quốc tế · Dịch vụ đẳng cấp · Bảo mật tuyệt đối",
    badge: "🌍 Quốc tế", badgeColor: "#F97316",
    features: ["Ngân hàng quốc tế", "Bảo mật cao cấp", "Dịch vụ toàn cầu", "Ưu đãi cao cấp"],
    pros: ["Ngân hàng quốc tế uy tín Singapore", "Bảo mật đa lớp tiên tiến", "Giao dịch toàn cầu", "Dịch vụ khách hàng cao cấp"],
    details: { "Phí mở thẻ": "Theo chính sách UOB", "Phí thường niên": "Theo sản phẩm", "Hạn mức": "Theo xét duyệt", "Thời gian xử lý": "3 - 7 ngày" },
    conditions: ["Công dân Việt Nam hoặc người nước ngoài cư trú", "Từ 18 tuổi trở lên", "Có thu nhập chứng minh", "Có CCCD/Passport còn hiệu lực"],
    link: "https://sc.mfast.vn/uob_bank?code=6719013",
  },
];

// ─── TYPES ───────────────────────────────────────────────────────────────────

export type LoanProduct = typeof LOAN_PRODUCTS[0];
export type BankProduct = typeof BANK_PRODUCTS[0];
export type AnyProduct = LoanProduct | BankProduct;

// ─── MODAL ───────────────────────────────────────────────────────────────────

const featureIcons: Record<string, React.ReactNode> = {
  "Duyệt tự động":        <Zap className="w-4 h-4" />,
  "Không thế chấp":       <Shield className="w-4 h-4" />,
  "Online 100%":           <Globe className="w-4 h-4" />,
  "Hỗ trợ 24/7":          <Headphones className="w-4 h-4" />,
  "Vay online 100%":       <Globe className="w-4 h-4" />,
  "Không cần gặp mặt":    <Shield className="w-4 h-4" />,
  "Mở online 100%":        <Globe className="w-4 h-4" />,
  "Ngân hàng quốc tế":     <Globe className="w-4 h-4" />,
};

interface ProductDetailModalProps {
  product: AnyProduct | null;
  onClose: () => void;
  onConsult: () => void;
}

export function ProductDetailModal({ product, onClose, onConsult }: ProductDetailModalProps) {
  if (!product) return null;

  const isLoan = product.type === "loan";
  const p = product as LoanProduct;
  const accentColor = "#16A34A";

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Close */}
        <button onClick={onClose}
          className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 p-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold mb-6"
            style={{ borderColor: accentColor, color: accentColor }}>
            <CheckCircle className="w-3.5 h-3.5" /> ĐỀ XUẤT CHO BẠN
          </div>

          {/* Header: logo + name + features */}
          <div className="flex items-start gap-5 mb-6">
            <div className="w-32 h-20 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center p-3 flex-shrink-0 bg-white">
              <img src={product.logo} alt={product.company} className="max-h-14 max-w-full object-contain" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-[#1E293B] mb-1.5">{product.company}</h2>
              <p className="text-sm text-gray-500 mb-4">{product.highlight}</p>
              <div className="flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600">
                    {featureIcons[f] ?? <CheckCircle className="w-3.5 h-3.5" />}
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 mb-6" />

          {/* Stats bar */}
          {isLoan && (
            <div className="rounded-2xl p-5 mb-7 grid grid-cols-4 gap-4" style={{ background: "#F0FDF4" }}>
              {[
                { label: "Hạn mức vay",        value: `${p.min} - ${p.max}`, unit: "triệu đồng" },
                { label: "Thời gian giải ngân", value: p.disbursement,        unit: "Giải ngân nhanh" },
                { label: "Lãi suất chỉ từ",     value: p.interest,            unit: "/ tháng" },
                { label: "Kỳ hạn vay",          value: p.duration,            unit: "tháng" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[11px] text-gray-500 font-medium uppercase tracking-wider mb-2">{s.label}</div>
                  <div className="text-2xl font-bold leading-none" style={{ color: accentColor }}>{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1.5">{s.unit}</div>
                </div>
              ))}
            </div>
          )}

          {/* 3 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
            {/* Ưu điểm nổi bật */}
            <div className="rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold text-[#1E293B] text-base mb-4">Ưu điểm nổi bật</h4>
              <ul className="space-y-3">
                {product.pros.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Thông tin chi tiết */}
            <div className="rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold text-[#1E293B] text-base mb-4">Thông tin chi tiết</h4>
              <ul className="space-y-3">
                {Object.entries(product.details).map(([k, v]) => (
                  <li key={k} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider font-medium mb-1">{k}</div>
                    <div className="text-sm font-bold text-[#1E293B] leading-snug">{v}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Điều kiện vay */}
            <div className="rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold text-[#1E293B] text-base mb-4">Điều kiện {isLoan ? "vay" : "mở thẻ"}</h4>
              <ul className="space-y-3">
                {product.conditions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-400 italic mb-6 leading-relaxed">
            * Thông tin mang tính tham khảo. Lãi suất, điều kiện thực tế theo chính sách từng đơn vị tại thời điểm đăng ký. Vui lòng đọc kỹ hợp đồng trước khi ký kết.
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <a href={product.link} target="_blank" rel="noopener noreferrer"
              className="flex-1 py-3.5 rounded-xl text-sm font-bold text-white text-center flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98]"
              style={{ background: accentColor }}>
              Đăng ký ngay <ExternalLink className="w-4 h-4" />
            </a>
            <button onClick={() => { onClose(); onConsult(); }}
              className="flex-1 py-3.5 rounded-xl text-sm font-bold border-2 transition-all hover:bg-green-50 active:scale-[0.98]"
              style={{ borderColor: accentColor, color: accentColor }}>
              Tư vấn miễn phí
            </button>
          </div>
        </div>
        {/* end scrollable */}
      </div>
    </div>
  );
}
