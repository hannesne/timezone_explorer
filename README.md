# Timezone Explorer

This application renders five live clocks for fixed timezones using React, Vite, and TypeScript.

## Setup

- Requires Node 24.21.0 and npm 11.7.0.
- Run `npm ci` to install dependencies from the lockfile.

## Development

- Start dev server: `npm run dev`
- Type-check: `npm run typecheck`
- Run unit tests: `npm run test:unit -- --run`
- Build for production: `npm run build`
- Run browser tests: `npm run test:e2e`

## Application Contract

- Displays five labelled clocks: UTC, Pacific/Auckland, America/New_York, Asia/Kolkata, Asia/Kathmandu.
- Each row shows a readable label, date (YYYY-MM-DD), and 24-hour time (HH:mm:ss) from the same actual instant.
- Updates every second, as well as on window focus/visibility return.
- Uses Intl/IANA zone rules, supports DST and fractional offsets.
- Invalid zones display explicit errors, do not fallback to UTC.
- No timezone picker, settings, persistence, login, or backend.
- Exposes testing hooks: every row has data-testid="timezone-clock" and data-timezone, and exposes date/time labels.

## Testing

- Unit tests validate timezone parsing, DST/offset logic, fixed instant outputs, and error cases.
- E2E tests verify UI rendering and refresh behavior, boundary cases, and accessibility hooks.

See source and tests for details.
