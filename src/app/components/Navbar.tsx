import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Vay tiêu dùng", href: "/vay-tieu-dung" },
  { label: "Thẻ ngân hàng", href: "/the-ngan-hang" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Hỗ trợ", href: "/ho-tro" },
  { label: "Liên hệ", href: "/lien-he" },
];

interface NavbarProps {
  onOpenConsult?: () => void;
}

export function Navbar({ onOpenConsult }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Only homepage has a dark hero background — all other pages need opaque nav
  const isHomePage = location.pathname === "/";
  // Nav appears scrolled (opaque) if: not on homepage, OR scrolled past 20px
  const isOpaque = !isHomePage || scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    // Reset scroll state when navigating so non-home pages start opaque
    setScrolled(window.scrollY > 20);
  }, [location.pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isOpaque ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <span className="font-bold text-xl leading-none" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              <span style={{ color: isOpaque ? "#16A34A" : "#ffffff" }}>Tài Chính</span>
              <span> </span>
              <span style={{ color: isOpaque ? "#EA580C" : "#FED7AA" }}> Quảng Trị</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium relative pb-1 transition-colors duration-200 ${
                    active
                      ? "text-[#16A34A]"
                      : isOpaque
                      ? "text-[#1E293B] hover:text-[#16A34A]"
                      : "text-white/90 hover:text-white"
                  }`}
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "#16A34A" }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:0848050626"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: isOpaque ? "#16A34A" : "#ffffff", fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              <Phone className="w-4 h-4" />
              0848 050 626
            </a>
            <button
              onClick={onOpenConsult}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: "#16A34A", fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Đăng ký tư vấn
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2.5 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
            style={{ color: isOpaque ? "#1E293B" : "#ffffff" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-white shadow-xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-20 flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active ? "bg-green-50 text-[#16A34A]" : "text-[#1E293B] hover:bg-gray-50"
                  }`}
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href="tel:0848050626"
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#16A34A]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                <Phone className="w-4 h-4" />
                0848 050 626
              </a>
              <button
                onClick={() => { setMenuOpen(false); onOpenConsult?.(); }}
                className="w-full mt-2 px-4 py-3 rounded-lg text-sm font-semibold text-white"
                style={{ background: "#16A34A", fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Đăng ký tư vấn miễn phí
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
