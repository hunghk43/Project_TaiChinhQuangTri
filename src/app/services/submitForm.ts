/**
 * Gửi dữ liệu form tư vấn về Google Sheet qua Apps Script webhook.
 *
 * Cách setup:
 * 1. Vào https://script.google.com → tạo project mới
 * 2. Paste code Apps Script (xem README hoặc hỏi Kiro)
 * 3. Deploy → Web App → Execute as: Me, Access: Anyone
 * 4. Copy URL và paste vào APPS_SCRIPT_URL bên dưới
 */

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || "";

export interface FormData {
  name: string;
  phone: string;
  need: string;
  amount?: string;
  duration?: string;
  product?: string;
  notes?: string;
  source?: string;
}

export async function submitToSheet(data: FormData): Promise<void> {
  if (!APPS_SCRIPT_URL) {
    console.warn("VITE_APPS_SCRIPT_URL chưa được cấu hình. Dữ liệu chưa được gửi.");
    return;
  }

  const payload: FormData = {
    ...data,
    source: "Website Tài Chính Quảng Trị",
  };

  // Dùng no-cors vì Apps Script không set CORS header
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
