# MTX General Contractors - Website Concept

A publicly accessible website concept for MTX General Contractors, LLC, hosted on GitHub Pages for design review. The site demonstrates a premium industrial brand direction, possible commercial construction and telecommunications service content, and local-only demo inquiry forms.

> **Concept status:** This public preview is not an MTX-approved production site. Company details, service scope, history, operating area, values, credentials, and project content remain unconfirmed. Portfolio examples are illustrative only.

## Stack

- Astro 7 static site generation with automated type, browser, and production build checks in GitHub Actions
- TypeScript
- Tailwind CSS 4 through the official Vite plugin
- Lucide icons through `@lucide/astro`
- Astro sitemap integration
- No server, database, paid service, or external form backend

## Run locally

Requirements: Node.js 20.3+ (or a current supported LTS release) and npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

The development server prints its local URL (usually `http://localhost:4321`). The production output is generated in `dist/`. Forms remain in demo mode during local development and in the static build.

## Project map

```text
src/
  components/   Navigation, cards, forms, FAQ, filters, and shared UI
  data/         Central company, service, project, and FAQ content
  layouts/      Shared document and metadata layout
  pages/        Static routes and generated service/project detail routes
  styles/       Tailwind entry and global design tokens
public/         Favicon and crawler directives
```

## Update company information

Start with `src/data/site.ts`. Update the legal/display name, verified contact details, brand palette, service area, social accounts, SEO settings, and feature toggles there. Do not invent or publish missing values. Empty phone/email/address values are intentionally shown as pending confirmation.

### Replace the logo and colors

The current wordmark is a provisional typographic mark in `src/components/SiteHeader.astro` and `src/components/SiteFooter.astro`. Replace it with MTX-approved logo artwork and alt text. Edit the centralized CSS theme tokens in `src/styles/global.css` and the brand values in `src/data/site.ts` when official brand colors are supplied.

### Add, edit, or disable services

Edit the `services` array in `src/data/site.ts`. Each service is generated into an individual page at `/services/<slug>/`. The overview uses the same central data. Remove the entry to remove its route and card; update `src/data/site.ts` navigation if the menu should change. Check all related service links after changing slugs.

### Add completed projects

Edit the `projects` array in `src/data/site.ts`. Replace every illustrative entry with an MTX-approved project name, description, scope, location, date, category, and image. Remove the `Illustrative` badge only after the project content is verified and approved for publication. Never imply stock photos show MTX staff or work. The project filter options are generated from the categories in this file.

### Contact details and optional pages

Contact details, service and project records, and navigation are centralized in `src/data/site.ts`. Leadership, social, map, safety-record, and certification details are intentionally shown as pending until MTX provides approved content. Careers currently lists no openings; add job listings only after they are confirmed.

## Forms: demonstration mode only

The forms in `src/components/DemoForm.astro` use browser-side validation and show a local confirmation. They do not POST, email, or store entered information. This is intentional. The success message states that no information was sent.

To prepare a later FormSubmit integration:

1. Obtain a recipient email address explicitly authorized by MTX and verify access to that mailbox.
2. Review FormSubmit's current service terms, endpoint behavior, privacy implications, spam controls, and confirmation/activation email requirements.
3. Configure the verified endpoint and recipient in a reviewed, secure workflow; never commit a private `.env` file or recipient secret.
4. Implement the correct HTML `POST` target, `_captcha`, `_honey`, `_subject`, `_template`, return/thank-you behavior, and error handling for each form type.
5. Confirm privacy language and obtain MTX approval before enabling external submissions.
6. Test only with authorized test data and confirm the demo notice is removed only when the live integration is verified.

`.env.example` contains empty placeholders. No FormSubmit URL or recipient is active in this repository. Current demo forms intentionally do not use the values in the example environment file.

## SEO and indexing

Page titles, descriptions, canonical URLs, and Open Graph tags are set through `src/layouts/BaseLayout.astro`. Astro's sitemap integration is configured in `astro.config.mjs`; `public/robots.txt` disallows crawling and pages have `noindex,nofollow` while this remains a private concept. Do not enable indexing or submit the domain to Google Search Console during concept review. Confirm the final domain and approved business details before production SEO/schema work.

## Images and assets

`IMAGE_SOURCES.md` lists the current Unsplash photo IDs and license reference. Images are remote URLs and are illustrative, not MTX portfolio assets. Verify the exact image and current license/third-party rights before production. Prefer approved company project photos where possible.

## Before production

- Confirm legal/display name, logo, brand colors, and approved company description.
- Confirm actual services, qualifications, service area, and typical applications.
- Approve values, safety/quality statements, policies, and any credentials.
- Provide verified phone, email, address, hours, social profiles, and privacy contact.
- Provide approved leadership and career content; confirm open positions.
- Replace all sample portfolio entries with verified, publishable projects and images.
- Review FormSubmit or an alternative, authorize the recipient, and approve form/privacy behavior.
- Obtain legal review of the privacy policy and terms draft.
- Decide whether the concept's noindex/robots settings should change for production.
- Run build, accessibility, responsive, image, navigation, and form acceptance checks again.
- Any custom domain, DNS, live email/form integration, or indexing changes require separate setup and review.

## GitHub

GitHub Pages is set to use GitHub Actions. A push to `main` runs `.github/workflows/deploy-pages.yml`, builds the Astro site, and publishes `dist/`. The live concept preview is [https://tbl1980.github.io/mtxgc-website-concept/](https://tbl1980.github.io/mtxgc-website-concept/). To commit future local changes:

```sh
git add .
git commit -m "Describe the website change"
git push
```

Never commit `node_modules`, `dist`, `.env`, access tokens, credentials, or confidential company information.

