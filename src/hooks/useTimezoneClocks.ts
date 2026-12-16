import { useEffect, useState } from "react";
import { getTimezoneDateTime } from "../utils/timezone";

export interface ClockRow {
  date: string;
  time: string;
  error: string | null;
}

function now(): Date {
  return new Date();
}

export function useTimezoneClocks(timezones: string[]): ClockRow[] {
  const [instant, setInstant] = useState<Date>(() => now());

  useEffect(() => {
    function update() {
      setInstant(now());
    }
    const intervalId = window.setInterval(update, 1000);
    function handleFocus() {
      update();
    }
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") update();
    });
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", () => {});
    };
  }, []);

  return timezones.map((zone) => {
    try {
      const { date, time } = getTimezoneDateTime(instant, zone);
      return { date, time, error: null };
    } catch (e) {
      return {
        date: "",
        time: "",
        error:
          e instanceof Error
            ? `Zone error: ${zone}. ${e.message}`
            : `Zone error: ${zone}`,
      };
    }
  });
}
