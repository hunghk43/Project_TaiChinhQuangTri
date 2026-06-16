import { Link } from "react-router";
import { Shield, Info, Lock, ArrowRight, CheckCircle } from "lucide-react";
import { FadeUp, FadeIn, HeroEntrance } from "../components/animations";

export function TermsOfUsePage() {
  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <HeroEntrance index={0}>
            <div className="flex items-center gap-2 text-green-300 text-xs mb-4">
              <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
              <span className="text-white">Điều khoản sử dụng</span>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <p className="text-green-200 text-xs mb-2 font-medium">Cập nhật lần cuối: 22/05/2026</p>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>
              Điều khoản sử dụng
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-green-100 text-sm max-w-3xl leading-relaxed">
              Khi truy cập và sử dụng website Tài Chính Quảng Trị, bạn đồng ý với các điều khoản sử dụng dưới đây.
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
                  {/* Role of Tai Chinh Quang Tri */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Vai trò của Tài Chính Quảng Trị</h2>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      <li>Là kênh tư vấn và kết nối thông tin sản phẩm tài chính.</li>
                      <li>Không phải ngân hàng.</li>
                      <li>Không phải công ty tài chính trực tiếp cấp khoản vay.</li>
                      <li>Không trực tiếp cho vay.</li>
                      <li>Không quyết định phê duyệt hồ sơ.</li>
                      <li>Không cam kết kết quả đăng ký sản phẩm.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Nội dung trên website */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Nội dung trên website</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">Nội dung chỉ mang tính tham khảo. Thông tin sản phẩm có thể thay đổi theo từng đơn vị cung cấp, vì vậy người dùng nên kiểm tra kỹ trước khi đăng ký.</p>
                    <p className="text-sm text-gray-600 leading-relaxed">Website cố gắng cập nhật nội dung nhưng không bảo đảm mọi thông tin luôn tuyệt đối chính xác tại mọi thời điểm.</p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Trách nhiệm người dùng */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Shield className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Trách nhiệm của người dùng</h2>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#16A34A]" /> Cung cấp thông tin trung thực khi gửi form.</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#16A34A]" /> Không sử dụng thông tin của người khác khi chưa được phép.</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#16A34A]" /> Không gửi nội dung giả mạo, spam hoặc gây hại.</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#16A34A]" /> Tự cân nhắc khả năng tài chính trước khi đăng ký sản phẩm vay.</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#16A34A]" /> Đọc kỹ điều kiện, lãi suất, phí và chính sách của đơn vị cung cấp sản phẩm.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Phí tư vấn */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Phí tư vấn</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">Tài Chính Quảng Trị không thu phí tư vấn từ khách hàng khi gửi thông tin qua website.</p>
                    <p className="text-sm text-gray-600 leading-relaxed">Các khoản phí, lãi suất hoặc chi phí liên quan đến sản phẩm tài chính nếu có sẽ do đơn vị cung cấp sản phẩm quy định.</p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Liên kết bên thứ ba */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Liên kết bên thứ ba</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">Website có thể chứa liên kết đến ngân hàng, công ty tài chính, đơn vị cung cấp sản phẩm hoặc nền tảng đăng ký bên ngoài.</p>
                    <p className="text-sm text-gray-600 leading-relaxed">Tài Chính Quảng Trị không chịu trách nhiệm với nội dung hoặc chính sách của website bên thứ ba. Người dùng nên kiểm tra kỹ trước khi cung cấp thông tin.</p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Giới hạn trách nhiệm */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Shield className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Giới hạn trách nhiệm</h2>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      <li>Tài Chính Quảng Trị không chịu trách nhiệm cho quyết định tài chính cá nhân của người dùng.</li>
                      <li>Không chịu trách nhiệm nếu người dùng cung cấp thông tin cho bên thứ ba ngoài phạm vi website.</li>
                      <li>Không chịu trách nhiệm cho việc sản phẩm bị từ chối, thay đổi điều kiện hoặc ngừng áp dụng ưu đãi.</li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Thay đổi điều khoản */}
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold text-[#1E293B]">Thay đổi điều khoản</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">Điều khoản sử dụng có thể được cập nhật khi cần thiết. Việc tiếp tục sử dụng website sau khi điều khoản được cập nhật đồng nghĩa với việc bạn đồng ý với phiên bản mới.</p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Liên hệ */}
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold text-[#1E293B]">Liên hệ</h2>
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
                      { label: "Miễn trừ trách nhiệm", href: "/mien-tru" }
                    ].map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-green-200 hover:bg-green-50/30 text-sm text-[#1E293B] transition-all group"
                      >
                        <span className="font-medium group-hover:text-[#16A34A] transition-colors">{link.label}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 group-hover:text-[#16A34A] transition-all" />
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
