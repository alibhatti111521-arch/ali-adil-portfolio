# Ali Adil — Frontend Developer Portfolio

Dark-theme portfolio built with **React**, **Vite**, **GSAP (`@gsap/react` + `ScrollTrigger`)**, and **Lenis** smooth scrolling.

## Features

- Smooth wheel scrolling synced with GSAP `ScrollTrigger`
- Masked GSAP hero typography entrance & interactive developer card
- Interactive GSAP Motion Showreel & ambient canvas particle field
- Scroll-scrubbed career timeline & filterable project showcase
- Responsive, keyboard-accessible dark UI with `prefers-reduced-motion` support

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
npx vercel --prod
```

To add your portrait photo, place an image at `public/profile.jpg` (or update `src/data/portfolioData.js`).
