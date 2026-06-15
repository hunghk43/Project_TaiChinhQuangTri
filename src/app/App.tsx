import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FABButton } from "./components/FABButton";
import { ConsultationModal } from "./components/ConsultationModal";
import { HomePage } from "./pages/HomePage";
import { LoanPage } from "./pages/LoanPage";
import { BankCardPage } from "./pages/BankCardPage";
import { ProductPage } from "./pages/ProductPage";
import { NewsPage } from "./pages/NewsPage";
import { ArticlePage } from "./pages/ArticlePage";
import { FAQPage } from "./pages/FAQPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfUsePage } from "./pages/TermsOfUsePage";
import { DisclaimerPage } from "./pages/DisclaimerPage";
import { NotFoundPage } from "./pages/NotFoundPage";





function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Layout({ children, onOpenConsult }: { children: React.ReactNode; onOpenConsult: () => void }) {
  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <Navbar onOpenConsult={onOpenConsult} />
      <main className="flex-1">{children}</main>
      <Footer />
      <FABButton onClick={onOpenConsult} />
      
    </div>
  );
}

function AppRoutes() {
  const [modalOpen, setModalOpen] = useState(false);
  const openConsult = () => setModalOpen(true);

  return (
    <Layout onOpenConsult={openConsult}>
        <Routes>
          <Route path="/" element={<HomePage onOpenConsult={openConsult} />} />
          <Route path="/vay-tieu-dung" element={<LoanPage onOpenConsult={openConsult} />} />
          <Route path="/vay-tieu-dung/:slug" element={<ProductPage onOpenConsult={openConsult} />} />
          <Route path="/the-ngan-hang" element={<BankCardPage onOpenConsult={openConsult} />} />
          <Route path="/the-ngan-hang/:slug" element={<ProductPage onOpenConsult={openConsult} />} />
          <Route path="/tin-tuc" element={<NewsPage onOpenConsult={openConsult} />} />
          <Route path="/tin-tuc/:slug" element={<ArticlePage onOpenConsult={openConsult} />} />
          <Route path="/ho-tro" element={<FAQPage onOpenConsult={openConsult} />} />
          <Route path="/lien-he" element={<ContactPage onOpenConsult={openConsult} />} />
          <Route path="/chinh-sach" element={<PrivacyPolicyPage />} />
          <Route path="/dieu-khoan" element={<TermsOfUsePage />} />
          <Route path="/mien-tru" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}
