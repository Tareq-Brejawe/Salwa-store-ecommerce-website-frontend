/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/widgets/navbar/ui/Navbar";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/widgets/footer/ui/Footer"), {
  ssr: true,
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Salwa store",
    default:
      "Salwa store | Welcome to Salwa Store unparalleled shopping experience",
  },
  description:
    "Shop thousands of products with fast shipping and easy returns. Deals on fashion, electronics, home goods, and more.",
  keywords: ["ecommerce", "online shopping", "deals", "fashion", "electronics"],
  openGraph: {
    title: "Salwa store — Fashion, Electronics & More",
    description:
      "Shop thousands of products with fast shipping and easy returns.",
    url: "https://salwastore.com",
    siteName: "Salwa store",
  },
};
export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
  const messages = await getMessages();
  const direction = locale === "ar" ? "rtl" : "ltr";
  return (
    <html
      lang={locale}
      dir={direction}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
