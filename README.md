# Aghil Jose Studio — Portfolio Website

Photography, videography, and EU A1/A3 certified drone portfolio website built with **Nuxt 4**, **Nuxt UI v4**, and **Nuxt Content v3**, deployed statically to GitHub Pages.

- **Live Website:** https://photography.aghiljose.com
- **Companion Android App:** https://github.com/aghiljv/studioApp
- **Feed Endpoint:** https://photography.aghiljose.com/app-feed.json
- **Privacy Policies:**
  - Studio App: https://photography.aghiljose.com/studio-privacy-policy/
  - Tech Blogger App: https://photography.aghiljose.com/tech-blogger-privacy-policy/

## Features

- **Landing Page (`/`):** Animated hero, about summary, production services overview, gear & capabilities, latest visual notes, and categorized FAQ accordion.
- **Services / Products (`/products`):** Showcase of photography, videography, and editing packages with pricing tags and per-service **Book a call** buttons.
- **Journal / Blog (`/blog`):** Markdown articles powered by Nuxt Content v3 with localized images.
- **About (`/about`):** Background, creative approach, and contact links.
- **In-Page Cal.com Booking Modal:** Uses Cal.com's official `https://app.cal.com/embed/embed.js` loader with isolated per-mount namespaces, light/dark theme sync, a **15 min / 30 min / 60 min** duration switcher (`aghiljosebusiness`), service `notes` prefill, and an external **Open in Cal.com** fallback link.
- **Static App Feed (`/app-feed.json`):** Prerendered JSON endpoint generated at build time from Nuxt Content collections, supplying services, gear, FAQ, articles, and `bookingOptions` to the `studioApp` Android app.

## Tech Stack

- **Framework:** Nuxt `^4.7.1`, Vue 3, TypeScript `^6.0.3`
- **UI & Styling:** `@nuxt/ui` `^4.13.3`, Tailwind CSS `^4.3.5`, `motion-v`, `@iconify-json/lucide`, `@iconify-json/simple-icons`
- **Content & Media:** `@nuxt/content` `^3.17.0` (native SQLite connector), `@nuxt/image`, `nuxt-og-image` (`zeroRuntime: true`)
- **Quality & Package Manager:** `@nuxt/eslint`, ESLint `^10`, `eslint-plugin-better-tailwindcss`, `vue-tsc`, `pnpm@12.5.1` (Node 22 in CI)

## Project Structure

```text
app/
├── app.config.ts                     # Brand config, meetingLink, bookingOptions & social links
├── app.vue                           # Global shell, SEO metadata, search & BookingModal
├── assets/css/main.css               # Tailwind v4 & Nuxt UI theme entry
├── components/
│   ├── AppHeader.vue / AppFooter.vue # Navigation and footer
│   ├── BookingModal.vue              # Duration switcher modal wrapper
│   ├── CalEmbed.vue                  # Official Cal.com embed.js inline component
│   └── landing/                      # Hero, About, WorkExperience, Blog, FAQ sections
├── composables/
│   └── useBookingModal.ts            # Modal state, URL builders & embed.js loader
├── layouts/default.vue               # Main layout container
├── pages/                            # index, products, blog, about & privacy policy pages
└── utils/                            # links, clipboard, URL safety helpers
content/                              # YAML & Markdown content (products, blog, index, about)
server/
├── routes/app-feed.json.get.ts       # Prerendered studio feed for Android app
└── utils/studioFeed.ts               # Minimark-to-HTML & URL helpers
public/                               # CNAME, robots.txt & static media assets
```

## Getting Started

```powershell
pnpm install
pnpm run dev
```

### Scripts

| Command | Description |
|---|---|
| `pnpm run dev` | Start local Nuxt dev server |
| `pnpm run lint` | Run ESLint (including stylistic & Tailwind class checks) |
| `pnpm run lint:fix` | Auto-fix lint issues |
| `pnpm run typecheck` | Run `nuxt typecheck` (`vue-tsc`) |
| `pnpm exec nuxi generate` | Generate static site into `.output/public` |
| `pnpm run preview` | Preview built output locally |

> If `pnpm` is not directly on `PATH` on Windows, you can run `npm run typecheck`, `.\node_modules\.bin\eslint.cmd .`, and `.\node_modules\.bin\nuxi.cmd generate`.

## CI/CD

- **PR Validation (`.github/workflows/pr-ci.yml`):** Runs `pnpm run lint`, `pnpm run typecheck`, and `pnpm exec nuxi generate` on pull requests targeting `main`.
- **Deployment (`.github/workflows/ci.yml`):** Builds, copies static assets, verifies CSS output, and deploys `.output/public` to GitHub Pages on pushes to `main` (or manual dispatch).

## License

MIT — see [LICENSE](LICENSE).
