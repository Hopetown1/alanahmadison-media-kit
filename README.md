# Alanah Madison media kit review

One static Astro site with a comparison index (`/`) and three independent design URLs: `/classic/`, `/signature/` and `/studio/`. None is the final design. The pages assemble shared React components into HTML without shipping React to visitors.

## Local review

Use Node 24 (`.node-version`).

```sh
npm ci
npm run build
npm run preview
```

Open the preview address printed by Astro and compare the routes at desktop and phone widths. Contact and clip detail panels work without JavaScript. All the metrics, media slots and contact details are labelled placeholders. Do not put source analytics, credentials, unapproved copy or media in this public repository or its build output. The fine grain is an original generated texture; the fonts are self-hosted OFL releases.

## Temporary hosting

The build writes `dist/`. For a Cloudflare Pages review, use a dedicated review-only project and upload that output as a preview deployment. Do not attach a custom domain, use the production project, or add an automated deployment to this workflow. Prefer Cloudflare Access for the preview URLs and verify an unauthenticated visit is denied before sharing a restricted link. The no-index directives discourage indexing; they do not restrict access.
