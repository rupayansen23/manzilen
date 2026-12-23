"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProductCreateForm } from "@/components/admin/CreateProductPage";
import { ProductsState } from "@/components/admin/ProductsState";
// import { getProduct } from "@/services/productService";
// import { errorMessage } from "@/services/api";
import type { Product } from "@/types/product";

export default function EditProductPage() {
  // const { id } = useParams<{ id: string }>();
  // const [product, setProduct] = useState<Product>();
  // const [error, setError] = useState<string>();
  // useEffect(() => { getProduct(id).then(setProduct).catch((e) => setError(errorMessage(e))); }, [id]);
  return (
    // <ProductsState>
    //   {/* {product && <ProductForm product={product} />} */}
    // </ProductsState>
    <></>
  );
}
