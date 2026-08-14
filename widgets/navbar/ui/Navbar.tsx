/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import React, { useEffect } from "react";
import { Flex } from "antd";
import { LuHeart, LuLanguages, LuShoppingCart } from "react-icons/lu";
import { SlUser } from "react-icons/sl";
import { FaBars } from "react-icons/fa";
import { Tabs } from "@/shared/data";
import { Tab } from "@/shared/types";
import { IoIosArrowBack } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { usePathname, useRouter } from "next/navigation";
import { useCartStore } from "@/entities/cart/model/cart-store";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import Link from "next/link";
import Btn from "@/shared/ui/Btn";
import Image from "next/image";
import Logo_En from "@/shared/assets/images/Logo_En.png";
import Logo_Ar from "@/shared/assets/images/Logo_Ar.png";
import InputSearch from "@/widgets/inputSearch/ui/InputSearch";
import { useLocale, useTranslations } from "next-intl";

const Navbar: React.FC = () => {
  const [open, setOpen] = React.useState(0);
  const [showMenu, setShowMenu] = React.useState(false);
  const [firstMenuOpen, setFirstMenuOpen] = React.useState(false);
  const [secondMenuOpen, setSecondMenuOpen] = React.useState(false);
  const [totalItems, setTotalItems] = React.useState<number>(0);
  const [ItemMenu, setItemMenu] = React.useState<string>("");
  const { wishlist } = useWishlistStore();
  const { cart } = useCartStore();
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Header");
  const T = useTranslations("Tabs");

  useEffect(() => {
    const items = cart.map((item) => item.amount);
    let Items = 0;
    for (let i = 0; i < items.length; i++) {
      Items += items[i];
    }
    setTotalItems(Items);
  }, [cart]);

  const toggleLanguage = () => {
    // If current language is English, switch to Arabic, and vice versa
    const nextLocale = locale === "en" ? "ar" : "en";

    const nextPathname = pathname.replace(/^\/(en|ar)/, "") || "/";
    router.replace(`/${nextLocale}${nextPathname}`);
  };
  return (
    <nav className="w-full relative">
      <Flex
        style={{ padding: "8px 20px" }}
        className="w-full fixed bg-white lg:gap-x-8 gap-x-4 z-100 border-b border-gray-300 justify-between items-center"
      >
        {locale === "en" ? (
          <Image
            onClick={() => {
              router.push("/");
            }}
            src={Logo_En}
            className="lg:w-57.5 w-32 cursor-pointer"
            alt="salwa store"
          />
        ) : (
          <Image
            onClick={() => {
              router.push("/");
            }}
            src={Logo_Ar}
            className="lg:w-57.5 w-32 cursor-pointer"
            alt="سلوى ستور"
          />
        )}

        <InputSearch />
        <ul className="lg:flex hidden gap-x-6 items-center">
          <Btn
            fun={toggleLanguage}
            tooltip={`${locale === "en" ? "Arabic" : "الإنكليزية"}`}
            icon={<LuLanguages />}
            text={`${locale === "en" ? "العربية" : "English"}`}
          />
          <Btn
            fun={() => {
              router.push("/auth");
            }}
            tooltip={`${locale === "en" ? "Account" : "الحساب"}`}
            shape="circle"
            icon={<SlUser />}
          />
          <div className="relative">
            <Btn
              fun={() => {
                router.push("/wishlist");
              }}
              tooltip={`${locale === "en" ? "Wishlist" : "المفضلة"}`}
              shape="circle"
              icon={<LuHeart />}
            />
            {wishlist.length > 0 && (
              <span className="absolute bg-yellow-300 rounded-lg -top-1 -right-1 leading-0 px-1 py-2">
                {wishlist.length}
              </span>
            )}
          </div>
          <div className="relative">
            <Btn
              fun={() => {
                router.push("/cart");
              }}
              tooltip={`${locale === "en" ? "Cart" : "السلة"}`}
              shape="circle"
              icon={<LuShoppingCart />}
            />
            {totalItems > 0 && (
              <span className="absolute bg-yellow-300 rounded-lg -top-1 -right-1 leading-0 px-1 py-2">
                {totalItems}
              </span>
            )}
          </div>
        </ul>
        <div className="lg:hidden block">
          {showMenu ? (
            <div onClick={() => setShowMenu((prev) => !prev)}>
              <Btn shape="circle" icon={<IoClose />} />
            </div>
          ) : (
            <div onClick={() => setShowMenu((prev) => !prev)}>
              <Btn shape="circle" icon={<FaBars />} />
            </div>
          )}

          <div
            onClick={() => {
              setShowMenu(false);
              setOpen(0);
            }}
            className={`absolute w-screen ${showMenu ? "block" : "hidden"} border-t border-t-gray-200 left-0 z-100 top-12 h-screen bg-gray-200/70 backdrop-blur-sm`}
          ></div>
          {showMenu && (
            <div className="absolute h-screen top-12 border-t border-t-gray-200 z-200 right-0  md:w-md w-full bg-white">
              <ul className="flex gap-x-6 border-b border-gray-200 items-center justify-between px-5 py-3">
                <Btn
                  fun={toggleLanguage}
                  tooltip={`${locale === "en" ? "Arabic" : "الإنكليزية"}`}
                  icon={<LuLanguages />}
                  text={`${locale === "en" ? "العربية" : "English"}`}
                  responsive
                />
                <div className="flex gap-x-5">
                  <Btn
                    fun={() => {
                      router.push("/auth");
                      setShowMenu(false);
                    }}
                    responsive
                    shape="circle"
                    icon={<SlUser />}
                  />

                  <div className="relative">
                    <Btn
                      fun={() => {
                        router.push("/wishlist");
                        setShowMenu(false);
                      }}
                      responsive
                      shape="circle"
                      icon={<LuHeart />}
                    />
                    {wishlist.length > 0 && (
                      <span className="absolute bg-yellow-300 rounded-lg -top-1 -right-1 leading-0 px-1 py-2">
                        {wishlist.length}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Btn
                      fun={() => {
                        router.push("/cart");
                        setShowMenu(false);
                      }}
                      responsive
                      tooltip={"Cart"}
                      shape="circle"
                      icon={<LuShoppingCart />}
                    />
                    {cart.length > 0 && (
                      <span className="absolute bg-yellow-300 rounded-lg -top-1 -right-1 leading-0 px-1 py-2">
                        {cart.length}
                      </span>
                    )}
                  </div>
                </div>
              </ul>
              <div className="py-2">
                {Tabs.map((tab: Tab) => (
                  <div
                    key={tab.id}
                    onClick={() => {
                      setOpen(tab.id);
                      setFirstMenuOpen((prev) => !prev);
                    }}
                    className="py-2 mb-2 lg:hidden text-right px-5 hover:bg-gray-100 cursor-pointer text-black"
                  >
                    <span className="font-medium flex items-center justify-between">
                      <IoIosArrowBack size={17} />
                      {tab.title}
                    </span>
                    {open > 0 && open === tab.id && (
                      <div
                        className={`absolute w-full border-t bg-white border-t-gray-200 ${firstMenuOpen ? "right-0" : "-right-full"} z-200 top-0 h-screen `}
                      >
                        <div className="h-full px-10">
                          <div className="w-full flex justify-start pt-4">
                            <button
                              onClick={() => {
                                setFirstMenuOpen(true);
                              }}
                              className="px-3 py-0.5 cursor-pointer bg-black text-white rounded-lg"
                            >
                              back
                            </button>
                          </div>
                          <div className="flex flex-col py-4 gap-y-5 justify-between items-stretch">
                            <div className="flex flex-col gap-y-10 justify-between items-start">
                              <div className="flex flex-col items-end w-full gap-x-20">
                                {tab.itmes.map((item, index) => (
                                  <div
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSecondMenuOpen((prev) => !prev);
                                      setItemMenu(item.header);
                                    }}
                                    key={index}
                                    className="w-full"
                                  >
                                    <header className="text-black mb-2 p-2 flex justify-between w-full items-center hover:bg-gray-100 text-base font-medium">
                                      <IoIosArrowBack size={17} />
                                      {item.header}
                                    </header>
                                    {secondMenuOpen &&
                                      item.header === ItemMenu && (
                                        <ul
                                          className={`flex bg-white top-0 px-5 h-full ${secondMenuOpen ? "right-0" : "-right-full"}  absolute w-full gap-y-1.5 flex-col`}
                                        >
                                          <div className="w-full flex justify-start pt-4 px-5">
                                            <button
                                              onClick={() => {
                                                setFirstMenuOpen(true);
                                              }}
                                              className="px-3 py-0.5 cursor-pointer bg-black text-white rounded-lg"
                                            >
                                              back
                                            </button>
                                          </div>
                                          <div className="px-5">
                                            {item.Links.map((link, index) => (
                                              <Link href={link} key={index}>
                                                <span className="text-black/80 p-2 hover:bg-gray-100 w-full block">
                                                  {link}
                                                </span>
                                              </Link>
                                            ))}
                                          </div>
                                        </ul>
                                      )}
                                  </div>
                                ))}
                              </div>
                              <div className="flex items-center justify-end w-full gap-x-5">
                                {tab.images.map((img, index) => (
                                  <Image
                                    className="w-10"
                                    src={img}
                                    key={index}
                                    alt="brand"
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="w-full">
                              <Image
                                src={tab.MainImage}
                                className="rounded-lg"
                                alt="ads"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Flex>
      <div className="lg:gap-x-10 fixed top-13 lg:border-t lg:border-b border-gray-200 w-full z-10 bg-white gap-x-5 px-20 justify-center  flex flex-wrap items-center">
        {Tabs.map((tab: Tab) => (
          <div
            key={tab.id}
            onMouseEnter={() => {
              setOpen(tab.id);
            }}
            onMouseLeave={() => {
              setOpen(-1);
            }}
            className="p-2 w-auto lg:block hidden cursor-pointer bg-gray-100 hover:text-white hover:bg-black"
          >
            <span className="font-medium">{t(tab.title)}</span>

            <div
              className={`absolute w-screen border-t ${open > 0 && open === tab.id ? "top-10 opacity-100 visible" : " top-12 opacity-0 invisible"} duration-200 delay-100 border-t-gray-200 left-0 z-200 h-screen bg-gray-200/70 backdrop-blur-sm`}
            >
              <div
                onMouseLeave={() => {
                  setOpen(-1);
                }}
                className="bg-white px-10"
              >
                <div className="flex py-4 justify-between items-stretch">
                  <div className="flex flex-col justify-between items-start">
                    <div className="flex justify-between gap-x-20">
                      {tab.itmes.map((item, index) => (
                        <div key={index}>
                          <header className="text-black mb-2 text-lg font-medium">
                            {T(item.header)}
                          </header>
                          <ul className="flex gap-y-1.5 flex-col">
                            {item.Links.map((link, index) => (
                              <Link href={link} key={index}>
                                <span className="text-black/80 py-1 hover:border-b border-b-black/80">
                                  {T(link)}
                                </span>
                              </Link>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-x-10">
                      {tab.images.map((img, index) => (
                        <Image
                          className="w-12.5"
                          src={img}
                          key={index}
                          alt="brand"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="w-xs">
                    <Image
                      src={tab.MainImage}
                      className="rounded-lg"
                      alt="men clothes"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
