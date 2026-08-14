/* eslint-disable no-var */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
window.addEventListener("pageshow", function (event) {
  var historyTraversal =
    event.persisted ||
    (typeof window.performance != "undefined" &&
      window.performance.navigation.type === 2);
  if (historyTraversal) {
    // Handle page restore.
    window.location.reload();
  }
});
import React from "react";
import { useCartStore } from "@/entities/cart/model/cart-store";
import { useRouter } from "next/navigation";
import { Breadcrumb, ConfigProvider, Input } from "antd";
import ProductTable from "@/entities/cart/ui/table";
import Btn from "@/shared/ui/Btn";
import { BsTrash2 } from "react-icons/bs";
import { FaCheck } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import { LuCopy } from "react-icons/lu";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { useLocale, useTranslations } from "next-intl";

const Cart: React.FC = () => {
  const [products, setProducts] = React.useState<any[]>([]);
  const [subtotal, setSubTotal] = React.useState<number>(0);
  const [coupon, setCoupon] = React.useState<string>();
  const [total, setTotal] = React.useState<number>(0);
  const [copied, setCopied] = React.useState<boolean>(false);
  const { cart, clearCart, updateTotalPrice } = useCartStore();
  const router = useRouter();
  const t = useTranslations("Cart");
  const p = useTranslations("Products");
  const locale = useLocale();

  React.useEffect(() => {
    const handlePopState = () => {
      // Force a hard reload of the window
      window.location.reload();
    };

    // Listen for the browser back/forward navigation
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);
  React.useEffect(() => {
    setProducts(cart);
    if (coupon === "SALWA10D") {
      const subtotal = cart
        .map((item) => item.price * item.amount)
        .reduce((total, value) => {
          return total + value;
        }, 0);
      setSubTotal(subtotal);
      const newtotalPrice = subtotal - subtotal * 0.1;
      setTotal(newtotalPrice);
    } else {
      const subtotal = cart
        .map((item) => item.price * item.amount)
        .reduce((total, value) => {
          return total + value;
        }, 0);
      setSubTotal(subtotal);
      setTotal(subtotal);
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
    <div className="pt-40 pb-20 lg:px-20 px-5 w-full">
      <Breadcrumb
        items={[
          {
            href: "/",
            title: <span className="text-base">{t("home")}</span>,
          },
          {
            title: <span className="text-base font-medium">{t("cart")}</span>,
          },
        ]}
      />
      <h1 className="text-4xl mt-10 text-center font-medium text-shadow-sm">
        {t("My Cart")}
      </h1>
      <hr className="border-gray-200 mt-6 mb-10" />
      {cart.length ? (
        <div className="flex items-start gap-4">
          <div className="w-full">
            <div className="flex justify-end mb-4">
              {locale === "en" ? (
                <Btn
                  fun={() => {
                    clearCart();
                  }}
                  text="Clear All"
                  styles="!bg-red-500 !text-white"
                  icon={<FiTrash2 color="white" />}
                />
              ) : (
                <Btn
                  fun={() => {
                    clearCart();
                  }}
                  text="حذف الكل"
                  styles="!bg-red-500 !text-white"
                  icon={<FiTrash2 color="white" />}
                />
              )}
            </div>
            <ProductTable data={products} />
          </div>
          <div className="w-lg p-4 border-2 font-medium rounded-lg">
            <p className="text-xl mb-4 text-shadow-sm text-center">
              {t("Order summary")}
            </p>
            <div className="flex flex-col gap-y-4">
              <p className="flex items-center justify-between">
                {t("Subtotal")}:{" "}
                <span className="font-bold">
                  {parseFloat(subtotal.toString()).toFixed(2)} {p("SYP")}
                </span>
              </p>
              <div>
                <p>{t("Coupon code")}:</p>
                <p className="text-sm flex items-center gap-x-2 mb-4 text-black/50 font-medium">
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
                  <Input
                    value={coupon}
                    onChange={(e) => {
                      setCoupon(e.target.value);
                    }}
                    className="w-45!"
                    placeholder={`${locale === "en" ? "Enter code" : "ادخل الكود"}`}
                  />
                </ConfigProvider>
              </div>
              <hr className="text-gray-200" />
              <div className="flex items-center text-lg justify-between font-bold">
                <p>{t("Total")}:</p>
                <p className="text-green-700">
                  {parseFloat(total.toString()).toFixed(2)} {p("SYP")}
                </p>
              </div>
              {locale === "en" ? (
                <Btn
                  fun={() => {
                    updateTotalPrice(total);
                    router.push("/checkout");
                  }}
                  text="Check out"
                  styles="!text-white !py-5 w-full md:!text-lg !text-base !bg-black"
                />
              ) : (
                <Btn
                  fun={() => {
                    updateTotalPrice(total);
                    router.push("/checkout");
                  }}
                  text="الدفع"
                  styles="!text-white !py-5 w-full md:!text-lg !text-base !bg-black"
                />
              )}
              <div className="flex text-black/45 items-center gap-x-1 mx-auto text-base">
                <AiOutlineSafetyCertificate />
                <p className="text-sm">{t("Secure Payments")}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <BsTrash2 className="text-[150px]" color="#e5e7eb" />
          <p className="text-2xl mb-6">{t("Cart is empty")}</p>
          {locale === "en" ? (
            <Btn
              text="Back to home"
              fun={() => {
                router.push("/");
              }}
            />
          ) : (
            <Btn
              text="عودة الى الرئيسية"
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

export default Cart;
