import { useState } from "react";
import { ChevronRight, CheckCircle, Shield, Lock } from "lucide-react";
import { maianh, lgzalo, tiktok, qrzalom } from "@/assets/images";
import { submitToSheet } from "../services/submitForm";

const LOAN_PRODUCTS = [
  "Vay Tiêu Dùng - FE Credit",
  "Vay Tiêu Dùng - SHB Finance",
  "Vay Tiêu Dùng - TNEX Finance",
  "Vay Tiêu Dùng - VIB Finance",
  "Vay Tiêu Dùng - F88 Finance",
  "Vay Tiêu Dùng - SAWAD",
  "Vay Tiêu Dùng - Lotte Finance",
];

const BANK_PRODUCTS = [
  "Tài Khoản - MB Bank",
  "Tài Khoản - VP Bank",
  "Tài Khoản - UOB Bank",
];

const DURATIONS = [
  "6 tháng","9 tháng","12 tháng","15 tháng","18 tháng",
  "21 tháng","24 tháng","27 tháng","30 tháng","33 tháng","36 tháng",
];

const NEED_OPTIONS = [
  { value: "loan",    label: "Vay tiêu dùng" },
  { value: "bank",    label: "Mở tài khoản/thẻ ngân hàng" },
  { value: "consult", label: "Cần tư vấn thêm" },
];

type NeedType = "loan" | "bank" | "consult" | "";

interface ContactPageProps { onOpenConsult?: () => void; }

