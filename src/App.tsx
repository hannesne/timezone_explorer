import React, { useEffect, useState } from "react";

const timezones = [
  { label: "UTC", zone: "UTC" },
  { label: "Pacific/Auckland", zone: "Pacific/Auckland" },
  { label: "America/New_York", zone: "America/New_York" },
  { label: "Asia/Kolkata", zone: "Asia/Kolkata" },
  { label: "Asia/Kathmandu", zone: "Asia/Kathmandu" },
];

function getTimeInstance() {
  // Use the current instant
  return new Date();
}

function getClockState(baseDate: Date) {
  return timezones.map(({ label, zone }) => {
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
      const dateParts = dateFormatter.formatToParts(baseDate);
      const timeParts = timeFormatter.formatToParts(baseDate);
      const dateStr = `${dateParts.find(p => p.type === "year")?.value}-${dateParts.find(p => p.type === "month")?.value}-${dateParts.find(p => p.type === "day")?.value}`;
      const timeStr = `${timeParts.find(p => p.type === "hour")?.value}:${timeParts.find(p => p.type === "minute")?.value}:${timeParts.find(p => p.type === "second")?.value}`;
      return {
        label,
        zone,
        date: dateStr,
        time: timeStr,
        error: null,
      };
    } catch (err) {
      return {
        label,
        zone,
        date: "",
        time: "",
        error: `Invalid timezone: ${zone}`,
      };
    }
  });
}

export default function App() {
  const [baseInstant, setBaseInstant] = useState<Date>(() => getTimeInstance());
  const [currentInstant, setCurrentInstant] = useState<Date>(() => new Date());
  const [clocks, setClocks] = useState(() => getClockState(currentInstant));

  useEffect(() => {
    // Update every second
    const timer = window.setInterval(() => {
      setCurrentInstant(new Date());
      setClocks(getClockState(new Date()));
    }, 1000);
    // Focus/visibility
    const refresh = () => {
      setCurrentInstant(new Date());
      setClocks(getClockState(new Date()));
    };
    window.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  return (
    <main>
      <h1>Timezone Explorer</h1>
      <div>
        {clocks.map((clock, i) => (
          <section
            key={clock.zone}
            data-testid="timezone-clock"
            data-timezone={clock.zone}
            data-date={clock.date}
            data-time={clock.time}
            aria-label={clock.label}
          >
            <h2>{clock.label}</h2>
            {clock.error ? (
              <div role="alert">{clock.error}</div>
            ) : (
              <>
                <div data-testid="timezone-date" data-date={clock.date}>{clock.date}</div>
                <div data-testid="timezone-time" data-time={clock.time}>{clock.time}</div>
              </>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
