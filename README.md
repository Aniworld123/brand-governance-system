# Brand Governance System

A polished, bilingual **English / Tiếng Việt** workspace for keeping every brand touchpoint consistent. The interface uses a warm orange-and-white visual system and includes interactive asset management, content compliance, design approvals, and a complete activity trail.

> Product name in the UI: **Brandly** · Built as a responsive front-end application with persistent browser storage.

## Modules

| Module | What it does |
| --- | --- |
| **Brand identity** | Official logo suite, downloadable SVG variants, color palette with copy-to-clipboard, typography, Vietnamese font support, and quick usage rules. |
| **Asset library** | Search and filter approved images, videos, and documents; switch between grid/list views; preview metadata; upload new assets; download assets. |
| **Content control** | Review communications by channel, inspect a four-point brand checklist, view compliance scores, approve content, or request changes with reviewer notes. |
| **Design approvals** | Track pending, approved, and change-requested designs; review versions and priorities; approve designs or send feedback. |
| **Usage & approval history** | Filter the audit trail by uploads, approvals, and downloads; export activity as CSV. |
| **Overview** | Asset statistics, usage chart, brand health score, approval queue, recent assets, and team activity. |

### Experience details

- **Bilingual UI:** instant EN / VI switching, including Vietnamese-ready typography.
- **Bespoke illustrations:** custom AI-generated 3D artwork for the overview, asset library, video stories, campaigns, and approval workflows.
- **Orange–white design system:** responsive desktop, tablet, and mobile layouts.
- **Working interactions:** global search, notifications, filters, uploads, content review, design decisions, downloads, clipboard actions, and CSV export.
- **Local persistence:** language and workflow data are stored in `localStorage`; no backend is required for the demo.
- **Accessible foundations:** semantic controls, visible focus states, keyboard-friendly dialogs and forms, and responsive navigation.

## Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Lucide React](https://lucide.dev/) icons
- Custom CSS design system — no UI framework dependency
- ESLint + GitHub Actions CI

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Install and run

```bash
git clone https://github.com/Aniworld123/brand-governance-system.git
cd brand-governance-system
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

### Lint

```bash
npm run lint
```

## Project structure

```text
brand-governance-system/
├── public/
│   ├── logos/                 # Downloadable official SVG logo variants
│   ├── brand-guidelines.txt   # Bilingual brand guide
│   └── brand-mark.svg
├── src/
│   ├── App.tsx                # Application shell, workflows, and module views
│   ├── data.ts                # Typed demo data
│   ├── i18n.ts                # Complete EN / VI dictionaries
│   ├── types.ts               # Shared domain types
│   ├── styles.css             # Responsive orange–white design system
│   └── main.tsx
├── .github/workflows/ci.yml   # Build and lint on push / pull request
└── package.json
```

## Data and security

This repository is a **front-end prototype**. Uploaded file metadata and workflow changes persist in the browser, but files are not uploaded to a server. For production, connect the UI to authenticated APIs, object storage, role-based permissions, malware scanning, immutable audit logs, and a real approval policy engine.

Never commit personal access tokens, passwords, private keys, or `.env` files. Use `.env.example` as a non-sensitive template and keep real credentials in a secret manager.

## Suggested production roadmap

1. Add SSO, roles, teams, and granular permissions.
2. Connect S3-compatible storage with signed uploads/downloads and image renditions.
3. Add version comparison, annotation, approval policies, and legal hold.
4. Integrate DAM/CMS/social publishing tools and webhooks.
5. Add server-side search, analytics, retention policies, and audit export.

---

## Giới thiệu tiếng Việt

**Brand Governance System** là giao diện quản trị thương hiệu song ngữ Anh–Việt, tông cam–trắng. Ứng dụng gồm quản lý bộ nhận diện, kho hình ảnh/video/tài liệu, kiểm soát nội dung truyền thông, phê duyệt thiết kế và lịch sử sử dụng.

Các thao tác chính đều có thể dùng ngay trên giao diện và dữ liệu demo được lưu bằng `localStorage`. Đây là bản front-end; khi triển khai production cần bổ sung backend, xác thực, phân quyền, lưu trữ tệp và nhật ký kiểm toán phía máy chủ.

**Chạy dự án:** `npm install` → `npm run dev` → mở địa chỉ do Vite cung cấp.