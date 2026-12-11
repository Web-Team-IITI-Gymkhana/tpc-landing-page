This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Landing page content

Set the server environment variable `LANDING_CONFIG_DJANGO_URL` to the Django
origin, such as `http://localhost:8000`. The dev and prod Compose configs use
`http://agents:8000`. Apply the `landing_config` migration on Django before
releasing the frontend. In Django admin, open **Landing page config** and choose
a section to edit its fields and ordered entries.

Open **Landing page config → Placement brochure** to replace the PDF used by
the navbar and both FAQ pages. During a Django outage, Next.js serves a
read-only copy of the latest admin upload from the shared `agents-media`
volume. If the shared copy is unavailable, Next.js serves the original PDF
bundled with the landing page. A standalone Next.js installation can use
`LANDING_BROCHURE_FALLBACK_FILE` to point to the published copy.

Next.js caches successful config responses for five minutes. A failed refresh
keeps the last successful response. With no cached response, the site uses the
bundled snapshot and retries Django on a later request. The snapshot is also
used when the Django URL is unset. Its initial content matches the agents
app's `landing_config/migrations/initial_content.json`.

### Gymkhana club images

Club image URLs in `src/lib/landing-page-config.snapshot.json` must match the
asset filenames under `public/` (including the file extension). This fixes two
references that previously used extensions not present in the assets:

| Club | Configured image URL | Asset |
| --- | --- | --- |
| Mystic Hues | `/data/Gymkhana/Cultural/Mystichues.jpg` | `public/data/Gymkhana/Cultural/Mystichues.jpg` |
| Athletics Club | `/data/Gymkhana/Sports/athletics.webp` | `public/data/Gymkhana/Sports/athletics.webp` |

If either image is still missing after deployment, check the corresponding
club entry in Django's **Landing page config** as well. When
`LANDING_CONFIG_DJANGO_URL` is set, the live Django config can take precedence
over the bundled snapshot; successful responses may remain cached for up to
five minutes.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
