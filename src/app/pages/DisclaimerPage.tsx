import { Link } from "react-router";
import { Shield, Info, AlertTriangle } from "lucide-react";
import { FadeUp, FadeIn, HeroEntrance } from "../components/animations";

export function DisclaimerPage() {
  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <HeroEntrance index={0}>
            <div className="flex items-center gap-2 text-green-300 text-xs mb-4">
              <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
              <span className="text-white">Miễn trừ trách nhiệm</span>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <p className="text-green-200 text-xs mb-2 font-medium">Cập nhật lần cuối: 22/05/2026</p>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>
              Miễn trừ trách nhiệm
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-green-100 text-sm max-w-3xl leading-relaxed">
              Trang này làm rõ phạm vi trách nhiệm của Tài Chính Quảng Trị khi cung cấp thông tin tư vấn và kết nối sản phẩm tài chính.
            </p>
          </HeroEntrance>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              <FadeUp>
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-8">
                  {/* Không phải đơn vị cho vay trực tiếp */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Không phải đơn vị cho vay trực tiếp</h2>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      <li>Tài Chính Quảng Trị không trực tiếp cấp khoản vay.</li>
                      <li>Không giải ngân tiền.</li>
                      <li>Không quyết định phê duyệt hồ sơ.</li>
                      <li>Không đưa ra quyết định thay cho ngân hàng hoặc công ty tài chính.</li>
                      <li>Kết quả đăng ký phụ thuộc vào đơn vị cung cấp sản phẩm.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Không cam kết lãi suất, hạn mức, ưu đãi */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Shield className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Không cam kết lãi suất, hạn mức, ưu đãi</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Lãi suất, hạn mức, ưu đãi, thời gian xử lý hồ sơ và điều kiện sản phẩm có thể thay đổi theo từng đơn vị cung cấp và từng thời điểm.
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Tài Chính Quảng Trị không cam kết kết quả phê duyệt hoặc việc khách hàng chắc chắn được sử dụng sản phẩm.
                    </p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Nội dung chỉ mang tính tham khảo */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Nội dung chỉ mang tính tham khảo</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Nội dung trên website được biên soạn nhằm hỗ trợ người dùng tìm hiểu thông tin ban đầu. Nội dung không phải tư vấn tài chính, pháp lý hoặc đầu tư chuyên nghiệp.
                    </p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Người dùng tự chịu trách nhiệm */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Shield className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Người dùng tự chịu trách nhiệm với quyết định của mình</h2>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                      <li className="flex items-center gap-2"><Info className="w-4 h-4 text-[#16A34A]" /> Tự đọc kỹ điều khoản sản phẩm.</li>
                      <li className="flex items-center gap-2"><Info className="w-4 h-4 text-[#16A34A]" /> Tự cân nhắc khả năng trả nợ.</li>
                      <li className="flex items-center gap-2"><Info className="w-4 h-4 text-[#16A34A]" /> Tự chịu trách nhiệm với quyết định đăng ký.</li>
                      <li className="flex items-center gap-2"><Info className="w-4 h-4 text-[#16A34A]" /> Có thể liên hệ đơn vị cung cấp sản phẩm để xác minh thông tin chính thức.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Liên kết và dịch vụ bên thứ ba */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Liên kết và dịch vụ bên thứ ba</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Website có thể dẫn đến trang của bên thứ ba. Chính sách của bên thứ ba nằm ngoài quyền kiểm soát của Tài Chính Quảng Trị.
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Người dùng cần tự kiểm tra URL, điều khoản và chính sách bảo mật trước khi cung cấp thông tin.
                    </p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Cảnh báo an toàn */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Cảnh báo an toàn</h2>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      <li>Không cung cấp OTP, mật khẩu, mã xác thực cho bất kỳ ai.</li>
                      <li>Không chuyển tiền trước cho người lạ để được vay hoặc mở tài khoản.</li>
                      <li>Chỉ đăng ký qua kênh chính thức hoặc đáng tin cậy.</li>
                      <li>Kiểm tra kỹ phí, lãi suất, kỳ hạn và điều kiện trước khi đồng ý.</li>
                      <li>Cảnh giác với các lời mời vay tiền quá dễ dàng hoặc yêu cầu phí trước.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Liên hệ */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Liên hệ</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Hotline: <a href="tel:0848050626" className="text-[#16A34A] font-semibold hover:underline">0848 050 626</a>. Zalo: <a href="https://zalo.me/0977216260" className="text-[#16A34A] font-semibold hover:underline">0977 216 260</a>. Trang liên hệ: <Link to="/lien-he" className="text-[#16A34A] font-semibold hover:underline">Liên hệ</Link>.
                    </p>
                  </section>
                </div>
              </FadeUp>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <FadeIn delay={0.15}>
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-5">
                  <h3 className="font-bold text-[#1E293B] text-base">Liên kết liên quan</h3>
                  <div className="flex flex-col gap-2.5">
                    {[
                      { label: "Về trang chủ", href: "/" },
                      { label: "Liên hệ tư vấn", href: "/lien-he" },
                      { label: "Chính sách bảo mật", href: "/chinh-sach" },
                      { label: "Điều khoản sử dụng", href: "/dieu-khoan" }
                    ].map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-green-200 hover:bg-green-50/30 text-sm text-[#1E293B] transition-all group"
                      >
                        <span className="font-medium group-hover:text-[#16A34A] transition-colors">{link.label}</span>
                        <svg className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
