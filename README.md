![Tài Chính Quảng Trị](src/assets/images/banner.jpg)

# 💰 Tài Chính Quảng Trị

> Kênh tư vấn và kết nối sản phẩm tài chính uy tín tại tỉnh Quảng Trị, Việt Nam.  
> Miễn phí tư vấn · Bảo mật thông tin · Hỗ trợ đa kênh

🌐 **Live:** [taichinhqtri.vercel.app](https://www.taichinhquangtri.com.vn/)

---

## 📌 Giới thiệu

**Tài Chính Quảng Trị** là website tư vấn tài chính cá nhân dành cho người dân tỉnh Quảng Trị. Website cung cấp thông tin so sánh các sản phẩm vay tiêu dùng, mở tài khoản ngân hàng từ các tổ chức tín dụng uy tín, giúp người dùng đưa ra quyết định tài chính phù hợp.

- ✅ Tư vấn miễn phí, không thu phí từ khách hàng
- ✅ So sánh 10+ sản phẩm vay tiêu dùng & thẻ ngân hàng
- ✅ Kết nối trực tiếp với chuyên viên tư vấn qua Zalo, điện thoại
- ✅ Dữ liệu form tư vấn tự động lưu về Google Sheet

---

## 🛠️ Tech Stack

| Công nghệ | Mô tả |
|-----------|-------|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite 6** | Build tool |
| **Tailwind CSS v4** | Styling |
| **Framer Motion** | Scroll animations |
| **React Router v7** | Client-side routing |
| **Radix UI** | Accessible components |
| **Google Apps Script** | Form data → Google Sheet |
| **Vercel** | Hosting & deployment |

---

## 📂 Cấu trúc dự án

```
src/
├── app/
│   ├── components/
│   │   ├── animations.tsx        # Framer Motion components
│   │   ├── ConsultationModal.tsx # Modal đăng ký tư vấn
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductDetailModal.tsx
│   │   └── NewsCard.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LoanPage.tsx          # Vay tiêu dùng
│   │   ├── BankCardPage.tsx      # Thẻ & tài khoản ngân hàng
│   │   ├── NewsPage.tsx          # Tin tức (3 trang)
│   │   ├── FAQPage.tsx           # Hỗ trợ
│   │   └── ContactPage.tsx       # Liên hệ
│   └── services/
│       └── submitForm.ts         # Gửi data về Google Sheet
├── assets/
│   └── images/                   # Logo đối tác, ảnh chuyên viên
└── styles/
```

---

## 🚀 Cài đặt & chạy local

```bash
# Clone repo
git clone https://github.com/hunghk43/Project_TaiChinhQuangTri.git
cd Project_TaiChinhQuangTri

# Cài dependencies
npm install

# Tạo file .env
cp .env.example .env
# Điền VITE_APPS_SCRIPT_URL vào .env

# Chạy dev server
npm run dev
```

---

## ⚙️ Cấu hình Google Sheet

1. Tạo Google Sheet mới, thêm header: `Thời gian | Họ tên | Điện thoại | Nhu cầu | Khoản vay | Thời hạn | Sản phẩm | Ghi chú | Nguồn`
2. Vào **Extensions → Apps Script**, paste code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(), data.name, data.phone, data.need,
    data.amount || "", data.duration || "",
    data.product || "", data.notes || "",
    data.source || "Website"
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy → Web App** → Execute as: Me → Access: Anyone → Copy URL
4. Paste URL vào `.env`:
```
VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
```

---

## 🌍 Deploy

Project tự động deploy lên Vercel khi push lên nhánh `main`.

Thêm Environment Variable trên Vercel:
- Key: `VITE_APPS_SCRIPT_URL`
- Value: URL Apps Script

---

## 📞 Liên hệ

**Hoàng Thị Mai Anh** — Chuyên viên tư vấn tài chính  
📱 Hotline: **0848 050 626**  
💬 Zalo: [zalo.me/0977216260](https://zalo.me/0977216260)  
📍 Tỉnh Quảng Trị, Việt Nam

---

© 2026 Tài Chính Quảng Trị. All rights reserved.
