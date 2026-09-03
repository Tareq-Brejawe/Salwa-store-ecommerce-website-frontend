"use client";
import React from "react";
import Slider from "@/widgets/slider/ui/Slider";
import dynamic from "next/dynamic";

const ProductAds = dynamic(
  () => import("@/widgets/products_ads/ui/ProductAds"),
  { ssr: false },
);
const Categories = dynamic(() => import("@/widgets/categories/ui/Categories"), {
  ssr: false,
});
const Offers = dynamic(() => import("@/widgets/offers/ui/Offers"), {
  ssr: false,
});
const App: React.FC = () => {
  return (
    <>
      <Slider />
      <Offers />
      <ProductAds />
      <Categories />
    </>
  );
};

export default App;
