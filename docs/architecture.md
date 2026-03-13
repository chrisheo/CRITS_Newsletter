# Architecture Baseline

## Goal

Stand up a newsletter service that can move from landing page to subscriber capture to editorial publishing without forcing an early backend split.

## Initial Shape

- `src/app/`
  - landing page and future admin surface
- `src/app/api/health/route.ts`
  - deployment and runtime verification

## Near-Term Additions

1. Subscriber capture API backed by PostgreSQL.
2. Admin-authenticated workflow for draft creation and send approval.
3. Background send job triggered by schedule or manual release.

## Data Boundaries

Expected initial tables:

- `subscribers`
- `newsletter_issues`
- `newsletter_deliveries`

## Deployment

- App: Vercel
- Database: managed PostgreSQL
- Scheduled jobs: Vercel cron or a small worker depending on send-volume constraints

## Engineering Rules

- Keep the first vertical slice end-to-end and testable.
- Avoid introducing queueing, multi-service orchestration, or complex CMS tooling before the send path exists.
- Every new subsystem must come with a direct verification path.
