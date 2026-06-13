import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FABButton } from "./components/FABButton";
import { ConsultationModal } from "./components/ConsultationModal";
import { HomePage } from "./pages/HomePage";
import { LoanPage } from "./pages/LoanPage";
import { BankCardPage } from "./pages/BankCardPage";
import { NewsPage } from "./pages/NewsPage";
import { FAQPage } from "./pages/FAQPage";
import { ContactPage } from "./pages/ContactPage";

function ScrollToTop() {
  const location = useLocation();
  const prev = useState(location.pathname)[0];
  if (prev !== location.pathname) window.scrollTo(0, 0);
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
    <>
      <Layout onOpenConsult={openConsult}>
        <Routes>
          <Route path="/" element={<HomePage onOpenConsult={openConsult} />} />
          <Route path="/vay-tieu-dung" element={<LoanPage onOpenConsult={openConsult} />} />
          <Route path="/the-ngan-hang" element={<BankCardPage onOpenConsult={openConsult} />} />
          <Route path="/tin-tuc" element={<NewsPage onOpenConsult={openConsult} />} />
          <Route path="/ho-tro" element={<FAQPage onOpenConsult={openConsult} />} />
          <Route path="/lien-he" element={<ContactPage onOpenConsult={openConsult} />} />
          <Route path="*" element={<HomePage onOpenConsult={openConsult} />} />
        </Routes>
      </Layout>
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
