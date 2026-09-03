/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import Image from "next/image";
import laptops from "@/shared/api/laptops";
import accessories from "@/shared/api/accessories";
import { ad1, ad2 } from "@/shared/assets/images/index";
import { BsFire, BsStars } from "react-icons/bs";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import ProductCard from "@/entities/product/ui/ProductCard";
import { useTranslations } from "next-intl";

const ProductAds: React.FC = () => {
  const { wishlist } = useWishlistStore();
  const t = useTranslations("Ads");
  const itemsId = wishlist.map((item) => item.id);

  return (
    <div className="w-full lg:px-20 px-5 py-4">
      <div className="flex xl:flex-row flex-col justify-between gap-y-4 gap-x-2">
        <div className="flex xl:flex-col flex-row sm:flex-nowrap flex-wrap justify-start gap-4">
          <div className="2xl:w-sm xl:w-xs w-full relative">
            <Image
              property="0"
              src={ad1}
              alt="Salwa Store advertisement 1"
              width={600}
              height={400}
              sizes="(max-width: 1280px) 100vw, 350px"
              className="h-full w-full rounded-lg object-cover"
            />
            <span className="absolute pb-0.5 bg-yellow-300 px-3 rounded-full top-2 right-2">
              {t("Paid")}
            </span>
          </div>
          <div className="2xl:w-sm xl:w-xs w-full relative">
            <Image
              property="1"
              src={ad2}
              alt="Salwa Store advertisement 2"
              width={600}
              height={400}
              sizes="(max-width: 1280px) 100vw, 350px"
              className="h-full w-full rounded-lg object-cover"
            />
            <span className="absolute pb-0.5 bg-yellow-300 px-3 rounded-full top-2 right-2">
              {t("Paid")}
            </span>
          </div>
        </div>

        <div className="flex flex-col bg-red-50 rounded-lg pt-2 pb-3 px-4">
          <header className="mb-2 flex items-center justify-center text-red-500 gap-x-1 text-lg italic font-medium text-shadow-md">
            <BsFire size={25} />
            {t("Popular Products")}
          </header>
          <div className="grid relative sm:grid-cols-2 grid-cols-1 gap-2">
            {accessories.slice(0, 4).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col rounded-lg bg-blue-50 pt-2 pb-3 px-4">
          <header className="mb-2 flex items-center justify-center text-blue-500 gap-x-1 text-lg italic font-medium text-shadow-md">
            <BsStars size={25} />
            {t("Newly Arrived")}
          </header>
          <div className="grid relative sm:grid-cols-2 grid-cols-1 gap-2">
            {laptops.slice(0, 4).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductAds;
