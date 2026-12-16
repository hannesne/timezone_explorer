import React, { useEffect, useRef, useState } from "react";

export function getTimeInfo(date: Date, zone: string): { date: string, time: string, error: string | null } {
  try {
    const dtf = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const localeParts = dtf.formatToParts(date);
    let year = "", month = "", day = "", hour = "", minute = "", second = "";
    for (const p of localeParts) {
      if (p.type === "year") year = p.value;
      if (p.type === "month") month = p.value;
      if (p.type === "day") day = p.value;
      if (p.type === "hour") hour = p.value;
      if (p.type === "minute") minute = p.value;
      if (p.type === "second") second = p.value;
    }
    return {
      date: `${year}-${month}-${day}`,
      time: `${hour}:${minute}:${second}`,
      error: null
    };
  } catch (error: any) {
    let msg = `Invalid time zone: ${zone}`;
    if (error instanceof RangeError) msg += ` (RangeError: ${error.message})`;
    else msg += ` (${error.name}: ${error.message})`;
    return {
      date: "",
      time: "",
      error: msg
    };
  }
}

const IANA_ZONES = [
  { label: "UTC", zone: "UTC" },
  { label: "Pacific/Auckland", zone: "Pacific/Auckland" },
  { label: "America/New_York", zone: "America/New_York" },
  { label: "Asia/Kolkata", zone: "Asia/Kolkata" },
  { label: "Asia/Kathmandu", zone: "Asia/Kathmandu" }
];

function TimezoneRow({ label, zone, now }: { label: string; zone: string; now: Date }) {
  const { date, time, error } = getTimeInfo(now, zone);
  // Make row unique by data-testid: join zone for test selectors
  return (
    <div
      data-testid={`timezone-clock-${zone}`}
      data-timezone={zone}
      style={{ display: "flex", gap: "1em", alignItems: "center", marginBottom: "1em" }}
      aria-label={`Clock for ${label}`}
    >
      <span style={{ width: 140 }}>{label}</span>
      <span data-testid="timezone-date" style={{ width: 110 }}>{!error ? date : ""}</span>
      <span data-testid="timezone-time" style={{ fontVariantNumeric: "tabular-nums", width: 86 }}>{!error ? time : ""}</span>
      {error && (
        <span role="alert" aria-live="polite" style={{ color: "darkred", fontWeight: "bold" }}>{error}</span>
      )}
    </div>
  );
}

export function TimezoneApp() {
  const [now, setNow] = useState(new Date());
  const [refreshFlag, setRefreshFlag] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    function update() {
      setNow(new Date());
    }
    intervalRef.current = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        setNow(new Date());
        setRefreshFlag(flag => flag + 1);
      }
    });
    window.addEventListener("focus", () => {
      setNow(new Date());
      setRefreshFlag(flag => flag + 1);
    });
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <main aria-label="Five timezone clocks" style={{ maxWidth: 500, margin: "3em auto 0 auto", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "1.5em", marginBottom: "1em" }}>Timezone Explorer</h1>
      <div>
        {IANA_ZONES.map(({ label, zone }) => (
          <TimezoneRow key={zone} label={label} zone={zone} now={now} />
        ))}
      </div>
    </main>
  );
}
