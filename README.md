# Pharmacies

Unified React/Vite website for three family-owned pharmacies. One codebase provides the Southland Pharmacy, Brighton Rx Pharmacy, and Wayne Rx Drugs sites; the build variant is selected with `VITE_PHARMACY_ID`.

## Live sites

- [Southland Pharmacy](https://www.southlandpharmacy.net/)
- [Wayne Rx Drugs](https://waynerxdrugs.com/)
- [Brighton Rx Pharmacy](https://brightonrxpharmacy.com/)

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Axios
- Lucide React icons

## Pharmacy variants

The pharmacy-specific content and assets are defined in `src/config/pharmacies.ts`. Set `VITE_PHARMACY_ID` to one of these values:

| Site | `VITE_PHARMACY_ID` |
| --- | --- |
| Southland Pharmacy | `southland` |
| Brighton Rx Pharmacy | `brighton` |
| Wayne Rx Drugs | `wayne` |

The repository includes example environment files:

```text
.env.southland
.env.brighton
.env.wayne
```

Do not commit secrets. Public Vite configuration values such as `VITE_PHARMACY_ID` may be configured in Cloudflare Pages as build variables.

## Local development

Install dependencies:

```bash
npm install
```

Run a specific pharmacy locally:

```bash
npm run dev:southland
npm run dev:brighton
npm run dev:wayne
```

Or run Vite directly with a mode:

```bash
npm run dev -- --mode southland
```

## Production builds

Build a specific site with its matching Vite mode:

```bash
npm run build:southland
npm run build:brighton
npm run build:wayne
```

The generated static files are written to `dist`.

## Cloudflare Pages configuration

Each live domain is configured as its own Cloudflare Pages project while using this same GitHub repository, `kushal5294/Pharmacies`.

Use these settings for each project:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` or blank
- **Deploy command:** blank — Cloudflare Pages publishes the `dist` directory automatically

Set the build variable per project:

| Cloudflare Pages project | `VITE_PHARMACY_ID` |
| --- | --- |
| `southlandrx` | `southland` |
| `brightonrx` | `brighton` |
| `waynerx` | `wayne` |

Automatic deployments should use the `main` branch. After changing a build variable, trigger a new deployment so the selected pharmacy variant is rebuilt.

## Project structure

```text
src/
  components/       Reusable page, navigation, form, and logo components
  config/            Pharmacy-specific configuration
  pages/             Route-level pages
  index.css         Global styles and responsive behavior
public/
  assets/            Logos, icons, and static assets
  *.webp             Optimized storefront images
```

The email forms submit to the backend endpoints configured in `src/config/pharmacies.ts`. The corresponding Cloudflare Worker routes are managed separately from this frontend repository.
