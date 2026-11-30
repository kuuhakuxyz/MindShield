# MindShield — Student Well-being Companion

MindShield is a mobile-first student burnout prevention and well-being companion prototype supporting **SDG 3 (Good Health and Well-being)** and **SDG 4 (Quality Education)**. It helps university students notice patterns across sleep consistency, screen routines, academic deadlines, and voluntary daily check-ins before stress feels overwhelming.

**Expected Live URL:** https://kuuhakuxyz.github.io/MindShield/

---

## Features

- **First-Time Mobile Experience:** Animated MindShield splash screen, swipeable 3-slide onboarding tour, warm welcome screen, local sign-up with password strength feedback, log-in, password reset simulation, simulated Google student sign-in, and one-tap **Explore demo** access.
- **Well-being Dashboard (Home):** Simulated wellbeing signal gauge (0–100), daily sleep/screen/workload summary cards, personalized wind-down nudges, Today's focus checklist with undo, and a 7-day trend preview.
- **Insights:** 7-day wellbeing trend chart, study vs. recreational screen-time breakdown, sleep comparison, workload density chart, and dismissible insight cards.
- **Academic Planner:** Full CRUD assignment & deadline tracker with weekly busy-day cluster detection, filter views, and one-tap promotion to Today's focus.
- **10-Second Daily Check-in:** Non-judgmental mood, sleep, workload, and reflection log with live signal updates and history management.
- **Profile & Privacy Center:** Granular opt-in tracking switches, notification controls, JSON data export, local data deletion, demo reset, intro replay, and sign-out.

---

## Technologies Used

- **React 19** + **TypeScript**
- **Vite 8** (production static bundler configured with `/MindShield/` base path)
- **Tailwind CSS v4**
- **Recharts** (interactive charts)
- **Lucide React** (iconography)
- **Hash-based client routing** (`#/home`, `#/insights`, `#/planner`, `#/checkin`, `#/profile`, `#/onboarding`, `#/welcome`, `#/login`, `#/signup`, `#/forgot-password`) for reliable static hosting and refresh support on GitHub Pages.

---

## Running Locally

**Prerequisites:** Node.js 20.19+ or 22+ (recommended: Node 22 LTS).

```bash
npm install
npm run dev
```

Open `http://localhost:3000/` in your browser. Local development serves from `/` automatically while production builds target `/MindShield/`.

---

## Building for Production

```bash
npm run lint
npm run build
```

This generates the static production bundle inside `dist/` with the `/MindShield/` base path (customizable via `VITE_BASE_PATH=/custom/ npm run build`).

To preview the production build locally:

```bash
npm run preview
```

---

## GitHub Pages Deployment

This repository includes an automated GitHub Actions pipeline at `.github/workflows/deploy.yml`.

### One-Time GitHub Repository Setup

1. Push the project to the `main` branch of `https://github.com/kuuhakuxyz/MindShield`.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.

### Automated Deployment Workflow

Once GitHub Actions is selected as the Pages source:

- Every push to `main` automatically installs dependencies, type-checks (`npm run lint`), builds (`npm run build` with `VITE_BASE_PATH=/MindShield/`), uploads the `dist/` artifact, and deploys to GitHub Pages.
- You can also trigger a deployment manually anytime from the **Actions** tab using **Run workflow** (`workflow_dispatch`).
- After the workflow finishes, the site will be accessible at:
  **https://kuuhakuxyz.github.io/MindShield/**

---

## Demo Mode & Local Storage

- Click **Explore demo** on the Welcome or Log-in screen (or append `?autostart=1` to the URL) to enter directly with sample student data (**Alex Morgan**).
- All onboarding progress, mock account sessions, tasks, check-ins, and preferences are stored locally in your browser's `localStorage`.
- You can restore the initial sample dataset anytime from **Profile → Reset demo data**.

---

## Prototype Limitations & Disclaimer

- **Frontend-only alpha prototype:** Authentication, sign-up, password reset, Google account selection, and behavioral metrics are simulated locally in the browser with no backend server or external data transmission.
- **Not a medical application:** MindShield is a preventative wellness companion and never diagnoses burnout, depression, anxiety, or any health condition. Wellbeing scores are approximate wellness indicators only.
