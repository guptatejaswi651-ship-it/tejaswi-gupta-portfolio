# Tejaswi Gupta — Personal Portfolio

Personal portfolio website for **Tejaswi Gupta**, B.Tech CSE (AI & ML) first-year student at Mirai School of Technology (2026–2030).

Designed with an editorial, magazine-inspired aesthetic combining muted periwinkle, butter yellow, warm cream, dark navy typography, rounded information panels, and asymmetric layouts.

## Sections

- **Home / Hero** — Introduction, headline, quick snapshot, CTAs, and social links
- **About Me** — Authentic learning journey, education details, and profile photo (used once)
- **Skills & Technologies** — Current foundations: C++, HTML, CSS, JavaScript, Git and GitHub, AI-assisted development, and Frontend development
- **Featured Projects** — CLARIVEX (with live screenshot & demo), VeriScope AI (solo project with live screenshot & demo), and TeachMate (documented Quick Update workflow preview & repository link)
- **Hackathons & Experiences** — CodeStorm (Meet Utsavika), PromptWars X AgentX 2.0 (VeriScope AI), VERSEHACK 1.0 (TeachMate), CodeUnited India (CLARIVEX), and Hacktoberfest – Hack Day (Revix AI workflow)
- **Achievements** — Top 50 (CodeUnited India), Top 13 (JioCoder Hackathon), and Special Mention for Best UI/UX (CodeStorm)
- **Contact** — GitHub, LinkedIn, and a clearly marked email placeholder ready to update

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons
- **Google Fonts** (`Barlow Condensed`, `DM Sans`, `Caveat`)

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Updating Personal Details

All profile copy, social URLs, project links, hackathon entries, and the email placeholder live in [`src/data/portfolio.js`](src/data/portfolio.js). Replace `emailPlaceholder` in `PROFILE.socials` with your preferred contact email before sharing publicly.

## Deployment

Ready for zero-config deployment on [Vercel](https://vercel.com/):

1. Import this GitHub repository in Vercel.
2. Keep the detected **Vite** framework preset (`npm run build`, output directory `dist`).
3. Click **Deploy**.
