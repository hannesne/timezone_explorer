import React from "react";
import { useTimezoneClocks } from "./hooks/useTimezoneClocks";

const timezones = [
  { label: "UTC", zone: "UTC" },
  { label: "Pacific/Auckland", zone: "Pacific/Auckland" },
  { label: "America/New_York", zone: "America/New_York" },
  { label: "Asia/Kolkata", zone: "Asia/Kolkata" },
  { label: "Asia/Kathmandu", zone: "Asia/Kathmandu" },
];

export function App() {
  const clocks = useTimezoneClocks(timezones.map((tz) => tz.zone));

  return (
    <main aria-label="Timezone Explorer" style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Live Timezone Clocks</h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }} aria-label="Five Timezone Clocks">
        <thead>
          <tr>
            <th scope="col">Label</th>
            <th scope="col">Zone</th>
            <th scope="col">Date</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {timezones.map((tz, idx) => {
            const clock = clocks[idx];
            return (
              <tr
                key={tz.zone}
                data-testid="timezone-clock"
                data-timezone={tz.zone}
                aria-label={`Clock for ${tz.label}`}
                style={{ borderBottom: "1px solid #eee" }}
              >
                <td>{tz.label}</td>
                <td>{tz.zone}</td>
                {clock.error ? (
                  <td colSpan={2} style={{ color: "red" }} data-testid="timezone-error">
                    {clock.error}
                  </td>
                ) : (
                  <>
                    <td data-testid="timezone-date">{clock.date}</td>
                    <td data-testid="timezone-time">{clock.time}</td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p style={{ fontSize: "0.9em", color: "#666", marginTop: 16 }}>Updates live every second and on focus/visibility.</p>
    </main>
  );
}
