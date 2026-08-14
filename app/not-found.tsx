"use client";
import { ErrorNotFound } from "@/shared/assets/images";
import Btn from "@/shared/ui/Btn";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "./globals.css";
const Page = () => {
  const router = useRouter();

  return (
    <div className="w-full gap-y-4 h-screen flex flex-col justify-center items-center">
      <Image
        className="lg:w-75 w-50"
        src={ErrorNotFound}
        alt="page not found"
      />
      <p className="lg:text-2xl text-lg text-shadow-sm">
        Sorry, the page not found
      </p>
      <Btn
        text="back to home"
        fun={() => {
          router.push("/");
        }}
      />
    </div>
  );
};

export default Page;
