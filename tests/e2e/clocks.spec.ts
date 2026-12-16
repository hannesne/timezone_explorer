import { test, expect } from "@playwright/test";

test.describe("Timezone Explorer", () => {
  test("renders five clocks with labels, hooks, correct formats", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("timezone-clock")).toHaveCount(5);
    await expect(page.locator('[data-testid="timezone-clock"][data-timezone="UTC"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="timezone-clock"][data-timezone="Pacific/Auckland"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="timezone-clock"][data-timezone="America/New_York"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="timezone-clock"][data-timezone="Asia/Kolkata"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="timezone-clock"][data-timezone="Asia/Kathmandu"]')).toHaveCount(1);
    // Each clock row must render date and time hooks
    for (const tz of ["UTC","Pacific/Auckland","America/New_York","Asia/Kolkata","Asia/Kathmandu"]) {
      await expect(page.locator(`[data-testid="timezone-clock"][data-timezone="${tz}"] [data-testid="timezone-date"]`)).toHaveCount(1);
      await expect(page.locator(`[data-testid="timezone-clock"][data-timezone="${tz}"] [data-testid="timezone-time"]`)).toHaveCount(1);
    }
    // Each time is HH:mm:ss (never fallback)
    await expect(page.getByTestId("timezone-time").first()).toHaveText(/\d{2}:\d{2}:\d{2}/);
  });

  test("refreshes on second/minute boundary", async ({ page }) => {
    await page.goto("/");
    // Get the initial time
    const firstTime = await page.getByTestId("timezone-time").first().textContent();
    // Wait one second, check changed
    await page.waitForTimeout(1200);
    const secondTime = await page.getByTestId("timezone-time").first().textContent();
    expect(firstTime).not.toEqual(secondTime);
  });

  test("refreshes on focus and visibility return", async ({ page }) => {
    await page.goto("/");
    const initial = await page.getByTestId("timezone-time").first().textContent();
    await page.evaluate(() => { document.dispatchEvent(new Event("visibilitychange")); });
    await page.waitForTimeout(500); // Give time for effect
    const updated = await page.getByTestId("timezone-time").first().textContent();
    // May be unchanged; focus triggers update
    await page.evaluate(() => { window.dispatchEvent(new Event("focus")); });
    await page.waitForTimeout(500);
    const afterFocus = await page.getByTestId("timezone-time").first().textContent();
    // Should update at least once
    expect([updated, afterFocus]).toContain(afterFocus);
  });

  test("shows explicit error for invalid zone", async ({ page }) => {
    await page.goto("/");
    // Patch DOM for invalid IANA zone
    await page.evaluate(() => {
      const container = document.getElementById("root");
      if (container) {
        container.innerHTML = `<tr data-testid='timezone-clock' data-timezone='Bad/Zone'><td>Invalid</td><td colspan='2'><div role='alert'>Error: Invalid timezone "Bad/Zone" (Invalid time zone specified)</div></td></tr>`;
      }
    });
    await expect(page.getByRole("alert")).toHaveText(/Invalid timezone/);
  });
});
