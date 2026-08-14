/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/incompatible-library */
"use client";
import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ConfigProvider,
  Input,
  Select,
  Form,
  Badge,
  Divider,
  theme as antdTheme,
  Breadcrumb,
} from "antd";
import {
  Truck,
  Zap,
  CreditCard,
  Smartphone,
  Building2,
  ChevronDown,
  Package,
  Shield,
  CheckCircle2,
  User,
  MapPin,
  Lock,
} from "lucide-react";
import { countryNames, getCitiesForCountry } from "@/lib/utils";
import { useCartStore } from "@/entities/cart/model/cart-store";
import { useRouter } from "next/navigation";
import Btn from "@/shared/ui/Btn";
import { GiMoneyStack } from "react-icons/gi";
import { useLocale, useTranslations } from "next-intl";

/* ── Antd black theme ── */
const antdConfig = {
  token: {
    colorPrimary: "#111111",
    colorPrimaryHover: "#333333",
    colorPrimaryActive: "#000000",
    colorPrimaryText: "#ffffff",
    borderRadius: 8,
    fontFamily: "Inter, sans-serif",
    colorBgContainer: "hsl(0 0% 100%)",
    colorBorder: "hsl(220 13% 88%)",
    colorText: "hsl(220 20% 12%)",
    colorTextPlaceholder: "hsl(220 9% 55%)",
    controlHeight: 38,
  },
  algorithm: antdTheme.defaultAlgorithm,
};

/* ── Zod schema ── */
const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  mobile: z.string().min(7, "Please enter a valid mobile number"),
  country: z.string().min(1, "Please select a country"),
  city: z.string().min(1, "Please select a city"),
  street: z.string().min(5, "Please enter a valid street address"),
  buildingNumber: z.string().min(1, "Please enter a building number"),
  shippingMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["card", "mobile_pay", "bank_transfer"]),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  cardName: z.string().optional(),
});
type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const SHIPPING = {
  standard: {
    label: "Standard Shipping",
    days: "5–8 business days",
    price: 4.99,
  },
  express: {
    label: "Express Shipping",
    days: "1–2 business days",
    price: 14.99,
  },
};

