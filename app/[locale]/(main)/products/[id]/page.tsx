import React from "react";
import { Metadata } from "next";
import Products from "@/entities/product/ui/Products";

type Props = { params: Promise<{ id: string }> };

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  return {
    title: `${product.title} | ${product.description}`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.thumbnail],
    },
  };
};

const Product: React.FC = async () => {
  return <Products />;
};

export default Product;
