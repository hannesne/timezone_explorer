# Timezone Explorer

A React/Vite/TypeScript app showing five labelled live clocks:
- UTC
- Pacific/Auckland
- America/New_York
- Asia/Kolkata
- Asia/Kathmandu

## Features
- Accurate IANA timezone, DST/fractional offsets (uses Intl API)
- Five labelled rows with hooks: `timezone-clock`, `data-timezone`, `timezone-date`, `timezone-time`
- Refreshes clocks every second from actual instant, and on window focus/visibility
- Explicit error for invalid timezone (never fallback to UTC)
- Accessible, minimal readable layout

## Setup
- Node 24.21.0, npm 11.7.0
- Run: `npm ci`
- Local development: `npm run dev`
- Type check: `npm run typecheck`
- Unit tests: `npm run test:unit -- --run`
- Build: `npm run build`
- End-to-end tests: `npm run test:e2e`

## Project structure
- All source: `src/`
- Main page: `index.html`
- Unit tests: `tests/unit/*.test.ts`
- Browser tests: `tests/e2e/*.spec.ts`
- No backend, accounts, settings, picker, or persistence.

## Acceptance
- Trusted checks: clean install, typecheck, unit/browser tests, build, screenshot
- Follows owner requirements and planning contract (see docs, requirements)
