# Dias Sabit — Software Engineering Portfolio

A personal website for Dias Sabit, a second-year Software Engineering student at Astana IT University in Astana, Kazakhstan. Explore eleven projects, the work Dias contributed to team projects, and the topics he wants to study next.

![Desktop portfolio, including the introduction and the wireframe terrain illustration](docs/screenshots/1440.png)

[Mobile screenshot](docs/screenshots/390.png)

## Try it locally

Install Node.js **24.x** with npm. In PowerShell, open the extracted `personal-portfolio` directory and run the following commands.

```powershell
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Choose **View projects**, expand the full catalog, then choose **Python** to see the collaborative finance tracker and Dias’s contribution. Choose **All** to return to the featured projects. The theme switch in the header saves the preference in the current browser. On a narrow screen, the menu button reveals the section links.

The default installation works with an empty environment. GitHub is the public contact method. Optional contact and deployment links appear when their values are configured.

## Features

- Project cards distinguish individual and collaborative work, display technology tags and link to available repositories and demos. Filtering uses complete tags, so Java and JavaScript have separate results.
- The education, technical skills, professional interests, AI-assisted development and learning goals sections explain the background behind the projects.
- A skip link, visible keyboard focus, native links and buttons, accessible names and reduced-motion styles support keyboard and assistive-technology users.
- Light and dark themes follow the system preference on the first visit and remember a manual selection. Fonts and the terrain illustration are served by the application.
- Search and sharing metadata includes a page title, description, Open Graph fields and favicon. A configured public origin enables the canonical URL, sitemap entry and Open Graph image URL.

## Stack and architecture

Next.js App Router, React, strict TypeScript, Node.js, Tailwind CSS with PostCSS, Lucide React and a local DM Sans font package. Vitest exercises the catalog model. Playwright drives Chromium against a production build.

| Path | Responsibility |
| --- | --- |
| `app/page.tsx` | The `Home` Server Component composes the introduction, project index, education, skills, goals, AI workflow and contact sections. |
| `app/layout.tsx` | Shared document, metadata, font loading and initial theme selection. |
| `components/Header.tsx` | Mobile navigation, Escape handling and the theme switch. |
| `components/ProjectIndex.tsx` | Selected filter, featured list, expansion controls and rendering of project cards. |
| `data/profile.ts` | Biography, contact settings, skills, section navigation and HTTPS URL validation. |
| `data/projects.ts` | The typed project catalog, visible filter choices and the pure `filterProjects` function. |
| `app/globals.css` | Color tokens, page layout, breakpoints and keyboard/reduced-motion styling. |
| `app/robots.ts`, `app/sitemap.ts`, `app/icon.svg` | Metadata routes and favicon. |
| `public/`, `docs/screenshots/` | Browser assets and screenshots of the application. |
| `tests/`, `.github/workflows/ci.yml` | Unit and browser specifications and the push/pull request workflow. |

The two interactive components own their UI state. The catalog is available at build time, and changing a filter requires no API request. Theme preference is stored under `dias-theme` in local storage. There is no account or application database.

## Customize the portfolio

Edit the profile and catalog in `data/`. Set the optional values locally by copying the example file.

```powershell
Copy-Item .env.example .env.local
```

| Environment variable | Value |
| --- | --- |
| `SITE_URL` | The actual public HTTPS origin of this portfolio. Set this after a domain has been assigned. |
| `NEXT_PUBLIC_TASKFLOW_REPO`, `NEXT_PUBLIC_SUBFLOW_REPO` | The published HTTPS GitHub repository URL for each new application. |
| `NEXT_PUBLIC_TASKFLOW_URL`, `NEXT_PUBLIC_SUBFLOW_URL` | The verified HTTPS deployment URL for each new application. |
| `NEXT_PUBLIC_EMAIL` | A real email address that the author intends to publish. |
| `NEXT_PUBLIC_TELEGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` | Public HTTPS profile URLs that the author intends to share. |
| `NEXT_PUBLIC_PHOTO_PATH` | A path to an actual portrait placed under `public/`, such as `/portrait.webp`. The filename must end in PNG, WebP, JPG or JPEG. |

Leave unused fields blank. A valid photo path must point to a file in the project. Contact and project web links pass through `httpsUrl`, which accepts HTTPS URLs and rejects embedded usernames and passwords. Values prefixed `NEXT_PUBLIC_` are public build-time inputs. Keep credentials out of them and keep `.env.local` out of Git. Restart the development server or rebuild the deployment after changes.

## Commands and tests

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions in `package-lock.json`. |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Check strict TypeScript types. |
| `npm test` | Run the Vitest unit suite. |
| `npm run build` | Build the production app with Next.js and webpack. |
| `npm start` | Serve an existing production build. |
| `npx playwright install chromium` | Download the browser used by the end-to-end suite. |
| `npm run test:e2e` | Start the production server on port 3100 and exercise desktop and mobile Chromium. |
| `npm audit` | Query the npm advisory service for the current dependency tree. |

For a clean release check, run lint, typecheck, unit tests, the build, browser installation and end-to-end tests in that order. The browser suite checks all required section headings, filtering, expansion, the finance repository link, navigation, theme persistence and the default hidden contact links. Use the default configuration when running this suite. Set `TEST_PORT` to change its port, or `CHROMIUM_PATH` to use an existing Chromium executable.

GitHub Actions runs the checks in `.github/workflows/ci.yml` on pushes and pull requests using Node.js 24 and Chromium.

## Deploy to Vercel

1. Push this project root to a Git repository. The directory selected for import must directly contain `package.json`, `package-lock.json` and `app/`.
2. In Vercel, import that repository as a new project. Select the **Next.js** framework preset, Node.js **24.x** and the default output settings. Use `npm ci` for installation and `npm run build` for the build if setting explicit overrides.
3. Supply any optional contact and project values in the intended deployment environment. Deploy, open the assigned URL and try the catalog, themes and contact links at desktop and phone widths.
4. Set `SITE_URL` to the final HTTPS origin and redeploy. Open `/robots.txt` and `/sitemap.xml`, and check the canonical URL. When TaskFlow or SubFlow is published, add its real URLs and rebuild the portfolio.

[Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables) · [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Known limitations

The portfolio contains a curated, locally maintained snapshot of the projects. Repository changes and external outages can affect links. The unit and browser suites check catalog data and rendered navigation. External service availability needs a separate check. Theme persistence depends on the browser permitting local storage. End-to-end coverage targets Chromium at two viewport sizes.

## Development workflow

OpenAI Codex assisted with the application implementation, test specifications and documentation. The catalog describes individual contributions separately from team features. For example, the Personal Finance Tracker README credits Dias with JSON serialization and persistence, while the KinoAlem README identifies his catalog work. [Finance tracker contributions](https://github.com/Nurlan-byte/personal-finance-tracker#team-contribution-breakdown) · [KinoAlem team responsibilities](https://github.com/bakdauletbegaliev/KinoAlem#team-responsibilities)

## Author

Dias Sabit · Software Engineering, SE-2526 · Astana IT University · [GitHub](https://github.com/diassabit1)
