/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Table, Typography, Space, ConfigProvider } from "antd";

import { useRouter } from "next/navigation";
import Btn from "@/shared/ui/Btn";
import { FiTrash2 } from "react-icons/fi";
import { useWishlistStore } from "../model/wishlist-store";
import { useCartStore } from "@/entities/cart/model/cart-store";
import { useLocale, useTranslations } from "next-intl";
const { Text } = Typography;
export default function ProductTable({ data }: { data: any }) {
  console.log(data);
  const { removeFromWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();
  const p = useTranslations("Products");
  const locale = useLocale();
  const router = useRouter();
  const columns = [
    {
      title: locale === "en" ? "Product" : "المنتج",
      dataIndex: "image",
      key: "image",
      width: 100,
      render: (src: string, record: any) => (
        <img
          onClick={() => {
            router.push(`/products/${record.id}`);
          }}
          src={src}
          alt={record.title}
          width={64}
          height={64}
          className="cursor-pointer"
        />
      ),
    },
    {
      title: locale === "en" ? "Title" : "اسم المنتج",
      dataIndex: "title",
      key: "title",
      sorter: true,
      render: (title: string, record: any) => (
        <Space direction="vertical" size={4}>
          <Text strong style={{ fontSize: 14 }}>
            {p(title)}
          </Text>
        </Space>
      ),
    },
    {
      title: locale === "en" ? "Price" : "السعر",
      dataIndex: "price",
      key: "price",
      sorter: (a: { price: number }, b: { price: number }) => a.price - b.price,
      render: (price: number) => (
        <Text strong style={{ fontSize: 16, color: "#00a63e" }}>
          {price.toFixed(2)} {p("SYP")}
        </Text>
      ),
    },
    {
      title: locale === "en" ? "Actions" : "الإجراءات",
      key: "actions",
      width: 200,
      render: (src: string, record: any) => (
        <div className="flex gap-x-4">
          {locale === "en" ? (
            <Btn
              fun={() => {
                addToCart({
                  id: record.id,
                  image: record.image,
                  title: record.title,
                  price: record.price,
                  amount: 1,
                });
                removeFromWishlist(record.id);
              }}
              text="Add to cart"
              styles="!bg-yellow-300"
            />
          ) : (
            <Btn
              fun={() => {
                addToCart({
                  id: record.id,
                  image: record.image,
                  title: record.title,
                  price: record.price,
                  amount: 1,
                });
                removeFromWishlist(record.id);
              }}
              text="إضافة الى السلة"
              styles="!bg-yellow-300"
            />
          )}

          <Btn
            fun={() => {
              removeFromWishlist(record.id);
            }}
            styles="!bg-red-500"
            icon={<FiTrash2 color="white" />}
          />
        </div>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        components: {
          Pagination: {
            // Active page item changes
            itemActiveBg: "#ffffff", // Background of selected page button
            itemActiveColor: "#000000", // Text color of selected page button

            // Link/Arrow buttons overrides if needed
            colorPrimary: "#000000", // Primary theme color for pagination
            colorPrimaryHover: "#000000", // Hover text color
          },
        },
      }}
    >
      <Table
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 5, showSizeChanger: false }}
        rowKey="key"
        locale={{ emptyText: "No products left" }}
      />
    </ConfigProvider>
  );
}
