# Kiran Nikam — QA Automation Engineer Portfolio

A premium, recruiter-focused portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Next.js 15** — App Router, SSR, SEO optimization
- **React 18** — Component architecture
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide React** — Modern icons
- **next-themes** — Dark/Light mode

## 📁 Project Structure

```
kiran-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout + SEO metadata
│   │   ├── page.tsx          # Main page
│   │   ├── globals.css       # Global styles + CSS variables
│   │   ├── sitemap.ts        # Auto-generated sitemap
│   │   └── robots.ts         # Robots.txt
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeProvider.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Experience.tsx
│   │       ├── Skills.tsx
│   │       ├── Projects.tsx
│   │       ├── QAShowcase.tsx
│   │       ├── Achievements.tsx
│   │       └── Contact.tsx
│   ├── data/
│   │   └── resume.ts         # ← All your content lives here
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/                   # Static assets + resume PDF
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

---

## 🖥️ Step 1: Run Locally

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone or download the project
cd kiran-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

---

## 📂 Step 2: Add Your Resume PDF

Place your resume PDF in the `/public` folder:

```
public/
└── kiran-nikam-resume.pdf
```

The download button in the Navbar and Hero section will automatically link to it.

---

## 🐙 Step 3: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** (+ icon, top right)
3. Name it: `qa-portfolio` or `kiran-nikam-portfolio`
4. Set visibility: **Public** (required for free Vercel deployment)
5. Do NOT initialize with README (you already have one)
6. Click **"Create repository"**

---

## ⬆️ Step 4: Push Code to GitHub

```bash
# Initialize git in your project folder
cd kiran-portfolio
git init

# Add all files
git add .

# First commit
git commit -m "feat: initial portfolio setup"

# Add your GitHub repo as remote (replace with YOUR repo URL)
git remote add origin https://github.com/YOUR_USERNAME/qa-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🚀 Step 5: Deploy on Vercel

### Option A: Via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `qa-portfolio` repository
4. Vercel auto-detects Next.js — click **"Deploy"**
5. Wait ~2 minutes — your site is live at `your-project.vercel.app`

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow prompts:
# - Link to existing project? No
# - What's your project name? kiran-portfolio
# - Which directory? ./
# Deploy to production
vercel --prod
```

---

## 🌐 Step 6: Connect a Custom Domain

### If you have a domain (e.g., kirannikam.dev):

1. In Vercel dashboard → your project → **Settings** → **Domains**
2. Add your domain: `kirannikam.dev`
3. Vercel shows DNS records to add
4. Go to your domain registrar (GoDaddy / Namecheap / etc.)
5. Add the DNS records Vercel provides:
   - **A Record**: `@` → `76.76.21.21`
   - **CNAME Record**: `www` → `cname.vercel-dns.com`
6. Wait 5-30 minutes for DNS propagation
7. SSL certificate is automatically provisioned by Vercel ✅

### Update the metadata domain

After connecting your domain, update `src/app/layout.tsx`:

```typescript
// Change all instances of 'https://kirannikam.dev' to your actual domain
url: 'https://yourdomain.com',
```

---

## ✏️ Step 7: Update Content Later

All your portfolio content is in **one file**: `src/data/resume.ts`

### Update personal info:
```typescript
// src/data/resume.ts
export const personalInfo = {
  name: 'Kiran Nikam',
  email: 'your-new-email@gmail.com',
  linkedin: 'https://linkedin.com/in/your-profile',
  // ...
};
```

### Add a new job:
```typescript
export const experiences = [
  {
    id: 'new-company',
    company: 'New Company Name',
    role: 'Senior QA Automation Engineer',
    period: 'Jan 2025 – Present',
    // ...
  },
  // existing experiences...
];
```

### Add a new skill category:
```typescript
export const skillCategories = [
  // existing...
  {
    title: 'Cloud Testing',
    icon: '☁️',
    color: 'from-blue-500 to-sky-600',
    skills: [
      { name: 'AWS Device Farm', level: 75 },
    ],
  },
];
```

### After updating, redeploy:
```bash
git add .
git commit -m "update: added new experience at Company X"
git push
# Vercel auto-deploys on push to main ✅
```

---

## 🎨 Customization

### Change accent color:
In `src/app/globals.css`, update the `--accent` variable:
```css
:root {
  --accent: #00D4FF; /* Change to any hex color */
}
```

Also update `tailwind.config.ts` → `colors.accent.DEFAULT`.

### Add certifications section:
1. Add data in `src/data/resume.ts`
2. Create `src/components/sections/Certifications.tsx`
3. Import and add it to `src/app/page.tsx`

### Add GitHub repositories section:
The `src/data/resume.ts` includes `github` URL. To fetch repos dynamically:
```typescript
// In a Server Component or API route:
const res = await fetch('https://api.github.com/users/kirannikam211/repos');
const repos = await res.json();
```

---

## 🔍 SEO Features

- ✅ Meta title + description
- ✅ Open Graph tags (social sharing)
- ✅ Twitter card
- ✅ Canonical URL
- ✅ Auto-generated sitemap at `/sitemap.xml`
- ✅ Robots.txt at `/robots.txt`
- ✅ Semantic HTML5 structure
- ✅ Fast Core Web Vitals (Next.js optimization)

---

## 📱 Performance

- ✅ Fully responsive (mobile-first)
- ✅ Dark/Light mode
- ✅ Glassmorphism effects
- ✅ Smooth scroll animations
- ✅ Lazy loading with `useInView`
- ✅ Optimized fonts via `next/font`
- ✅ Accessibility: ARIA labels, semantic HTML, keyboard navigation

---

## 📧 Contact Form Setup

The contact form currently shows a success state after submission. To connect it to a real email service:

### Option A: EmailJS (Free, no backend needed)
```bash
npm install @emailjs/browser
```
Replace the `handleSubmit` function in `Contact.tsx` with EmailJS integration.

### Option B: Formspree
Replace `<form onSubmit={...}>` action with:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option C: Resend API (recommended)
Create `src/app/api/contact/route.ts` with Resend integration.

---

## 🆘 Troubleshooting

| Issue | Fix |
|-------|-----|
| `Module not found` | Run `npm install` |
| Fonts not loading | Check internet connection, fonts load from Google CDN |
| Dark mode flash | Already handled via `next-themes` with `suppressHydrationWarning` |
| Build error on types | Run `npx tsc --noEmit` to check TypeScript errors |
| Vercel deploy fails | Check build logs, ensure `npm run build` works locally first |

---

Built with ❤️ for Kiran Nikam's QA Engineering career.
# kiran-portfolio
