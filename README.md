# Bright Admin Grove

Build the website ALL PAGES UI and login and the admin dashboard UI and databse structure within 5 credits.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://bright-admin-grove.lovable.app

## Content publishing

Authorized staff sign in at `/login` and manage content at `/admin`. The dashboard
uses the existing Supabase roles: administrators can manage all editorial content,
editors can manage newsroom stories, and contributors can save their own drafts.

Publishing a story makes it available in the homepage newsroom feed and the GRUDE
Media archive; each story has a public detail page. Published programs, films,
opportunities, partner profiles, and multimedia items are also read from their
Supabase tables and shown in their matching public sections. Drafts remain private.
Public feeds refresh automatically; scheduled publishing and role administration
are not configured in the current database schema.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/148f0b74-20d7-4031-8103-4933b5d3badb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Netlify

The production build uses Nitro's Netlify preset, which deploys the server-rendered
TanStack Start app and its routes as Netlify functions. Netlify uses the build
command and `dist` publish directory configured in `netlify.toml`.

Set these variables in the Netlify site's environment settings:

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for the public browser bundle.
- `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` for server-side requests.

Configure build-time variables for Builds and runtime variables for Functions.
For local development, keep secrets in `.env`, which is not committed.
