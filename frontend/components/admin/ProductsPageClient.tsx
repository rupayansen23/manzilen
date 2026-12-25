"use client";

import { ProductTable } from "@/components/admin/ProductTable";
import { ProductsState } from "@/components/admin/ProductsState";
import { useProducts } from "@/hooks/useProducts";

export function ProductsPageClient() {
  const { products, loading, error, reload } = useProducts();

  return (
    <ProductsState
      loading={loading}
      error={error}
      empty={!products.length}
      retry={reload}
    >
      <ProductTable products={products} onChanged={reload} showUpdated />
    </ProductsState>
  );
}
