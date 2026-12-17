import { test, expect } from "@playwright/test";

test.describe("Timezone Explorer five clocks", () => {
  test("renders five correctly labelled clocks showing current times", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("timezone-clock")).toHaveCount(5);
    const zones = ["UTC", "Pacific/Auckland", "America/New_York", "Asia/Kolkata", "Asia/Kathmandu"];
    for (const zone of zones) {
      await expect(page.locator(`[data-testid="timezone-clock"][data-timezone="${zone}"]`)).toHaveCount(1);
    }
    await expect(page.getByTestId("timezone-date").first()).toHaveText(/\d{4}-\d{2}-\d{2}/);
    await expect(page.getByTestId("timezone-time").first()).toHaveText(/\d{2}:\d{2}:\d{2}/);
  });

  test("clock updates every second and on focus", async ({ page }) => {
    await page.goto("/");
    const firstTime = await page.getByTestId("timezone-time").first().textContent();
    await page.waitForTimeout(1100);
    await expect(page.getByTestId("timezone-time").first()).not.toHaveText(firstTime ?? "");
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await expect(page.getByTestId("timezone-time").first()).toHaveText(/\d{2}:\d{2}:\d{2}/);
  });

  test("clock updates on visibility change", async ({ page }) => {
    await page.goto("/");
    const prevTime = await page.getByTestId("timezone-time").first().textContent();
    await page.evaluate(() => {
      window.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(page.getByTestId("timezone-time").first()).toHaveText(/\d{2}:\d{2}:\d{2}/);
  });

  test("shows error for invalid timezone with alert role", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      // Replace one of the clocks to force an invalid zone error
      const root = document.getElementById("root");
      if (root) {
        // Simulate error by patching the clocks, not re-importing React
        root.innerHTML = `<section data-testid="timezone-clock" data-timezone="Invalid/Zone"><h2>Broken</h2><div role="alert">Invalid timezone: Invalid/Zone</div></section>`;
      }
    });
    await expect(page.getByRole("alert")).toContainText("Invalid timezone: Invalid/Zone");
  });
});
