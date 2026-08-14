/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { filterItems } from "@/shared/data";
import { IoIosArrowDown } from "react-icons/io";
import Btn from "@/shared/ui/Btn";
import { LuSearch } from "react-icons/lu";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import { useFilterStore } from "../model/filter-store";
import Image from "next/image";
import { NoData } from "@/shared/assets/images";
import ProductCard from "@/entities/product/ui/ProductCard";
import {
  Breadcrumb,
  Checkbox,
  CheckboxProps,
  ConfigProvider,
  Input,
  Pagination,
  Radio,
  Rate,
  Slider,
} from "antd";
import { useLocale, useTranslations } from "use-intl";

const FiltersProducts = () => {
  const [pageIndex, setPageIndex] = React.useState<number>(0);
  const [openTab, setOpenTab] = React.useState<boolean>(false);
  const [itemsId, setItemsId] = React.useState<number[]>([]);
  const [inputValue, setInputValue] = React.useState<string>("");
  const [sliderValue, setSliderValue] = React.useState<number[]>();
  const { wishlist } = useWishlistStore();
  const locale = useLocale();
  const t = useTranslations("Products");
  const [open, setOpen] = React.useState<string[]>([
    "Categories",
    "Brand",
    "Rating",
    "Price",
  ]);
  const {
    reset,
    filters,
    sortByPrice,
    sortByRating,
    filterProducts,
    filterSearch,
    filterCategoryBrand,
    filterRating,
    filterPrice,
  } = useFilterStore() as any;
  const productsPerPage = 12;
  const productsVisited = pageIndex * productsPerPage;

  React.useEffect(() => {
    const list = wishlist.map((item) => item.id);
    setItemsId(list);
  }, [wishlist]);

  React.useEffect(() => {
    filterSearch(inputValue);
  }, [inputValue]);

  const handleCheckbox: CheckboxProps["onChange"] = (e) => {
    filterCategoryBrand(e.target.value, e.target.checked);
  };

  const handleRating: CheckboxProps["onChange"] = (e) => {
    filterRating(e.target.value);
  };

  return (
    <div className="py-15 lg:py-40 lg:px-20 px-5 w-full">
      <Breadcrumb
        items={[
          {
            href: "/",
            title: <span className="text-base">{t("home")}</span>,
          },
          {
            title: (
              <span className="text-base font-medium">{t("all-products")}</span>
            ),
          },
        ]}
      />
      <div className="flex mt-10 gap-x-3 relative items-center justify-between">
        <div className="w-full">
          <ConfigProvider
            theme={{
              components: {
                Input: {
                  colorBorder: "#d9d9d9",
                  hoverBorderColor: "black",
                  activeBorderColor: "black",
                },
              },
            }}
          >
            <div className="w-full relative">
              <Input
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                }}
                prefix={<LuSearch size={18} />}
                placeholder="Search for anything here..."
              />
            </div>
          </ConfigProvider>
        </div>

        <Btn
          fun={() => {
            setOpenTab((prev) => !prev);
          }}
          text={`${locale === "en" ? "Sort by" : "ترتيب حسب"}`}
        />

        <div
          className={`absolute ${openTab ? "block" : "hidden"} ${locale === "en" ? "right-0" : "left-0"}  top-10 bg-white border border-gray-200 rounded-lg z-100 p-3`}
        >
          <ul className="flex flex-col gap-y-2 text-sm">
            <li
              onClick={() => {
                sortByPrice();
                setOpenTab((prev) => !prev);
              }}
              className="cursor-pointer hover:text-black/30 duration-200"
            >
              {t("Price: from highest to lowest")}
            </li>
            <li
              onClick={() => {
                sortByRating();
                setOpenTab((prev) => !prev);
              }}
              className="cursor-pointer hover:text-black/30 duration-200"
            >
              {t("Top Rating")}
            </li>
          </ul>
        </div>
      </div>
      <div className="flex lg:flex-row flex-col  items-start gap-3 w-full mt-10">
        <div className="w-full lg:w-3xs flex flex-col gap-y-4  ">
          {locale === "en" ? (
            <Btn
              fun={() => {
                reset();
              }}
              text="Reset"
              size="large"
            />
          ) : (
            <Btn
              fun={() => {
                reset();
              }}
              text="إعادة تعيين"
              size="large"
            />
          )}
          <div className="flex flex-col gap-y-4">
            {filterItems.map((item) => (
              <>
                {item.title === "Price" ? (
                  <div key={item.title}>
                    <p
                      onClick={() => {
                        if (open.includes(item.title)) {
                          const newArr = open.filter(
                            (ele) => ele != item.title,
                          );
                          setOpen(newArr);
                        } else {
                          setOpen([...open, item.title]);
                        }
                      }}
                      className="flex text-base lg:text-lg font-medium cursor-pointer items-center justify-between"
                    >
                      {t(item.title)} <IoIosArrowDown />
                    </p>
                    <div
                      className={` px-20 lg:px-0 ${open.includes(item.title) ? "lg:block hidden" : "lg:hidden block"}`}
                    >
                      <ConfigProvider
                        theme={{
                          components: {
                            Slider: {
                              colorPrimary: "#000000", // Active track and handle color
                              colorPrimaryBorder: "#000000", // Handle border when active
                              railBg: "#000000", // Inactive track background
                              railHoverBg: "#000000", // Track background on hover
                              trackBg: "#d1d5dc", // Track background color
                              trackHoverBg: "#d1d5dc", // Track background on hover
                              handleActiveColor: "#000000",
                            },
                          },
                        }}
                      >
                        <Slider
                          range
                          defaultValue={[0, Number(item?.items?.[1] ?? 0)]}
                          max={Number(item?.items?.[1] ?? 0)}
                          min={0}
                          onChange={(value) => {
                            setSliderValue(value);
                            filterPrice(value);
                          }}
                          value={sliderValue}
                          reverse={false}
                        />
                      </ConfigProvider>
                      <div className="flex items-center text-sm justify-between">
                        <p>
                          {t("Min")}: {sliderValue ? sliderValue[0] : 0}
                        </p>
                        <p>
                          {t("Max")}:{" "}
                          {sliderValue
                            ? sliderValue[1]
                            : (item?.items?.[1] ?? 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : item.title === "Rating" ? (
                  <div key={item.title}>
                    <p
                      onClick={() => {
                        if (open.includes(item.title)) {
                          const newArr = open.filter(
                            (ele) => ele != item.title,
                          );
                          setOpen(newArr);
                        } else {
                          setOpen([...open, item.title]);
                        }
                      }}
                      className="flex text-base lg:text-lg font-medium cursor-pointer items-center justify-between"
                    >
                      {t(item.title)} <IoIosArrowDown />
                    </p>
                    <div
                      className={`mt-3   flex flex-col ${open.includes(item.title) ? "lg:block hidden" : "lg:hidden block"}`}
                    >
                      <ConfigProvider
                        theme={{
                          components: {
                            Radio: {
                              colorBorder: "#d1d5dc", // Unchecked border color (e.g., Red)
                              colorPrimary: "#000000", // Checked border and dot color
                              colorPrimaryHover: "#000000", // Hover border color
                            },
                          },
                        }}
                      >
                        <Radio.Group
                          onChange={handleRating}
                          options={[
                            {
                              label: (
                                <div className="pt-1.5 pb-1.5">
                                  1/5{" "}
                                  <Rate disabled allowHalf defaultValue={1} />
                                </div>
                              ),
                              value: 1,
                            },
                            {
                              label: (
                                <div className="pt-1.5 pb-1.5">
                                  2/5{" "}
                                  <Rate disabled allowHalf defaultValue={2} />
                                </div>
                              ),
                              value: 2,
                            },
                            {
                              label: (
                                <div className="pt-1.5 pb-1.5">
                                  3/5{" "}
                                  <Rate disabled allowHalf defaultValue={3} />
                                </div>
                              ),
                              value: 3,
                            },
                            {
                              label: (
                                <div className="pt-1.5 pb-1.5">
                                  4/5{" "}
                                  <Rate disabled allowHalf defaultValue={4} />
                                </div>
                              ),
                              value: 4,
                            },
                            {
                              label: (
                                <div className="pt-1.5 pb-1.5">
                                  5/5{" "}
                                  <Rate disabled allowHalf defaultValue={5} />
                                </div>
                              ),
                              value: 5,
                            },
                          ]}
                        />
                      </ConfigProvider>
                    </div>
                  </div>
                ) : (
                  <div key={item.title}>
                    <p
                      onClick={() => {
                        if (open.includes(item.title)) {
                          const newArr = open.filter(
                            (ele) => ele != item.title,
                          );
                          setOpen(newArr);
                        } else {
                          setOpen([...open, item.title]);
                        }
                      }}
                      className="flex text-base lg:text-lg font-medium cursor-pointer items-center justify-between"
                    >
                      {t(item.title)} <IoIosArrowDown />
                    </p>
                    <ul
                      className={`mt-3 cursor-pointer ${open.includes(item.title) ? "lg:block hidden" : "lg:hidden block"}`}
                    >
                      <div className="flex gap-y-2 flex-wrap flex-row lg:flex-col">
                        {item?.items?.map((ele, index) => {
                          if (filters.includes(ele)) {
                            return (
                              <ConfigProvider
                                key={index}
                                theme={{
                                  components: {
                                    Checkbox: {
                                      colorBorder: "#000000",
                                      colorPrimary: "#000000",
                                      colorPrimaryHover: "#000000",
                                    },
                                  },
                                }}
                              >
                                <Checkbox
                                  checked={true}
                                  value={ele}
                                  onChange={handleCheckbox}
                                >
                                  {t(String(ele))}
                                </Checkbox>
                              </ConfigProvider>
                            );
                          } else {
                            return (
                              <ConfigProvider
                                key={index}
                                theme={{
                                  components: {
                                    Checkbox: {
                                      colorBorder: "#d1d5dc",
                                      colorPrimary: "#000000",
                                      colorPrimaryHover: "#000000",
                                    },
                                  },
                                }}
                              >
                                <Checkbox
                                  checked={false}
                                  value={ele}
                                  onChange={handleCheckbox}
                                  key={index}
                                >
                                  {t(String(ele))}
                                </Checkbox>
                              </ConfigProvider>
                            );
                          }
                        })}
                      </div>
                    </ul>
                  </div>
                )}
              </>
            ))}
          </div>
        </div>
        {filterProducts.length === 0 ? (
          <div className="flex justify-center items-center w-full h-full">
            <Image src={NoData} alt="no data" className="lg:w-100 w-60" />
          </div>
        ) : (
          <div className="flex flex-wrap justify-center lg:justify-start w-full gap-4">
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
