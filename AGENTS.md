# AGENTS.md

Engineering blog and digital corner of Ajay Dandge.

## Tech Stack

- **Runtime & Package Manager**: Bun (`bun run dev`, `bun run build`)
- **Hosting**: Cloudflare Pages deployed from `dist/`
- **Framework**: Astro 6 (Vite 7, Content Layer)
- **Export Target**: Pure static export (`output: "static"`) into `dist/`
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with system dark/light mode
- **Typography**: `@fontsource/geist-sans`, `@fontsource/geist-mono`
- **Icons**: `lucide-astro`
- **Analytics**: Google Analytics 4 (`G-3V3L4N4VS7`)
- **Blog Engine**: Local MDX posts (`src/content/blog/*.mdx`) managed via Astro Content Layer (`src/content.config.ts`)

## Commands

- `bun run dev` — Start local development server at `http://localhost:4321`
- `bun run build` — Build production static export (always verify before concluding work)
- `bun run preview` — Preview built `dist/` locally
- `bun scripts/gsc.ts --help` — Google Search Console CLI (sites, sitemaps, URL inspection/audit, search analytics; requires runtime `--key <path>`)
- `bun scripts/ga.ts --help` — Google Analytics 4 CLI (properties, summary, reports, realtime; requires runtime `--key <path>`)

## Architecture & Structure

- `src/pages/` — Astro pages (`index.astro`, `writing/`, `library/`, `about/`, `contact/`, `privacy/`, `404.astro`) and paired `.md` endpoints (`index.md.ts`, `writing.md.ts`, `library.md.ts`, `about.md.ts`, `contact.md.ts`, `privacy.md.ts`, `404.md.ts`, `blog/[...slug].md.ts`, `llms.txt.ts`, `llms-full.txt.ts`, `robots.txt.ts`, `rss.xml.ts`, `sitemap.xml.ts`, `og/[...slug].png.ts`)
- `src/content/blog/` — MDX blog posts with frontmatter (`title`, `publishedAt`, `summary`, `type`)
- `src/data/` — Static data collections (`src/data/library.ts` for books, anime, songs, bookmarks)
- `src/components/` — Shared UI components (`navbar.astro`, `footer.astro`, `greeting.astro`, `theme-toggle.astro`, `pet.astro`)
- `src/layouts/` — Base layout with metadata, canonical URLs, and RFC 8288 discovery links (`src/layouts/layout.astro`)
- `functions/_middleware.ts` — Cloudflare Pages edge middleware (Content negotiation `Accept: text/markdown`, RFC 8288 Link headers, agent 404s)
- `public/_headers` — Cloudflare Pages security, MIME type, and caching headers
- `scripts/` — Local Google API CLI scripts (`google-auth.ts`, `gsc.ts`, `ga.ts`) for Search Console and GA4 (keys passed at runtime via `--key`, never committed)

## Work Protocol & Decision Making

1. **Official Documentation First**: Never rely solely on model memory or assumptions. Always consult and verify against official documentation (e.g., Astro documentation at `https://docs.astro.build/`, Cloudflare docs, RFC specs) before planning and implementing.
2. **Plan → Approval → Execution Cycle**: For implementing any feature, change, or migration:
   - Always prepare and present a detailed plan/preview first.
   - Wait for user review, feedback, or explicit approval.
   - Only implement after the user approves the final plan. Never jump ahead to execution without approval.
3. **In-Code Documentation Traceability**: When implementing configurations, features, or protocols, always include the official documentation or RFC URL references in code comments (at the top of files or above key implementation blocks) so that everything is directly traceable to the official source.
4. **Commit Message Style**:
   - Strictly use natural, lowercase, concise descriptions (e.g. `removed artificial mcp and agent skills endpoints and updated agents.md`, `refactor library data to use author and artist`).
   - Never use corporate Conventional Commit prefixes (e.g. `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`) or capitalized subject lines. Keep commit messages authentic, human, and consistent with the repository's historical log.

## Key Invariants

1. **Static Export Only**: All pages and routes must resolve at build time. Never introduce runtime server APIs that break static builds.
2. **Editorial Aesthetics & Tone**:
   - A personal space, not a corporate portfolio (a person, not a product). Downplay resume sheen in favor of things built, written, and explored. Room for imperfect work (notes, thoughts, drafts).
   - Strictly card-free: never use cards, tile grids, drop shadows, or dashboard boxes. Rely on text-first editorial lists, hairline dividers (`border-neutral-200 dark:border-neutral-800`), and whitespace rhythm.
   - Restrained typography: `Geist Sans` for body and UI, `Geist Mono` for metadata (`tabular-nums`) and code.
   - Quiet craft: minimalist monochrome palette, simple text links with subtle hover underlines (`hover:underline underline-offset-4`), and minimal visual noise (no badges, pills, or stars).
