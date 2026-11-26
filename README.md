# Accountant Services

Modern website for Accountant Services, covering company formation, Companies
House searches, business filings, registrations, company changes, and ongoing
finance support.

Built and maintained by **Tee Champion**.

## Requirements

- Node.js 22.13 or newer
- pnpm

## Development

```bash
pnpm install
pnpm dev
```

The local site is served by vinext with Cloudflare-compatible bindings.

## Reviews: Formspree setup

The `/reviews` form stays in preview mode until an endpoint is configured.

1. Create a Formspree account and verify the client's email address.
2. Create a form named `Website reviews`, with target email
   `office@accountantservices.org.uk` in Formspree's settings.
3. Copy its public `https://formspree.io/f/...` endpoint from Integration into
   `reviewFormEndpoint` in `app/lib/review-settings.ts`. Do not add an API key.
4. Review the provider's data-processing terms and update the site's privacy
   policy for review collection before launch. Enable appropriate spam
   protection in the Formspree dashboard.
5. Rebuild and test a submission with non-sensitive test details. Confirm both
   dashboard receipt and email delivery before exporting/publishing.

Configured forms POST directly to Formspree and use its confirmation/error flow.
No reviews are automatically published. Only publish reviews with the optional
marketing permission checkbox selected; an absent `permission` field means no
permission was given. The free monthly allowance is shared with other forms in
the same account. Do not connect other site forms without a separate request.

## Development checks

```bash
pnpm build
pnpm test
pnpm lint
```

## Project structure

- `app/` — pages, components, styles, and server-side website logic
- `public/` — static images and social-sharing assets
- `worker/` — Cloudflare worker entry point
- `tests/` — rendered HTML checks for the main customer journeys
- `db/` — optional database schema

## Main journeys

- Company name search through the public Companies House register
- Limited company formation package selection
- Service discovery for filings, registrations, changes, and finance support
- Contact and enquiry routes

## Deployment

Create a production build with `pnpm build`. The generated Cloudflare-compatible
output is written to `dist/`.

For the client-facing GitHub Pages version, run `pnpm build:pages`. This writes
the static presentation site to `docs/`, which is published at:

https://tynarshe.github.io/accountant-services/

GitHub Pages is static hosting, so the live Companies House lookup remains a
presentation-only journey on this version.
