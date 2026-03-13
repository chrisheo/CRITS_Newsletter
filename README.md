# CRITS Newsletter

Initial repository baseline for the CRITS newsletter service.

## Scope

This repository starts with the thinnest useful slice:

- a public-facing landing page for the newsletter offer
- a health endpoint for deployment verification
- a documented architecture for the next implementation steps

The first shipping target is a working site and deployment path, not a full content pipeline.

## Proposed Stack

- Next.js App Router
- TypeScript
- PostgreSQL for subscriber and content state
- Managed deployment via Vercel or equivalent low-friction host

## Local Development

Requirements:

- Node.js 24.13.1
- pnpm 10+

Run:

```bash
pnpm install
pnpm dev
```

App:

- `http://localhost:3000`

Health check:

- `http://localhost:3000/api/health`

## Verification

Use these commands before pushing follow-up changes:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Next Milestones

1. Add subscriber capture and persistence.
2. Add editorial/admin workflow for drafting newsletter issues.
3. Add scheduled send pipeline with staging verification.

See `docs/architecture.md` for the initial system shape.
