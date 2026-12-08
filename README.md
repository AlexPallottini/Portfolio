# Personal Portfolio

A bilingual, static portfolio built with Astro, TypeScript and native CSS. English is the primary language; Spanish is available under `/es/`. The site follows the system color scheme until a visitor selects a theme.

## Local development

Install a supported Node.js version meeting Astro's minimum of 22.23.4 (Node 24 recommended, matching the deployment workflow) and npm 9.6.5 or later. Run from the project directory:

```sh
npm install
npm run verify
```

For local visual review, open the generated `dist/` directory as a VS Code workspace and use Live Server. Rebuild with `npm run build` after editing source files. The Astro development server is optional. Production builds exclude the fictional project example.

Commit `package-lock.json` with the source. The deployment workflow uses `npm ci`. Before publishing run `npm run verify`, which audits dependencies, checks Astro and TypeScript, compiles the static site and validates local links, content routes and social metadata. Do not use `npm audit fix --force` to bypass a failed audit.

## Toolchain

Astro is pinned to 7.4.14, TypeScript to 6.0.3, and `@astrojs/check` to 0.9.12. TypeScript 6 is intentional because the checker supports TypeScript 5 and 6. The two existing Fontsource packages retain their compatible 5.x ranges; the generated lockfile records the exact installed versions. The deployment workflow uses Node 24 and refuses to deploy if the dependency audit or build checks fail.

Migration references: [Astro 6](https://docs.astro.build/en/guides/upgrade-to/v6/), [Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/).

## Content

- `src/lib/copy.ts`: English and Spanish interface text.
- `src/lib/professional.ts`: localized professional profile, experience, skills, education, languages and five professional case studies.
- `src/components/ProfessionalDetail.astro`: shared layout for the bilingual MO&PC experience pages.
- `public/resume/`: English and Spanish public CV PDFs. Replace the files without changing their names when updating the CV.
- `src/lib/site.ts`: public email, GitHub, LinkedIn and localized resume file paths. Empty values are hidden. Resume paths are relative to `public/`.
- `src/content/projects/`: Markdown case studies. Each language has its own file and both translations share the same `slug`.
- `public/media/`: approved public resources only. Never store private code, credentials, unpublished employer material or personal data here or elsewhere in the public repository.

## Adding a project

Duplicate the example Markdown files, rename them and update the frontmatter and body. Set `example: false`, `published: true` only after reviewing the copy, assets, links, status and source availability. An unpublished entry is not routed or listed. Do not store confidential drafts in a public Git repository even if `published` is false.

```yaml
language: en
slug: project-slug
title: Project title
summary: A factual description.
category: Backend
status: prototype
source: private
technologies: [C#, .NET]
featured: true
order: 10
published: false
example: false
```

`status`: `prototype`, `development`, `completed`. `source`: `private`, `public`, `open` (open implies a suitable open-source license). Optional `cover` and `gallery` entries contain `src` and `alt`; use paths relative to `public/` or approved HTTPS media URLs. Optional `links` keys: `repository`, `demo`, `download`, `documentation`, `video` (HTTP(S) URLs). Videos are linked rather than embedded by default. Markdown can contain technical sections, diagrams and code snippets. Only include actual results and limitations.

Up to four featured projects appear on the home page, sorted by `order`. A catalog link appears when additional projects exist; if none are featured, the link points to the catalog. The language switch opens the translated project when available and otherwise returns to the other language's home page.

## GitHub Pages

1. Review the professional copy, assets and public links. Create a public repository named `<username>.github.io` (or a project repository if preferred).
2. Run the checks above locally and commit the generated lockfile along with the source. Use `main` as the default branch.
3. In repository Settings → Pages, choose GitHub Actions as the source.
4. Push the reviewed source to `main`. The workflow obtains the base path from Pages, runs the dependency audit and checks, builds the static site and deploys `dist/`.
5. Verify both languages, theme persistence, mobile navigation, keyboard access, URLs and CV/contact links on the published site before distributing the resume.

The public site uses `https://alexpallottini.github.io/Portfolio/`. Preserve the repository name and base-path helpers. The workflow configures the base automatically. Canonical URLs, alternate-language URLs and Open Graph URLs always use the public HTTPS address, even in a local build for Live Server.

The default social preview is `public/media/social/portfolio.png` (1200 × 627), shared by both languages. The project cover overrides in `src/lib/site.ts` preserve project-specific previews and their actual dimensions. Series Calendar uses a PNG copy of its original cover for social sharing. Verify public previews after deployment with LinkedIn Post Inspector.

## Release status

The professional content update adds bilingual experience pages and public resumes. Review all case-study copy and approximate figures before publishing; do not include proprietary code, customer information or private infrastructure. Personal projects remain independent of professional case studies. The site has no backend, analytics, contact form or third-party tracking.
