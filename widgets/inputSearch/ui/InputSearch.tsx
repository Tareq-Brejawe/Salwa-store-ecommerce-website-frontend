/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { ConfigProvider, Input } from "antd";
import { LuSearch } from "react-icons/lu";
import products from "@/shared/api/products";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

const InputSearch: React.FC = () => {
  const [inputValue, setInputValue] = React.useState<string>();
  const [filteredProducts, setFilteredProducts] = React.useState<any[]>([]);
  const [open, setOpen] = React.useState<boolean>(false);
  const locale = useLocale();
  const router = useRouter();

  React.useEffect(() => {
    console.log(inputValue);
    const filter = products.filter((item: any) =>
      item.title.toLowerCase().startsWith(inputValue?.toLowerCase()),
    );
    if (inputValue) {
      setFilteredProducts(filter);
    } else {
      setFilteredProducts([]);
    }
  }, [inputValue]);

  return (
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
      <div className="w-full z-1000 relative">
        {locale === "en" ? (
          <Input
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                router.push(`/filter-products/${inputValue}`);
              }
            }}
            value={inputValue}
            onChange={(e) => {
              setOpen(false);
              setInputValue(e.target.value);
            }}
            prefix={<LuSearch size={18} />}
            placeholder="Search for anything here..."
          />
        ) : (
          <Input
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                router.push(`/filter-products/${inputValue}`);
              }
            }}
            value={inputValue}
            onChange={(e) => {
              setOpen(false);
              setInputValue(e.target.value);
            }}
            prefix={
              <LuSearch
                className={`${locale === "en" ? "rotate-0" : "rotate-90"}`}
                size={18}
              />
            }
            placeholder="ابحث عن أي شيء هنا..."
          />
        )}

        {inputValue && (
          <div
            className={`absolute ${filteredProducts.length === 0 || open ? "hidden" : "flex"} flex-col gap-y-2 rounded-lg left-0 w-full bg-white shadow-md p-4 z-4000!`}
          >
            {filteredProducts.slice(0, 10).map((item) => (
              <p
                onClick={() => {
                  setInputValue(item.title);
                  setOpen((prev) => !prev);
                  router.push(`/filter-products/${item.title}`);
                }}
                className="cursor-pointer hover:text-black/30 duration-200"
                key={item.id}
              >
                {item.title}
              </p>
            ))}
          </div>
        )}
      </div>
    </ConfigProvider>
  );
};

export default InputSearch;
