import { describe, it, expect } from "vitest";

function getZoneTime(zone: string, instant: Date): { date: string, time: string } | { error: string } {
  try {
    const dateFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const timeFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const dateParts = dateFormatter.formatToParts(instant);
    const timeParts = timeFormatter.formatToParts(instant);
    const dateStr = `${dateParts.find(p => p.type === "year")?.value}-${dateParts.find(p => p.type === "month")?.value}-${dateParts.find(p => p.type === "day")?.value}`;
    const timeStr = `${timeParts.find(p => p.type === "hour")?.value}:${timeParts.find(p => p.type === "minute")?.value}:${timeParts.find(p => p.type === "second")?.value}`;
    return { date: dateStr, time: timeStr };
  } catch (err) {
    return { error: `Invalid timezone: ${zone}` };
  }
}

describe("getZoneTime", () => {
  it("shows five-zone winter times", () => {
    const instant = new Date(Date.UTC(2026, 0, 15, 12, 0, 0)); // 15 Jan 2026, 12:00:00 UTC
    expect(getZoneTime("UTC", instant)).toEqual({ date: "2026-01-15", time: "12:00:00" });
    expect(getZoneTime("Pacific/Auckland", instant)).toEqual({ date: "2026-01-16", time: "01:00:00" }); // UTC+13
    expect(getZoneTime("America/New_York", instant)).toEqual({ date: "2026-01-15", time: "07:00:00" }); // UTC-5 winter
    expect(getZoneTime("Asia/Kolkata", instant)).toEqual({ date: "2026-01-15", time: "17:30:00" }); // UTC+5:30
    expect(getZoneTime("Asia/Kathmandu", instant)).toEqual({ date: "2026-01-15", time: "17:45:00" }); // UTC+5:45
  });

  it("shows America/New_York summer DST", () => {
    const instant = new Date(Date.UTC(2026, 6, 15, 12, 0, 0)); // 15 July 2026, 12:00:00 UTC
    expect(getZoneTime("America/New_York", instant)).toEqual({ date: "2026-07-15", time: "08:00:00" }); // UTC-4 summer
  });

  it("returns error for invalid zone", () => {
    const instant = new Date();
    expect(getZoneTime("Invalid/Zone", instant)).toEqual({ error: "Invalid timezone: Invalid/Zone" });
  });

  it("never falls back to UTC on error", () => {
    const instant = new Date();
    const result = getZoneTime("Undefined/Zone", instant);
    expect(result).toEqual({ error: "Invalid timezone: Undefined/Zone" });
  });

  it("supports fractional offsets for Kolkata and Kathmandu", () => {
    const instant = new Date(Date.UTC(2026, 0, 15, 12, 0, 0));
    expect(getZoneTime("Asia/Kolkata", instant)).toEqual({ date: "2026-01-15", time: "17:30:00" });
    expect(getZoneTime("Asia/Kathmandu", instant)).toEqual({ date: "2026-01-15", time: "17:45:00" });
  });

  it("formats date/time exactly as YYYY-MM-DD HH:mm:ss", () => {
    const instant = new Date(Date.UTC(2026, 3, 2, 4, 5, 6));
    const result = getZoneTime("UTC", instant);
    if ('date' in result && 'time' in result) {
      expect(result).toEqual({ date: "2026-04-02", time: "04:05:06" });
    } else {
      throw new Error("Expected valid date/time");
    }
  });

  it("handles leap second (simulate)", () => {
    const instant = new Date(Date.UTC(2012, 5, 30, 23, 59, 59));
    const result = getZoneTime("UTC", instant);
    if ('date' in result && 'time' in result) {
      expect(result.time).toBe("23:59:59");
    } else {
      throw new Error("Expected valid date/time");
    }
  });
});
