# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Project

Devanthos — marketing/content site for a digital-services agency (web/mobile dev, digital marketing, chatbots), built with Astro 5 + React 19. Spanish-language content (`lang="es"`), fully static/prerendered pages with React islands for interactivity. Production site: https://www.devanthos.com

## Commands

Package manager is **pnpm** (see `pnpm-workspace.yaml`, `pnpm-lock.yaml`) — don't use npm/yarn.

```bash
pnpm install       # install deps
pnpm dev            # dev server at localhost:4321
pnpm build          # production build to ./dist/
pnpm preview        # preview the production build
pnpm astro check    # type-check .astro files
pnpm astro add ...  # add an Astro integration
```

There is no test suite and no lint script configured in `package.json`. Formatting is via Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`) — run `pnpm exec prettier --write .` if needed. Note: both `.prettierrc` and `.prettierrc.json` exist with slightly different settings (quotes, bracketSameLine); `.prettierrc.json` takes precedence when both are present.

## Architecture

**Routing**: file-based under `src/pages/`, Spanish IA. Main pages: `index`, `desarrollo`, `ia`, `proyectos/` (+ `[slug]`), `nosotros`, `contacto`, `sistema` (design-system showcase). Also: `soluciones/[industria]` (one template fed by `src/data/industries.ts`), `productos/mantenimiento`, `empresa/socios`, `precios/` (+ `presupuesto-web` calculator), `faq`, `recursos/tutoriales`, `comunidad`, `blog/` (+ `[...slug]`, `autor/`). Retired URLs are 308-redirected in `vercel.json` (Vercel-only; redirects don't run under `pnpm dev`).

**Content collections**: defined in `src/content.config.ts` (Astro 5 Content Layer API, not the legacy `src/content/config.ts`). One `blog` collection loaded via `glob()` from `src/content/blog/*.mdx`. Blog authors are hardcoded in `src/data/authors.ts`, looked up by the `author` frontmatter field. Blog MDX imports shadcn components from `@/components/ui`.

**Layout**: every page renders through `src/layouts/SiteLayout.astro`: `SEO.astro` (meta/OG/Twitter, GA4, `RichResults.astro` structured data), the site Header/Footer, light theme only, no ClientRouter. All page behaviours (reveal-on-scroll `.rv`/`.split` → `.in`, FAQ accordion, magnetic `[data-mag]` buttons, parallax, nav scroll state, process progress, burger menu, dropdown) live in one inline `<script>` there. Page-specific scripts go in the page.

**Component organization**:
- `src/components/site/` — the design system (`PageHero`, `SectionHead`, `CapsGrid`, `UsesGrid`, `Packages`, `Process`, `Faq`, `Results`, `Stats`, `Cases`, `PostCard`, `Cta`, `Btn`, `Icon`…), plus `site/home/` for home-only sections. Prefer composing pages from these.
- `src/components/ui/` — shadcn/ui primitives (`components.json`, style "new-york"). Only used by React islands (`BudgetForm`) and blog MDX.
- `src/components/interfaces/` — `SEO.astro`, `RichResults.astro`, and the `BudgetForm.tsx` island.
- `src/data/site.ts` — shared content and icon paths (`ICONS`, `ic()`), used by markup and client scripts.

Import alias `@/*` → `src/*` (`tsconfig.json`).

**Styling**: Tailwind CSS v4 via the Vite plugin (`@tailwindcss/vite` in `astro.config.mjs`, no `tailwind.config.js`). Single entry `src/styles/site.css`: design tokens in `@theme` (breakpoints `md` 761px / `lg` 1081px / `xl` 1281px, colors `brand`/`navy`/`ink`/`paper`/`muted`/`line`, fonts `display`/`sans`/`mono`, fluid `text-h1/h2/h3/mega`, `spacing-section`/`gutter`), the `inv:` custom variant for dark contexts (anything inside `.inv`), `@utility` primitives (`wrap`, `display`, `label-tag`, `idx`, `lead`, `ulink`, `chip`, `bubble-*`, `st`), and `@tailwindcss/typography` for blog `prose`. Tailwind only sees literal class strings — never build class names with template interpolation.
- shadcn islands work through a token bridge in `site.css` (`--color-primary` etc. mapped to the palette); wrap them in a `.shadcn` element for raw `var(--primary)`-style vars and default border color.
- Cocogoose is a demo font: digits and `%` are placeholder glyphs, so its `@font-face` `unicode-range` excludes them (fallback IBM Plex Sans). Use `font-medium` (Plex), not `font-display`, for prices and stats.
- Use `cn()` (`src/lib/utils.ts`) for conditional class merging in React; `class:list` in Astro.

**Hydration**: React components are Astro islands — check the `client:*` directive at the usage site. A detailed Astro skill lives at `.agents/skills/astro-framework/`.

**Budget/quote feature**: `src/components/interfaces/BudgetForm.tsx` is the calculator island on `precios/presupuesto-web.astro`. It sends the selected ids as a `budget` lead; the app (`devanthos-app`, `src/lib/budget.ts`) recalculates the price from its own copy of the catalog and emails a button to the PDF. Change prices, names or ids in both repos. `src/lib/budget-print.ts` (client-side print) is currently not imported anywhere.

**Lead forms**: `/contacto` and `/empresa/socios` share `src/lib/lead-form.ts`; they and the calculator send through `src/lib/send-lead.ts`, which POSTs JSON to `https://app.devanthos.com/api/leads` (separate app: stores the lead, sends via Resend). Its CORS allows only the production origins plus its own `LEADS_ALLOWED_ORIGINS`, so submits from localhost/previews fail unless listed there. No env vars in use in this repo.
