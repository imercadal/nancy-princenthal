# Nancy Princenthal

Website for author Nancy Princenthal. Migrated from an existing static HTML site (Decentium template), to Next.js with a CMS.

## Stack

- **Next.js** (App Router)
- **Keystatic CMS** — manages book content; admin UI at `/keystatic`
- **Resend** — contact form email delivery

## Development

```bash
npm run dev      # local dev server
npm run build    # production build
npm run lint     # ESLint
```

## Content

Book entries are stored as YAML in `content/books/`. Books with `hasMicrosite: true` get full `/books/[slug]/` pages (synopsis, advance praise, reviews). Books without a microsite appear as external Amazon links in the nav.

## Environment variables

Required in `.env.local` for the contact form:

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

For Keystatic GitHub storage in production:

```
KEYSTATIC_GITHUB_CLIENT_ID=
KEYSTATIC_GITHUB_CLIENT_SECRET=
KEYSTATIC_SECRET=
GITHUB_REPO_OWNER=
GITHUB_REPO_NAME=
```
