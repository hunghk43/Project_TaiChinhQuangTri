import { Phone } from "lucide-react";

interface FABButtonProps {
  onClick: () => void;
}

export function FABButton({ onClick }: FABButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg text-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group"
      style={{ background: "#16A34A" }}
      title="Đăng ký tư vấn"
    >
      <Phone className="w-6 h-6" />
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: "#16A34A" }} />
    </button>
  );
}
