/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import ProductTable from "@/entities/wishlist/ui/table";
import Btn from "@/shared/ui/Btn";
import { Breadcrumb } from "antd";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { BsTrash2 } from "react-icons/bs";
import { FiTrash2 } from "react-icons/fi";

const Wishlist: React.FC = () => {
  const [products, setProducts] = React.useState<any[]>([]);
  const { wishlist, clearWishlist } = useWishlistStore();
  const t = useTranslations("Wishlist");
  const locale = useLocale();
  const router = useRouter();
  useEffect(() => {
    setProducts(wishlist);
  }, [wishlist]);

  return (
    <div className="py-40 lg:px-20 px-5 w-full">
      <Breadcrumb
        items={[
          {
            href: "/",
            title: <span className="text-base">{t("home")}</span>,
          },
          {
            title: (
              <span className="text-base font-medium">{t("wishlist")}</span>
            ),
          },
        ]}
      />
      <h1 className="text-4xl mt-10 text-center font-medium text-shadow-sm">
        {t("My Wishlist")}
      </h1>
      <hr className="border-gray-200 mt-6 mb-10" />
      {wishlist.length ? (
        <>
          <div className="flex justify-end mb-4">
            {locale === "en" ? (
              <Btn
                fun={() => {
                  clearWishlist();
                }}
                text="Clear All"
                styles="!bg-red-500 !text-white"
                icon={<FiTrash2 color="white" />}
              />
            ) : (
              <Btn
                fun={() => {
                  clearWishlist();
                }}
                text="حذف الكل"
                styles="!bg-red-500 !text-white"
                icon={<FiTrash2 color="white" />}
              />
            )}
          </div>
          <ProductTable data={products} />
        </>
      ) : (
        <div className="flex flex-col items-center">
          <BsTrash2 className="text-[150px]" color="#e5e7eb" />
          <p className="text-2xl mb-6">{t("Wishlist is empty")}</p>
          {locale === "en" ? (
            <Btn
              text="Back to home"
              fun={() => {
                router.push("/");
              }}
            />
          ) : (
            <Btn
              text="العودة الى الرئيسية"
              fun={() => {
                router.push("/");
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
