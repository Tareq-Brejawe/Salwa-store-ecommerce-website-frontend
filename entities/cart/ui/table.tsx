/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Table, Typography, Space, ConfigProvider, InputNumber } from "antd";
import { useRouter } from "next/navigation";
import Btn from "@/shared/ui/Btn";
import { FiTrash2 } from "react-icons/fi";
import { useCartStore } from "../model/cart-store";
import { Cart } from "../model/types";
import { useLocale, useTranslations } from "next-intl";

const { Text } = Typography;

export default function ProductTable({ data }: { data: any }) {
  const { removeFromCart, updateItem } = useCartStore();
  const t = useTranslations("Cart");
  const p = useTranslations("Products");
  const locale = useLocale();
  const router = useRouter();
  const sharedProps = {
    mode: "spinner" as const,
    min: 1,
    max: 10,
    defaultValue: 1,

    style: { width: 100 },
  };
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
        <Space orientation="vertical" size={4}>
          <Text strong style={{ fontSize: 14 }}>
            {p(title)}
          </Text>
        </Space>
      ),
    },
    {
      title: locale === "en" ? "Amount" : "الكمية",
      dataIndex: "amount",
      key: "amount",
      render: (_: number, record: Cart) => (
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
            value={record.amount}
            size="small"
            {...sharedProps}
            onChange={(value) => {
              if (value != null) updateItem(record.id, value);
            }}
            placeholder="Outlined"
          />
        </ConfigProvider>
      ),
    },
    {
      title: locale === "en" ? "Price" : "السعر",
      dataIndex: "price",
      key: "price",
      sorter: (a: { price: number }, b: { price: number }) => a.price - b.price,
      render: (price: number, record: Cart) => (
        <Text strong style={{ fontSize: 16, color: "#00a63e" }}>
          {(price * record.amount).toFixed(2)} {p("SYP")}
        </Text>
      ),
    },
    {
      title: locale === "en" ? "Actions" : "الإجراءات",
      key: "actions",
      width: 200,
      render: (_: unknown, record: any) => (
        <div className="flex gap-x-4">
          <Btn
            fun={() => {
              removeFromCart(record.id);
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
            itemActiveBg: "#ffffff", // Background of selected page button
            itemActiveColor: "#000000", // Text color of selected page button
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
