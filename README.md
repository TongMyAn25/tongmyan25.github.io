# Tong My An — Bilingual Portfolio

Personal portfolio website introducing my background, technical skills, academic projects and experience. Available in English and Vietnamese.

**Live website:** https://tongmyan25.github.io/  
**GitHub profile:** https://github.com/TongMyAn25

## Built with

- React
- TypeScript
- Vite
- React Router
- CSS
- Lucide React
- Git and GitHub
- GitHub Actions and GitHub Pages

## Features

- English and Vietnamese language support
- Responsive layout for desktop and mobile
- Project overview and detail pages
- English and Vietnamese CV view/download links
- Automated build and deployment with GitHub Actions

## Projects presented

- **NEU STORE** — academic team project: an e-commerce web application developed with Python, Flask, SQLite and SQLAlchemy.
- **Student Blood Donation Management System** — academic team project focused on survey research, requirements analysis and system design. Technologies such as SQL Server and MongoDB were considered/proposed in the design, not presented as a completed implementation.
- **Personal Portfolio Website** — this bilingual website, built with React and TypeScript.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/TongMyAn25/tongmyan25.github.io.git
cd tongmyan25.github.io
npm ci
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

- `src/components/` — reusable interface components
- `src/data/` — profile, skills, projects and experience data
- `src/i18n/` — English and Vietnamese content
- `src/pages/` — homepage and project detail pages
- `public/` — downloadable CV files and static assets

## Deployment

The `.github/workflows/deploy.yml` workflow builds the Vite application and deploys the `dist/` directory to GitHub Pages whenever changes are pushed to `main`. It can also be run manually from the Actions tab.

## Contact

- Email: tongmyan25@gmail.com
- GitHub: https://github.com/TongMyAn25
