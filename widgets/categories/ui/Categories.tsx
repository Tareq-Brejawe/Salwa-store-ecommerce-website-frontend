"use client";
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import Accessories from "@/shared/api/mobile-accessories";
import Phones from "@/shared/api/smartphones";
import { Carousel, ConfigProvider } from "antd";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import { ad3 } from "@/shared/assets/images";
import { LiaShippingFastSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";

import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";

import ProductCard from "@/entities/product/ui/ProductCard";
import { LuRefreshCw } from "react-icons/lu";
import { useTranslations } from "next-intl";

const Categories: React.FC = () => {
  const [itemsId, setItemsId] = React.useState<number[]>([]);
  const { wishlist } = useWishlistStore();
  const t = useTranslations("Category");
  const features = [
    {
      title: "On demand shipping available",
      icon: <LiaShippingFastSolid strokeWidth={1} />,
    },
    { title: "24/7 Customer service", icon: <BiSupport /> },
    { title: "Free 30-days returns", icon: <LuRefreshCw /> },
  ];

  useEffect(() => {
    const list = wishlist.map((item) => item.id);
    setItemsId(list);
  }, [wishlist]);

  return (
    <div className="lg:px-20 px-5">
      {/* ---------------Accessories Slider--------------- */}
      {/* large screen */}
      <section className="h-full hidden lg:block my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToShow={5}
            slidesToScroll={3}
            draggable
            responsive={[
              { breakpoint: 1800, settings: { slidesToShow: 5 } },
              { breakpoint: 1500, settings: { slidesToShow: 4 } },
              { breakpoint: 1300, settings: { slidesToShow: 3 } },
              { breakpoint: 850, settings: { slidesToShow: 2 } },
              { breakpoint: 500, settings: { slidesToShow: 1 } },
            ]}
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Accessories.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* medium screen */}
      <section className="h-full lg:hidden md:block hidden my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToShow={3}
            slidesToScroll={1}
            draggable
            responsive={[
              { breakpoint: 1700, settings: { slidesToShow: 3 } },
              { breakpoint: 850, settings: { slidesToShow: 2 } },
              { breakpoint: 500, settings: { slidesToShow: 1 } },
            ]}
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Accessories.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* small screen */}
      <section className="h-full block md:hidden my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToScroll={1}
            draggable
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Accessories.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* ---------------Ads--------------- */}
      <section className="h-80 mb-10 w-full relative">
        <div>
          <Image
            src={ad3}
            alt="ad3"
            className="rounded-lg object-cover  h-80"
          />
          <span className="absolute pb-0.5 bg-yellow-300 px-3 rounded-full top-2 right-2">
            {t("Paid")}
          </span>
        </div>
      </section>
      {/* ---------------Phones Slider--------------- */}
      {/* large screen */}
      <section className="h-full hidden lg:block my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToShow={5}
            slidesToScroll={3}
            draggable
            responsive={[
              { breakpoint: 1800, settings: { slidesToShow: 5 } },
              { breakpoint: 1500, settings: { slidesToShow: 4 } },
              { breakpoint: 1300, settings: { slidesToShow: 3 } },
              { breakpoint: 850, settings: { slidesToShow: 2 } },
              { breakpoint: 500, settings: { slidesToShow: 1 } },
            ]}
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Phones.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* medium screen */}
      <section className="h-full lg:hidden md:block hidden my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToShow={3}
            slidesToScroll={1}
            draggable
            responsive={[
              { breakpoint: 1700, settings: { slidesToShow: 3 } },
              { breakpoint: 850, settings: { slidesToShow: 2 } },
              { breakpoint: 500, settings: { slidesToShow: 1 } },
            ]}
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Phones.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* small screen */}
      <section className="h-full block md:hidden my-5">
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 20,
              },
            },
          }}
        >
          <Carousel
            autoplay
            className="h-full"
            autoplaySpeed={4000}
            style={{ padding: "0" }}
            arrows
            dots={false}
            infinite={true}
            slidesToScroll={1}
            draggable
            prevArrow={<FaChevronLeft color="black" />}
            nextArrow={<FaChevronRight color="black" />}
          >
            {Phones.slice(0, 12).map((item: any) => (
              <div key={item.id}>
                <ProductCard item={item} itemsId={itemsId} />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>
      </section>
      {/* ---------------Features--------------- */}
      <section className="my-5 flex flex-wrap gap-5 lg:justify-around justify-center items-center w-full py-4">
        {features.map((item, index) => (
          <div
            className="flex bg-black/5 lg:px-8 px-6 lg:py-4 py-2 shadow rounded-full flex-col gap-y-2 items-center"
            key={index}
          >
            <p className="lg:text-[40px] text-[30px]">{item.icon}</p>
            <p className="lg:text-lg text-sm italic text-shadow-md">
              {t(item.title)}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Categories;
