# Timezone Explorer

This is a React/Vite/TypeScript application showing five labelled live clocks:

- UTC
- Pacific/Auckland
- America/New_York
- Asia/Kolkata
- Asia/Kathmandu

Each clock displays the date and time for its IANA timezone, using the same reference instant. The clocks update every second, and also refresh on browser focus or visibility return. The app uses Intl.DateTimeFormat for correct DST and fractional offset handling.

## Running Locally

1. Install dependencies:
   ```
   npm install --package-lock-only
   npm ci
   ```

2. Run in development:
   ```
   npm run dev
   ```

3. Typecheck:
   ```
   npm run typecheck
   ```

4. Unit tests:
   ```
   npm run test:unit -- --run
   ```

5. Build:
   ```
   npm run build
   ```

6. E2E tests:
   ```
   npm run test:e2e
   ```

## Accessibility and Hooks

- Each clock renders required hooks:
  - `data-testid="timezone-clock"`
  - `data-timezone` (zone name)
  - `data-date` (YYYY-MM-DD)
  - `data-time` (HH:mm:ss)
- Errors are shown with role="alert" (invalid timezone, no UTC fallback).
- No timezone picker, settings, persistence, login or API.

## Testing

- Unit tests in `tests/unit/*.test.ts`.
- E2E browser tests in `tests/e2e/*.spec.ts`.
- Coverage:
  - Five labelled clocks in winter
  - America/New_York summer DST
  - Invalid zone error
  - Five clocks/screenshot
  - Second/minute boundary
  - Focus and visibility refreshes

## Criteria

- Full IANA/Intl support, DST/fractional offset, accessible/readable output, exact hooks.
