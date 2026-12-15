# Runbook

Status: Phases 0, 1 and 2 complete. Sections marked **(Phase N)** are completed when that phase ships.

## Local development

```bash
nvm use            # Node 22 (see .nvmrc); Node >= 20.9 works
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run check      # lint + types + tests + production build
```

`/dev/design-system` is a development-only reference page. It returns 404 in production.

## Environment variables

| Variable                         | Scope  | Notes                                                                                                                                   |
| -------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Public | Canonical URL. **Required for production builds** unless Vercel's own URL variables are available. One value drives every absolute URL. |
| `NEXT_PUBLIC_ALLOW_INDEXING`     | Public | `false` (default) emits `noindex, nofollow`. Set `true` only at Gate 2.                                                                 |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Phase 3                                                                                                                                 |
| `RESEND_API_KEY`                 | Server | Phase 3                                                                                                                                 |
| `CONTACT_TO_EMAIL`               | Server | Phase 3. Must equal the Resend account address while on the sandbox sender.                                                             |
| `CONTACT_FROM_EMAIL`             | Server | Phase 3. Sandbox sender now; an address on exactly your verified domain after Gate 2.                                                   |
| `TURNSTILE_SECRET_KEY`           | Server | Phase 3                                                                                                                                 |

Rules: secrets never get the `NEXT_PUBLIC_` prefix; never commit `.env*` files except
`.env.example`; if a secret may have leaked, rotate it immediately.

**Site URL fallback:** if `NEXT_PUBLIC_SITE_URL` is unset, the build falls back to Vercel's
`VERCEL_PROJECT_PRODUCTION_URL` (production) or `VERCEL_URL` (previews). This relies on Vercel's
system environment variables being exposed to builds. Verify that setting in your Vercel project,
or simply set `NEXT_PUBLIC_SITE_URL` explicitly to your free `*.vercel.app` URL.

## Deploying to Vercel (free Hobby plan)

1. Push this repository to GitHub.
2. In Vercel: **Add New Project**, import the repository. Framework preset: Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` to your `https://<project>.vercel.app` URL.
4. Leave `NEXT_PUBLIC_ALLOW_INDEXING` unset (the site stays out of search results).
5. Deploy. Production deploys come from `main`; every pull request gets a preview.

Hobby is for non-commercial personal use. Reassess before you actively promote paid freelance
work (upgrade, or migrate after checking the new host's commercial terms directly).

**Rollback:** open the project's Deployments list in Vercel and promote an earlier deployment.

## Security headers

Configured in `next.config.ts` and covered by `tests/unit/security-headers.test.ts`.

- Phase 0: hardening headers are enforced. The Content Security Policy is sent as
  `Content-Security-Policy-Report-Only`, so it never breaks the site while it is tuned.
- Phase 3: add the Turnstile origin to `script-src` and `frame-src`.
- Phase 4: review browser console reports, then switch to an enforced `Content-Security-Policy`.

## Monthly routine

Next.js publishes scheduled security releases. Once a month (and whenever Dependabot opens a
framework update): merge the update PR after CI passes, then confirm the production deployment.

## Phase 2 additions

- Resume files under `/resume/*` (and any `*.pdf`) send `X-Robots-Tag: noindex` and a 1-hour `Cache-Control` header (`next.config.ts`).
- `/experience` redirects to `/about#experience`.
- `npm run launch-gate` runs `scripts/check-launch-gate.ts`. In GitHub Actions, set repository variable `ENFORCE_LAUNCH_GATE=true` at Gate 1 (Phase 5) to block builds with placeholder or incomplete content.

## Phase 3 (not yet implemented)

Contact endpoint, Resend sandbox sender, Turnstile, WAF rate-limit rule, GitHub snapshot workflow.
Setup steps are added here when that phase ships.

## Gate 2: before sharing the site (custom domain)

You make all purchases yourself. Nothing is bought or configured automatically.

1. Review domain options and costs, then buy a domain.
2. Configure DNS and HTTPS.
3. Attach the domain to the Vercel project and set it as production.
4. Set `NEXT_PUBLIC_SITE_URL` to the new domain and `NEXT_PUBLIC_ALLOW_INDEXING=true`.
5. Verify the domain in Resend (SPF, DKIM, DMARC) and set `CONTACT_FROM_EMAIL` to an address on
   exactly that domain.
6. Send real test messages from the production site; check the spam folder.
7. Verify resume download and every external link on the production domain.
8. Final confidentiality and consistency read-through.
