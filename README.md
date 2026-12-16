# Timezone Explorer

This application displays five fixed timezone clocks:
- UTC
- Pacific/Auckland
- America/New_York
- Asia/Kolkata
- Asia/Kathmandu

Each row shows the readable name/IANA label, date (YYYY-MM-DD), and 24-hour time (HH:mm:ss) for the same actual instant, updating every second and on focus/visibility return. All timezone conversions use modern Intl/IANA rules, handling daylight saving and fractional offsets. Errors for invalid zones are shown explicitly (never UTC fallback).

## Setup

- Install Node.js v24.21.0 and npm v11.7.0.
- Clone this repository.
- Run `npm ci` to install dependencies and synchronize the lockfile.

## Development

- Start the dev server with:
  ```sh
  npm run dev
  ```
- Open http://127.0.0.1:5173 in your browser.

## Validation

- Type check:
  ```sh
  npm run typecheck
  ```
- Unit tests:
  ```sh
  npm run test:unit -- --run
  ```
- Production build:
  ```sh
  npm run build
  ```
- Browser (end-to-end) tests:
  ```sh
  npm run test:e2e
  ```

## Accessibility and Testing Hooks

- Every row: `data-testid="timezone-clock"`, `data-timezone="<IANA>"`
- Date: `data-testid="timezone-date"`
- Time: `data-testid="timezone-time"`
- Errors: Each error is rendered as a visible element with role="alert".

## Constraints
- No timezone picker, settings, persistence, login/account, application API or deployment product.
- Minimal accessible layout for display/readability, as required by the contract.
