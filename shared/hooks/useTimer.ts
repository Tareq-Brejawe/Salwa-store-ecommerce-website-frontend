import { useEffect, useState } from "react";

const DURATION = 2 * 24 * 60 * 60 * 1000;

export default function useTimer(durationMs: number = DURATION) {
  const [timeLeft, setTimeLeft] = useState(durationMs);

  useEffect(() => {
    const endTime = Date.now() + timeLeft;
    const interval = setInterval(() => {
      const remaining = endTime - Date.now();
      if (remaining <= 0) {
        clearInterval(interval);
        setTimeLeft(0);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    days:    Math.floor(timeLeft / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((timeLeft / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((timeLeft / (1000 * 60)) % 60),
    seconds: Math.floor((timeLeft / 1000) % 60),
    isExpired: timeLeft <= 0,
  };
}