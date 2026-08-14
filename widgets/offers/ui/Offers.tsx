"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { _Offers } from "@/shared/data";
import { Offer } from "@/shared/types";
import Card from "@/shared/ui/Card";

const Offers: React.FC = () => {
  const DURATION = 2 * 24 * 60 * 60 * 1000;
  const [timeLeft, setTimeLeft] = React.useState(DURATION);
  const offer = useTranslations("Offer");
  const timer = useTranslations("Timer");
  const days = Math.floor((timeLeft / (1000 * 60 * 60 * 24)) % 2);
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  const isExpired = timeLeft <= 0;

  React.useEffect(() => {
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
  return (
    <div className="w-full px-5 lg:px-20 pt-1 pb-3">
      {!isExpired && (
        <div className="flex bg-black text-white mb-2 py-1 rounded-lg justify-center items-center gap-x-2">
          <p className="text-lg mb-1 font-bold">
            {offer("title")} <span className="pl-1">|</span>
          </p>
          <div className="md:text-2xl  text-lg flex justify-center mb-2">
            <p className="font-medium">
              <span>{days}</span>
              <span className="md:text-base text-xs">{timer("D")}</span>
              <span className="mx-1">:</span>
            </p>
            <p className="font-medium">
              <span>{hours}</span>
              <span className="md:text-base text-xs">{timer("H")}</span>
              <span className="mx-1">:</span>
            </p>
            <p className="font-medium">
              <span>{minutes}</span>
              <span className="md:text-base text-xs">{timer("M")}</span>
              <span className="mx-1">:</span>
            </p>
            <p className="font-medium">
              <span>{seconds}</span>
              <span className="md:text-base text-xs">{timer("S")}</span>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full ">
        {_Offers.map((item: Offer, index: number) => (
          <div className="w-full" key={index}>
            <Card title={item.title} img={item.img} url={item.url} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
