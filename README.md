# Kritika Bhachawat Jain — Professional Portfolio

Product Management | Product Analytics | Business Analytics | AI & Strategy

**Live site:** https://kritikabhachawat-tech.github.io/cspo/
**Repository:** `kritikabhachawat-tech/cspo` · branch `main`

Built with React 19, TypeScript, Vite 8, Tailwind CSS 3, Framer Motion, Lucide React and Recharts. No API keys or backend are required.

---

## 1. Run it locally (Mac)

You need Node.js 20.19 or newer (22 LTS recommended). Check with `node -v`. If it is missing, install it from https://nodejs.org or with Homebrew: `brew install node@22`.

```bash
cd ~/Downloads/Kritika_Professional_Portfolio_GitHub   # wherever you unzipped it
npm install          # install dependencies (first time only)
npm run dev          # start the dev server
```

Open the address shown in Terminal — it will be **http://localhost:5173/cspo/** (note the `/cspo/` at the end).

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Local development server with live reload                       |
| `npm run typecheck` | TypeScript checks only                                          |
| `npm run build`     | Type-check + production build into `dist/` (plus SEO route pages and sitemap) |
| `npm run preview`   | Serve the production build at http://localhost:4173/cspo/       |

---

## 2. Upload to GitHub

### Option A — GitHub website (no Terminal)

1. Open https://github.com/kritikabhachawat-tech/cspo.
2. **Add file → Upload files**.
3. Drag in **everything inside** the unzipped folder (not the folder itself), so `package.json` sits at the top level of the repository.
   The `.github` folder is hidden in Finder: press **Cmd + Shift + .** to show hidden files, then include `.github` and `.gitignore`.
4. Commit directly to `main`.

### Option B — Terminal

```bash
cd ~/Downloads
git clone https://github.com/kritikabhachawat-tech/cspo.git
cp -R Kritika_Professional_Portfolio_GitHub/. cspo/
cd cspo
git add .
git commit -m "Add professional portfolio"
git push origin main
```

If the repository already contains old files you no longer want, delete them before committing.

---

## 3. Turn on GitHub Pages (one time)

1. Repository → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or open **Actions → Deploy portfolio to GitHub Pages → Run workflow**).
4. When the workflow turns green (about 1–2 minutes), the site is live at
   **https://kritikabhachawat-tech.github.io/cspo/**

The workflow (`.github/workflows/deploy.yml`) installs dependencies with `npm ci`, runs `npm run build` and deploys `dist/` using the official `actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5` and `actions/deploy-pages@v5`. Every push to `main` redeploys automatically.

---

## 4. Editing content

All content lives in `src/data/` — no component changes needed.

| File | Contains |
| --- | --- |
| `site.ts` | Name, headline, intro, target roles, **portrait** and **resume** switches |
| `experience.ts` | Internships and leadership |
| `skills.ts` | Skill categories |
| `projects.ts` | The eight projects (all 12 detail sections) |
| `caseStudies.ts` | The five case studies |
| `education.ts` | Education and certifications |

### Project status — please review

Every project is currently labelled **Conceptual**, because no finished outputs were supplied. When a project is actually done:

1. Set `status: 'Completed'` (or `'In Progress'`).
2. Replace `findings` and `results` with real outcomes — the page headings switch automatically from "Hypotheses" / "Success Criteria" to "Findings" / "Results".
3. Add screenshots to `public/projects/` and list them, e.g. `screenshots: [{ src: 'projects/churn-roc.png', alt: 'ROC curve of the churn model' }]`.
4. Add `repositoryUrl` **only** if a real public repository exists.

### Portrait

Add an approved photo as `public/portrait.jpg` (portrait orientation, ~960×1120 px) and set `portrait: 'portrait.jpg'` in `src/data/site.ts`. Until then a KBJ monogram is shown.

### Resume download

Add a public version of the resume **with contact details removed** as `public/Kritika_Bhachawat_Jain_Resume.pdf` and set `resume: 'Kritika_Bhachawat_Jain_Resume.pdf'` in `src/data/site.ts`. The download button appears in the header automatically. It is hidden while `resume` is `null`.

---

## 5. What is included

- Sticky header with active-section highlighting, mobile drawer and light / dark theme (remembers the choice, follows system preference on first visit)
- Hero, About, Experience timeline with a chart of internship months by function, Leadership, Skills, 8 Projects, 5 Case Studies, Education, Certifications, footer
- A detail page for every project (12-section structure) and every case study (Problem → Research → Analysis → Solution → Measurement → Learning)
- Clear status labels (Completed / In Progress / Conceptual); non-completed projects never show results as achieved
- Framer Motion entrance and hover animations; honours the operating system's reduced-motion setting
- SEO: title, description, canonical URL, Open Graph and Twitter image (`public/og-image.png`), JSON-LD (professional details only), `robots.txt`, generated `sitemap.xml`
- Each project and case-study URL is written as its own static HTML page at build time, so deep links return HTTP 200 on GitHub Pages and show route-specific titles; `404.html` handles unknown paths
- Privacy: no email, phone, personal location, LinkedIn, GitHub profile or social links anywhere in the page, metadata or structured data. Only institution locations appear in Education.

## 6. Project structure

```
.
├── .github/workflows/deploy.yml   GitHub Pages deployment
├── build/seo-routes.ts            Build step: per-route HTML, 404.html, sitemap.xml
├── public/                        favicon, icons, og-image.png, robots.txt, manifest
├── src/
│   ├── data/                      ← all editable content
│   ├── components/layout/         Header, Footer
│   ├── components/ui/             Reveal, StatusBadge, SectionHeading, DetailLayout…
│   ├── sections/                  Home page sections
│   ├── pages/                     Home, ProjectDetail, CaseStudyDetail, NotFound
│   ├── hooks/                     theme, active section, page metadata
│   ├── App.tsx  main.tsx  index.css
├── index.html                     SEO metadata
├── vite.config.ts                 base: '/cspo/'
├── tailwind.config.js             colour and font system
└── package.json / package-lock.json
```

## 7. Design system

| Token | Value |
| --- | --- |
| Primary navy | `#101B2E` |
| Secondary navy | `#172B4D` |
| Primary blue | `#2563EB` |
| Light blue | `#EAF1FF` |
| Accent green | `#19A88A` |
| Background / card | `#F3F5F8` / `#FFFFFF` |
| Text / secondary text | `#172033` / `#596579` |
| Border | `#E3E8EF` |
| Dark background / card / text | `#0D1422` / `#151F30` / `#E8EDF5` |

Headings use **Manrope** (700, 800); body and UI use **Inter** (400–700), loaded from Google Fonts. Maximum content width is 1180 px.

## 8. Troubleshooting

- **Blank page after deploy:** check Settings → Pages → Source is **GitHub Actions**, and that the repository is named exactly `cspo` (the base path depends on it).
- **Workflow fails at `npm ci`:** make sure `package-lock.json` was uploaded.
- **Changes not visible:** wait for the Actions run to finish, then hard-refresh (Cmd + Shift + R).
