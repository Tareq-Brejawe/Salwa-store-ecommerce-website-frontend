/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import React from "react";
import Btn from "@/shared/ui/Btn";
import { useParams, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { fetchProduct } from "@/entities/product/api/product-api";
import ProductCard from "@/entities/product/ui/ProductCard";
import { FaArrowsRotate } from "react-icons/fa6";
import { HiBadgeCheck } from "react-icons/hi";
import { SlUser } from "react-icons/sl";
import { LiaShippingFastSolid } from "react-icons/lia";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { useCartStore } from "@/entities/cart/model/cart-store";
import ImageMagnifier from "@/entities/product/ui/imageMagnifier";
import { LuCopy, LuHeart, LuShoppingCart } from "react-icons/lu";
import { FaCheck, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import { fetchRelatedProduct } from "@/entities/product/api/related-products-api";
import {
  Carousel,
  ConfigProvider,
  Input,
  InputNumber,
  InputNumberProps,
  Rate,
} from "antd";

const Products: React.FC = () => {
  const [amount, setAmount] = React.useState<number>(1);
  const [total, setTotal] = React.useState<number>(0);
  const [product, setProduct] = React.useState<any>({});
  const [relatedProducts, setRelatedProducts] = React.useState<any>();
  const [copied, setCopied] = React.useState<boolean>(false);
  const [coupon, setCoupon] = React.useState<string>();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const [itemsId, setItemsId] = React.useState<number[]>([]);
  const { cart, addToCart, updateItem, updateTotalPrice } = useCartStore();
  const locale = useLocale();
  const router = useRouter();
  const { id } = useParams();
  const [desc, setDesc] = React.useState<string>(" ");
  const t = useTranslations("Products");
  const [image, setImage] = React.useState<{ id: number; src: string }>({
    id: 0,
    src: "",
  });

  const onChange: InputNumberProps["onChange"] = (value) => {
    setAmount(Number(value));
    setTotal(Number(value) * product.price);
    updateItem(Number(id), amount);
  };

  const sharedProps = {
    mode: "spinner" as const,
    min: 1,
    max: 10,
    defaultValue: 1,
    onChange,
    style: { width: 100 },
  };

  React.useEffect(() => {
    async function fetchData() {
      const data = await fetchProduct(Number(id));
      const relatedData = await fetchRelatedProduct(data?.category);
      setProduct(data);
      setRelatedProducts(relatedData);
      setImage({ id: 0, src: data.images[0] });
      setTotal(data.price * amount);
      setDesc(data.description.slice(0, 24));
    }
    fetchData();
  }, [id]);

  console.log(desc);

  React.useEffect(() => {
    const list = wishlist.map((item) => item.id);
    setItemsId(list);
  }, [wishlist]);

  React.useEffect(() => {
    if (coupon === "SALWA10D") {
      const price = product.price * amount;
      const newtotalPrice = price - price * 0.1;
      setTotal(newtotalPrice);
    } else {
      const price = product.price * amount;
      setTotal(price);
    }
  }, [cart, coupon]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("SALWA10D");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  return (
    <div className="w-full py-20 h-full">
      <div className="xl:px-20 py-20 px-5 flex md:flex-row flex-col xl:items-center gap-y-10 items-start justify-center">
        <div className="w-full gap-y-4 flex flex-col items-center">
          <div className="xl:w-sm md:w-xs w-full">
            <ImageMagnifier src={image.src} />
          </div>

          <div className="flex xl:w-sm  w-full justify-center items-center gap-x-4">
            {product.images?.map((img: string, index: number) => (
              <img
                onClick={() => {
                  setImage({ id: index, src: img });
                }}
                key={index}
                className={`xl:w-14 md:w-12 w-11 cursor-pointer rounded-lg p-2 border duration-300 ${index === image.id ? "border-black/70" : "border-gray-200 hover:border-gray-400"} `}
                src={img}
                alt={product.title}
              />
            ))}
          </div>
        </div>
        <div className="w-full ">
          <div className="flex flex-col gap-y-4">
            <header className="xl:text-3xl md:text-2xl text-xl font-medium text-shadow-sm">
              {t(product.title)}
            </header>
            <p className="text-black/60 md:text-base text-sm">{t(desc)}</p>
            <div className="flex justify-between items-end">
              <div className="flex xl:text-xl md:text-lg text-base gap-x-1 items-center">
                {product.rating && (
                  <div className="flex gap-x-1 items-center">
                    {parseFloat(product.rating).toFixed(1)}
                    <Rate
                      disabled
                      allowHalf
                      defaultValue={Number(
                        parseFloat(product.rating).toFixed(1),
                      )}
                    />
                  </div>
                )}
              </div>
              <p className="text-green-600 xl:text-4xl md:text-2xl text-xl">
                {product.price} <span className="font-bold">{t("SYP")}</span>
              </p>
            </div>
          </div>
          <hr className="text-gray-200 mt-5" />
          <div className="flex xl:flex-row gap-5 flex-col justify-between items-start mt-5">
            <div className="flex flex-col xl:w-auto w-full   gap-y-4 text-base">
              <p className="xl:text-xl text-base mb-2">
                {t("Brand")}:{" "}
                <span className="font-medium">{product.brand}</span>
              </p>
              <p className="flex xl:text-base text-sm items-center gap-x-2">
                <FaArrowsRotate className="xl:text-lg text-sm" />{" "}
                <span className="font-medium">{t("Return policy")}:</span>{" "}
                {t(product.returnPolicy)}
              </p>
              <p className="flex xl:text-base text-sm items-center gap-x-2">
                <LiaShippingFastSolid
                  strokeWidth={1}
                  className="xl:text-xl text-base"
                />{" "}
                <span className="font-medium">
                  {t("Shipping information")}:
                </span>{" "}
                {t(product.shippingInformation)}
              </p>
              <p className="flex xl:text-base text-sm items-center gap-x-2">
                <HiBadgeCheck className="xl:text-xl text-lg text-blue-500" />
                <span className="font-medium text-blue-500">
                  {t("Warranty information")}:
                </span>
                {t(product.warrantyInformation)}
              </p>
              <div className="flex gap-x-2 mt-4">
                <p className="xl:text-xl text-base">{t("Amount")}: </p>
                <ConfigProvider
                  theme={{
                    components: {
                      InputNumber: {
                        colorBorder: "#e5e7eb",
                        colorPrimaryHover: "#000000",
                        colorPrimary: "#000000",
                        colorBgContainer: "#ffffff",
                      },
                    },
                  }}
                >
                  <InputNumber
                    value={amount}
                    size="small"
                    {...sharedProps}
                    placeholder="Outlined"
                  />
                </ConfigProvider>
              </div>
              <div className="flex items-center gap-x-4">
                <Btn
                  styles={`${itemsId.includes(product.id) ? "!bg-red-500 !text-white" : ""}`}
                  fun={(e) => {
                    e.stopPropagation();
                    if (!itemsId.includes(product.id)) {
                      addToWishlist({
                        id: product.id,
                        image: product.thumbnail,
                        title: product.title,
                        price: product.price,
                      });
                    } else {
                      removeFromWishlist(product.id);
                    }
                  }}
                  icon={<LuHeart />}
                />
                <Btn
                  fun={(e) => {
                    const item = cart.find((item) => item.id == product.id);
                    const amountItem = amount;
                    if (item?.id === product.id) {
                      updateItem(product.id, amountItem + 1);
                    } else {
                      e.stopPropagation();
                      addToCart({
                        id: product.id,
                        image: product.thumbnail,
                        title: product.title,
                        price: product.price,
                        amount: amount,
                      });
                    }
                  }}
                  icon={<LuShoppingCart />}
                />
              </div>
            </div>
            <div className="flex flex-col gap-y-2 w-3xs border p-3">
              <div className="flex items-center">
                <img
                  className="xl:w-17.5 w-14"
                  src={image.src}
                  alt={product.title}
                />
                <p className="text-xs">{t(product.title)}</p>
              </div>
              <p className="font-medium md:text-base text-sm">
                {t("Amount")}: {amount}
              </p>
              <div className="text-xs">
                <p className="text-sm">{t("Coupon code")}:</p>
                <p className="flex items-center gap-x-2 mb-4 text-black/50 font-medium">
                  {t("copy this and get -10%")}:{" "}
                  <span className="font-bold">SALWA10D</span>
                  {copied ? (
                    // Success Checkmark Icon
                    <FaCheck className="text-green-500" />
                  ) : (
                    // Default Copy/Clipboard Icon
                    <LuCopy
                      onClick={handleCopy}
                      className="cursor-pointer hover:text-gray-400 duration-200"
                    />
                  )}
                </p>
                <ConfigProvider
                  theme={{
                    components: {
                      Input: {
                        colorBorder: "#e5e7eb",
                        hoverBorderColor: "#000000",
                        activeBorderColor: "#000000",
                        activeShadow: "",
                      },
                    },
                  }}
                >
                  {locale === "en" ? (
                    <Input
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                      }}
                      className="w-45!"
                      placeholder="Enter code"
                    />
                  ) : (
                    <Input
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                      }}
                      className="w-45!"
                      placeholder="ادخل الكود"
                    />
                  )}
                </ConfigProvider>
              </div>
              <hr className="text-gray-200" />
              <p className="font-medium mb-10 md:text-base text-sm">
                {t("Total Price")}:{" "}
                <span className="text-green-600">
                  {parseFloat(total.toString()).toFixed(2)}
                  <span className="font-bold"> {t("SYP")} </span>
                </span>
              </p>
              <Btn
                fun={() => {
                  updateTotalPrice(total);
                  addToCart({
                    id: product.id,
                    image: product.thumbnail,
                    title: product.title,
                    price: product.price,
                    amount: amount,
                  });
                  updateTotalPrice(product.price * amount);
                  router.push("/checkout");
                }}
                text={t("Check out")}
                styles="!text-white !py-5 w-full md:!text-lg !text-base !bg-black"
              />
              <div className="flex text-black/45 items-center gap-x-1 mx-auto text-base">
                <AiOutlineSafetyCertificate />
                <p className="text-sm">{t("Secure Payments")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="text-gray-200" />
      <div className="mt-10 lg:px-20 px-5">
        <p className="xl:text-xl md:text-lg text-base font-bold mt-5 text-shadow-sm">
          {t("Products related to this")}
        </p>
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
              {relatedProducts?.slice(0, 7)?.map((item: any) => (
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
              {relatedProducts?.slice(0, 12)?.map((item: any) => (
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
              {relatedProducts?.slice(0, 12)?.map((item: any) => (
                <div key={item.id}>
                  <ProductCard item={item} itemsId={itemsId} />
                </div>
              ))}
            </Carousel>
          </ConfigProvider>
        </section>
      </div>
      <hr className="text-gray-200" />
      <div className="mt-10 lg:px-20 px-5">
        <p className="xl:text-xl md:text-lg text-base font-bold mt-5 text-shadow-sm">
          {t("Product Ratings & Reviews")}
        </p>
        {product?.reviews?.map((review: any, index: number) => (
          <div key={index} className="my-5">
            <div className="flex items-center gap-x-4">
              <SlUser className="md:text-4xl text-3xl" />
              <div className="flex flex-col">
                <p className="md:text-base text-sm">{review.reviewerName}</p>
                <p className="text-black/60 md:text-sm text-xs">
                  {new Date(`${review.date}`).toLocaleDateString("en-GB")}
                </p>
              </div>
            </div>
            <div className="flex mt-3 gap-x-1 items-center">
              {parseFloat(review.rating).toFixed(1)}
              <FaStar className="text-yellow-300" size={16} />
            </div>
            <p className="md:text-base text-sm">{review.comment}</p>
            <hr className="text-gray-200 mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
