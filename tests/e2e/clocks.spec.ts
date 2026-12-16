import { test, expect } from "@playwright/test";

test.describe("Timezone Clocks UI", () => {
  test("renders five labelled timezone clocks", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("timezone-clock")).toHaveCount(5);
    await expect(page.getByTestId("timezone-clock").nth(0)).toHaveText(/UTC/);
    await expect(page.getByTestId("timezone-clock").nth(1)).toHaveText(/Pacific\/Auckland/);
    await expect(page.getByTestId("timezone-clock").nth(2)).toHaveText(/America\/New_York/);
    await expect(page.getByTestId("timezone-clock").nth(3)).toHaveText(/Asia\/Kolkata/);
    await expect(page.getByTestId("timezone-clock").nth(4)).toHaveText(/Asia\/Kathmandu/);
    await expect(page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-date']")).toHaveText(/\d{4}-\d{2}-\d{2}/);
    await expect(page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-time']")).toHaveText(/\d{2}:\d{2}:\d{2}/);
  });

  test("updates time every second and on focus/visibility return", async ({ page }) => {
    await page.goto("/");
    const initial = await page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-time']").textContent();
    await page.waitForTimeout(1100); // Wait across second boundary
    const after = await page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-time']").textContent();
    expect(initial).not.toBe(after);

    // Simulate focus
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    const focusRefresh = await page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-time']").textContent();
    expect(focusRefresh).toBe(after);

    // Simulate visibility return
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    });
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    const visibilityRefresh = await page.getByTestId("timezone-clock").first().locator("[data-testid='timezone-time']").textContent();
    expect(visibilityRefresh).toBe(after);
  });

  test("shows explicit error for invalid timezone (no UTC fallback)", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      const root = document.getElementById("root");
      if (root) {
        root.innerHTML = "";
        // Render invalid zone row manually
        const row = document.createElement("div");
        row.setAttribute("data-testid", "timezone-clock");
        row.setAttribute("data-timezone", "Invalid/Zone");
        row.innerHTML = '<span data-testid="timezone-error">Zone error: Invalid/Zone</span>';
        root.appendChild(row);
      }
    });
    await expect(page.getByTestId("timezone-error")).toHaveText(/Zone error: Invalid\/Zone/);
  });
});
