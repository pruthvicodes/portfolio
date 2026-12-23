# Prithviraj Chavan · AI/ML Portfolio

Bilingual (English / German) portfolio website of **Prithviraj Chavan**, a final-year B.E. Artificial Intelligence & Data Science student in Pune, India, preparing for a Master's in Germany.

**Live site:** [prithviraj-chavan.vercel.app](https://prithviraj-chavan.vercel.app)

![Screenshot of the portfolio homepage](docs/screenshot.png)

## Features

- **English and German**: every text exists in both languages. Visitors are sent to `/en` or `/de` based on their browser language, and can switch with the EN/DE toggle.
- **Sections**: Home, Projects, Research and Experience (each shown only when it has entries), Certifications, About (education, languages, skills) and Contact.
- **Content separate from code**: projects, experience, certificates and profile details live in plain TypeScript files in `src/content/`, so updating the site doesn't mean touching page code.
- **Legal page**: Impressum and privacy notice in both languages.
- **SEO**: canonical URLs and `hreflang` links between the English and German pages.
- **Fast and accessible**: images are resized and served as WebP, the colours meet contrast guidelines, and smooth scrolling respects reduced-motion settings.

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Languages | Built-in `app/[lang]` routing with typed dictionaries |
| Hosting | [Vercel](https://vercel.com), redeployed on every push to `main` |

## Project structure

```
src/
├── app/
│   ├── [lang]/            # pages for /en and /de
│   │   ├── layout.tsx     # fonts, metadata, header and footer
│   │   ├── page.tsx       # homepage with all sections
│   │   └── legal/         # Impressum and privacy notice
│   └── globals.css        # colour palette and base styles
├── components/            # header, footer, language switcher, cards, buttons
├── content/               # ✏️ the site's content: profile, projects, experience, certifications, research
├── i18n/                  # language config and English/German dictionaries
└── proxy.ts               # redirects / to /en or /de
public/
├── cv/                    # downloadable CV
└── certificates/          # certificate files linked from the site
```

## Run it locally

Requires [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run lint        # check code style
npx tsc --noEmit    # check types
npm run build       # production build
```

## Updating the content

Edit the files in `src/content/`. Each one has a copy-paste template at the top.

| To change | Edit |
|---|---|
| Name, links, About text, education, languages, skills, photo | `src/content/profile.ts` |
| Projects | `src/content/projects.ts` |
| Experience | `src/content/experience.ts` |
| Certificates | `src/content/certifications.ts` (files go in `public/certificates/`) |
| Research papers | `src/content/research.ts` |
| Menu labels, headings, button text | `src/i18n/dictionaries/en.ts` and `de.ts` |

Every text has an English and a German version (`{ en: "...", de: "..." }`). TypeScript reports an error if one is missing.

## Deployment

The site is deployed on Vercel. Set this environment variable in the Vercel project:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The site's public address, e.g. `https://prithviraj-chavan.vercel.app` |

## Contact

- Website: [prithviraj-chavan.vercel.app](https://prithviraj-chavan.vercel.app)
- LinkedIn: [prithvirajshahajichavan](https://www.linkedin.com/in/prithvirajshahajichavan)
- GitHub: [pruthvicodes](https://github.com/pruthvicodes)
