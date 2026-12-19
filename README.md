# ZenoRead

Landing page and microsite for **ZenoRead**, a speed reading app based on RSVP (Rapid Serial Visual Presentation).

**Live site**: https://zenoread.landing.vercel.app

**App site**: https://zenoread.vercel.app/

**GitHub Repo of the App**: https://github.com/ReynerCr/zenoread

## Tech stack

- [Node 24 LTS]
- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [TanStack Start](https://tanstack.com/start) (file-based routing, SSR) on [Vite 8](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) with OKLCH design tokens, [Radix UI](https://www.radix-ui.com) primitives, and [shadcn/ui](https://ui.shadcn.com)-style components
- [Motion](https://motion.dev) for animations, [i18next](https://www.i18next.com) for translations
- [ESLint](https://eslint.org) + [Prettier](https://prettier.io) for linting/formatting, [Vitest](https://vitest.dev) + [Testing Library](https://testing-library.com) for tests

## Getting started

Requires [Node.js](https://nodejs.org).

```sh
git clone https://github.com/ReynerCr/zenoread-web.git
cd zenoread-web
pnpm install
pnpm dev
```

The dev server runs on http://localhost:8080.

## Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `pnpm dev`        | Start the dev server              |
| `pnpm build`      | Build for production              |
| `pnpm preview`    | Preview the production build      |
| `pnpm lint`       | Run ESLint                        |
| `pnpm format`     | Format the codebase with Prettier |
| `pnpm test`       | Run the test suite once           |
| `pnpm test:watch` | Run tests in watch mode           |

## Project structure

```
src/
  routes/          # TanStack Start file-based routes (single-page microsite)
  components/
    ui/            # Generic UI primitives (button, sheet, tooltip)
    zenoread/      # Brand components: hourglass logo and RSVP demo
  lib/             # i18n setup, SSR error capture/page, utilities
  styles.css       # Global stylesheet: OKLCH tokens, layout, scroll-snap
  server.ts        # SSR server entry with error fallback
```
