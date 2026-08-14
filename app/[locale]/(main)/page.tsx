"use client";

import React, { useEffect } from "react";
import Slider from "@/widgets/slider/ui/Slider";
import Offers from "@/widgets/offers/ui/Offers";
import ProductAds from "@/widgets/products_ads/ui/ProductAds";
import Categories from "@/widgets/categories/ui/Categories";

const App: React.FC = () => {
  useEffect(() => {
    window.addEventListener("pageshow", function (event) {
      const historyTraversal =
        event.persisted ||
        (typeof window.performance != "undefined" &&
          window.performance.navigation.type === 2);
      if (historyTraversal) {
        // Handle page restore.
        window.location.reload();
      }
    });
  }, []);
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
