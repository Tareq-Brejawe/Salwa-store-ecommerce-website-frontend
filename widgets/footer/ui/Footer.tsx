import {
  PlayStore,
  AppStore,
  visa,
  mastercard,
  shamcash,
  paymera,
} from "@/shared/assets/images";
import { footerItems, rules } from "@/shared/data";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsTwitterX } from "react-icons/bs";
import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";

const Footer: React.FC = () => {
  const t = useTranslations("Footer");
  return (
    <section className="border-t border-gray-300 mt-5">
      <div className="lg:px-20 px-5 py-4 flex flex-col gap-y-14">
        <div className="md:flex grid grid-cols-2 md:mx-0 mx-auto md:gap-x-10 sm:gap-x-50 gap-x-10 gap-y-8 justify-between items-stretch">
          {footerItems.map((item, index) => (
            <div className="flex flex-col gap-y-2" key={index}>
              <h1 className="lg:text-lg text-base font-medium">
                {t(item.title)}
              </h1>
              {item.links.map((ele, index) => (
                <Link
                  className="md:text-sm text-xs hover:underline"
                  href={ele.link}
                  key={index}
                >
                  {t(ele.title)}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex md:flex-row flex-col gap-y-6 justify-around items-stretch">
          <div className="flex lg:flex-row flex-col gap-y-4 items-center gap-x-4">
            <p className="lg:text-lg text-base font-medium">
              {t("Stay Connected")}
            </p>
            <div className="flex flex-row items-center gap-x-6">
              <FaSquareFacebook size={30} className="cursor-pointer" />
              <BsTwitterX size={28} className="cursor-pointer" />
              <IoLogoInstagram size={30} className="cursor-pointer" />
            </div>
          </div>
          <div className="flex lg:flex-row flex-col gap-y-4 items-center gap-x-6">
            <p className="lg:text-lg text-base font-medium">
              {t("Trade on the go with")}
            </p>
            <div className="flex gap-6">
              <Image
                className="w-30 cursor-pointer"
                src={PlayStore}
                alt="PlayStore"
              />
              <Image
                className="w-30 cursor-pointer"
                src={AppStore}
                alt="AppStore"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex xl:flex-row flex-col-reverse lg:px-20 px-5 text-sm py-2 bg-black/5 items-center justify-between gap-y-6">
        <div className="flex md:flex-row flex-col-reverse items-center gap-x-4">
          <div>© 2025-2026 salwastore.com</div>
          <div className="flex items-center gap-x-4">
            <Image className="w-7.5" src={visa} alt="visa" />
            <Image className="w-7.5" src={mastercard} alt="mastercard" />
            <Image className="w-7.5" src={shamcash} alt="shamcash" />
            <Image className="w-7.5" src={paymera} alt="paymera" />
          </div>
        </div>
        <div className="flex flex-wrap lg:justify-start justify-center items-center lg:text-sm text-xs gap-4">
          {rules.map((rule, index) => (
            <Link key={index} className="hover:underline" href={rule.link}>
              {t(rule.title)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Footer;