/* ── CollapsibleSection ── */
interface CSProps {
  n: number;
  title: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  summary?: string;
  children: React.ReactNode;
}
function CollapsibleSection({
  n,
  title,
  icon,
  open,
  onToggle,
  summary,
  children,
}: CSProps) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-6 py-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span
          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
          ${open ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
        >
          {n}
        </span>
        <span
          className={`flex-shrink-0 ${open ? "text-black" : "text-gray-400"}`}
        >
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-gray-800">{title}</p>
          {!open && summary && (
            <p className="text-xs text-gray-400 mt-0.5 truncate">{summary}</p>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-2 border-t border-gray-100">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FieldWrap: antd Form.Item + react-hook-form error ── */
interface FWProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}
function FieldWrap({ label, error, required, hint, children }: FWProps) {
  return (
    <Form.Item
      label={
        <span className="text-sm font-medium text-gray-700">
          {label}
          {hint && (
            <span className="ml-1 text-xs text-gray-400 font-normal">
              {hint}
            </span>
          )}
        </span>
      }
      validateStatus={error ? "error" : ""}
      help={error}
      required={required}
      className="!mb-0"
    >
      {children}
    </Form.Item>
  );
}

/* ── Main page ── */
export default function CheckoutPage() {
  const [orderPlaced, setOrderPlaced] = React.useState(false);
  const [openSection, setOpenSection] = React.useState<number>(1);
  const [subTotal, setSubTotal] = React.useState<number>(0);
  const { totalPrice, cart, clearCart } = useCartStore();
  const router = useRouter();
  const t = useTranslations("Checkout");
  const p = useTranslations("Products");
  const locale = useLocale();
  const toggle = (n: number) => setOpenSection((p) => (p === n ? 0 : n));

  useEffect(() => {
    setSubTotal(totalPrice);
  }, [cart]);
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
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      mobile: "",
      country: "",
      city: "",
      street: "",
      buildingNumber: "",
      shippingMethod: "standard",
      paymentMethod: "card",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
      cardName: "",
    },
  });

  const email = watch("email"),
    firstName = watch("firstName"),
    lastName = watch("lastName"),
    city = watch("city"),
    mobile = watch("mobile");

  const shippingMethod = watch("shippingMethod");
  const paymentMethod = watch("paymentMethod");
  const selectedCountry = watch("country");
  const cityOptions = getCitiesForCountry(selectedCountry);
  const street = watch("street");
  const buildNumber = watch("buildingNumber");

  const contactSummary =
    [firstName, lastName].filter(Boolean).join(" ") +
      (email ? ` · ${email}` : "") || undefined;
  const addressSummary =
    city && selectedCountry
      ? `${city}, ${selectedCountry}`
      : city || selectedCountry || undefined;
  const shippingSummary = `${SHIPPING[shippingMethod].label} · $${SHIPPING[shippingMethod].price.toFixed(2)}`;
  const paymentSummary =
    paymentMethod === "card"
      ? "Credit / Debit Card"
      : paymentMethod === "mobile_pay"
        ? "Mobile Pay"
        : "Bank Transfer";

  const subtotal = cart.reduce((a, i) => a + i.price * i.amount, 0);
  const shippingCost = SHIPPING[shippingMethod].price;
  const tax = subtotal * 0.08;

  const onSubmit = (values: CheckoutFormValues) => {
    console.log("Order submitted", values);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <ConfigProvider theme={antdConfig}>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {t("Order Confirmed!")}
              </h2>
              <p className="text-gray-500 mt-2">{t("Thank you")}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 text-left space-y-3">
              {[
                [
                  locale === "en" ? "Order Total" : "مجموع الطلب",
                  `${(subTotal + tax + shippingCost).toFixed(2)}  ${p("SYP")}`,
                ],
                [
                  locale === "en" ? "Shipping" : "الشحن",
                  t(SHIPPING[shippingMethod].label),
                ],
                [
                  locale === "en"
                    ? "Estimated Delivery"
                    : "موعد التسليم المتوقع",
                  t(SHIPPING[shippingMethod].days),
                ],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between text-sm">
                  <span className="text-gray-500">{l}</span>
                  <span className="font-medium text-gray-800">{v}</span>
                </div>
              ))}
            </div>
            {locale === "en" ? (
              <Btn
                size="large"
                text="Place Another Order"
                fun={() => {
                  setOrderPlaced(false);
                  reset();
                  setOpenSection(1);
                  clearCart();
                  router.push("/");
                }}
              />
            ) : (
              <Btn
                size="large"
                text="أنشئ طلب آخر"
                fun={() => {
                  setOrderPlaced(false);
                  reset();
                  setOpenSection(1);
                  clearCart();
                  router.push("/");
                }}
              />
            )}
          </div>
        </div>
      </ConfigProvider>
    );
  }
  return (
    <ConfigProvider theme={antdConfig}>
      <div className="min-h-screen py-20 px-5 lg:px-20 bg-gray-100">
        <Breadcrumb
          items={[
            {
              href: "/",
              title: <span className="text-base">{t("home")}</span>,
            },
            {
              href: "/cart",
              title: <span className="text-base font-medium">{t("cart")}</span>,
            },
            {
              title: (
                <span className="text-base font-medium">{t("checkout")}</span>
              ),
            },
          ]}
        />
        <div className="max-w-6xl mt-10 mx-auto px-4 sm:px-6 py-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 lg:grid-cols-5 gap-8"
          >
            {/* ── LEFT COLUMN ── */}
            <div className="lg:col-span-3 space-y-4">
              {/* 1 · Contact Information */}
              <CollapsibleSection
                n={1}
                title={`${locale === "en" ? "Contact Information" : "معلومات التواصل"}`}
                icon={<User className="w-4 h-4" />}
                open={openSection === 1}
                onToggle={() => toggle(1)}
                summary={contactSummary}
              >
                <Form
                  onFinish={handleSubmit}
                  layout="vertical"
                  component={false}
                  className="space-y-4 mt-4"
                >
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <FieldWrap
                        label={`${locale === "en" ? "Email Address" : "عنوان البريد الإلكتروني"}`}
                        error={errors.email?.message}
                        required
                      >
                        <Input
                          {...field}
                          type="email"
                          placeholder="you@example.com"
                          size="large"
                        />
                      </FieldWrap>
                    )}
                  />
                  <div className="grid my-3 grid-cols-2 gap-4">
                    <Controller
                      name="firstName"
                      control={control}
                      render={({ field }) => (
                        <FieldWrap
                          label={`${locale === "en" ? "First Name " : "الأسم الأول"}`}
                          error={errors.firstName?.message}
                          required
                        >
                          <Input {...field} placeholder="John" size="large" />
                        </FieldWrap>
                      )}
                    />
                    <Controller
                      name="lastName"
                      control={control}
                      render={({ field }) => (
                        <FieldWrap
                          label={`${locale === "en" ? "Last Name" : "الاسم الأخير"}`}
                          error={errors.lastName?.message}
                          required
                        >
                          <Input {...field} placeholder="Doe" size="large" />
                        </FieldWrap>
                      )}
                    />
                  </div>
                  <Controller
                    name="mobile"
                    control={control}
                    render={({ field }) => (
                      <FieldWrap
                        label={`${locale === "en" ? "Phone Number" : "رقم الهاتف"}`}
                        error={errors.mobile?.message}
                        required
                      >
                        <Input
                          {...field}
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          size="large"
                        />
                      </FieldWrap>
                    )}
                  />
                  <div className="flex mt-4 justify-end pt-1">
                    {[firstName, lastName, email, mobile].every(Boolean) ? (
                      <Btn
                        htmlType="button"
                        text={`${locale === "en" ? "Continue to Shipping Address" : "الإنتقال الى معلومات الشحن"}`}
                        fun={() => {
                          clearErrors([
                            "country",
                            "city",
                            "street",
                            "buildingNumber",
                          ]);
                          toggle(2);
                        }}
                      />
                    ) : (
                      <Btn
                        htmlType="submit"
                        text={`${locale === "en" ? "Continue to Shipping Address" : "الإنتقال الى معلومات الشحن"}`}
                      />
                    )}
                  </div>
                </Form>
              </CollapsibleSection>

              {/* 2 · Shipping Address */}
              <CollapsibleSection
                n={2}
                title={`${locale === "en" ? "Shipping Address" : "عنوان الشحن"}`}
                icon={<MapPin className="w-4 h-4" />}
                open={openSection === 2}
                onToggle={() => {
                  const contactcondition = [
                    firstName,
                    lastName,
                    email,
                    mobile,
                  ].every(Boolean);
                  if (contactcondition) {
                    toggle(2);
                  }
                }}
                summary={addressSummary}
              >
                <Form
                  layout="vertical"
                  component={false}
                  className="space-y-4 mt-4"
                >
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                      <FieldWrap
                        label={`${locale === "en" ? "Country" : "البلد"}`}
                        error={errors.country?.message}
                        required
                      >
                        <Select
                          {...field}
                          showSearch
                          size="large"
                          style={{ width: "100%" }}
                          placeholder={`${locale === "en" ? "select your country" : "قم بتحديد بلدك"}`}
                          filterOption={(input, option) =>
                            ((option?.label as string) ?? "")
                              .toLowerCase()
                              .includes(input.toLowerCase())
                          }
                          options={countryNames.map((c) => ({
                            label: c,
                            value: c,
                          }))}
                          onChange={(val) => {
                            field.onChange(val);
                            setValue("city", "");
                          }}
                        />
                      </FieldWrap>
                    )}
                  />
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <div className="mt-4">
                        <FieldWrap
                          label={`${locale === "en" ? "City" : "المدينة"}`}
                          error={errors.city?.message}
                          required
                          hint={
                            !selectedCountry
                              ? `${locale === "en" ? "(select a country first)" : "(قم بتحديد البلد أولاً)"}`
                              : undefined
                          }
                        >
                          <Select
                            {...field}
                            showSearch
                            size="large"
                            style={{ width: "100%" }}
                            placeholder={
                              selectedCountry
                                ? "Select a city"
                                : "Select country first"
                            }
                            disabled={!selectedCountry}
                            filterOption={(input, option) =>
                              ((option?.label as string) ?? "")
                                .toLowerCase()
                                .includes(input.toLowerCase())
                            }
                            options={cityOptions.map((c) => ({
                              label: c,
                              value: c,
                            }))}
                          />
                        </FieldWrap>
                      </div>
                    )}
                  />
                  <Controller
                    name="street"
                    control={control}
                    render={({ field }) => (
                      <div className="mt-4">
                        <FieldWrap
                          label={`${locale === "en" ? "Street Address" : "عنوان الشارع"}`}
                          error={errors.street?.message}
                          required
                        >
                          <Input
                            {...field}
                            placeholder="123 Main Street"
                            size="large"
                          />
                        </FieldWrap>
                      </div>
                    )}
                  />
                  <Controller
                    name="buildingNumber"
                    control={control}
                    render={({ field }) => (
                      <div className="mt-4">
                        <FieldWrap
                          label={`${locale === "en" ? "Building / Apartment Number" : "رقم الشقة/البناء"}`}
                          error={errors.buildingNumber?.message}
                          required
                        >
                          <Input
                            {...field}
                            placeholder="Apt 4B or Building 12"
                            size="large"
                          />
                        </FieldWrap>
                      </div>
                    )}
                  />
                  <div className="flex justify-end pt-1">
                    {[selectedCountry, cityOptions, street, buildNumber].every(
                      Boolean,
                    ) ? (
                      <Btn
                        styles="mt-4"
                        htmlType="button"
                        text={`${locale === "en" ? "Continue to Shipping Method" : "الإنتقال الى طريقةالشحن"}`}
                        fun={() => {
                          toggle(3);
                        }}
                      />
                    ) : (
                      <Btn
                        styles="mt-4"
                        text={`${locale === "en" ? "Continue to Shipping Method" : "الإنتقال الى طريقةالشحن"}`}
                        htmlType="submit"
                      />
                    )}
                  </div>
                </Form>
              </CollapsibleSection>

              {/* 3 · Shipping Method */}
              <CollapsibleSection
                n={3}
                title={`${locale === "en" ? "Shipping Method" : "طريقة الشحن"}`}
                icon={<Truck className="w-4 h-4" />}
                open={openSection === 3}
                onToggle={() => {
                  const contactcondition = [
                    firstName,
                    lastName,
                    email,
                    mobile,
                    selectedCountry,
                    cityOptions,
                    street,
                    buildNumber,
                  ].every(Boolean);
                  if (contactcondition) {
                    toggle(3);
                  }
                }}
                summary={shippingSummary}
              >
                <div className="mt-4">
                  <Controller
                    name="shippingMethod"
                    control={control}
                    render={({ field }) => (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(["standard", "express"] as const).map((method) => {
                          const opt = SHIPPING[method];
                          const sel = field.value === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => {
                                field.onChange(method);
                              }}
                              className={`relative flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all
                              ${sel ? "border-black bg-black/5" : "border-gray-200 hover:border-black/30 hover:bg-gray-50"}`}
                            >
                              <div
                                className={`mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0
                              ${sel ? "bg-black text-white" : "bg-gray-100 text-gray-400"}`}
                              >
                                {method === "standard" ? (
                                  <Truck className="w-4 h-4" />
                                ) : (
                                  <Zap className="w-4 h-4" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold text-sm text-gray-800">
                                    {t(opt.label)}
                                  </p>
                                  {method === "express" && (
                                    <span className="text-xs bg-gray-100 text-gray-700 rounded-full px-2 py-0.5 font-medium border border-gray-200">
                                      {t("Fast")}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-400 mt-0.5">
                                  {t(opt.days)}
                                </p>
                                <p
                                  className={`text-sm  font-bold mt-1 ${sel ? "text-black" : "text-gray-800"}`}
                                >
                                  {opt.price.toFixed(2)} &nbsp;
                                  {p("SYP")}
                                </p>
                              </div>
                              {sel && (
                                <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-black flex items-center justify-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  />
                  <div className="flex justify-end pt-4">
                    <Btn
                      text={`${locale === "en" ? "Continue to Payment" : "الإنتقال الى طرق الدقع"}`}
                      fun={() => toggle(4)}
                    />
                  </div>
                </div>
              </CollapsibleSection>

              {/* 4 · Payment Method */}
              <CollapsibleSection
                n={4}
                title={`${locale === "en" ? "Payment Methods" : "طرق الدفع"}`}
                icon={<Lock className="w-4 h-4" />}
                open={openSection === 4}
                onToggle={() => {
                  const contactcondition = [
                    firstName,
                    lastName,
                    email,
                    mobile,
                    selectedCountry,
                    cityOptions,
                    street,
                    buildNumber,
                  ].every(Boolean);
                  if (contactcondition) {
                    toggle(4);
                  }
                }}
                summary={paymentSummary}
              >
                <div className="mt-4 space-y-4">
                  <Controller
                    name="paymentMethod"
                    control={control}
                    render={({ field }) => (
                      <div className="grid grid-cols-3 gap-3">
                        {(
                          [
                            {
                              value: "card",
                              label: "Credit Card",
                              icon: <CreditCard className="w-4 h-4" />,
                            },
                            {
                              value: "cash-on-delivery",
                              label: "Cash on Delivery",
                              icon: <GiMoneyStack className="w-4 h-4" />,
                            },
                          ] as const
                        ).map((opt) => {
                          const sel = field.value === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => field.onChange(opt.value)}
                              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-sm font-medium
                              ${
                                sel
                                  ? "border-black bg-black/5 text-black"
                                  : "border-gray-200 hover:border-black/30 text-gray-400 hover:text-gray-700"
                              }`}
                            >
                              {opt.icon}
                              <span className="text-xs">{t(opt.label)}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  />

                  {paymentMethod === "card" && (
                    <Form
                      layout="vertical"
                      component={false}
                      className="space-y-4 pt-2"
                    >
                      <Controller
                        name="cardName"
                        control={control}
                        render={({ field }) => (
                          <FieldWrap
                            label={`${locale === "en" ? "Name on Card" : "الاسم على البطاقة"}`}
                          >
                            <Input
                              {...field}
                              placeholder="John Doe"
                              size="large"
                            />
                          </FieldWrap>
                        )}
                      />
                      <Controller
                        name="cardNumber"
                        control={control}
                        render={({ field }) => (
                          <div className="mt-4">
                            <FieldWrap
                              label={`${locale === "en" ? "Card Number" : "رقم البطاقة"}`}
                            >
                              <Input
                                {...field}
                                placeholder="1234 5678 9012 3456"
                                maxLength={19}
                                size="large"
                                onChange={(e) => {
                                  const raw = e.target.value.replace(/\D/g, "");
                                  field.onChange(
                                    raw.replace(/(.{4})/g, "$1 ").trim(),
                                  );
                                }}
                              />
                            </FieldWrap>
                          </div>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Controller
                          name="cardExpiry"
                          control={control}
                          render={({ field }) => (
                            <FieldWrap
                              label={`${locale === "en" ? "Expiry Date" : "تاريخ الصلاحية"}`}
                            >
                              <Input
                                {...field}
                                placeholder="MM / YY"
                                maxLength={7}
                                size="large"
                                onChange={(e) => {
                                  const raw = e.target.value.replace(/\D/g, "");
                                  field.onChange(
                                    raw.length > 2
                                      ? `${raw.slice(0, 2)} / ${raw.slice(2, 4)}`
                                      : raw,
                                  );
                                }}
                              />
                            </FieldWrap>
                          )}
                        />
                        <Controller
                          name="cardCvc"
                          control={control}
                          render={({ field }) => (
                            <FieldWrap label="CVC">
                              <Input
                                {...field}
                                placeholder="123"
                                maxLength={4}
                                size="large"
                                onChange={(e) =>
                                  field.onChange(
                                    e.target.value.replace(/\D/g, ""),
                                  )
                                }
                              />
                            </FieldWrap>
                          )}
                        />
                      </div>
                    </Form>
                  )}

                  {paymentMethod === "mobile_pay" && (
                    <div className="rounded-xl bg-gray-50 border border-gray-200 p-5 text-center space-y-2">
                      <Smartphone className="w-8 h-8 text-black mx-auto" />
                      <p className="font-medium text-sm text-gray-800">
                        {t("Mobile Payment")}
                      </p>
                      <p className="text-xs text-gray-400">
                        {t(
                          "You will be redirected to your mobile payment app.",
                        )}
                      </p>
                    </div>
                  )}

                  {paymentMethod === "bank_transfer" && (
                    <div className="rounded-xl bg-gray-50 border border-gray-200 p-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-black" />
                        <p className="font-medium text-sm text-gray-800">
                          {t("Bank Transfer Details")}
                        </p>
                      </div>
                      {[
                        ["Bank Name", "National Commerce Bank"],
                        ["Account Number", "****-****-4821"],
                        ["Routing Number", "021000089"],
                        ["Reference", "ORDER-2024-XXXX"],
                      ].map(([l, v]) => (
                        <div key={l} className="flex justify-between text-sm">
                          <span className="text-gray-400">{l}</span>
                          <span className="font-medium text-gray-800">{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CollapsibleSection>
            </div>

            {/* ── RIGHT COLUMN — Order Summary ── */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-4">
                <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2">
                      <Package className="w-4 h-4 text-black" />{" "}
                      {t("Order Summary")}
                    </h2>
                    <Badge
                      count={cart.reduce((a, i) => a + i.amount, 0)}
                      style={{
                        backgroundColor: "#f0f0f0",
                        color: "#555",
                        boxShadow: "none",
                        fontWeight: 600,
                      }}
                      showZero
                    />
                  </div>

                  <div className="space-y-4 mb-5">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="relative shrink-0">
                          <img
                            src={item.image}
                            className="w-14 h-14 rounded-lg object-cover border border-gray-100"
                          />
                          <span
                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500
                            text-white text-xs flex items-center justify-center font-bold shadow"
                          >
                            {item.amount}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 leading-snug truncate">
                            {p(item.title)}
                          </p>

                          <p className="text-sm font-semibold mt-1 text-black">
                            {(item.price * item.amount).toFixed(2)} &nbsp;
                            {p("SYP")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Divider className="my-4!" />
                  <div className="space-y-2.5 text-sm">
                    {[
                      [
                        locale === "en" ? "Subtotal" : "المجموع الفرعي",
                        `${subTotal.toFixed(2)}`,
                      ],
                      [
                        locale === "en" ? "Shipping" : "الشحن",
                        `${shippingCost.toFixed(2)}`,
                      ],
                      [
                        locale === "en" ? "Tax (8%)" : "الضربية (8%)",
                        `${tax.toFixed(2)}`,
                      ],
                    ].map(([l, v]) => (
                      <div key={l} className="flex justify-between">
                        <span className="text-gray-400">{l}</span>
                        <span className="text-gray-700">{v}</span>
                      </div>
                    ))}
                  </div>

                  <Divider className="my-4!" />

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-800">
                      {t("Total")}
                    </span>
                    <span className="text-xl font-bold text-black">
                      {(subTotal + tax + shippingCost).toFixed(2)}
                    </span>
                  </div>
                  <Btn
                    text={`${locale === "en" ? "Place Order" : "دفع"} — ${(subTotal + tax + shippingCost).toFixed(2)} ${p("SYP")}`}
                    htmlType="submit"
                    size="large"
                    styles="w-full mt-4 !bg-black !text-white"
                  />

                  <p className="text-xs text-gray-400 text-center mt-4 flex items-center justify-center gap-1.5">
                    <Shield className="w-3 h-3" />{" "}
                    {t("Your payment info is encrypted and secure")}
                  </p>
                </section>

                <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3 text-sm">
                  {shippingMethod === "express" ? (
                    <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <Truck className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-medium text-gray-800">
                      {t(SHIPPING[shippingMethod].label)}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {t(SHIPPING[shippingMethod].days)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </ConfigProvider>
  );
}
