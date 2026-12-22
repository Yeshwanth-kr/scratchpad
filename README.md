# ScratchPad

An interactive, browser-based whiteboard and vector drawing app (inspired by Excalidraw) built with **React**, **TypeScript**, **Vite**, **HTML5 Canvas**, and **Rough.js** for a sketchy, hand-drawn aesthetic.

**Live Demo:** [https://scratchpad.yeshwanth.net](https://scratchpad.yeshwanth.net)

![ScratchPad — Interactive Whiteboard & Vector Drawing App](public/og-preview.png)

> **Note:** This app is designed for desktop/mouse interaction with a focus on core canvas drawing logic, manipulation, and DevSecOps engineering rather than mobile responsiveness.

---

## Features

- **Drawing Tools:** Freehand pencil (`perfect-freehand`), lines, rectangles, and editable text.
- **Select, Move & Resize:** Click and drag elements to reposition them, or drag corners to resize lines and rectangles.
- **Inline Text Editing:** Click directly on the canvas to place new text or edit existing labels.
- **Pan & Zoom:** Zoom in/out with `Ctrl + Scroll` or toolbar controls; pan across the canvas by holding `Space + Drag` or using the middle mouse button.
- **Undo / Redo History:** Robust history stack powered by a custom `useHistory` hook.
- **SEO & Agent Ready:** Includes Open Graph/Twitter Card previews, JSON-LD structured data, `robots.txt`, `sitemap.xml`, `llms.txt`, and an ARD v0.91 manifest (`/.well-known/ard.json`).

### Keyboard Shortcuts

| Action | Shortcut |
| :--- | :--- |
| **Pan Canvas** | `Space` + Drag (or Middle Mouse Button) |
| **Undo** | `Ctrl + Z` |
| **Redo** | `Ctrl + Y` or `Ctrl + Shift + Z` |
| **Zoom In** | `Ctrl + Plus` (or `Ctrl + Scroll Up`) |
| **Zoom Out** | `Ctrl + Minus` (or `Ctrl + Scroll Down`) |

---

## Tech Stack

### Frontend & Graphics
- **Core:** React 19, TypeScript 6, Vite 8
- **Canvas & Drawing:** HTML5 Canvas, Rough.js, `perfect-freehand`
- **UI & Styling:** CSS, Material UI, Emotion, React Icons, Tippy.js

### Quality Assurance & Testing
- **Unit/Component Testing:** Vitest
- **E2E Testing:** Cypress & Testing Library
- **Code Quality:** ESLint v10 (Flat Config System with `--max-warnings 0`)
- **Performance:** Lighthouse CI

### DevOps & Infrastructure
- **CI/CD:** GitHub Actions (parallelized testing, security audit, and deployment)
- **Containerization:** Docker & Docker Compose
- **Security:** Dependabot & `npm overrides` for zero-vulnerability posture
- **Hosting:** Vercel Edge Network (`https://scratchpad.yeshwanth.net`)

---

## Project Structure

```text
├── .github/
│   ├── workflows/
│   │   ├── dependabot-auto-merge.yml   # Auto-merge verified Dependabot PRs
│   │   ├── devops.yml                  # CI lint, tests, build & audit
│   │   └── pipeline.yml                # Production deploy pipeline
│   └── dependabot.yml                  # Automated npm, Docker & Actions updates
├── cypress/
│   ├── e2e/                            # E2E tests (line, rectangle, pencil, text)
│   ├── fixtures/                       # Cypress test fixtures
│   └── support/                        # Custom commands & support setup
├── public/
│   ├── .well-known/
│   │   └── ard.json                    # Agentic Resource Discovery (ARD v0.91) manifest
│   ├── apple-touch-icon.png            # iOS home screen icon (180x180)
│   ├── favicon.ico                     # Multi-resolution favicon
│   ├── favicon-96x96.png               # High-resolution PNG favicon
│   ├── llms.txt                        # Machine-readable summary for AI agents
│   ├── og-preview.png                  # Social preview banner (1200x630)
│   ├── robots.txt                      # Crawler directives
│   ├── site.webmanifest                # Web app manifest
│   ├── sitemap.xml                     # XML sitemap for search engine indexing
│   ├── web-app-manifest-192x192.png    # PWA icon (192x192)
│   └── web-app-manifest-512x512.png    # PWA icon (512x512)
├── src/
│   ├── components/
│   │   ├── action-bar/                 # Undo, redo & zoom controls
│   │   ├── control-panel/              # Tool selection panel
│   │   └── info/                       # Help & shortcuts modal
│   ├── hooks/
│   │   ├── useHistory.ts               # Undo/redo state history hook
│   │   └── usePressedKeys.ts           # Keyboard shortcut listener hook
│   ├── utilities/                      # Geometry, hit-detection & Rough.js drawing helpers
│   ├── App.tsx                         # Main canvas & interaction controller
│   ├── types.ts                        # Shared TypeScript definitions
│   └── main.tsx                        # Vite React entry point
├── index.html                          # Entry HTML with SEO, OG & JSON-LD metadata
├── eslint.config.js                    # ESLint v10 ESM flat configuration
├── package.json                        # Dependencies and scripts (Node >=22)
├── tsconfig.json                       # TypeScript configuration
├── vite.config.ts                      # Vite bundler configuration
├── cypress.config.ts                   # Cypress E2E configuration
├── vercel.json                         # Vercel routing, rewrites & security headers
├── Dockerfile                          # Multi-stage production container build
├── docker-compose.yml                  # Local container runner
├── .dockerignore                       # Docker build context exclusions
├── .npmrc                              # npm configuration
├── LICENSE                             # MIT License
└── README.md                           # Project documentation
```

---

## Local Development

### Prerequisites
- **Node.js** `>= 22.0.0`
- **npm**

### Option 1: Run with Vite
```bash
# 1. Clone the repository
git clone https://github.com/Yeshwanth-kr/scratchpad.git
cd scratchpad

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser to view the application.

### Option 2: Run with Docker Compose
```bash
docker compose up --build -d
```

Then open `http://localhost:5173` (or the mapped port defined in `docker-compose.yml`). To stop the container:

```bash
docker compose down
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server |
| `npm run lint` | Runs ESLint v10 with `--max-warnings 0` |
| `npm run tscheck` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run test` | Runs unit tests with Vitest |
| `npm run cy:open` | Opens the Cypress E2E test runner |
| `npm run build` | Type-checks and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for verification |

---

## DevOps & Automation

- **CI/CD Orchestration:** GitHub Actions workflows for linting, testing, building, and deploying verified artifacts to Vercel.
- **DevSecOps:** Automated security auditing with `npm overrides` resolving high-severity ReDoS vulnerabilities in transitive dependencies.
- **Infrastructure as Code:** Docker & Docker Compose provide consistent environments across development and production.
- **Performance Budgets:** Lighthouse CI audits Core Web Vitals (`LCP`, `TBT`) on every deployment.
- **Dependency Hygiene:** Dependabot proactively keeps npm, Docker, and GitHub Actions dependencies up to date.

---

## What I Learned

- **History State Management (`useHistory`):** Tracking canvas snapshots cleanly for undo/redo operations.
- **Coordinates & Geometry:** Hit-testing points against lines and rectangles using distance and bounds math.
- **Rough.js & `perfect-freehand`:** Rendering hand-drawn shapes and converting raw stroke points into smooth SVG paths (`getSvgPathFromStroke`).
- **React Rendering (`useLayoutEffect`):** Synchronizing canvas redraws before browser paint to avoid visual flicker.
- **Advanced Input Handling:** Managing `wheel` events and modifier keys for responsive panning and zooming.

---

## Future Improvements

- Add more colors to the color picker.
- Add additional tools (circle, eraser, triangles, stars).
- Expand text formatting options (font size, font color).
- Add light/dark theme switching.
- Replace remaining `any` types on Rough.js elements with strict TypeScript types.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Author

**V Yeshwanth Krishna**  
Portfolio: [https://yeshwanth.net](https://yeshwanth.net)  
GitHub: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)