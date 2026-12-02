# Brand Governance System

**English · Tiếng Việt**

A polished bilingual workspace for keeping every brand touchpoint consistent. Brand Governance System brings brand identity, digital assets, content compliance, design approvals, and usage history into one warm orange-and-white interface.

**Brand Governance System** là không gian làm việc song ngữ giúp mọi điểm chạm thương hiệu luôn nhất quán. Hệ thống tập trung quản lý nhận diện, tài sản số, tuân thủ nội dung, phê duyệt thiết kế và lịch sử sử dụng trong một giao diện cam–trắng hiện đại.

> **Product name / Tên sản phẩm:** Brandly  
> **Repository:** [Aniworld123/brand-governance-system](https://github.com/Aniworld123/brand-governance-system)

---

## Overview / Tổng quan

### English

Brand Governance System is a responsive front-end application designed for brand, creative, marketing, and communications teams. It provides a single source of truth for approved brand materials and makes review decisions visible and traceable.

The demo works without a backend. Workflow data and language preferences are persisted in the browser with `localStorage`.

### Tiếng Việt

Brand Governance System là ứng dụng front-end responsive dành cho các đội ngũ thương hiệu, sáng tạo, marketing và truyền thông. Hệ thống tạo ra một nguồn dữ liệu thống nhất cho tài liệu thương hiệu đã phê duyệt, đồng thời giúp quá trình đánh giá và ra quyết định trở nên minh bạch, dễ truy vết.

Bản demo hoạt động không cần backend. Dữ liệu quy trình và tùy chọn ngôn ngữ được lưu trong trình duyệt bằng `localStorage`.

---

## Modules / Các module

| Module / Module | English | Tiếng Việt |
| --- | --- | --- |
| **Brand identity / Nhận diện thương hiệu** | Official logo suite, downloadable SVG variants, color palette with copy-to-clipboard, typography, Vietnamese font support, and quick usage rules. | Bộ logo chính thức, tải xuống các phiên bản SVG, bảng màu sao chép nhanh, font chữ, hỗ trợ tiếng Việt và quy tắc sử dụng. |
| **Asset library / Kho tài sản** | Search and filter images, videos, and documents; switch between grid/list views; preview metadata; upload and download assets. | Tìm kiếm và lọc hình ảnh, video, tài liệu; chuyển đổi lưới/danh sách; xem trước thông tin; tải lên và tải xuống tài sản. |
| **Content control / Kiểm soát nội dung** | Review communications by channel, inspect brand checks, view compliance scores, approve content, or request changes with reviewer notes. | Đánh giá nội dung theo kênh, kiểm tra tiêu chí thương hiệu, xem điểm tuân thủ, phê duyệt hoặc yêu cầu chỉnh sửa kèm ghi chú. |
| **Design approvals / Phê duyệt thiết kế** | Track pending, approved, and change-requested designs; review versions and priorities; approve designs or send feedback. | Theo dõi thiếtế chờ duyệt, đã duyệt hoặc cần chỉnh sửa; xem phiên bản, mức ưu tiên và gửi quyết định phê duyệt. |
| **Usage history / Lịch sử sử dụng** | Filter the audit trail by uploads, approvals, and downloads; export activity as CSV. | Lọc lịch sử tải lên, phê duyệt và tải xuống; xuất dữ liệu hoạt động dưới dạng CSV. |
| **Overview / Tổng quan** | Asset statistics, illustrated campaign banner, usage chart, brand health score, approval queue, recent assets, and team activity. | Thống kê tài sản, banner minh họa chiến dịch, biểu đồ sử dụng, điểm sức khỏe thương hiệu, hàng chờ duyệt và hoạt động mới. |

---

## Highlights / Điểm nổi bật

- **Bilingual interface / Giao diện song ngữ:** Instant English–Vietnamese switching with Vietnamese-ready typography. / Chuyển đổi Anh–Việt tức thì, hỗ trợ font chữ tiếng Việt.
- **Bespoke illustrations / Hình minh họa riêng:** Nine custom AI-generated 3D illustrations for the overview, asset library, video stories, campaigns, and approvals. / Chín hình minh họa 3D được tạo riêng cho tổng quan, kho tài sản, video, chiến dịch và phê duyệt.
- **Orange–white design system / Hệ thống thiết kế cam–trắng:** Responsive layouts for desktop, tablet, and mobile. / Bố cục responsive cho desktop, máy tính bảng và điện thoại.
- **Working interactions / Tương tác hoạt động:** Global search, notifications, filters, uploads, reviews, approvals, downloads, clipboard actions, and CSV export. / Tìm kiếm toàn cục, thông báo, bộ lọc, tải lên, đánh giá, phê duyệt, tải xuống, sao chép và xuất CSV.
- **Local persistence / Lưu trữ cục bộ:** Language and workflow data remain available after refresh. / Ngôn ngữ và dữ liệu quy trình được giữ lại sau khi tải lại trang.
- **Accessible foundations / Nền tảng hỗ trợ tiếp cận:** Semantic controls, visible focus states, keyboard-friendly forms, and responsive navigation. / Điều khiển ngữ nghĩa, trạng thái focus rõ ràng, biểu mẫu hỗ trợ bàn phím và điều hướng responsive.

---

## Tech stack / Công nghệ sử dụng

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Lucide React](https://lucide.dev/) icons / biểu tượng
- Custom CSS design system — no UI framework dependency / hệ thống CSS tự xây dựng, không phụ thuộc UI framework
- ESLint + GitHub Actions CI

---

## Getting started / Bắt đầu

### Prerequisites / Yêu cầu

- Node.js 20 or newer / Node.js 20 trở lên
- npm 10 or newer / npm 10 trở lên

### Install and run / Cài đặt và chạy

```bash
git clone https://github.com/Aniworld123/brand-governance-system.git
cd brand-governance-system
npm install
npm run dev
```

**English:** Open the local URL printed by Vite, normally `http://localhost:5173`.  
**Tiếng Việt:** Mở địa chỉ local do Vite cung cấp, thường là `http://localhost:5173`.

### Available scripts / Các lệnh có sẵn

| Command / Lệnh | English | Tiếng Việt |
| --- | --- | --- |
| `npm run dev` | Start the development server. | Khởi động development server. |
| `npm run build` | Type-check and create a production build in `dist/`. | Kiểm tra TypeScript và tạo bản production trong `dist/`. |
| `npm run preview` | Preview the production build locally. | Xem trước bản production trên máy local. |
| `npm run lint` | Run ESLint checks. | Chạy kiểm tra ESLint. |

---

## Project structure / Cấu trúc dự án

```text
brand-governance-system/
├── public/
│   ├── images/                # AI-generated illustrations / hình minh họa AI
│   ├── logos/                 # Official SVG variants / các phiên bản logo SVG
│   ├── brand-guidelines.txt   # Bilingual brand guide / cẩm nang song ngữ
│   └── brand-mark.svg
├── src/
│   ├── App.tsx                # Shell, workflows, module views / khung ứng dụng và module
│   ├── data.ts                # Typed demo data / dữ liệu demo có kiểu
│   ├── i18n.ts                # EN / VI dictionaries / từ điển Anh–Việt
│   ├── types.ts               # Shared domain types / kiểu dữ liệu dùng chung
│   ├── styles.css             # Responsive design system / hệ thống giao diện responsive
│   └── main.tsx
├── .github/workflows/ci.yml   # Build and lint CI / CI build và lint
└── package.json
```

---

## Data and security / Dữ liệu và bảo mật

### English

This repository is a **front-end prototype**. Uploaded file metadata and workflow changes persist in the browser, but files are not uploaded to a server. For production, connect the interface to authenticated APIs, object storage, role-based permissions, malware scanning, immutable audit logs, and a server-side approval policy engine.

Never commit personal access tokens, passwords, private keys, or `.env` files. Use `.env.example` as a non-sensitive template and keep real credentials in a secret manager.

### Tiếng Việt

Repository này là **bản mẫu front-end**. Thông tin tệp tải lên và thay đổi quy trình được lưu trong trình duyệt; tệp thực tế chưa được tải lên máy chủ. Khi triển khai production, cần kết nối API có xác thực, object storage, phân quyền theo vai trò, quét mã độc, nhật ký kiểm toán bất biến và cơ chế phê duyệt phía máy chủ.

Không commit personal access token, mật khẩu, private key hoặc tệp `.env`. Chỉ sử dụng `.env.example` làm mẫu không chứa thông tin nhạy cảm; thông tin xác thực thật phải được lưu trong secret manager.

---

## Production roadmap / Lộ trình phát triển production

1. **Identity and access / Danh tính và truy cập:** Add SSO, roles, teams, and granular permissions. / Bổ sung SSO, vai trò, nhóm và phân quyền chi tiết.
2. **Asset infrastructure / Hạ tầng tài sản:** Connect S3-compatible storage with signed uploads/downloads and image renditions. / Kết nối lưu trữ tương thích S3, URL ký và nhiều kích thước ảnh.
3. **Advanced review / Đánh giá nâng cao:** Add version comparison, annotation, approval policies, and legal hold. / Bổ sung so sánh phiên bản, chú thích, chính sách phê duyệt và legal hold.
4. **Integrations / Tích hợp:** Connect DAM, CMS, social publishing tools, and webhooks. / Kết nối DAM, CMS, công cụ đăng mạng xã hội và webhook.
5. **Enterprise operations / Vận hành doanh nghiệp:** Add server-side search, analytics, retention policies, and audit export. / Bổ sung tìm kiếm phía máy chủ, phân tích, chính sách lưu trữ và xuất nhật ký kiểm toán.

---

## License / Giấy phép

**English:** No license has been specified yet. Contact the repository owner before reusing or distributing the source code.  
**Tiếng Việt:** Repository chưa chỉ định giấy phép. Vui lòng liên hệ chủ repository trước khi tái sử dụng hoặc phân phối mã nguồn.