3. **Route Sync Checklist**: When adding or removing top-level routes, always update:
   - Navigation in `src/components/navbar.astro` and `src/components/footer.astro`
   - Route list and machine index in `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, and `src/pages/robots.txt.ts`
4. **Markdown Route Pairing & Exact 1:1 Parity**:
   - Every public route must have a 1:1 plain Markdown representation (`.md`) for LLMs and `curl` access (`/index.md`, `/writing.md`, `/library.md`, `/about.md`, `/contact.md`, `/privacy.md`, and `/blog/[slug].md`).
   - The content, structure, headings, section order, and text between HTML (`.astro`) and Markdown (`.md` / `llms.txt` / `llms-full.txt`) endpoints must match **word-for-word and structurally**. Content must never differ or drift between HTML and Markdown representations.
   - Never introduce corporate boilerplate, synthetic marketing descriptions, or resume buzzwords into `.md` or `llms.txt` files. They must speak the exact same natural, human language and authentic tone as the website.
   - The `404` page is an error state, not a public content route. While a paired `404.md` can exist for 404 content negotiation, it must **never** be documented or listed in `llms.txt`, `llms-full.txt`, navigation bars, footer links, `sitemap.xml`, or `robots.txt`.
   - **Canonical HTML-Only `sitemap.xml`**: `src/pages/sitemap.xml.ts` must strictly list canonical HTML routes with trailing slashes matching Astro's directory build, `<link rel="canonical">`, and Cloudflare Pages (`200 OK`, no `308` redirects — e.g., `/`, `/about/`, `/blog/<slug>/`). Never include `.md` paired routes, `/llms.txt`, or `/llms-full.txt` in `sitemap.xml`, as they duplicate HTML content in search indexes (`Crawled - currently not indexed`); AI agents discover them via `robots.txt`, `<link rel="describedby">`, and RFC 8288 `Link` headers instead.
5. **Path Aliases & Imports**: 
   - Always use `@/` path aliases (e.g., `@/data/library`, `@/components/...`) for internal imports instead of relative paths (`./`, `../`).
   - Always use **named imports** as much as possible; avoid default imports unless strictly required by external library or Astro framework conventions.
6. **Filename & Blog Slug Conventions**:
   - Prefer single-word filenames where practical (e.g., `layout.astro`, `navbar.astro`, `footer.astro`, `pet.astro`).
   - For multi-word filenames, strictly use `kebab-case` (e.g., `theme-toggle.astro`, `content-signals.ts`). Never use camelCase or PascalCase for filenames.
   - For blog posts (`src/content/blog/<slug>.mdx`), the filename/slug must strictly match the post title in lowercase `kebab-case`, dropping joining words (such as `a`, `an`, `the`, `and`, `or`, `for`, `with`, `of`, `to`, `in`, `on`, `at`).
7. **Pet Widget Invariants**:
   - Consistent naming across code and components: `oneko`, `oinu`, and `ousagi`.
   - Always transparent: Must strictly remain `pointerEvents: 'none'` at all times so that text selection, copying content, and clicking links are never blocked.
   - Sleep & Wake Cycles: On initial load, the pet waits 10 seconds of stationary cursor before sleeping; on subsequent cycles, it waits 5 seconds. Once idle, it sleeps undisturbed for 1–2 minutes (ignoring cursor movements), then automatically wakes up and follows the cursor again.
8. **Open Graph (OG) Images**:
   - Automated build-time generation via `src/pages/og/[...slug].png.ts` (1200x630 PNG format).
   - Generates `/og/home.png` for homepage and `/og/[slug].png` for all blog posts.
   - Powered by Astro's built-in `sharp` library converting vector SVG templates to PNG directly at build time with zero external dependencies.
9. **Analytics Strategy**:
   - Google Analytics 4 (`G-3V3L4N4VS7`) is integrated inline in `src/layouts/layout.astro` for client-side audience insights and page view metrics.
10. **Theme-Adaptive Diagrams & Images**:
    - **Dynamic Theme Switching**: Paired `<img>` elements using Tailwind CSS display classes:
      ```html
      <img src="/images/...-light.png" alt="..." class="block dark:hidden w-full rounded-lg border border-neutral-200 dark:border-neutral-800" />
      <img src="/images/...-dark.png" alt="..." class="hidden dark:block w-full rounded-lg border border-neutral-200 dark:border-neutral-800" />
      ```
      Never use `<picture media="(prefers-color-scheme: ...)">` for theme-adaptive images, because CSS media queries only detect OS settings and fail to respond when the user clicks the site's theme toggle button (`document.documentElement.classList.toggle("dark")`).
    - **Diagram Generation & Typography**:
      - Diagrams must be rendered as crisp, high-resolution PNGs at 2.5x retina scale (e.g., via headless Chromium/Edge with `--force-device-scale-factor=2.5`).
      - Strictly follow the site's typography: `Geist` (`@fontsource/geist-sans`) for titles, labels, and descriptions; `Geist Mono` (`@fontsource/geist-mono`) strictly reserved for code literals, endpoints, and identifiers (e.g. `_index._agents`, `Accept: text/markdown`, `.md`).
      - Maintain exact UI monochrome palettes:
        - Dark: background `#0a0a0a`, card fill `#171717` (`neutral-900`), border `#262626` (`neutral-800`), primary text `#f5f5f5` (`neutral-100`), secondary text `#a3a3a3` (`neutral-400`).
        - Light: background `#fafafa` (`neutral-50`), card fill `#ffffff`, border `#e5e5e5` (`neutral-200`), primary text `#171717` (`neutral-900`), secondary text `#737373` (`neutral-500`).
      - Box and connector geometry: Cards use `width: fit-content` with compact padding around text rather than stretched boxes, and hierarchical flows must use mathematically centered branching trees (vertical stem, balanced horizontal bar, and parallel drop arrows aligned to card centers).
11. **No Trailing Slashes on URLs**: Do not use trailing slashes on internal paths or external URLs (e.g. `/animes`, `https://contests.ajaydandge.dev`, `https://pypi.org/project/cli-wordle`) unless required (such as root `/` or canonical directory entries in `src/pages/sitemap.xml.ts`).