export function ContactPage({ onOpenConsult }: ContactPageProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState<NeedType>("");
  // loan fields
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [loanProduct, setLoanProduct] = useState("");
  // bank fields
  const [bankProduct, setBankProduct] = useState("");
  // common
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const clearErr = (f: string) => setErrors((p) => ({ ...p, [f]: "" }));

  const inputCls = (field: string) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
      errors[field]
        ? "border-red-400 bg-red-50"
        : "border-gray-200 bg-gray-50 focus:border-[#16A34A] focus:bg-white"
    }`;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Vui lòng nhập họ tên";
    if (!phone.trim()) e.phone = "Vui lòng nhập số điện thoại";
    else if (!/^[0-9]{10}$/.test(phone.trim())) e.phone = "Vui lòng nhập đúng 10 chữ số";
    if (!need) e.need = "Vui lòng chọn nhu cầu";
    if (need === "loan") {
      if (!amount) e.amount = "Vui lòng nhập khoản vay";
      if (!duration) e.duration = "Vui lòng chọn thời gian";
      if (!loanProduct) e.loanProduct = "Vui lòng chọn sản phẩm";
    }
    if (need === "bank") {
      if (!bankProduct) e.bankProduct = "Vui lòng chọn ngân hàng";
    }
    if (!agreed) e.agreed = "Vui lòng đồng ý chính sách";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    submitToSheet({
      name, phone, need,
      amount, duration,
      product: loanProduct || bankProduct,
      notes,
    }).catch(console.error);

    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2 text-green-300 text-xs mb-4">
            <span>Trang chủ</span><ChevronRight className="w-3 h-3" /><span className="text-white">Liên hệ</span>
          </div>
          <h1 className="text-white mb-2" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>
            Liên hệ tư vấn
          </h1>
          <p className="text-green-200 text-sm">Điền form bên dưới — chuyên viên phản hồi trong thời gian phù hợp</p>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-10 sm:py-14 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">

            {/* ── LEFT ── */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: "#16A34A" }}>Liên hệ với chúng tôi</p>
                <h2 className="text-2xl font-bold text-[#1E293B] leading-snug mb-2">
                  Tư vấn miễn phí<br />
                  — <span style={{ color: "#16A34A" }}>Hỗ trợ đa kênh</span>
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Tư vấn tài chính cá nhân với kinh nghiệm thực tế, hỗ trợ bạn lựa chọn giải pháp minh bạch và phù hợp nhất.
                </p>
              </div>

              {/* Advisor card */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100">
                    <img src={maianh} alt="Hoàng Thị Mai Anh" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E293B] text-base mb-0.5">Hoàng Thị Mai Anh</h4>
                    <p className="text-xs text-gray-500 mb-3">Chuyên viên tư vấn tài chính</p>
                    <div className="flex gap-3">
                      <div className="text-center px-3 py-1.5 rounded-xl bg-green-50">
                        <div className="text-xs font-bold text-[#16A34A]">⭐ Dễ hiểu</div>
                        <div className="text-[10px] text-gray-400">Tư vấn</div>
                      </div>
                      <div className="text-center px-3 py-1.5 rounded-xl bg-amber-50">
                        <div className="text-xs font-bold text-amber-700">👥 Miễn phí</div>
                        <div className="text-[10px] text-gray-400">Không thu phí</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-xs font-semibold text-green-700 mb-4">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Sẵn sàng tư vấn
                </div>
                <p className="text-sm text-gray-600 italic leading-relaxed border-l-4 border-green-200 pl-3">
                  "Tôi sẽ hỗ trợ bạn tìm hiểu thông tin tài chính minh bạch, dễ hiểu và phù hợp với nhu cầu thực tế của bạn."
                </p>
              </div>

              {/* Liên hệ nhanh */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#1E293B] mb-4">Liên hệ nhanh</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 border border-green-100">
                    <span className="text-xl">📞</span>
                    <div>
                      <div className="text-sm font-bold text-[#1E293B]">Gọi tư vấn</div>
                      <div className="text-sm font-semibold" style={{ color: "#16A34A" }}>0848 050 626</div>
                    </div>
                  </div>
                  <a href="https://zalo.me/0977216260" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors">
                    <img src={lgzalo} alt="Zalo" className="w-7 h-7 rounded-full" />
                    <div>
                      <div className="text-sm font-bold text-[#1E293B]">Chat Zalo</div>
                      <div className="text-xs text-gray-500">Gửi nhu cầu tư vấn</div>
                    </div>
                  </a>
                  <a href="https://www.tiktok.com/@maianh.quangtrii" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                    <img src={tiktok} alt="TikTok" className="w-7 h-7 rounded-full" />
                    <div>
                      <div className="text-sm font-bold text-[#1E293B]">TikTok</div>
                      <div className="text-xs text-gray-500">@maianh.quangtrii</div>
                    </div>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-gray-100 text-[11px] text-gray-500">
                  <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-green-500" />Xử lý theo chính sách bảo mật</span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-green-500" />Chỉ liên hệ để tư vấn</span>
                </div>
              </div>

              {/* QR */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
                <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">Quét QR Zalo</p>
                <img src={qrzalom} alt="Zalo QR" className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-xl border border-gray-100 mb-2 object-contain" />
                <p className="text-[11px] text-gray-400">Mở Zalo → nhấn 📷 quét mã để kết bạn</p>
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                {submitted ? (
                  <div className="text-center py-14">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-9 h-9 text-[#16A34A]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1E293B] mb-2">Đã nhận thông tin!</h3>
                    <p className="text-sm text-gray-500 mb-6 max-w-xs mx-auto">
                      Chuyên viên sẽ liên hệ với bạn trong thời gian phù hợp để tư vấn miễn phí.
                    </p>
                    <button onClick={() => { setSubmitted(false); setNeed(""); setName(""); setPhone(""); setAmount(""); setDuration(""); setLoanProduct(""); setBankProduct(""); setNotes(""); setAgreed(false); }}
                      className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
                      style={{ background: "#16A34A" }}>
                      Gửi thêm yêu cầu
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-3 mb-6">
                      <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 text-xl">☎️</div>
                      <div>
                        <h3 className="font-bold text-[#1E293B] text-lg">Đăng ký tư vấn miễn phí</h3>
                        <p className="text-sm text-gray-500">Điền thông tin, Tài Chính Quảng Trị sẽ liên hệ hỗ trợ tư vấn trong thời gian phù hợp</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Thông tin cơ bản */}
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Thông tin cơ bản</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                              </span>
                              <input type="text" value={name} placeholder="Nhập họ và tên của bạn"
                                onChange={(e) => { setName(e.target.value); clearErr("name"); }}
                                className={`${inputCls("name")} pl-9`} />
                            </div>
                            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                              </span>
                              <input type="tel" value={phone} placeholder="Nhập số điện thoại" maxLength={10}
                                onChange={(e) => { setPhone(e.target.value); clearErr("phone"); }}
                                className={`${inputCls("phone")} pl-9`} />
                            </div>
                            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                          </div>
                        </div>
                      </div>

                      {/* Nhu cầu */}
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Nhu cầu của bạn</h4>

                        {/* Dropdown nhu cầu */}
                        <div className="mb-4">
                          <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Nhu cầu tư vấn <span className="text-red-500">*</span></label>
                          <select value={need}
                            onChange={(e) => { setNeed(e.target.value as NeedType); clearErr("need"); setAmount(""); setDuration(""); setLoanProduct(""); setBankProduct(""); setNotes(""); }}
                            className={`${inputCls("need")} appearance-none`}>
                            <option value="">-- Chọn nhu cầu --</option>
                            {NEED_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                          </select>
                          {errors.need && <p className="text-xs text-red-500 mt-1">{errors.need}</p>}
                        </div>

                        {/* ── Vay tiêu dùng ── */}
                        {need === "loan" && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Nhu cầu vay dự kiến (triệu đồng) <span className="text-red-500">*</span></label>
                                <input type="number" value={amount} placeholder="VD: 50" min={1} max={300}
                                  onChange={(e) => { setAmount(e.target.value); clearErr("amount"); }}
                                  className={inputCls("amount")} />
                                {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
                              </div>
                              <div>
                                <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Thời gian vay dự kiến <span className="text-red-500">*</span></label>
                                <select value={duration} onChange={(e) => { setDuration(e.target.value); clearErr("duration"); }}
                                  className={`${inputCls("duration")} appearance-none`}>
                                  <option value="">-- Chọn thời gian --</option>
                                  {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                                </select>
                                {errors.duration && <p className="text-xs text-red-500 mt-1">{errors.duration}</p>}
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Sản phẩm vay quan tâm <span className="text-red-500">*</span></label>
                              <select value={loanProduct} onChange={(e) => { setLoanProduct(e.target.value); clearErr("loanProduct"); }}
                                className={`${inputCls("loanProduct")} appearance-none`}>
                                <option value="">-- Chọn sản phẩm --</option>
                                {LOAN_PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                              </select>
                              {errors.loanProduct && <p className="text-xs text-red-500 mt-1">{errors.loanProduct}</p>}
                            </div>
                          </div>
                        )}

                        {/* ── Mở tài khoản/thẻ ── */}
                        {need === "bank" && (
                          <div>
                            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Tài khoản/thẻ ngân hàng muốn tìm hiểu <span className="text-red-500">*</span></label>
                            <select value={bankProduct} onChange={(e) => { setBankProduct(e.target.value); clearErr("bankProduct"); }}
                              className={`${inputCls("bankProduct")} appearance-none`}>
                              <option value="">-- Chọn ngân hàng --</option>
                              {BANK_PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                            </select>
                            {errors.bankProduct && <p className="text-xs text-red-500 mt-1">{errors.bankProduct}</p>}
                          </div>
                        )}

                        {/* Ghi chú (hiển thị khi đã chọn nhu cầu) */}
                        {need && (
                          <div className="mt-4">
                            <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Ghi chú thêm</label>
                            <textarea value={notes} rows={3}
                              placeholder="VD: Tôi muốn được tư vấn sản phẩm phù hợp với nhu cầu cá nhân..."
                              onChange={(e) => setNotes(e.target.value)}
                              className={`${inputCls("notes")} resize-none`} />
                          </div>
                        )}
                      </div>

                      {/* Security badge */}
                      <div className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100">
                        <Shield className="w-5 h-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
                        <div className="text-xs text-gray-600 leading-relaxed">
                          <strong className="text-[#1E293B]">Thông tin được xử lý theo Chính sách bảo mật</strong><br />
                          Thông tin của bạn chỉ được sử dụng để liên hệ tư vấn.
                        </div>
                      </div>

                      {/* Consent */}
                      <div>
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input type="checkbox" checked={agreed} onChange={(e) => { setAgreed(e.target.checked); clearErr("agreed"); }}
                            className="mt-0.5 w-4 h-4 rounded accent-[#16A34A]" />
                          <span className="text-xs text-gray-500">
                            Tôi đồng ý để Tài Chính Quảng Trị liên hệ tư vấn theo thông tin đã gửi và đã đọc{" "}
                            <a href="/chinh-sach" className="text-[#16A34A] underline">Chính sách bảo mật</a>.
                          </span>
                        </label>
                        {errors.agreed && <p className="text-xs text-red-500 mt-1">{errors.agreed}</p>}
                      </div>

                      <button type="submit"
                        className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.99]"
                        style={{ background: "#16A34A" }}>
                        Nhận tư vấn miễn phí
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
