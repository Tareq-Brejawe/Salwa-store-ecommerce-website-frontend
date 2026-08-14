"use client";
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Btn from "@/shared/ui/Btn";
import { FaStar } from "react-icons/fa";
import { useCartStore } from "@/entities/cart/model/cart-store";
import { useWishlistStore } from "@/entities/wishlist/model/wishlist-store";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LuEye, LuHeart, LuShoppingCart } from "react-icons/lu";
import { Card, ConfigProvider } from "antd";
import { LiaCertificateSolid } from "react-icons/lia";
interface ComponentProps {
  item: any;
  itemsId: number[];
}
const ProductCard = ({ item, itemsId }: ComponentProps) => {
  const [showButtons, setShowButtons] = React.useState(false);
  const [cardId, setCardId] = React.useState<number | null>(null);
  const { addToWishlist, removeFromWishlist } = useWishlistStore();
  const { addToCart, cart, updateItem } = useCartStore();
  const router = useRouter();
  const m = useTranslations("Products");
  const desc = item.description.slice(0, 24);

  return (
    <div
      onClick={() => {
        router.push(`/products/${item.id}`);
      }}
      onMouseEnter={() => {
        setShowButtons((prev) => !prev);
        setCardId(item.id);
      }}
      onMouseLeave={() => {
        setShowButtons((prev) => !prev);
        setCardId(null);
      }}
      key={item.id}
      className="px-2 h-125 "
    >
      <div
        className={`relative w-full  rounded-lg bg-white flex flex-col ${showButtons && cardId === item.id ? "shadow-md" : ""} duration-200  justify-between p-2 border border-gray-100 h-120 cursor-pointer`}
      >
        <ConfigProvider
          theme={{
            components: {
              Card: {
                boxShadow: "none",
                boxShadowTertiary: "none",
              },
            },
          }}
        >
          <Card
            style={{}}
            variant="borderless"
            styles={{
              body: { padding: "0" },
            }}
          >
            <img className="mx-auto" src={item.thumbnail} alt={item.title} />
            <div className="mt-2">
              <p className="font-medium">
                {item.title.length < 30
                  ? m(item.title)
                  : m(item.title).slice(0, 30) + "..."}
              </p>

              <p>
                {item.description.length < 30
                  ? m(item.description)
                  : m(desc).slice(0, 120) + "..."}
              </p>
            </div>
            <div
              className={`absolute ${showButtons && cardId === item.id ? "opacity-100" : "opacity-0"} ease-in-out duration-200 flex flex-col gap-y-2 right-6 top-12`}
            >
              <Btn
                fun={() => {
                  router.push(`/products/${item.id}`);
                }}
                icon={<LuEye />}
              />
              <Btn
                styles={`${itemsId.includes(item.id) ? "!bg-red-500 !text-white" : ""}`}
                fun={(e) => {
                  e.stopPropagation();
                  if (!itemsId.includes(item.id)) {
                    addToWishlist({
                      id: item.id,
                      image: item.thumbnail,
                      title: item.title,
                      price: item.price,
                    });
                  } else {
                    removeFromWishlist(item.id);
                  }
                }}
                icon={<LuHeart />}
              />
              <Btn
                fun={(e) => {
                  e.stopPropagation();
                  const Item = cart.find((product) => item.id === product.id);

                  if (item?.id === Item?.id) {
                    const amount = Item?.amount ?? 0;
                    updateItem(item.id, amount + 1);
                  } else {
                    e.stopPropagation();
                    addToCart({
                      id: item.id,
                      image: item.thumbnail,
                      title: item.title,
                      price: item.price,
                      amount: 1,
                    });
                  }
                }}
                icon={<LuShoppingCart />}
              />
            </div>
          </Card>
        </ConfigProvider>
        <div>
          <p className="md:text-sm text-xs flex items-center gap-x-1">
            {item.warrantyInformation != "No warranty" && (
              <LiaCertificateSolid
                size={18}
                strokeWidth={1}
                className="text-blue-500"
              />
            )}

            {m(item.warrantyInformation)}
          </p>
          <div className="flex justify-between mb-2 items-center text-base font-medium">
            <p className="text-green-600 ">
              {item.price} <span className="font-bold">{m("SYP")}</span>
            </p>
            <span className="flex items-center gap-x-1">
              {parseFloat(item.rating).toFixed(1)}
              <FaStar className="text-yellow-300" size={13} />
            </span>
          </div>
        </div>

        {item.discountPercentage > 2 && (
          <div className="absolute top-2 font-medium text-2xl italic text-shadow-sm text-red-600 right-3.5">
            -{parseInt(item.discountPercentage)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
