# Mohd. Azam — Developer Portfolio

A minimalist, dark-mode-first personal developer portfolio built with semantic HTML5, modern CSS3 (Flexbox, Grid, custom properties, fluid `clamp()` typography), and Vanilla JavaScript — zero build tools or CSS frameworks required.

## Folder Structure

```text
.
├── index.html          # Home page (hero, highlights, tech stack preview, featured projects)
├── about.html          # Background, categorized technical skills, education & achievements timeline
├── projects.html       # Filterable project catalog with preview mockups and tech stack tags
├── contact.html        # Direct contact details, one-click email copy, and validated contact form
├── assets/
│   └── favicon.svg     # Vector favicon
├── css/
│   ├── style.css       # Design tokens, dark/light theme variables, layout & component styles
│   └── responsive.css  # Breakpoints (375px, 768px, 1280px+), mobile drawer, 44px touch targets
├── js/
│   └── main.js         # Theme persistence, mobile nav, project filters, copy toast, form validation
└── README.md
```

## Features

- **Dark-Mode-First Design System**: Persistent light/dark theme toggle stored in `localStorage` with an inline `<head>` script to prevent flash of unstyled theme.
- **Responsive Multi-Page Architecture**: Clean navigation across `Home`, `About`, `Projects`, and `Contact`, with a collapsible mobile navigation drawer and `44px+` touch targets.
- **Interactive Project Filtering**: Instant category filtering (`All`, `Full-Stack`, `Frontend / JS`) in `projects.html` without page reloads.
- **Accessible Contact Experience**: One-click `Copy Email` button with toast feedback, Formspree-ready form markup, inline field validation, and polite `aria-live` status updates.
- **SEO & Social Ready**: Semantic landmarks, per-page meta descriptions, Open Graph tags, Twitter Card summary tags, and SVG favicon (`assets/favicon.svg`).

## Local Preview

Since all asset paths (`css/`, `js/`, `assets/`, and `.html` links) are relative, you can open `index.html` directly or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

### Option 1: GitHub Pages

1. Initialize Git (if not already initialized) and push the project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then click **Save**.
5. Wait ~1–2 minutes for GitHub Pages to build; your live URL will appear at the top of the Pages settings page (`https://<your-username>.github.io/<your-repo>/`).

### Option 2: Vercel

**Via Vercel Dashboard (Git integration):**
1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep **Framework Preset** set to **Other** (static HTML/CSS/JS — leave Build Command empty and Output Directory as `.`).
4. Click **Deploy**.

**Via Vercel CLI:**
1. Install the Vercel CLI if needed: `npm i -g vercel`
2. Run `vercel` from the project root and accept the default settings (no build step required).
3. Run `vercel --prod` to publish to production.

## Optional: Enable Live Contact Form Delivery

In `contact.html`, replace `your-form-id` in `<form action="https://formspree.io/f/your-form-id" method="POST">` with your Formspree form ID and submit via `fetch()` inside `initContactForm()` in `js/main.js`.
