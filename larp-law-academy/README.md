# LARP Law Academy

A free, teen-friendly, mobile-first Law Learning Center for the Los Angeles Roleplay Server (LARP).

## What is included
- **Vanilla HTML + Tailwind (CDN) + JS**
- **Single-page app with hash routes** (works on Netlify, Vercel, and GitHub Pages without special config)
- **85 bite-sized lessons** across 9 academy modules
- **Lesson mini quizzes** with instant feedback and saved scores
- **9 checkpoint quizzes** with saved best scores
- **LocalStorage progress** (lessons completed, quiz scores, badges)
- **Glossary and lesson search**
- **Slide-style lesson view**
- **Printable certificate** that unlocks when all main lessons are complete
- **Generated local diagram assets** in `assets/images/generated`

## Local development (free)
You can open `index.html` directly, but a **local server is recommended** so `fetch()` can load JSON reliably.

### Option A: Built-in Node server
1. Open a terminal in this folder
2. Run:
   - `node scripts/serve-static.mjs 8000`
3. Open:
   - http://localhost:8000

### Option B: Python
1. Open a terminal in this folder
2. Run:
   - `python -m http.server 8000`
3. Open:
   - http://localhost:8000

### Option C: VS Code “Live Server”
Install **Live Server** extension and click “Go Live”.

### Option D: Node (http-server)
1. Install:
   - `npm i -g http-server`
2. Run:
   - `http-server -p 8000`
3. Open:
   - http://localhost:8000

## Create the GitHub repository (named `larp-law-academy`)

### Option A (easy): GitHub website
1. Go to GitHub → **New repository**
2. Name: `larp-law-academy`
3. Create repository (public is fine)
4. Upload these files (drag & drop), or use GitHub Desktop.

### Option B: Git CLI
```bash
git init
git add .
git commit -m "Initial scaffold for LARP Law Academy"
git branch -M main
git remote add origin https://github.com/<YOUR_NAME>/larp-law-academy.git
git push -u origin main
```

## Deploy on Netlify (free)
1. Create a Netlify account (free)
2. Netlify → **Add new site** → **Import an existing project**
3. Connect to GitHub and select `larp-law-academy`
4. Build settings:
   - **Build command**: *(leave empty)*
   - **Publish directory**: `.`
5. Deploy

### Getting your “live link”
After the first deploy completes, Netlify shows your site URL in the dashboard (something like):
`https://larp-law-academy.netlify.app`

That URL is the “live link” you can share with players. (I can’t generate it automatically without being logged into your Netlify account.)

### Keeping it running 24/7 for free (recommended workflow)
This site is a **static site** (no paid server needed). Netlify’s free tier is designed for this.

Suggested workflow:
1. Edit files locally (or in GitHub)
2. `git push`
3. Netlify auto-deploys the new version

Tip: Put the Netlify site on a “main” branch auto-deploy, and use pull requests if you want approvals later.

## Deploy on GitHub Pages (backup, free)
Because this site uses **hash routes**, you can publish from the repository directly.

1. GitHub repo → **Settings** → **Pages**
2. Source: `Deploy from a branch`
3. Branch: `main` and folder `/ (root)`
4. Save → wait 1–2 minutes

## Content editing
Content is stored in JSON:
- `data/modules.json` (lessons + key terms + roleplay comparisons)
- `data/quizzes.json` (quiz questions + explanations)
- `data/tips.json` (daily tip rotation)

The current course can be regenerated with:
- `node scripts/build-course.mjs`

## Notes / safety
This site is for roleplay education and basic understanding only.
It is **not legal advice**.
