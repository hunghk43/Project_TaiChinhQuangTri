🎯 MỤC TIÊU DỰ ÁN
Thiết kế UI/UX hoàn chỉnh cho website Tài Chính Quảng Trị — kênh tư vấn và kết nối sản phẩm tài chính (vay tiêu dùng, thẻ ngân hàng) tại tỉnh Quảng Trị, Việt Nam. Đây là bản rebuild toàn bộ từ đầu, tập trung vào sự tin tưởng, chuyên nghiệp và chuyển đổi khách hàng (lead generation).

🎨 ĐỊNH HƯỚNG THIẾT KẾ
Phong cách: Clean Financial — tối giản chuyên nghiệp, truyền cảm giác an toàn và đáng tin cậy. Lấy cảm hứng từ phong cách fintech hiện đại kết hợp yếu tố địa phương Việt Nam.
Màu sắc chính:

Primary: #16A34A (xanh lá — màu thương hiệu gốc, tượng trưng tài chính lành mạnh)
Secondary: #0F4C2A (xanh đậm — tạo độ sâu)
Accent: #F59E0B (vàng amber — CTA nổi bật)
Neutral: #F8FAFC (nền sáng), #1E293B (chữ chính)
White: #FFFFFF

Typography:

Display/Heading: Be Vietnam Pro (Bold 700, SemiBold 600)
Body: Be Vietnam Pro (Regular 400, Medium 500)
Size scale: 12 / 14 / 16 / 18 / 24 / 32 / 40 / 56px

Border radius: 8px (button, input), 12px (card nhỏ), 16px (card lớn), 24px (hero card)
Shadow system:

Sm: 0 1px 3px rgba(0,0,0,0.08)
Md: 0 4px 16px rgba(0,0,0,0.10)
Lg: 0 12px 40px rgba(0,0,0,0.12)


📐 LAYOUT & BREAKPOINTS

Desktop: 1440px (max-width content: 1200px)
Tablet: 768px
Mobile: 375px

Grid: 12 cột, gutter 24px (desktop) / 16px (mobile)

🗺️ SƠ ĐỒ TRANG (SITEMAP)
Tài Chính Quảng Trị
├── Trang chủ (index)
├── Vay tiêu dùng
├── Thẻ ngân hàng
├── Tin tức  ← TRANG MỚI
├── Hỗ trợ / FAQ
├── Liên hệ
└── (Phụ) Chính sách bảo mật / Điều khoản / Miễn trừ trách nhiệm

🧩 COMPONENT SYSTEM (cần thiết kế)
1. NAVIGATION BAR

Logo trái: "Tài Chính Quảng Trị" + icon lá xanh
Menu giữa (desktop): Vay tiêu dùng | Thẻ ngân hàng | Tin tức | Hỗ trợ | Liên hệ
CTA phải: Button Đăng ký tư vấn (màu Primary xanh lá)
Mobile: Hamburger menu, kéo từ phải ra
Trạng thái: Default / Scrolled (có shadow nhẹ, bg trắng) / Active tab (underline xanh)

2. FOOTER

4 cột: Giới thiệu + Dịch vụ + Hỗ trợ + Kết nối nhanh
Hotline nổi bật: 0848 050 626
Icon Zalo
Disclaimer pháp lý (chữ nhỏ)
Copyright © 2026

3. PRODUCT CARD (dùng cho vay & thẻ)

Logo đối tác (trên cùng)
Tên sản phẩm + badge (ví dụ: "Nổi bật", "100% online")
3 thông số: Hạn mức / Kỳ hạn / Giải ngân
Tag list: chip nhỏ (Không thế chấp / Online 100% / v.v.)
2 button: Đăng ký ngay (primary) + Xem chi tiết (outline)

4. POPUP FORM TƯ VẤN

Overlay tối mờ
Card trắng, border-radius 16px
Fields: Họ tên / SĐT / Nhu cầu (select)
Checkbox đồng ý chính sách
Button Nhận tư vấn miễn phí
Nút X đóng

5. POPUP ZALO QR

Avatar tư vấn viên (Hoàng Thị Mai Anh)
QR code Zalo
Nút Mở Zalo

6. FAB BUTTON (Fixed Action Button)

