"use client";
import React, { useState } from "react";
import Btn from "@/shared/ui/Btn";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import Image from "next/image";
import Logo_En from "@/shared/assets/images/Logo_En.png";
import wave from "@/shared/assets/images/SVGs/wave.svg";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authSchema, RegisterSchema } from "../model/registerSchema";
import { useLocale, useTranslations } from "next-intl";

const Register: React.FC = () => {
  const [showPass, setShowPass] = useState(false);
  const [typePass, setTypePass] = useState("password");
  const [showConf, setShowConf] = useState(false);
  const [typeConf, setTypeConf] = useState("password");
  const [hover, setHover] = useState(false);
  const [signup, setSignup] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const t = useTranslations("Auth");
  const locale = useLocale();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = (data: RegisterSchema) => {
    console.log("Form Data:", data);
    // Submit data to your API
  };

  return (
    <div
      className={`rounded-lg mx-4 overflow-y-hidden relative flex ${signup ? "md:flex-row flex-col" : "md:flex-row-reverse flex-col"} md:justify-between justify-start shadow-md border border-gray-200 h-125  lg:w-4xl md:w-2xl w-full`}
    >
      <div
        className={`w-full  duration-500 flex flex-col justify-center ${signup ? "md:items-start items-center" : "md:items-end items-center"} md:pt-0 py-3 text-left px-6`}
      >
        <Image
          src={Logo_En}
          className="lg:w-80 md:w-52 w-42"
          alt="salwa store"
        />
        <div
          className={`mt-6 lg:mr-8 ${locale === "en" ? "text-left" : "text-right"} -mr-4 lg:text-lg md:text-sm md:block hidden text-black/75 text-shadow-xs italic`}
        >
          <p>
            {t("Welcome to")}{" "}
            <span className="font-medium">{t("Salwa Store")}</span>
          </p>
          <p>
            {t("an")}{" "}
            <span className="text-yellow-400 font-medium">
              {t("unparalleled")}
            </span>{" "}
            {t("shopping experience")}
          </p>
        </div>
        <p
          className={`${signup ? "mr-0 ml-0" : "md:mr-auto md:ml-20"}`}
          onMouseEnter={() => {
            setHover(true);
          }}
          onMouseLeave={() => setHover(false)}
        >
          <Link
            href="/"
            className="hover:underline flex items-center text-black/70 lg:text-sm text-xs md:mt-27 mt-2"
          >
            <MdOutlineArrowRightAlt
              className={`${locale === "en" ? "-rotate-180" : "pt-1"}  ${hover ? "-translate-x-1 " : " translate-0"} pb-0.5 duration-200`}
              size={22}
            />
            {t("back to home")}
          </Link>
        </p>
      </div>
      {locale === "en" ? (
        <Image
          className={`${signup ? "-rotate-90 lg:-left-30 -left-56" : "rotate-90  lg:-left-3 -left-31 "} md:block hidden  top-1/2 translate-x-1/2 absolute w-lg -translate-y-1/2`}
          src={wave}
          alt="wave"
        />
      ) : (
        <Image
          className={`${signup ? " rotate-90  lg:-left-3 -left-31" : "-rotate-90 lg:-left-30 -left-56"} md:block hidden  top-1/2 translate-x-1/2 absolute w-lg -translate-y-1/2`}
          src={wave}
          alt="wave"
        />
      )}

      <div className="flex bg-black md:py-0 py-1.5 w-full md:h-auto h-full px-5 justify-start items-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="text-white flex flex-col w-full px-2"
        >
          {signup ? (
            <h1 className="lg:text-3xl text-lg mb-4 font-medium text-center">
              {t("Sign up")}
            </h1>
          ) : (
            <h1 className="lg:text-3xl text-lg mb-4 font-medium text-center">
              {t("Login")}
            </h1>
          )}

          <div className="flex items-start flex-col w-full gap-y-1">
            <label htmlFor="email">
              <span className="lg:text-base text-sm">{t("Email")}</span>
            </label>
            <input
              {...register("email")}
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder={`${locale === "en" ? "Enter email address" : "ادخل عنوان البريد الإلكتروني"}`}
              className="w-full outline-none border border-gray-100 rounded-sm px-2 py-1"
            />
            <span
              className={`text-red-400 ${errors.email ? "opacity-100" : "opacity-0"}`}
            >
              *{errors.email?.message}
            </span>
          </div>
          {signup ? (
            <div className="flex relative items-start flex-col w-full gap-y-1">
              <label htmlFor="email">
                <span className="lg:text-base text-sm">{t("Password")}</span>
              </label>
              <input
                {...register("password")}
                type={typePass}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                id="password"
                placeholder={`${locale === "en" ? "Enter password" : "ادخل كلمة المرور"}`}
                className="w-full outline-none border border-gray-100 rounded-sm px-2 py-1"
              />
              {showPass ? (
                <LuEye
                  onClick={() => {
                    setShowPass(false);
                    setTypePass("password");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"}  top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              ) : (
                <LuEyeClosed
                  onClick={() => {
                    setShowPass(true);
                    setTypePass("text");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"}  top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              )}
              <span
                className={`text-red-400 ${errors.password ? "opacity-100" : "opacity-0"}`}
              >
                *{errors.password?.message}
              </span>
            </div>
          ) : (
            <div className="flex relative items-start flex-col w-full gap-y-1">
              <label htmlFor="email">
                <span className="lg:text-base text-sm">{t("Password")}</span>
              </label>
              <input
                {...register("password")}
                type={typePass}
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder={`${locale === "en" ? "Enter password" : "ادخل كلمة المرور"}`}
                className="w-full outline-none border border-gray-100 rounded-sm px-2 py-1"
              />
              {showPass ? (
                <LuEye
                  onClick={() => {
                    setShowPass(false);
                    setTypePass("password");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"} top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              ) : (
                <LuEyeClosed
                  onClick={() => {
                    setShowPass(true);
                    setTypePass("text");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"}  top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              )}
              <span
                className={`text-red-400 ${errors.password ? "opacity-100" : "opacity-0"}`}
              >
                *{errors.password?.message}
              </span>
            </div>
          )}
          {signup && (
            <div className="flex relative mb-1 items-start flex-col w-full gap-y-1">
              <label htmlFor="confirm">
                <span className="lg:text-base text-sm">{t("Confirm")}</span>
              </label>
              <input
                {...register("confirmPassword")}
                value={confirmPass}
                onChange={(e) => {
                  setConfirmPass(e.target.value);
                }}
                type={typeConf}
                id="confirm"
                placeholder={`${locale === "en" ? "Confirm password" : "تأكيد كلمة المرور"}`}
                className="w-full outline-none border border-gray-100 rounded-sm px-2 py-1"
              />
              {showConf ? (
                <LuEye
                  onClick={() => {
                    setShowConf(false);
                    setTypeConf("password");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"}  top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              ) : (
                <LuEyeClosed
                  onClick={() => {
                    setShowConf(true);
                    setTypeConf("text");
                  }}
                  className={`absolute ${locale === "en" ? "right-2" : "left-2"}  top-1/2 -translate-y-1/2 cursor-pointer`}
                />
              )}

              <span
                className={`text-red-400 ${errors.confirmPassword ? "opacity-100" : "opacity-0"}`}
              >
                *{errors.confirmPassword?.message}
              </span>
            </div>
          )}

          {signup ? (
            <>
              {" "}
              {locale === "en" ? (
                <Btn htmlType="submit" text="Submit" styles="w-full" />
              ) : (
                <Btn htmlType="submit" text="إرسال" styles="w-full" />
              )}
              <div className="flex items-center mt-3 text-sm text-white/80 gap-x-2 justify-center">
                {t("Already have an account?")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSignup((prev) => !prev);
                    setEmail("");
                    setPassword("");
                    setConfirmPass("");
                  }}
                  className="hover:underline cursor-pointer text-white font-medium"
                >
                  {locale === "en" ? "login" : "تسجيل الدخول"}
                </button>
              </div>
            </>
          ) : (
            <>
              {" "}
              {locale === "en" ? (
                <Btn htmlType="submit" text="Submit" styles="w-full" />
              ) : (
                <Btn htmlType="submit" text="إرسال" styles="w-full" />
              )}
              <div className="flex items-center mt-3 text-sm text-white/80 gap-x-2 justify-center">
                {t("Don't have an account?")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSignup((prev) => !prev);
                    setEmail("");
                    setPassword("");
                    setConfirmPass("");
                  }}
                  className="hover:underline cursor-pointer text-white font-medium"
                >
                  {locale === "en" ? "signup" : "تسجيل الدخول"}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default Register;
