import { useState } from "react";
import { X, CheckCircle, Shield } from "lucide-react";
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

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConsultationModal({ open, onClose }: ConsultationModalProps) {
  const [name, setName] = useState("");
  const capitalizeWords = (str: string) =>
    str.trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');

  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState<NeedType>("");
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [loanProduct, setLoanProduct] = useState("");
  const [bankProduct, setBankProduct] = useState("");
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
    else if (!/^[0-9]{10}$/.test(phone.trim())) e.phone = "Nhập đúng 10 chữ số";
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

    // Gửi data về Google Sheet (fire-and-forget, không block UI)
    const formattedName = name.trim().split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    const formattedNotes = notes.trim() ? notes.trim().charAt(0).toUpperCase() + notes.trim().slice(1) : '';
    submitToSheet({ name: formattedName, phone, need, amount, duration, product: loanProduct || bankProduct, notes: formattedNotes }).catch(console.error);

    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setName(""); setPhone(""); setNeed(""); setAmount(""); setDuration("");
      setLoanProduct(""); setBankProduct(""); setNotes(""); setAgreed(false);
      setSubmitted(false); setErrors({});
    }, 300);
  };

  const handleNeedChange = (val: NeedType) => {
    setNeed(val); clearErr("need");
    setAmount(""); setDuration(""); setLoanProduct(""); setBankProduct(""); setNotes("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[92vh]">
        {/* Close */}
        <button onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-gray-600" />
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-9 h-9 text-[#16A34A]" />
              </div>
              <h3 className="text-lg font-bold text-[#1E293B] mb-2">Đã nhận thông tin!</h3>
              <p className="text-sm text-gray-500 mb-6">
                Chuyên viên sẽ liên hệ với bạn trong thời gian phù hợp để tư vấn miễn phí.
              </p>
              <button onClick={handleClose}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: "#16A34A" }}>
                Đóng
              </button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-start gap-3 mb-6 pr-6">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 text-lg">☎️</div>
                <div>
                  <h3 className="font-bold text-[#1E293B] text-lg leading-tight">Đăng ký tư vấn miễn phí</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Điền thông tin, Tài Chính Quảng Trị sẽ liên hệ hỗ trợ tư vấn trong thời gian phù hợp</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Thông tin cơ bản */}
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Thông tin cơ bản</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                        </span>
                        <input type="text" value={name} placeholder="Họ và tên"
                          onChange={(e) => { setName(capitalizeWords(e.target.value)); clearErr("name"); }}
                          className={`${inputCls("name")} pl-8`} />
                      </div>
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        </span>
                        <input type="tel" value={phone} placeholder="Số điện thoại" maxLength={10}
                          onChange={(e) => { setPhone(e.target.value); clearErr("phone"); }}
                          className={`${inputCls("phone")} pl-8`} />
                      </div>
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </div>

                {/* Nhu cầu */}
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Nhu cầu của bạn</h4>

                  <div className="mb-3">
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Nhu cầu tư vấn <span className="text-red-500">*</span></label>
                    <select value={need} onChange={(e) => handleNeedChange(e.target.value as NeedType)}
                      className={`${inputCls("need")} appearance-none`}>
                      <option value="">-- Chọn nhu cầu --</option>
                      {NEED_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    {errors.need && <p className="text-xs text-red-500 mt-1">{errors.need}</p>}
                  </div>

                  {/* Vay tiêu dùng */}
                  {need === "loan" && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Khoản vay (triệu) <span className="text-red-500">*</span></label>
                          <input type="number" value={amount} placeholder="VD: 50" min={1} max={300}
                            onChange={(e) => { setAmount(e.target.value); clearErr("amount"); }}
                            className={inputCls("amount")} />
                          {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Thời gian vay <span className="text-red-500">*</span></label>
                          <select value={duration} onChange={(e) => { setDuration(e.target.value); clearErr("duration"); }}
                            className={`${inputCls("duration")} appearance-none`}>
                            <option value="">-- Chọn --</option>
                            {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                          </select>
                          {errors.duration && <p className="text-xs text-red-500 mt-1">{errors.duration}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Sản phẩm quan tâm <span className="text-red-500">*</span></label>
                        <select value={loanProduct} onChange={(e) => { setLoanProduct(e.target.value); clearErr("loanProduct"); }}
                          className={`${inputCls("loanProduct")} appearance-none`}>
                          <option value="">-- Chọn sản phẩm --</option>
                          {LOAN_PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                        </select>
                        {errors.loanProduct && <p className="text-xs text-red-500 mt-1">{errors.loanProduct}</p>}
                      </div>
                    </div>
                  )}

                  {/* Mở tài khoản */}
                  {need === "bank" && (
                    <div>
                      <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Ngân hàng muốn tìm hiểu <span className="text-red-500">*</span></label>
                      <select value={bankProduct} onChange={(e) => { setBankProduct(e.target.value); clearErr("bankProduct"); }}
                        className={`${inputCls("bankProduct")} appearance-none`}>
                        <option value="">-- Chọn ngân hàng --</option>
                        {BANK_PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                      {errors.bankProduct && <p className="text-xs text-red-500 mt-1">{errors.bankProduct}</p>}
                    </div>
                  )}

                  {/* Ghi chú */}
                  {need && (
                    <div className="mt-3">
                      <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Ghi chú thêm</label>
                      <textarea value={notes} rows={2}
                        placeholder="VD: Tôi muốn được tư vấn sản phẩm phù hợp với nhu cầu cá nhân..."
                        onChange={(e) => setNotes(e.target.value)}
                        className={`${inputCls("notes")} resize-none`} />
                    </div>
                  )}
                </div>

                {/* Security */}
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-green-50 border border-green-100">
                  <Shield className="w-4 h-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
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
                  className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.99]"
                  style={{ background: "#16A34A" }}>
                  Nhận tư vấn miễn phí
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