Icon điện thoại ☎ góc phải dưới
Click mở popup form

7. ACCORDION FAQ

Question row (border bottom)
Expand/collapse với icon mũi tên
Answer text khi mở

8. BADGE / CHIP

Nổi bật: nền xanh nhạt, chữ xanh
Online: nền tím nhạt
Nhanh: nền cam nhạt

9. STAT CARD

Số lớn đậm (ví dụ: "5.000+")
Label mô tả bên dưới
Dùng trong grid 2x2 hoặc hàng ngang

10. STEP CARD (quy trình)

Số thứ tự lớn (01, 02, 03, 04) màu xanh nhạt
Title ngắn
Mô tả 1-2 dòng
Mũi tên kết nối giữa các bước

11. NEWS CARD (cho trang tin tức)

Thumbnail ảnh (4:3)
Category tag (ví dụ: "Vay tiêu dùng")
Tiêu đề bài (2 dòng)
Ngày đăng + thời gian đọc


📄 CHI TIẾT TỪNG TRANG

TRANG 1: TRANG CHỦ (index)
Section 1 — HERO BANNER (FULL MÀNG HÌNH)

⚠️ Yêu cầu đặc biệt: Hero phải full viewport (100vh), hình nền phủ toàn màn hình


Background: Ảnh phòng khách/gia đình Việt Nam mờ overlay gradient xanh rgba(15,76,42,0.72) từ trái sang
Layout: 2 cột — Trái (nội dung text + CTA), Phải (ảnh float hoặc card thông tin nổi)
Nội dung trái:

Badge nhỏ: "Tư vấn miễn phí · Bảo mật thông tin"
H1: "Tư vấn giải pháp tài chính phù hợp tại Quảng Trị"
Sub: "So sánh vay tiêu dùng, mở tài khoản ngân hàng — miễn phí tư vấn"
2 Button: Đăng ký tư vấn miễn phí (Primary) + Xem sản phẩm (outline trắng)


Nội dung phải: Card nổi trắng nhỏ với 3 số liệu nhanh (10+ đối tác / 1h giải ngân / 5.000+ khách)
Mobile: Stack dọc, ảnh thu nhỏ phía trên, text bên dưới

Section 2 — STATS BAR

Nền xanh đậm #0F4C2A
5 số liệu ngang: 10+ Tổ chức / 2 Tỷ Hạn mức / 1 Giờ Giải ngân / 5.000+ Khách / 34 Tỉnh
Separator dọc mỏng giữa các stat

Section 3 — DỊCH VỤ CHÍNH

H2: "Bạn đang cần hỗ trợ gì?"
3 card dọc hoặc 3 cột: Vay tiêu dùng / Thẻ & tài khoản / Tư vấn cá nhân
Mỗi card: Icon to + tiêu đề + mô tả + link "Xem sản phẩm →"

Section 4 — VÌ SAO CHỌN

H2: "Vì sao nên tham khảo tại Tài Chính Quảng Trị?"
Grid 3x2 hoặc 2x3 — 6 điểm mạnh, mỗi ô có icon + title + mô tả ngắn

Section 5 — SẢN PHẨM NỔI BẬT

H2: "Sản phẩm nổi bật"
3 Product Card ngang (FE Credit, SHB Finance, TNEX)
Link "Xem tất cả sản phẩm →"

Section 6 — QUY TRÌNH 4 BƯỚC

H2: "Quy trình tư vấn đơn giản"
4 Step Card ngang có mũi tên kết nối

Section 7 — LƯU Ý AN TOÀN

Nền xám nhạt #F1F5F9
H2: "Lưu ý an toàn trước khi đăng ký"
Grid 3x2 — 6 lưu ý, icon cảnh báo nhỏ

Section 8 — FAQ NGẮN

H2: "Câu hỏi thường gặp"
5 accordion items

Section 9 — CTA CUỐI TRANG

Nền gradient xanh
H2 + sub text
Button lớn + Hotline + Zalo

Section 10 — ĐỐI TÁC

Logo grid (12 logo): VIB, Lotte, MB, PVcomBank, VPBank, UOB, FE Credit, SHB, TNEX, F88, Mirae, Sawad
Có thể làm dạng scroll marquee


