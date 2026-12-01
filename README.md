# Porto + Braga Associates — Architecture & Interiors

Portfolio website for a fictional small architecture studio in Porto, Portugal, built with **Angular 20**
(standalone components, signals, new control flow, zoneless change detection).

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build in dist/
```

## Pages

| Route | What's there |
|---|---|
| `/` | Hero, featured projects, process, stats, studio quote |
| `/projects` | All projects with category filter chips |
| `/projects/:slug` | Project detail — facts, materials, description, prev/next |
| `/services` | Services list, four-stage process, call to action |
| `/studio` | Story, values, team |
| `/contact` | Enquiry form with validation + studio details |

All pages are lazy-loaded.

## Structure

```
src/app/
  data/        projects.ts, studio.ts (all content lives here), project.service.ts
  shared/      site-header, site-footer, project-card, arch-image
  pages/       home, projects, project-detail, services, studio, contact
src/styles.scss  design tokens (colours, fonts, spacing) + shared utility classes
```

## Customising

- **Content** — edit `src/app/data/projects.ts` and `src/app/data/studio.ts`. Everything (names, address,
  team, services, projects) is fictional placeholder content.
- **Photos** — until real images exist, `<app-arch-image>` draws a simple building silhouette for each
  project. To use a photo, put it in `public/images/` and set `image: 'images/your-photo.jpg'` on the project.
- **Colours & type** — change the CSS variables at the top of `src/styles.scss`
  (`--accent`, `--paper`, `--ink`, `--serif`, `--sans`).
- **Contact form** — currently simulates a send. Replace the `setTimeout` in
  `pages/contact/contact.component.ts` with an `HttpClient` POST (add `provideHttpClient()` to
  `app.config.ts`), e.g. to a FastAPI endpoint.

## Deploying to shared hosting (e.g. GoDaddy)

Upload the contents of `dist/porto-braga/browser/`. Because routes are client-side, add an `.htaccess`
so deep links like `/projects/casa-do-douro` work:

```
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```
