"use client";

import { useTranslations } from "next-intl";
import React from "react";
import { useEffect, useState } from "react";

const Timer: React.FC = () => {
  const DURATION = 2 * 24 * 60 * 60 * 1000;
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const t = useTranslations("Timer");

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

  const days = Math.floor((timeLeft / (1000 * 60 * 60 * 24)) % 2);
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  const isExpired = timeLeft <= 0;

  return (
    <>
      {!isExpired && (
        <div className="md:text-2xl  text-lg flex justify-center mb-2">
          <p className="font-medium">
            <span>{days}</span>
            <span className="md:text-base text-xs">{t("D")}</span>
            <span className="mx-1">:</span>
          </p>
          <p className="font-medium">
            <span>{hours}</span>
            <span className="md:text-base text-xs">{t("H")}</span>
            <span className="mx-1">:</span>
          </p>
          <p className="font-medium">
            <span>{minutes}</span>
            <span className="md:text-base text-xs">{t("M")}</span>
            <span className="mx-1">:</span>
          </p>
          <p className="font-medium">
            <span>{seconds}</span>
            <span className="md:text-base text-xs">{t("S")}</span>
          </p>
        </div>
      )}
    </>
  );
};

export default Timer;
