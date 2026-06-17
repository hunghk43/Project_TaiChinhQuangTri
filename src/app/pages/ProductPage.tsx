import { useParams, useNavigate, useLocation } from "react-router";
import { CheckCircle, ExternalLink, Zap, Shield, Globe, Headphones, ChevronLeft } from "lucide-react";
import { LOAN_PRODUCTS, BANK_PRODUCTS, type AnyProduct, type LoanProduct } from "../../data/products";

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

interface ProductPageProps {
  onOpenConsult: () => void;
}

export function ProductPage({ onOpenConsult }: ProductPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const isBankCardRoute = location.pathname.includes("/the-ngan-hang");
  
  let product: AnyProduct | undefined;
  if (isBankCardRoute) {
    product = BANK_PRODUCTS.find((p) => p.slug === slug);
  } else {
    product = LOAN_PRODUCTS.find((p) => p.slug === slug);
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        <p className="text-5xl">🔍</p>
        <h1 className="text-xl font-bold text-[#1E293B]">Không tìm thấy sản phẩm</h1>
        <p className="text-gray-500 text-sm">Sản phẩm này không tồn tại hoặc đã bị xóa.</p>
        <button onClick={() => navigate(isBankCardRoute ? "/the-ngan-hang" : "/vay-tieu-dung")} 
          className="mt-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "#16A34A" }}>
          ← Quay lại danh sách
        </button>
      </div>
    );
  }

  const isLoan = product.type === "loan";
  const p = product as LoanProduct;
  const accentColor = "#16A34A";

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }} className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 pt-20 pb-4 px-6">
        <div className="max-w-[1000px] mx-auto flex items-center gap-1.5 text-xs text-gray-500">
          <button onClick={() => navigate("/")} className="hover:text-[#16A34A] transition-colors">Trang chủ</button>
          <span className="text-gray-300">/</span>
          <button onClick={() => navigate(isBankCardRoute ? "/the-ngan-hang" : "/vay-tieu-dung")} className="hover:text-[#16A34A] transition-colors">
            {isBankCardRoute ? "Thẻ ngân hàng" : "Vay tiêu dùng"}
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-[#1E293B] font-medium line-clamp-1">{product.company}</span>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 mt-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold mb-6"
            style={{ borderColor: accentColor, color: accentColor }}>
            <CheckCircle className="w-3.5 h-3.5" /> ĐỀ XUẤT CHO BẠN
          </div>

          {/* Header: logo + name + features */}
          <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
            <div className="w-40 h-24 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center p-4 flex-shrink-0 bg-white">
              <img src={product.logo} alt={product.company} className="max-h-16 max-w-full object-contain" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-2">{product.company}</h1>
              <p className="text-base text-gray-500 mb-5">{product.highlight}</p>
              <div className="flex flex-wrap gap-2.5">
                {product.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gray-50 border border-gray-100 text-sm font-medium text-gray-700">
                    {featureIcons[f] ?? <CheckCircle className="w-4 h-4 text-green-500" />}
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 mb-8" />

          {/* Stats bar */}
          {isLoan && (
            <div className="rounded-2xl p-4 sm:p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" style={{ background: "#F0FDF4" }}>
              {[
                { label: "Hạn mức vay",        value: `${p.min} - ${p.max}`, unit: "triệu đồng" },
                { label: "Thời gian giải ngân", value: p.disbursement,        unit: "Giải ngân nhanh" },
                { label: "Lãi suất chỉ từ",     value: p.interest,            unit: "/ tháng" },
                { label: "Kỳ hạn vay",          value: p.duration,            unit: "tháng" },
              ].map((s) => (
                <div key={s.label} className="text-center flex flex-col items-center">
                  <div className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider mb-1 sm:mb-2">{s.label}</div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-none mb-1" style={{ color: accentColor }}>{s.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{s.unit}</div>
                </div>
              ))}
            </div>
          )}

          {/* 3 columns details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Ưu điểm nổi bật */}
            <div className="rounded-2xl p-6 border border-gray-100 bg-white shadow-sm">
              <h3 className="font-bold text-[#1E293B] text-lg mb-5 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" /> Ưu điểm nổi bật
              </h3>
              <ul className="space-y-4">
                {product.pros.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Thông tin chi tiết */}
            <div className="rounded-2xl p-6 border border-gray-100 bg-white shadow-sm">
              <h3 className="font-bold text-[#1E293B] text-lg mb-5 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-500" /> Thông tin chi tiết
              </h3>
              <ul className="space-y-4">
                {Object.entries(product.details).map(([k, v]) => (
                  <li key={k} className="border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">{k}</div>
                    <div className="text-sm font-bold text-[#1E293B] leading-snug">{v}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Điều kiện vay */}
            <div className="rounded-2xl p-6 border border-gray-100 bg-white shadow-sm">
              <h3 className="font-bold text-[#1E293B] text-lg mb-5 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-amber-500" /> Điều kiện {isLoan ? "vay" : "mở thẻ"}
              </h3>
              <ul className="space-y-4">
                {product.conditions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-gray-50 rounded-xl p-4 mb-8">
            <p className="text-xs text-gray-500 italic leading-relaxed text-center">
              * Thông tin mang tính chất tham khảo. Lãi suất và điều kiện thực tế có thể thay đổi theo chính sách của từng đơn vị tại thời điểm đăng ký. Vui lòng đọc kỹ hợp đồng trước khi ký kết.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a href={product.link} target="_blank" rel="noopener noreferrer"
              className="w-full sm:w-auto py-4 px-6 sm:px-8 rounded-xl text-base font-bold text-white text-center flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98] shadow-md shadow-green-500/20"
              style={{ background: accentColor }}>
              Đăng ký ngay <ExternalLink className="w-5 h-5" />
            </a>
            <button onClick={onOpenConsult}
              className="w-full sm:w-auto py-4 px-6 sm:px-8 rounded-xl text-base font-bold border-2 transition-all hover:bg-green-50 active:scale-[0.98]"
              style={{ borderColor: accentColor, color: accentColor }}>
              Cần tư vấn thêm
            </button>
          </div>

          {/* Back button */}
          <div className="mt-10 text-center">
            <button onClick={() => navigate(isBankCardRoute ? "/the-ngan-hang" : "/vay-tieu-dung")} 
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#16A34A] transition-colors font-medium">
              <ChevronLeft className="w-4 h-4" /> Quay lại {isBankCardRoute ? "thẻ ngân hàng" : "sản phẩm vay"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
