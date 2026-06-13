import { Link } from "react-router";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: "#0F4C2A", fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Giới thiệu */}
          <div>
            <div className="flex items-center mb-4">
              <span className="font-bold text-xl leading-none" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                <span style={{ color: "#4ADE80" }}>Tài Chính </span>
                <span> </span>
                <span style={{ color: "#FB923C" }}> Quảng Trị</span>
              </span>
            </div>
            <p className="text-sm text-green-200 leading-relaxed mb-4">
              Kênh tư vấn và kết nối sản phẩm tài chính uy tín tại tỉnh Quảng Trị, Việt Nam. Miễn phí tư vấn, bảo mật thông tin.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="tel:0848050626"
                className="flex items-center gap-2 text-white font-semibold text-lg hover:text-[#F59E0B] transition-colors"
              >
                <Phone className="w-5 h-5" />
                0848 050 626
              </a>
            </div>
            <a
              href="https://zalo.me/0848050626"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-lg text-sm font-medium text-white border border-green-600 hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat Zalo
            </a>
          </div>

          {/* Col 2: Dịch vụ */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Dịch vụ</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Vay tiêu dùng", href: "/vay-tieu-dung" },
                { label: "Thẻ & Tài khoản ngân hàng", href: "/the-ngan-hang" },
                { label: "Tư vấn tài chính miễn phí", href: "/lien-he" },
                { label: "So sánh sản phẩm", href: "/vay-tieu-dung#compare" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-green-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Hỗ trợ */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Hỗ trợ</h4>
            <ul className="space-y-2.5">
              {[
                { label: "FAQ - Câu hỏi thường gặp", href: "/ho-tro" },
                { label: "Tin tức tài chính", href: "/tin-tuc" },
                { label: "Chính sách bảo mật", href: "/chinh-sach" },
                { label: "Điều khoản sử dụng", href: "/dieu-khoan" },
                { label: "Miễn trừ trách nhiệm", href: "/mien-tru" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-green-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kết nối nhanh */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Thông tin</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-green-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-400" />
                Tỉnh Quảng Trị, Việt Nam
              </li>
              <li className="flex items-start gap-2 text-sm text-green-300">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-400" />
                <span>Thứ 2 – Thứ 7: 8:00 – 17:30<br />Chủ nhật: 8:00 – 12:00</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-green-300">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-400" />
                0848 050 626
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 border-t border-green-800">
          <p className="text-xs text-green-500 leading-relaxed mb-3">
            <strong className="text-green-400">Miễn trừ trách nhiệm:</strong> Tài Chính Quảng Trị là kênh thông tin và kết nối, không phải tổ chức tín dụng, ngân hàng hay công ty tài chính. Mọi quyết định vay vốn là trách nhiệm của khách hàng. Lãi suất và điều kiện vay phụ thuộc vào từng đối tác. Vui lòng đọc kỹ điều khoản trước khi ký kết hợp đồng.
          </p>
          <p className="text-xs text-green-600">© 2026 Tài Chính Quảng Trị. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
