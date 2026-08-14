/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { useParams } from "next/navigation";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import { useFilterStore } from "@/features/filter-products/model/filter-store";
import Image from "next/image";
import { NoData } from "@/shared/assets/images";
import ProductCard from "@/entities/product/ui/ProductCard";
import { Breadcrumb, ConfigProvider, Pagination } from "antd";
import { useTranslations } from "next-intl";
const FiltersProducts = () => {
  const [pageIndex, setPageIndex] = React.useState<number>(0);
  const [itemsId, setItemsId] = React.useState<number[]>([]);
  const { wishlist } = useWishlistStore();
  const { title } = useParams();

  const t = useTranslations("Products");
  const { filterByTitle, filterProducts } = useFilterStore() as any;
  const productsPerPage = 12;
  const productsVisited = pageIndex * productsPerPage;

  React.useEffect(() => {
    filterByTitle(title);
  }, []);
  React.useEffect(() => {
    const list = wishlist.map((item) => item.id);
    setItemsId(list);
  }, [wishlist]);

  return (
    <div className="py-15 lg:py-40 lg:px-20 px-5 w-full">
      <Breadcrumb
        items={[
          {
            href: "/",
            title: <span className="text-base">{t("home")}</span>,
          },
          {
            href: "/all-products",
            title: <span className="text-base">{t("all-products")}</span>,
          },
          {
            title: (
              <span className="text-base font-medium">{t(`${title}`)}</span>
            ),
          },
        ]}
      />
      <div className="flex lg:flex-row flex-col items-start gap-3 w-full mt-10">
        {filterProducts.length === 0 ? (
          <div className="flex justify-center items-center w-full h-full">
            <Image src={NoData} alt="no data" className="lg:w-100 w-60" />
          </div>
        ) : (
          <div className="flex flex-wrap justify-center mx-auto gap-4">
            {filterProducts
              .slice(productsVisited, productsPerPage + productsVisited)
              .map((item: any) => (
                <div className="w-full sm:w-xs" key={item.id}>
                  <ProductCard item={item} itemsId={itemsId} />
                </div>
              ))}
          </div>
        )}
      </div>
      <div className="w-full mt-5 flex justify-center">
        <ConfigProvider
          theme={{
            components: {
              Pagination: {
                itemActiveColor: "#000000",
                colorPrimary: "#000000", // Color for the text when active
                colorPrimaryHover: "#000000",
              },
            },
          }}
        >
          <Pagination
            defaultCurrent={1}
            onChange={(page) => {
              if (page > 1) {
                setPageIndex(page - 1);
              }
              if (page === 1) {
                setPageIndex(0);
              }
            }}
            showSizeChanger={false}
            pageSize={12}
            total={filterProducts.length}
          />
        </ConfigProvider>
      </div>
    </div>
  );
};

export default FiltersProducts;
