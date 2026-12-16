import { describe, it, expect } from "vitest";
import { getTimezoneDateTime } from "../../src/utils/timezone";

// Fixed acceptance: 2026-01-15T12:00:00Z
const winterUTC = new Date("2026-01-15T12:00:00Z");
// Fixed acceptance: 2026-07-15T12:00:00Z (NY DST)
const summerUTC = new Date("2026-07-15T12:00:00Z");

describe("getTimezoneDateTime", () => {
  it("returns UTC clock in winter", () => {
    const res = getTimezoneDateTime(winterUTC, "UTC");
    expect(res.date).toBe("2026-01-15");
    expect(res.time).toBe("12:00:00");
  });
  it("returns Pacific/Auckland in winter (DST hemisphere)", () => {
    const res = getTimezoneDateTime(winterUTC, "Pacific/Auckland");
    expect(res.date).toBe("2026-01-16");
    expect(res.time).toBe("01:00:00");
  });
  it("returns America/New_York (winter, EST)", () => {
    const res = getTimezoneDateTime(winterUTC, "America/New_York");
    expect(res.date).toBe("2026-01-15");
    expect(res.time).toBe("07:00:00");
  });
  it("returns America/New_York (summer, EDT)", () => {
    const res = getTimezoneDateTime(summerUTC, "America/New_York");
    expect(res.date).toBe("2026-07-15");
    expect(res.time).toBe("08:00:00");
  });
  it("returns Asia/Kolkata fractional offset", () => {
    const res = getTimezoneDateTime(winterUTC, "Asia/Kolkata");
    expect(res.date).toBe("2026-01-15");
    expect(res.time).toBe("17:30:00");
  });
  it("returns Asia/Kathmandu fractional offset", () => {
    const res = getTimezoneDateTime(winterUTC, "Asia/Kathmandu");
    expect(res.date).toBe("2026-01-15");
    expect(res.time).toBe("17:45:00");
  });
  it("throws error on invalid zone and does not fallback UTC", () => {
    expect(() => getTimezoneDateTime(winterUTC, "Invalid/Zone")).toThrow();
  });
});
