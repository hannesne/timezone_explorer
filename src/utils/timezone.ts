export function getTimezoneDateTime(instant: Date, zone: string): { date: string; time: string } {
  if (!zone || typeof zone !== "string") {
    throw new Error("Invalid zone configuration.");
  }
  let dt: Date;
  try {
    // Use Intl.DateTimeFormat to get correct offset, DST, fractional offsets.
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const parts = fmt.formatToParts(instant);
    // Build local fields from the parts.
    const date = `${parts.find(p => p.type === "year")!.value}-${parts.find(p => p.type === "month")!.value}-${parts.find(p => p.type === "day")!.value}`;
    const time = `${parts.find(p => p.type === "hour")!.value}:${parts.find(p => p.type === "minute")!.value}:${parts.find(p => p.type === "second")!.value}`;
    // Verify the provided zone is valid: if no year, it's invalid.
    if (!date || !parts.find(p => p.type === "year")) {
      throw new Error(`Invalid time zone: ${zone}`);
    }
    return { date, time };
  } catch (e) {
    throw new Error(`Invalid time zone: ${zone}`);
  }
}