TRANG 2: VAY TIÊU DÙNG
Hero: Full màn hình (100vh), ảnh nền liên quan tài chính/vay tiền, overlay xanh

H1: "Sản phẩm vay tiêu dùng tại Quảng Trị"
Sub text + 2 CTA button

Section danh sách nhanh:

Row logo 7+ đối tác cuộn ngang
Filter tabs: Tất cả / Công ty tài chính / Ngân hàng / Hỗ trợ nhanh / Cầm cố

Section danh sách sản phẩm:

Grid 2 hoặc 3 cột — Product Card
7 sản phẩm: FE Credit, SHB Finance, TNEX, VIB Cash Loan, Lotte Finance, Sawad, F88
Card "Không biết chọn sản phẩm nào?" — CTA tư vấn

Section quy trình + lưu ý + FAQ + CTA cuối (tương tự trang chủ, đơn giản hơn)

TRANG 3: THẺ NGÂN HÀNG
Hero: Full màn hình, ảnh thẻ ngân hàng/ví điện tử

H1: "Mở tài khoản & thẻ ngân hàng online"

Section danh sách sản phẩm:

Product Card cho: MB Bank, VPBank, UOB, VIB, TNEX (tài khoản số)
Layout tương tự trang vay tiêu dùng


TRANG 4: TIN TỨC ← TRANG MỚI
Hero: Compact (không full màn hình — chiều cao 300-400px), background gradient xanh nhạt

Breadcrumb: Trang chủ > Tin tức
H1: "Tin tức & Kiến thức Tài Chính"
Search bar nổi bật

Layout chính:

2/3 trái: Grid bài viết (2 cột x nhiều hàng)
1/3 phải: Sidebar cố định

Box "Danh mục": Tất cả / Vay tiêu dùng / Ngân hàng & Thẻ / Kiến thức tài chính / Tin tức thị trường
Box "Bài viết nổi bật" (top 3)
Box CTA tư vấn (nhỏ gọn)



News Card (mỗi bài):

Thumbnail ảnh trên
Category tag màu
Tiêu đề 2 dòng (font 16-18px, đậm)
Excerpt 2 dòng (chữ mờ)
Ngày đăng + icon đồng hồ + thời gian đọc

Pagination: Số trang ở cuối
Mobile: Stack dọc — sidebar lên trên (collapsed), danh sách bài bên dưới

TRANG 5: HỖ TRỢ / FAQ
Hero compact: 300px, gradient xanh

H1: "Trung tâm hỗ trợ"
Search bar tìm câu hỏi

Section FAQ phân nhóm:

Tab hoặc sidebar lọc: Tất cả / Về dịch vụ / Vay tiêu dùng / Thẻ ngân hàng / Bảo mật
Accordion list — nhiều hơn trang chủ (10-15 câu)

Section liên hệ nhanh:

3 card: Gọi điện / Zalo / Gửi form


TRANG 6: LIÊN HỆ
Hero compact: 300px

H1: "Liên hệ tư vấn"

Layout 2 cột:

Trái: Form đầy đủ (Họ tên / SĐT / Email / Nhu cầu / Ghi chú)
Phải: Thông tin liên hệ — Hotline, Zalo QR, địa chỉ, giờ làm việc


🔄 STATES & INTERACTIONS (cần thiết kế)
Mỗi interactive element cần đủ 3-4 state:
ElementStates cần thiết kếButton PrimaryDefault / Hover / Active / DisabledButton OutlineDefault / Hover / ActiveInput fieldEmpty / Focus / Filled / ErrorProduct CardDefault / Hover (shadow nhẹ, scale lên)Nav linkDefault / Hover / ActiveAccordionClosed / OpenPopupẨn / Hiện (animate slide-up)FAB buttonDefault / Hover (scale) / Pulse animation

📱 MOBILE FIRST NOTES

Navbar: Logo trái + Hamburger phải, slide-out menu
Hero: Text và button xếp dọc, ảnh nền vẫn giữ, chiều cao 100svh
Product cards: 1 cột, scroll dọc
Stats bar: Grid 2x3 (mobile) thay vì hàng ngang
Footer: Stack dọc, accordion từng nhóm link