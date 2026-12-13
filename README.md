# Portfolio

Personal portfolio of Rama Sai Kiran Medam. Single-page site built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Fonts: Bricolage Grotesque and Newsreader, self-hosted via Fontsource
- react-hook-form + zod for the contact form
- Resend for contact email delivery
- Vitest for unit tests, Vercel Analytics for page views
- Light and dark themes (follows the system, saved choice wins)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check without emitting |
| `npm test` | Run unit tests (Vitest) |

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | Resend API key |
| `CONTACT_TO_EMAIL` | For the contact form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | No | Sender address. Defaults to Resend's onboarding sender |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap and robots |

Without the contact variables the form shows an error and points visitors to your email. It never reports a false success.

## Edit content

All copy lives in `lib/constants.ts`: personal info, projects, skills, experience, education and achievements. Replace `public/resume.pdf` and `public/profile.jpg` to update the resume and photo.

## Structure

```
app/            Routes, metadata, SEO files, contact API
components/     layout/, sections/, ui/
lib/            Content, validation, helpers
public/         Resume and photo
```

## Deploy

Deploy on Vercel. Set the environment variables above in the project settings.

## CI

`docs/ci.yml` runs lint, typecheck and build. Move it to `.github/workflows/ci.yml` to enable it. It is stored here because pushing workflow files needs a token with the `workflow` scope.
