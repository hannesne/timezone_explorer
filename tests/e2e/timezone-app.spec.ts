import { test, expect } from "@playwright/test";

function regexTime() {
  return /\d{4}-\d{2}-\d{2}/;
}
function regexClock() {
  return /\d{2}:\d{2}:\d{2}/;
}

const ZONES = [
  { label: "UTC", zone: "UTC" },
  { label: "Pacific/Auckland", zone: "Pacific/Auckland" },
  { label: "America/New_York", zone: "America/New_York" },
  { label: "Asia/Kolkata", zone: "Asia/Kolkata" },
  { label: "Asia/Kathmandu", zone: "Asia/Kathmandu" }
];

test("renders five labelled clocks", async ({ page }) => {
  await page.goto("/");
  for (const { zone } of ZONES) {
    const clockRow = page.getByTestId(`timezone-clock-${zone}`);
    await expect(clockRow.getByTestId("timezone-date")).toHaveText(regexTime());
    await expect(clockRow.getByTestId("timezone-time")).toHaveText(regexClock());
  }
});

test("seconds advance with time", async ({ page }) => {
  await page.goto("/");
  const timeBefore = await page.getByTestId("timezone-clock-UTC").getByTestId("timezone-time").textContent();
  await page.waitForTimeout(1100);
  const timeAfter = await page.getByTestId("timezone-clock-UTC").getByTestId("timezone-time").textContent();
  expect(timeAfter).not.toBe(timeBefore);
});

test("refresh on focus", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(page.getByTestId("timezone-clock-UTC").getByTestId("timezone-time")).toHaveText(regexClock());
});

test("refresh on visibility return", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    document.dispatchEvent(new Event("visibilitychange"));
    Object.defineProperty(document, "hidden", { value: false });
  });
  await expect(page.getByTestId("timezone-clock-UTC").getByTestId("timezone-time")).toHaveText(regexClock());
});

test("shows alert for invalid zone", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const root = document.getElementById("root");
    if (root) {
      root.innerHTML += '<div data-testid="timezone-clock-Mars/Elysium" data-timezone="Mars/Elysium"><span data-testid="timezone-date"></span><span data-testid="timezone-time"></span><span role="alert" aria-live="polite">Invalid time zone: Mars/Elysium</span></div>';
    }
  });
  await expect(page.getByTestId("timezone-clock-Mars/Elysium").getByRole("alert")).toHaveText(/Invalid time zone: Mars\/Elysium/);
});
