import { Link } from "react-router";
import { Shield, Lock, ChevronRight, ArrowRight, Eye, CheckCircle, Info } from "lucide-react";
import { FadeUp, FadeIn, HeroEntrance } from "../components/animations";

export function PrivacyPolicyPage() {
  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* HERO */}
      <section className="pt-24 pb-10 px-6" style={{ background: "linear-gradient(135deg, #0F4C2A 0%, #16A34A 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <HeroEntrance index={0}>
            <div className="flex items-center gap-2 text-green-300 text-xs mb-4">
              <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-white">Chính sách bảo mật</span>
            </div>
          </HeroEntrance>
          <HeroEntrance index={1}>
            <p className="text-green-200 text-xs mb-2 font-medium">Cập nhật lần cuối: 22/05/2026</p>
            <h1 className="text-white mb-3" style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700 }}>
              Chính sách bảo mật
            </h1>
          </HeroEntrance>
          <HeroEntrance index={2}>
            <p className="text-green-100 text-sm max-w-3xl leading-relaxed">
              Tài Chính Quảng Trị tôn trọng quyền riêng tư của người dùng. Chính sách này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân khi bạn truy cập website hoặc gửi thông tin tư vấn.
            </p>
          </HeroEntrance>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            
            {/* Main Policy Content (Col span 3) */}
            <div className="lg:col-span-3 space-y-6">
              <FadeUp>
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-8">
                  
                  {/* Section 1 */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Eye className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Thông tin chúng tôi thu thập</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Khi bạn gửi biểu mẫu đăng ký tư vấn trực tuyến, chúng tôi chỉ thu thập các thông tin cơ bản sau:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-gray-600">
                      {[
                        "Họ và tên",
                        "Số điện thoại liên hệ",
                        "Nhu cầu tư vấn (vay/mở thẻ)",
                        "Sản phẩm tài chính quan tâm",
                        "Khoản vay dự kiến (tự nguyện)",
                        "Ghi chú bổ sung khác"
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-2.5 text-xs text-amber-800 mt-4 leading-relaxed">
                      <Info className="w-4 h-4 flex-shrink-0 text-amber-500 mt-0.5" />
                      <div>
                        <strong>Lưu ý quan trọng:</strong> Website của chúng tôi <strong>KHÔNG</strong> bao giờ yêu cầu người dùng cung cấp mật khẩu tài khoản ngân hàng, mã PIN, mã OTP hoặc bất kỳ thông tin nhạy cảm nào liên quan đến bảo mật tài khoản.
                      </div>
                    </div>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Section 2 */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Info className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Mục đích sử dụng thông tin</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Chúng tôi thu thập thông tin để phục vụ cho các mục đích thiết thực sau:
                    </p>
                    <ul className="space-y-2.5 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 flex-shrink-0" />
                        <span>Liên hệ lại để hỗ trợ tư vấn dịch vụ tài chính theo nhu cầu bạn gửi.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 flex-shrink-0" />
                        <span>Phân tích nhu cầu cá nhân để đề xuất gói dịch vụ, lãi suất và hạn mức phù hợp nhất.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 flex-shrink-0" />
                        <span>Cải tiến giao diện, nội dung và chất lượng tư vấn của website.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-2 flex-shrink-0" />
                        <span>Phòng tránh hành vi spam hoặc gian lận hệ thống gửi form.</span>
                      </li>
                    </ul>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Section 3 */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Shield className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Chia sẻ và bảo mật thông tin</h2>
                    </div>
                    <div className="space-y-2.5 text-sm text-gray-600 leading-relaxed">
                      <p>
                        <strong>Chia sẻ:</strong> Tài Chính Quảng Trị <strong>KHÔNG</strong> bán hoặc trao đổi dữ liệu cá nhân của khách hàng với bất kỳ bên thứ ba nào vì mục đích thương mại. Thông tin chỉ được chuyển đến đối tác ngân hàng/công ty tài chính uy tín mà bạn mong muốn đăng ký sau khi có sự đồng ý của bạn, hoặc để phục vụ yêu cầu từ cơ quan pháp luật có thẩm quyền.
                      </p>
                      <p>
                        <strong>Bảo mật:</strong> Chúng tôi áp dụng các chuẩn kỹ thuật để bảo vệ dữ liệu được gửi đến hệ thống, ngăn chặn các truy cập trái phép. Mặc dù vậy, không có cơ chế truyền dữ liệu nào qua mạng Internet bảo mật hoàn toàn 100%, chúng tôi khuyến cáo bạn bảo mật thông tin liên lạc cá nhân và không chia sẻ mã OTP với người khác.
                      </p>
                    </div>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Section 4 */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[#16A34A]">
                      <Lock className="w-5 h-5 flex-shrink-0" />
                      <h2 className="text-lg font-bold text-[#1E293B]">Quyền của người dùng</h2>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      Bạn hoàn toàn có các quyền sau đối với thông tin đã gửi của mình:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                      <li className="flex items-center gap-2">✓ Yêu cầu kiểm tra lại thông tin đã gửi</li>
                      <li className="flex items-center gap-2">✓ Yêu cầu chỉnh sửa, cập nhật thông tin</li>
                      <li className="flex items-center gap-2">✓ Yêu cầu xóa dữ liệu khỏi hệ thống tư vấn</li>
                      <li className="flex items-center gap-2">✓ Từ chối nhận các cuộc gọi tư vấn tiếp theo</li>
                    </ul>
                    <p className="text-sm text-gray-600 leading-relaxed mt-3">
                      Để thực hiện các quyền trên, vui lòng liên hệ ngay với chúng tôi qua Hotline <a href="tel:0848050626" className="text-[#16A34A] font-semibold hover:underline">0848 050 626</a> hoặc kết nối Zalo trực tiếp.
                    </p>
                  </section>

                  <div className="border-t border-gray-100" />

                  {/* Section 5 */}
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold text-[#1E293B]">Thay đổi chính sách</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Chính sách bảo mật này có thể được điều chỉnh và bổ sung khi có sự thay đổi về quy định pháp luật hoặc cách thức vận hành của chúng tôi. Các thay đổi sẽ được cập nhật công khai ngay tại trang này cùng thông tin ngày cập nhật gần nhất.
                    </p>
                  </section>

                </div>
              </FadeUp>
            </div>

            {/* Sidebar links (Col span 2) */}
            <div className="lg:col-span-2 space-y-6">
              <FadeIn delay={0.15}>
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-5">
                  <h3 className="font-bold text-[#1E293B] text-base">Liên kết liên quan</h3>
                  
                  <div className="flex flex-col gap-2.5">
                    {[
                      { label: "Về trang chủ", href: "/" },
                      { label: "Liên hệ tư vấn", href: "/lien-he" },
                      { label: "Hỗ trợ & FAQ", href: "/ho-tro" },
                      { label: "Điều khoản sử dụng", href: "/dieu-khoan" },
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

              <FadeIn delay={0.25}>
                <div className="rounded-3xl p-6 text-white space-y-4" style={{ background: "linear-gradient(135deg, #0F4C2A, #16A34A)" }}>
                  <h3 className="font-bold text-base">Bạn cần giải đáp trực tiếp?</h3>
                  <p className="text-green-100 text-xs leading-relaxed">
                    Đội ngũ chuyên viên của Tài Chính Quảng Trị luôn sẵn sàng giải thích cặn kẽ mọi thắc mắc của bạn về sản phẩm và chính sách bảo mật dữ liệu.
                  </p>
                  <div className="space-y-2 pt-2 text-xs">
                    <div>📞 Hotline: <strong>0848 050 626</strong></div>
                    <div>💬 Zalo: <strong>0977 216 260</strong></div>
                  </div>
                  <Link
                    to="/lien-he"
                    className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-xs font-bold text-[#1E293B] bg-[#F59E0B] hover:bg-[#E58E00] active:scale-95 transition-all text-center"
                  >
                    Gửi yêu cầu ngay
                  </Link>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
