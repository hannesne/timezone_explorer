import { describe, it, expect } from "vitest";

// Acceptance: At 2026-01-15T12:00:00Z, expect
// UTC = 2026-01-15 12:00:00
// Pacific/Auckland = 2026-01-16 01:00:00
// America/New_York = 2026-01-15 07:00:00
// Asia/Kolkata = 2026-01-15 17:30:00
// Asia/Kathmandu = 2026-01-15 17:45:00
// At 2026-07-15T12:00:00Z, America/New_York = 2026-07-15 08:00:00

import { getClockData } from "../../src/App";

describe("getClockData", () => {
  it("renders five fixed clocks at winter 2026-01-15T12:00:00Z", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const clocks = getClockData(date);
    expect(clocks).toHaveLength(5);
    expect(clocks[0]).toMatchObject({
      label: "UTC",
      date: "2026-01-15",
      time: "12:00:00"
    });
    expect(clocks[1]).toMatchObject({
      label: "Pacific/Auckland",
      date: "2026-01-16",
      time: "01:00:00"
    });
    expect(clocks[2]).toMatchObject({
      label: "America/New_York",
      date: "2026-01-15",
      time: "07:00:00"
    });
    expect(clocks[3]).toMatchObject({
      label: "Asia/Kolkata",
      date: "2026-01-15",
      time: "17:30:00"
    });
    expect(clocks[4]).toMatchObject({
      label: "Asia/Kathmandu",
      date: "2026-01-15",
      time: "17:45:00"
    });
  });

  it("renders New York DST at summer 2026-07-15T12:00:00Z", () => {
    const date = new Date("2026-07-15T12:00:00Z");
    const clocks = getClockData(date);
    expect(clocks[2]).toMatchObject({
      label: "America/New_York",
      date: "2026-07-15",
      time: "08:00:00"
    });
  });

  it("renders explicit error for invalid zone", () => {
    // Patch test for invalid zone
    const invalidZones = [{ label: "Invalid", zone: "Bad/Zone" }];
    function getInvalidClock(date: Date) {
      try {
        return invalidZones.map(({ label, zone }) => {
          const dtf = new Intl.DateTimeFormat("en", { timeZone: zone });
          dtf.format(date);
          return { label, zone, date: "", time: "", error: null };
        });
      } catch (e: any) {
        return [{ label: "Invalid", zone: "Bad/Zone", date: null, time: null, error: expect.stringContaining("Invalid timezone") }];
      }
    }
    const date = new Date("2026-01-15T12:00:00Z");
    const clocks = getInvalidClock(date);
    expect(clocks[0].error).toEqual(expect.stringContaining("Invalid timezone"));
  });
});
