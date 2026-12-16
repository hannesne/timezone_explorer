import { describe, it, expect } from "vitest";
import { getTimeInfo } from "../../src/TimezoneApp";

describe("getTimeInfo", () => {
  it("UTC - January", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "UTC");
    expect(result.date).toBe("2026-01-15");
    expect(result.time).toBe("12:00:00");
    expect(result.error).toBe(null);
  });

  it("Pacific/Auckland - January", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "Pacific/Auckland");
    expect(result.date).toBe("2026-01-16");
    expect(result.time).toBe("01:00:00");
    expect(result.error).toBe(null);
  });

  it("America/New_York - January (standard time)", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "America/New_York");
    expect(result.date).toBe("2026-01-15");
    expect(result.time).toBe("07:00:00");
    expect(result.error).toBe(null);
  });

  it("Asia/Kolkata - January", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "Asia/Kolkata");
    expect(result.date).toBe("2026-01-15");
    expect(result.time).toBe("17:30:00");
    expect(result.error).toBe(null);
  });

  it("Asia/Kathmandu - January", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "Asia/Kathmandu");
    expect(result.date).toBe("2026-01-15");
    expect(result.time).toBe("17:45:00");
    expect(result.error).toBe(null);
  });

  it("America/New_York - July (daylight savings time)", () => {
    const date = new Date("2026-07-15T12:00:00Z");
    const result = getTimeInfo(date, "America/New_York");
    expect(result.date).toBe("2026-07-15");
    expect(result.time).toBe("08:00:00");
    expect(result.error).toBe(null);
  });

  it("Error: invalid time zone", () => {
    const date = new Date("2026-01-15T12:00:00Z");
    const result = getTimeInfo(date, "Mars/Elysium");
    expect(result.error).toContain("Invalid time zone: Mars/Elysium");
    expect(result.date).toBe("");
    expect(result.time).toBe("");
  });
});
