import React, { useEffect, useState, useCallback } from "react";

export const TIMEZONES = [
  { label: "UTC", zone: "UTC" },
  { label: "Pacific/Auckland", zone: "Pacific/Auckland" },
  { label: "America/New_York", zone: "America/New_York" },
  { label: "Asia/Kolkata", zone: "Asia/Kolkata" },
  { label: "Asia/Kathmandu", zone: "Asia/Kathmandu" },
];

export function getClockData(date: Date) {
  return TIMEZONES.map(({ label, zone }) => {
    try {
      // Intl.DateTimeFormat provides accurate IANA time, DST, fractional offset
      const d = new Date(date);
      const dtf = new Intl.DateTimeFormat("en", {
        timeZone: zone,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const parts = dtf.formatToParts(d);
      const year = parts.find(p => p.type === "year")!.value;
      const month = parts.find(p => p.type === "month")!.value;
      const day = parts.find(p => p.type === "day")!.value;
      const hour = parts.find(p => p.type === "hour")!.value;
      const minute = parts.find(p => p.type === "minute")!.value;
      const second = parts.find(p => p.type === "second")!.value;

      const dateValue = `${year}-${month}-${day}`;
      const timeValue = `${hour}:${minute}:${second}`;

      return {
        label,
        zone,
        date: dateValue,
        time: timeValue,
        error: null,
      };
    } catch (e: any) {
      return {
        label,
        zone,
        date: null,
        time: null,
        error: `Error: Invalid timezone "${zone}" (${e.message})`,
      };
    }
  });
}

export function App() {
  const [now, setNow] = useState(() => new Date());
  const [clocks, setClocks] = useState(() => getClockData(now));

  const update = useCallback(() => {
    const current = new Date();
    setNow(current);
    setClocks(getClockData(current));
  }, []);

  useEffect(() => {
    update();
    const timer = window.setInterval(update, 1000);
    function handleFocus() {
      update();
    }
    function handleVisibility() {
      if (document.visibilityState === "visible") update();
    }
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [update]);

  return (
    <main aria-label="Five-zone live timezone clock">
      <h1>Timezone Explorer</h1>
      <table>
        <thead>
          <tr><th>Zone</th><th>Date</th><th>Time</th></tr>
        </thead>
        <tbody>
          {clocks.map(clock => (
            <tr
              key={clock.zone}
              data-testid="timezone-clock"
              data-timezone={clock.zone}
              aria-label={clock.label}
            >
              <td>{clock.label}</td>
              {clock.error ? (
                <td colSpan={2}>
                  <div role="alert">{clock.error}</div>
                </td>
              ) : (
                <>
                  <td data-testid="timezone-date">{clock.date}</td>
                  <td data-testid="timezone-time">{clock.time}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
