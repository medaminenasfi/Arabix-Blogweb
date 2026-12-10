# مدوّنة المعرفة — Arabic Blog Landing Page

A modern, fully responsive **right-to-left (RTL) Arabic** blog landing page built with **Next.js 16**, **React 19** and **Tailwind CSS 4**. It presents featured articles, categories, a newsletter sign-up and a call-to-action, with smooth, accessible animations throughout.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-61dafb) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8) ![Tests](https://img.shields.io/badge/tests-vitest-6e9f18)

---

## Features

- **Native RTL layout**: `lang="ar" dir="rtl"`, the Noto Sans Arabic font, and direction-aware animations (underlines grow from the right, arrows point "forward" to the left).
- **Correct Arabic copy**: Arabic-Indic numerals (`١٣٠`), correct number–noun agreement (`٤٢ مقالاً`, `١٠ آلاف`), and isolated LTR content (email, phone) inside `<bdi>`.
- **Fully responsive** from 320px phones up to 1920px+ screens, with no horizontal scrolling (checked in a real browser at 320, 375, 414, 768, 1024, 1280 and 1920px).
- **Animations**
  - Scroll-reveal system (`fade`, `zoom`, `blur-in`, `flip-up`, `rotate-in`) powered by `IntersectionObserver`
  - Hero title mask-reveal, parallax background, glowing orbs and floating particles
  - Ease-out number counters that start when they scroll into view
  - Reading-progress bar in the header and a progress ring on the back-to-top button
  - Active-section highlighting in the navigation
  - Pointer-following spotlight on category cards, a shine sweep on buttons, and card lift/zoom on hover
- **Accessibility**: skip link, landmark labels, `aria-expanded`/`aria-controls` on the mobile menu (closes with <kbd>Esc</kbd>), visible focus rings, labelled form fields with live validation messages, and full **`prefers-reduced-motion`** support.
- **Arabic 404 page** for routes that don't exist yet.

## Page sections

| Section | Component | Anchor |
| --- | --- | --- |
| Header (sticky, progress bar, mobile menu) | `components/header.tsx` | — |
| Hero with stats | `components/hero.tsx` | `#top` |
| Latest articles | `components/latest-articles.tsx`, `components/article-card.tsx` | `#articles` |
| Categories | `components/categories.tsx` | `#categories` |
| Newsletter (validated form) | `components/newsletter.tsx` | `#newsletter` |
| Call to action | `components/cta.tsx` | — |
| Footer | `components/footer.tsx` | `#contact` |

## Getting started

Requirements: **Node.js 20+** and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server → http://localhost:3000
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Static production build to `out/` (type errors fail the build) |
| `npm start` | Preview the built `out/` folder locally |
| `npm test` | Run the test suite once (Vitest + Testing Library) |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run typecheck` | Run the TypeScript type checker |

## Project structure

```
app/
  layout.tsx          Root layout: RTL, Arabic font, metadata, skip link
  page.tsx            Landing page composition
  not-found.tsx       Arabic 404 page
  icon.svg            Favicon
  globals.css         Theme tokens, keyframes, utilities, reduced-motion rules
components/
  animated-section.tsx  Scroll-reveal wrapper
  section-heading.tsx   Shared animated section heading
  ...                   Page sections (see table above)
  ui/                   shadcn/ui primitives
hooks/
  use-scroll-animation.ts  useScrollAnimation, useCountUp, usePrefersReducedMotion
lib/
  format.ts           toArabicDigits() helper
  utils.ts            cn() class-name helper
tests/                Vitest + Testing Library tests
```

## Testing

The tests run in `jsdom` and cover:

- the navigation links and the mobile menu (open, close, <kbd>Esc</kbd>)
- newsletter validation and the success flow
- that every page section and anchor renders
- that counters reach their final Arabic-Indic values
- that scroll-reveal blocks become visible
- Arabic copy rules: numeral agreement, and no Latin digits in visible body text

```bash
npm test
```

## Customisation

- **Site URL, title, description, author**: edit `lib/site.ts`. It feeds the page metadata, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt` and the web manifest.

- **Content**: article and category data live at the top of `components/latest-articles.tsx` and `components/categories.tsx`.
- **Colours**: change the CSS variables in `app/globals.css` (`--primary`, `--accent`, …).
- **Newsletter**: `handleSubmit` in `components/newsletter.tsx` simulates a request. Replace it with your real email-service API.
- **Animations**: use `<AnimatedSection animation="blur-in" delay={200}>` anywhere. Available types are listed in `components/animated-section.tsx`.

## Roadmap

Links already point to these routes, which currently show the 404 page:

- `/articles/[slug]`: article pages
- `/category/[slug]`: category listings
- `/privacy`, `/terms`: legal pages

## Deployment (Render Static Site)

The site is exported as static HTML (`output: "export"` in `next.config.mjs`), so it can be hosted for free as a **Render Static Site**.

1. Push this repository to GitHub.
2. In the [Render dashboard](https://dashboard.render.com), choose **New → Static Site** and connect the repository.
3. Use these settings:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root Directory | *(leave empty)* |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `out` |

4. Click **Create Static Site**. Every push to `main` redeploys automatically.

The Node version comes from `.node-version` (22).
